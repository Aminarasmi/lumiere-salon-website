
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import "../styles/Admin.css";

function Admin() {
  const navigate = useNavigate();

  // GENERAL STATE
  const [activeTab, setActiveTab] = useState("Dashboard");

  // APPOINTMENTS
  const [appointments, setAppointments] = useState([]);
  const [loadingAppointments, setLoadingAppointments] = useState(true);
  const [appointmentError, setAppointmentError] = useState("");

  // SERVICES
  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [serviceError, setServiceError] = useState("");

  // ENQUIRIES
  const [enquiries, setEnquiries] = useState([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(true);
  const [enquiryError, setEnquiryError] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState("All");

  // SEARCH AND FILTERS
  const [searchTerm, setSearchTerm] = useState("");
  const [appointmentStatusFilter, setAppointmentStatusFilter] = useState("All");
  const [appointmentDateFilter, setAppointmentDateFilter] = useState("");
  const [appointmentSortOrder, setAppointmentSortOrder] = useState("Newest");

  // APPOINTMENT MODAL
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // SERVICE FORM
  const [serviceForm, setServiceForm] = useState({
    name: "",
    category: "",
    price: "",
  });

  const [editingService, setEditingService] = useState(null);
  const [savingService, setSavingService] = useState(false);

  // PASSWORD
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordMessageType, setPasswordMessageType] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);

  const [adminEmail, setAdminEmail] = useState("admin@lumiere.com");

  // FETCH APPOINTMENTS
  const fetchAppointments = async () => {
    setLoadingAppointments(true);
    setAppointmentError("");

    const { data, error } = await supabase
      .from("appointments")
      .select(`
        id,
        customer_name,
        email,
        phone,
        service_id,
        service_name,
        appointment_date,
        appointment_time,
        message,
        status,
        payment_method,
        payment_status,
        payment_reference,
        created_at,
        services(price, category)
      `)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Appointment loading error:", error.message);
      setAppointmentError(error.message);
      setLoadingAppointments(false);
      return;
    }

    const formattedAppointments = (data || []).map((item) => {
      const service = Array.isArray(item.services)
        ? item.services[0]
        : item.services;

      return {
        id: item.id,
        name: item.customer_name,
        email: item.email,
        phone: item.phone,
        service: item.service_name,
        category: service?.category || "",
        date: item.appointment_date,
        time: item.appointment_time?.slice(0, 5) || "",
        message: item.message || "",
        status: item.status || "Pending",
        price: Number(service?.price || 0),

        // PAYMENT DETAILS
        paymentMethod: item.payment_method || "Not specified",
        paymentStatus: item.payment_status || "Not recorded",
        paymentReference: item.payment_reference || "Not available",

        createdAt: item.created_at,
      };
    });

    setAppointments(formattedAppointments);
    setLoadingAppointments(false);
  };

  // FETCH ACTIVE SERVICES
  const fetchServices = async () => {
    setLoadingServices(true);
    setServiceError("");

    const { data, error } = await supabase
      .from("services")
      .select("id, name, category, price, is_active")
      .eq("is_active", true)
      .order("name");

    if (error) {
      console.error("Service loading error:", error.message);
      setServiceError(error.message);
    } else {
      setServices(data || []);
    }

    setLoadingServices(false);
  };

  // FETCH CUSTOMER ENQUIRIES
  const fetchEnquiries = async () => {
    setLoadingEnquiries(true);
    setEnquiryError("");

    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Enquiry loading error:", error);
      setEnquiryError(error.message);
      setLoadingEnquiries(false);
      return;
    }

    setEnquiries(data || []);
    setLoadingEnquiries(false);
  };

  // INITIAL DATA LOAD
  useEffect(() => {
    fetchAppointments();
    fetchServices();
    fetchEnquiries();

    const getAdminDetails = async () => {
      const { data, error } = await supabase.auth.getUser();

      if (!error && data.user?.email) {
        setAdminEmail(data.user.email);
      }
    };

    getAdminDetails();
  }, []);

  // CUSTOMER DATA
  const customerMap = new Map();

  appointments.forEach((booking) => {
    const email = (booking.email || "").trim().toLowerCase();

    if (!email) return;

    const existingCustomer = customerMap.get(email);

    if (existingCustomer) {
      existingCustomer.totalBookings += 1;
    } else {
      customerMap.set(email, {
        name: booking.name || "Guest",
        email: booking.email,
        normalizedEmail: email,
        phone: booking.phone || "Not provided",
        totalBookings: 1,
      });
    }
  });

  const customers = Array.from(customerMap.values()).map((customer) => {
    const customerAppointments = appointments.filter(
      (appointment) =>
        (appointment.email || "").trim().toLowerCase() ===
        customer.normalizedEmail
    );

    const lastAppointment = customerAppointments
      .map((appointment) => appointment.date)
      .filter(Boolean)
      .sort()
      .reverse()[0];

    const totalSpending = customerAppointments
      .filter((appointment) => appointment.status !== "Cancelled")
      .reduce(
        (total, appointment) =>
          total + (Number(appointment.price) || 0),
        0
      );

    return {
      ...customer,
      lastAppointment,
      totalSpending,
    };
  });

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.email} ${customer.phone}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim())
  );

  // MOST BOOKED SERVICE
  const serviceCounts = appointments.reduce((counts, appointment) => {
    const service = appointment.service || "Unknown";
    counts[service] = (counts[service] || 0) + 1;
    return counts;
  }, {});

  const mostBookedService = Object.entries(serviceCounts).sort(
    (a, b) => b[1] - a[1]
  )[0];

  // APPOINTMENT STATUS BREAKDOWN
  const appointmentBreakdown = {
    Pending: appointments.filter((a) => a.status === "Pending").length,
    Confirmed: appointments.filter((a) => a.status === "Confirmed").length,
    Cancelled: appointments.filter((a) => a.status === "Cancelled").length,
  };

  // APPOINTMENT SEARCH, FILTER AND SORT
  const filteredAppointments = appointments
    .filter((appointment) => {
      const search = searchTerm.toLowerCase().trim();

      const searchableDetails = [
        appointment.name,
        appointment.email,
        appointment.phone,
        appointment.service,
        appointment.category,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableDetails.includes(search);

      const matchesStatus =
        appointmentStatusFilter === "All" ||
        appointment.status === appointmentStatusFilter;

      const matchesDate =
        !appointmentDateFilter ||
        appointment.date === appointmentDateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    })
    .sort((a, b) => {
      const createdA = a.createdAt
        ? new Date(a.createdAt).getTime()
        : 0;

      const createdB = b.createdAt
        ? new Date(b.createdAt).getTime()
        : 0;

      if (createdA !== createdB) {
        return appointmentSortOrder === "Oldest"
          ? createdA - createdB
          : createdB - createdA;
      }

      const dateTimeA = `${a.date || ""}T${a.time || "00:00"}`;
      const dateTimeB = `${b.date || ""}T${b.time || "00:00"}`;

      return appointmentSortOrder === "Oldest"
        ? dateTimeA.localeCompare(dateTimeB)
        : dateTimeB.localeCompare(dateTimeA);
    });

  // FILTER CUSTOMER ENQUIRIES
  const filteredEnquiries = enquiries.filter((enquiry) => {
    const search = searchTerm.toLowerCase().trim();

    const searchableText = [
      enquiry.name,
      enquiry.email,
      enquiry.phone,
      enquiry.subject,
      enquiry.message,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(search);

    const matchesStatus =
      enquiryStatusFilter === "All" ||
      enquiry.status === enquiryStatusFilter;

    return matchesSearch && matchesStatus;
  });

  // APPOINTMENT STATUS UPDATE
  const updateStatus = async (id, newStatus) => {
    const { error } = await supabase
      .from("appointments")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      console.error("Status update error:", error.message);
      alert("Unable to update appointment status. Please try again.");
      return;
    }

    await fetchAppointments();

    setSelectedAppointment((previous) =>
      previous && previous.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  // UPDATE ENQUIRY STATUS
  const updateEnquiryStatus = async (id, newStatus) => {
    const { error } = await supabase
      .from("contact_messages")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      console.error("Enquiry status update error:", error.message);
      alert("Unable to update enquiry status. Please try again.");
      return;
    }

    await fetchEnquiries();

    setSelectedEnquiry((previous) =>
      previous && previous.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  // EXPORT APPOINTMENTS TO CSV
  const exportAppointments = () => {
    if (filteredAppointments.length === 0) {
      alert("No appointments available to export.");
      return;
    }

    const headers = [
      "Customer Name",
      "Email",
      "Phone",
      "Service",
      "Category",
      "Appointment Date",
      "Appointment Time",
      "Status",
      "Amount",
      "Payment Method",
      "Payment Status",
      "Payment Reference",
      "Message",
    ];

    const rows = filteredAppointments.map((appointment) => [
      appointment.name,
      appointment.email,
      appointment.phone,
      appointment.service,
      appointment.category,
      appointment.date,
      appointment.time,
      appointment.status,
      appointment.price,
      appointment.paymentMethod,
      appointment.paymentStatus,
      appointment.paymentReference,
      appointment.message,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "lumiere-appointments.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  // DASHBOARD STATISTICS
  const totalAppointments = appointments.length;

  const pendingAppointments = appointments.filter(
    (appointment) => appointment.status === "Pending"
  ).length;

  const confirmedAppointments = appointments.filter(
    (appointment) => appointment.status === "Confirmed"
  ).length;

  const cancelledAppointments = appointments.filter(
    (appointment) => appointment.status === "Cancelled"
  ).length;

  // Estimated value of non-cancelled appointments, not actual payments.
  const totalRevenue = appointments
    .filter((appointment) => appointment.status !== "Cancelled")
    .reduce(
      (total, appointment) =>
        total + Number(appointment.price || 0),
      0
    );

  // TODAY'S AND UPCOMING APPOINTMENTS
  const today = new Date();

  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const upcomingAppointments = appointments
    .filter(
      (appointment) =>
        appointment.date >= todayString &&
        appointment.status !== "Cancelled"
    )
    .sort((a, b) => {
      const dateComparison = a.date.localeCompare(b.date);

      if (dateComparison !== 0) return dateComparison;

      return (a.time || "").localeCompare(b.time || "");
    });

  const todaysAppointments = upcomingAppointments.filter(
    (appointment) => appointment.date === todayString
  );

  const nextAppointments = upcomingAppointments.slice(0, 5);

  // SERVICE FORM INPUT
  const handleServiceChange = (event) => {
    const { name, value } = event.target;

    setServiceForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ADD OR UPDATE SERVICE
  const handleServiceSubmit = async (event) => {
    event.preventDefault();

    if (
      !serviceForm.name.trim() ||
      !serviceForm.category.trim() ||
      serviceForm.price === "" ||
      !Number.isFinite(Number(serviceForm.price)) ||
      Number(serviceForm.price) < 0
    ) {
      alert("Please enter valid service details.");
      return;
    }

    const serviceData = {
      name: serviceForm.name.trim(),
      category: serviceForm.category.trim(),
      price: Number(serviceForm.price),
    };

    setSavingService(true);

    let result;

    if (editingService) {
      result = await supabase
        .from("services")
        .update(serviceData)
        .eq("id", editingService);
    } else {
      result = await supabase
        .from("services")
        .insert([serviceData]);
    }

    if (result.error) {
      console.error("Service save error:", result.error.message);
      alert("Unable to save service: " + result.error.message);
      setSavingService(false);
      return;
    }

    await fetchServices();

    setEditingService(null);
    setServiceForm({
      name: "",
      category: "",
      price: "",
    });

    setSavingService(false);
  };

  // EDIT SERVICE
  const editService = (service) => {
    setServiceForm({
      name: service.name,
      category: service.category,
      price: service.price,
    });

    setEditingService(service.id);
  };

  // CANCEL SERVICE EDIT
  const cancelServiceEdit = () => {
    setEditingService(null);

    setServiceForm({
      name: "",
      category: "",
      price: "",
    });
  };

  // DEACTIVATE SERVICE
  const deleteService = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this service?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("services")
      .update({ is_active: false })
      .eq("id", id);

    if (error) {
      console.error("Service removal error:", error.message);
      alert("Unable to remove service: " + error.message);
      return;
    }

    await fetchServices();

    if (editingService === id) {
      cancelServiceEdit();
    }
  };

  // CHANGE PASSWORD
  const handlePasswordChange = async (event) => {
    event.preventDefault();

    setPasswordMessage("");
    setPasswordMessageType("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordMessage("Please fill in all password fields.");
      setPasswordMessageType("error");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordMessage("New password must contain at least 8 characters.");
      setPasswordMessageType("error");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage("New passwords do not match.");
      setPasswordMessageType("error");
      return;
    }

    if (newPassword === currentPassword) {
      setPasswordMessage("Please choose a different password.");
      setPasswordMessageType("error");
      return;
    }

    setChangingPassword(true);

    const { error: loginError } = await supabase.auth.signInWithPassword({
      email: adminEmail,
      password: currentPassword,
    });

    if (loginError) {
      setPasswordMessage("Your current password is incorrect.");
      setPasswordMessageType("error");
      setChangingPassword(false);
      return;
    }

    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (updateError) {
      setPasswordMessage(updateError.message);
      setPasswordMessageType("error");
      setChangingPassword(false);
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    setPasswordMessage("Password updated successfully!");
    setPasswordMessageType("success");
    setChangingPassword(false);
  };

  // LOG OUT
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error.message);
      alert("Unable to log out. Please try again.");
      return;
    }

    navigate("/admin-login", { replace: true });
  };

  // FORMAT DATE
  const formatDate = (dateString) => {
    if (!dateString) return "Not specified";

    const date = new Date(`${dateString}T00:00:00`);

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // MONTHLY APPOINTMENT ACTIVITY - LAST 6 MONTHS
  const monthlyBookings = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));

    const year = date.getFullYear();
    const month = date.getMonth();

    const count = appointments.filter((appointment) => {
      const appointmentDate = new Date(
        `${appointment.date}T00:00:00`
      );

      return (
        appointmentDate.getFullYear() === year &&
        appointmentDate.getMonth() === month
      );
    }).length;

    return {
      label: date.toLocaleDateString("en-IN", { month: "short" }),
      count,
    };
  });

  const maxMonthlyBookings = Math.max(
    ...monthlyBookings.map((month) => month.count),
    1
  );

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <h2>LUMIÈRE</h2>
          <span>ADMINISTRATION</span>

          <button
            className="admin-logout-button"
            onClick={handleLogout}
          >
            LOG OUT
          </button>
        </div>

        <nav className="admin-nav">
          {[
            "Dashboard",
            "Appointments",
            "Customers",
            "Enquiries",
            "Services",
            "Profile",
          ].map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => {
                setActiveTab(tab);
                setSearchTerm("");
                setAppointmentStatusFilter("All");
                setAppointmentDateFilter("");
              }}
            >
              <span>{tab}</span>

              {tab === "Enquiries" &&
                enquiries.filter((enquiry) => enquiry.status === "New").length >
                  0 && (
                  <span className="enquiry-notification">
                    {
                      enquiries.filter(
                        (enquiry) => enquiry.status === "New"
                      ).length
                    }
                  </span>
                )}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <span>LUMIÈRE BEAUTY & SPA</span>
          <p>Management Portal</p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">
        {/* HEADER */}
        <header className="admin-header">
          <div>
            <span className="section-label">LUMIÈRE MANAGEMENT</span>
            <h1>{activeTab}</h1>
          </div>

          <div className="admin-profile">
            <span>Admin</span>
          </div>
        </header>

        <div className="admin-content">
          {/* DASHBOARD */}
          {activeTab === "Dashboard" && (
            <section className="dashboard-section">
              <div className="dashboard-welcome">
                <h2>Welcome to LUMIÈRE</h2>
                <p>Here's an overview of your salon's activities.</p>
              </div>

              {loadingAppointments ? (
                <p className="admin-loading">Loading dashboard data...</p>
              ) : appointmentError ? (
                <div className="admin-error">
                  Unable to load dashboard data: {appointmentError}
                  <button className="confirm-btn" onClick={fetchAppointments}>
                    Try Again
                  </button>
                </div>
              ) : (
                <>
                  <div className="stats-grid">
                    <div className="stat-card">
                      <span>Total Appointments</span>
                      <h2>{totalAppointments}</h2>
                    </div>

                    <div className="stat-card">
                      <span>Pending Appointments</span>
                      <h2>{pendingAppointments}</h2>
                    </div>

                    <div className="stat-card">
                      <span>Confirmed Appointments</span>
                      <h2>{confirmedAppointments}</h2>
                    </div>

                    <div className="stat-card">
                      <span>Total Customers</span>
                      <h2>{customers.length}</h2>
                    </div>

                    <div className="stat-card">
                      <span>Estimated Revenue</span>
                      <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
                    </div>

                    <div className="stat-card">
                      <span>Available Services</span>
                      <h2>{loadingServices ? "..." : services.length}</h2>
                    </div>

                    <div className="stat-card">
                      <span>Today's Appointments</span>
                      <h2>{todaysAppointments.length}</h2>
                    </div>

                    <div className="stat-card">
                      <span>Upcoming Appointments</span>
                      <h2>{upcomingAppointments.length}</h2>
                    </div>

                    <div className="stat-card">
                      <span>Cancelled Appointments</span>
                      <h2>{cancelledAppointments}</h2>
                    </div>
                  </div>

                  {/* BUSINESS INSIGHTS */}
                  <div className="business-insights">
                    <div className="insight-card">
                      <div className="section-heading">
                        <h2>Most Booked Service</h2>
                        <p>Customer's most popular choice.</p>
                      </div>

                      {mostBookedService ? (
                        <div className="popular-service">
                          <h3>{mostBookedService[0]}</h3>
                          <p>{mostBookedService[1]} appointment(s)</p>
                        </div>
                      ) : (
                        <p className="admin-empty">
                          No booking data available yet.
                        </p>
                      )}
                    </div>

                    <div className="insight-card">
                      <div className="section-heading">
                        <h2>Appointment Breakdown</h2>
                        <p>Current booking status overview.</p>
                      </div>

                      <div className="breakdown-list">
                        <div>
                          <span>Pending</span>
                          <strong>{appointmentBreakdown.Pending}</strong>
                        </div>

                        <div>
                          <span>Confirmed</span>
                          <strong>{appointmentBreakdown.Confirmed}</strong>
                        </div>

                        <div>
                          <span>Cancelled</span>
                          <strong>{appointmentBreakdown.Cancelled}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="insight-card monthly-insight">
                      <div className="section-heading">
                        <h2>Monthly Booking Activity</h2>
                        <p>Appointments received over the last six months.</p>
                      </div>

                      <div className="monthly-chart">
                        {monthlyBookings.map((month, index) => (
                          <div className="monthly-bar-row" key={index}>
                            <span>{month.label}</span>

                            <div className="monthly-bar-track">
                              <div
                                className="monthly-bar-fill"
                                style={{
                                  width: `${
                                    (month.count / maxMonthlyBookings) * 100
                                  }%`,
                                }}
                              />
                            </div>

                            <strong>{month.count}</strong>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* UPCOMING APPOINTMENTS */}
                  <div className="admin-table-section upcoming-section">
                    <div className="section-heading">
                      <h2>Upcoming Appointments</h2>
                      <p>Your next scheduled customer reservations.</p>
                    </div>

                    <div className="table-wrapper">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Customer</th>
                            <th>Service</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Status</th>
                          </tr>
                        </thead>

                        <tbody>
                          {nextAppointments.length === 0 ? (
                            <tr>
                              <td colSpan="5" className="admin-empty">
                                No upcoming appointments scheduled.
                              </td>
                            </tr>
                          ) : (
                            nextAppointments.map((appointment) => (
                              <tr key={appointment.id}>
                                <td>{appointment.name || "Guest"}</td>
                                <td>{appointment.service}</td>
                                <td>{formatDate(appointment.date)}</td>
                                <td>{appointment.time || "Not specified"}</td>
                                <td>
                                  <span
                                    className={`appointment-status ${appointment.status.toLowerCase()}`}
                                  >
                                    {appointment.status}
                                  </span>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* RECENT APPOINTMENTS */}
                  <div className="admin-table-section">
                    <h2>Recent Appointments</h2>

                    <div className="table-wrapper">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Customer</th>
                            <th>Service</th>
                            <th>Date</th>
                            <th>Amount</th>
                            <th>Status</th>
                          </tr>
                        </thead>

                        <tbody>
                          {appointments.length === 0 ? (
                            <tr>
                              <td colSpan="5" className="admin-empty">
                                No appointments found yet.
                              </td>
                            </tr>
                          ) : (
                            appointments.slice(0, 5).map((appointment) => (
                              <tr key={appointment.id}>
                                <td>{appointment.name || "Guest"}</td>
                                <td>{appointment.service}</td>
                                <td>{formatDate(appointment.date)}</td>
                                <td>
                                  ₹{appointment.price.toLocaleString("en-IN")}
                                </td>
                                <td>
                                  <span
                                    className={`appointment-status ${appointment.status.toLowerCase()}`}
                                  >
                                    {appointment.status}
                                  </span>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}
            </section>
          )}

          {/* APPOINTMENTS */}
          {activeTab === "Appointments" && (
            <section className="admin-table-section">
              <div className="section-heading">
                <h2>Appointment Management</h2>
                <p>View and manage customer reservations.</p>
              </div>

              {loadingAppointments ? (
                <p className="admin-loading">Loading appointments...</p>
              ) : appointmentError ? (
                <div className="admin-error">
                  Unable to load appointments: {appointmentError}
                  <button className="confirm-btn" onClick={fetchAppointments}>
                    Try Again
                  </button>
                </div>
              ) : (
                <>
                  <button
                    className="confirm-btn"
                    onClick={exportAppointments}
                  >
                    Export Appointments
                  </button>

                  <div className="appointment-filters">
                    <select
                      value={appointmentSortOrder}
                      onChange={(event) =>
                        setAppointmentSortOrder(event.target.value)
                      }
                    >
                      <option value="Newest">Newest First</option>
                      <option value="Oldest">Oldest First</option>
                    </select>

                    <input
                      type="text"
                      placeholder="Search by name, email, phone or service..."
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                    />

                    <select
                      value={appointmentStatusFilter}
                      onChange={(event) =>
                        setAppointmentStatusFilter(event.target.value)
                      }
                    >
                      <option value="All">All Statuses</option>
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                    <input
                      type="date"
                      value={appointmentDateFilter}
                      onChange={(event) =>
                        setAppointmentDateFilter(event.target.value)
                      }
                    />

                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={() => {
                        setSearchTerm("");
                        setAppointmentStatusFilter("All");
                        setAppointmentDateFilter("");
                      }}
                    >
                      Clear Filters
                    </button>

                    <button
                      type="button"
                      className="confirm-btn"
                      onClick={fetchAppointments}
                    >
                      Refresh
                    </button>
                  </div>

                  <p className="appointment-result-count">
                    Showing {filteredAppointments.length} of{" "}
                    {appointments.length} appointments
                  </p>

                  <div className="table-wrapper">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Customer</th>
                          <th>Service</th>
                          <th>Date & Time</th>
                          <th>Amount</th>
                          <th>Payment</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredAppointments.length === 0 ? (
                          <tr>
                            <td colSpan="7" className="admin-empty">
                              No matching appointments found.
                            </td>
                          </tr>
                        ) : (
                          filteredAppointments.map((appointment) => (
                            <tr key={appointment.id}>
                              <td>{appointment.name || "Guest"}</td>
                              <td>{appointment.service}</td>
                              <td>
                                {formatDate(appointment.date)}
                                <br />
                                {appointment.time || "Not specified"}
                              </td>
                              <td>
                                ₹{appointment.price.toLocaleString("en-IN")}
                              </td>

                              {/* PAYMENT METHOD AND STATUS */}
                              <td>
                                <div>
                                  <strong>{appointment.paymentMethod}</strong>
                                  <br />
                                  <span className="payment-status-label">
                                    {appointment.paymentStatus}
                                  </span>
                                </div>
                              </td>

                              <td>
                                <span
                                  className={`appointment-status ${appointment.status.toLowerCase()}`}
                                >
                                  {appointment.status}
                                </span>
                              </td>

                              <td>
                                <div className="appointment-actions">
                                  <button
                                    className="confirm-btn"
                                    onClick={() =>
                                      setSelectedAppointment(appointment)
                                    }
                                  >
                                    View
                                  </button>

                                  {appointment.status === "Pending" && (
                                    <>
                                      <button
                                        className="confirm-btn"
                                        onClick={() =>
                                          updateStatus(
                                            appointment.id,
                                            "Confirmed"
                                          )
                                        }
                                      >
                                        Confirm
                                      </button>

                                      <button
                                        className="cancel-btn"
                                        onClick={() =>
                                          updateStatus(
                                            appointment.id,
                                            "Cancelled"
                                          )
                                        }
                                      >
                                        Cancel
                                      </button>
                                    </>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </section>
          )}

          {/* CUSTOMERS */}
          {activeTab === "Customers" && (
            <section className="admin-table-section">
              <div className="section-heading">
                <h2>Customer Management</h2>
                <p>Customer information collected from actual bookings.</p>
              </div>

              {loadingAppointments ? (
                <p className="admin-loading">
                  Loading customer information...
                </p>
              ) : appointmentError ? (
                <p className="admin-error">{appointmentError}</p>
              ) : (
                <>
                  <div className="customer-summary">
                    <h3>Total Customers: {customers.length}</h3>
                  </div>

                  <input
                    type="text"
                    className="customer-search"
                    placeholder="Search by name, email or phone..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                  />

                  <div className="table-wrapper">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Customer</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>Total Bookings</th>
                          <th>Last Appointment</th>
                          <th>Estimated Spending</th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredCustomers.length === 0 ? (
                          <tr>
                            <td colSpan="6" className="admin-empty">
                              No customers found.
                            </td>
                          </tr>
                        ) : (
                          filteredCustomers.map((customer) => (
                            <tr key={customer.normalizedEmail}>
                              <td>{customer.name}</td>
                              <td>{customer.email}</td>
                              <td>{customer.phone}</td>
                              <td>{customer.totalBookings}</td>
                              <td>
                                {customer.lastAppointment
                                  ? formatDate(customer.lastAppointment)
                                  : "N/A"}
                              </td>
                              <td>
                                ₹{customer.totalSpending.toLocaleString("en-IN")}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </section>
          )}

          {/* ENQUIRIES */}
          {activeTab === "Enquiries" && (
            <section className="admin-table-section enquiries-section">
              <div className="section-heading enquiries-heading">
                <div>
                  <span className="section-label">CUSTOMER MESSAGES</span>
                  <h2>Customer Enquiries</h2>
                  <p>
                    Manage questions and messages received through LUMIÈRE.
                  </p>
                </div>

                <button
                  className="enquiry-refresh-btn"
                  onClick={fetchEnquiries}
                >
                  ↻ Refresh
                </button>
              </div>

              {loadingEnquiries ? (
                <div className="admin-loading">Loading enquiries...</div>
              ) : enquiryError ? (
                <div className="admin-error">
                  <p>{enquiryError}</p>
                  <button onClick={fetchEnquiries}>Try Again</button>
                </div>
              ) : (
                <>
                  <div className="appointment-filters">
                    <input
                      type="text"
                      placeholder="Search by name, email or subject..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <select
                      value={enquiryStatusFilter}
                      onChange={(e) => setEnquiryStatusFilter(e.target.value)}
                    >
                      <option value="All">All Enquiries</option>
                      <option value="New">New</option>
                      <option value="Read">Read</option>
                      <option value="Responded">Responded</option>
                    </select>
                  </div>

                  <p className="appointment-result-count">
                    Showing {filteredEnquiries.length} enquiries
                  </p>

                  <div className="table-wrapper">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Customer</th>
                          <th>Subject</th>
                          <th>Submitted</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredEnquiries.length === 0 ? (
                          <tr>
                            <td colSpan="5" className="empty-appointments">
                              No enquiries found.
                            </td>
                          </tr>
                        ) : (
                          filteredEnquiries.map((enquiry) => (
                            <tr key={enquiry.id}>
                              <td>
                                <strong>{enquiry.name}</strong>
                                <br />
                                <span className="enquiry-email">
                                  {enquiry.email}
                                </span>
                              </td>

                              <td>{enquiry.subject}</td>

                              <td>
                                {new Date(
                                  enquiry.created_at
                                ).toLocaleDateString("en-IN")}
                              </td>

                              <td>
                                <span
                                  className={`enquiry-status ${enquiry.status.toLowerCase()}`}
                                >
                                  {enquiry.status}
                                </span>
                              </td>

                              <td>
                                <button
                                  className="enquiry-view-btn"
                                  onClick={() => {
                                    setSelectedEnquiry(enquiry);

                                    if (enquiry.status === "New") {
                                      updateEnquiryStatus(enquiry.id, "Read");
                                    }
                                  }}
                                >
                                  View Details
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </section>
          )}

          {/* SERVICES */}
          {activeTab === "Services" && (
            <section className="admin-table-section">
              <div className="section-heading">
                <h2>Service Management</h2>
                <p>Add, edit or remove salon services.</p>
              </div>

              <form className="service-form" onSubmit={handleServiceSubmit}>
                <div className="form-group">
                  <label>Service Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter service name"
                    value={serviceForm.name}
                    onChange={handleServiceChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    name="category"
                    placeholder="Enter category"
                    value={serviceForm.category}
                    onChange={handleServiceChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    placeholder="Enter price"
                    min="0"
                    step="0.01"
                    value={serviceForm.price}
                    onChange={handleServiceChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="confirm-btn"
                  disabled={savingService}
                >
                  {savingService
                    ? "Saving..."
                    : editingService
                      ? "Update Service"
                      : "Add Service"}
                </button>

                {editingService && (
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={cancelServiceEdit}
                  >
                    Cancel
                  </button>
                )}
              </form>

              {loadingServices ? (
                <p className="admin-loading">Loading services...</p>
              ) : serviceError ? (
                <div className="admin-error">
                  Unable to load services: {serviceError}
                  <button className="confirm-btn" onClick={fetchServices}>
                    Try Again
                  </button>
                </div>
              ) : (
                <div className="table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Service</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {services.length === 0 ? (
                        <tr>
                          <td colSpan="4" className="admin-empty">
                            No active services available.
                          </td>
                        </tr>
                      ) : (
                        services.map((service) => (
                          <tr key={service.id}>
                            <td>{service.name}</td>
                            <td>{service.category}</td>
                            <td>
                              ₹{Number(service.price).toLocaleString("en-IN")}
                            </td>
                            <td>
                              <div className="appointment-actions">
                                <button
                                  className="confirm-btn"
                                  onClick={() => editService(service)}
                                >
                                  Edit
                                </button>

                                <button
                                  className="cancel-btn"
                                  onClick={() => deleteService(service.id)}
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {/* PROFILE */}
          {activeTab === "Profile" && (
            <section className="profile-section">
              <div className="profile-card">
                <div className="profile-avatar">A</div>

                <h2>Administrator Profile</h2>
                <p className="profile-description">
                  Manage your LUMIÈRE administrator account.
                </p>

                <div className="profile-details">
                  <div>
                    <span>Admin Name</span>
                    <strong>Administrator</strong>
                  </div>

                  <div>
                    <span>Email Address</span>
                    <strong>{adminEmail}</strong>
                  </div>

                  <div>
                    <span>Account Role</span>
                    <strong>Super Admin</strong>
                  </div>
                </div>
              </div>

              <div className="change-password-card">
                <h2>Change Password</h2>
                <p>Update your administrator login password.</p>

                <form onSubmit={handlePasswordChange}>
                  <div className="password-field">
                    <label>Current Password</label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(event) =>
                        setCurrentPassword(event.target.value)
                      }
                      placeholder="Enter current password"
                      required
                    />
                  </div>

                  <div className="password-field">
                    <label>New Password</label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(event) =>
                        setNewPassword(event.target.value)
                      }
                      placeholder="Enter new password"
                      minLength="8"
                      required
                    />
                  </div>

                  <div className="password-field">
                    <label>Confirm New Password</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      placeholder="Confirm new password"
                      required
                    />
                  </div>

                  {passwordMessage && (
                    <p className={`password-message ${passwordMessageType}`}>
                      {passwordMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="confirm-btn"
                    disabled={changingPassword}
                  >
                    {changingPassword ? "Updating..." : "Update Password"}
                  </button>
                </form>
              </div>
            </section>
          )}
        </div>

        {/* APPOINTMENT DETAILS POPUP */}
        {selectedAppointment && (
          <div
            className="appointment-modal-overlay"
            onClick={() => setSelectedAppointment(null)}
          >
            <div
              className="appointment-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedAppointment(null)}
              >
                ×
              </button>

              <span className="section-label">LUMIÈRE BEAUTY & SPA</span>

              <h2>Appointment Details</h2>

              <div className="appointment-detail-list">
                <div>
                  <span>Appointment ID</span>
                  <strong>{selectedAppointment.id}</strong>
                </div>

                <div>
                  <span>Customer Name</span>
                  <strong>{selectedAppointment.name || "Guest"}</strong>
                </div>

                <div>
                  <span>Email Address</span>
                  <strong>
                    {selectedAppointment.email || "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>Phone Number</span>
                  <strong>
                    {selectedAppointment.phone || "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>Service Category</span>
                  <strong>
                    {selectedAppointment.category || "Not specified"}
                  </strong>
                </div>

                <div>
                  <span>Selected Service</span>
                  <strong>
                    {selectedAppointment.service || "Not specified"}
                  </strong>
                </div>

                <div>
                  <span>Appointment Date</span>
                  <strong>{formatDate(selectedAppointment.date)}</strong>
                </div>

                <div>
                  <span>Appointment Time</span>
                  <strong>
                    {selectedAppointment.time || "Not specified"}
                  </strong>
                </div>

                {/* PAYMENT DETAILS */}
                <div>
                  <span>Payment Method</span>
                  <strong>{selectedAppointment.paymentMethod}</strong>
                </div>

                <div>
                  <span>Payment Status</span>
                  <strong>{selectedAppointment.paymentStatus}</strong>
                </div>

                <div>
                  <span>Payment Reference</span>
                  <strong>{selectedAppointment.paymentReference}</strong>
                </div>

                <div>
                  <span>Total Amount</span>
                  <strong>
                    ₹{selectedAppointment.price.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div>
                  <span>Appointment Status</span>
                  <strong>{selectedAppointment.status}</strong>
                </div>

                <div>
                  <span>Customer Message</span>
                  <strong>
                    {selectedAppointment.message || "No message provided"}
                  </strong>
                </div>

                <div>
                  <span>Booking Created</span>
                  <strong>
                    {selectedAppointment.createdAt
                      ? new Date(
                          selectedAppointment.createdAt
                        ).toLocaleString("en-IN")
                      : "Not available"}
                  </strong>
                </div>
              </div>

              <div className="appointment-actions">
                {selectedAppointment.status === "Pending" && (
                  <>
                    <button
                      className="confirm-btn"
                      onClick={() =>
                        updateStatus(selectedAppointment.id, "Confirmed")
                      }
                    >
                      Confirm Appointment
                    </button>

                    <button
                      className="cancel-btn"
                      onClick={() =>
                        updateStatus(selectedAppointment.id, "Cancelled")
                      }
                    >
                      Cancel Appointment
                    </button>
                  </>
                )}

                <button
                  className="modal-done-btn"
                  onClick={() => setSelectedAppointment(null)}
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ENQUIRY DETAILS POPUP */}
        {selectedEnquiry && (
          <div
            className="appointment-modal-overlay"
            onClick={() => setSelectedEnquiry(null)}
          >
            <div
              className="appointment-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedEnquiry(null)}
              >
                ×
              </button>

              <span className="section-label">LUMIÈRE BEAUTY & SPA</span>

              <h2>Enquiry Details</h2>

              <div className="appointment-detail-list">
                <div>
                  <span>Enquiry ID</span>
                  <strong>{selectedEnquiry.id}</strong>
                </div>

                <div>
                  <span>Customer Name</span>
                  <strong>{selectedEnquiry.name}</strong>
                </div>

                <div>
                  <span>Email Address</span>
                  <strong>{selectedEnquiry.email}</strong>
                </div>

                <div>
                  <span>Phone Number</span>
                  <strong>{selectedEnquiry.phone || "Not provided"}</strong>
                </div>

                <div>
                  <span>Subject</span>
                  <strong>{selectedEnquiry.subject}</strong>
                </div>

                <div>
                  <span>Message</span>
                  <strong>{selectedEnquiry.message}</strong>
                </div>

                <div>
                  <span>Submitted On</span>
                  <strong>
                    {new Date(
                      selectedEnquiry.created_at
                    ).toLocaleString("en-IN")}
                  </strong>
                </div>

                <div>
                  <span>Enquiry Status</span>
                  <strong>{selectedEnquiry.status}</strong>
                </div>
              </div>

              <div className="appointment-actions">
                {selectedEnquiry.status !== "Responded" && (
                  <button
                    className="confirm-btn"
                    onClick={() =>
                      updateEnquiryStatus(selectedEnquiry.id, "Responded")
                    }
                  >
                    Mark as Responded
                  </button>
                )}

                {selectedEnquiry.email && (
                  <a
                    className="confirm-btn"
                    href={`mailto:${selectedEnquiry.email}?subject=${encodeURIComponent(
                      "Re: " + selectedEnquiry.subject
                    )}`}
                  >
                    Email Customer
                  </a>
                )}

                <button
                  className="modal-done-btn"
                  onClick={() => setSelectedEnquiry(null)}
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Admin;
