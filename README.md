<div align="center">

  <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" alt="RoyVerify Banner" width="100%" height="300" style="object-fit: cover; border-radius: 20px;">

  <h1 style="font-size: 3rem; font-weight: 900; margin-top: 20px; background: -webkit-linear-gradient(45deg, #0ea5e9, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
    ROY VERIFY
  </h1>

  <p style="font-size: 1.2rem; color: #94a3b8;">
    <b>The Next-Gen Virtual SMS Platform</b>
  </p>

  <p>
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#roadmap">Roadmap</a>
  </p>

  <img src="https://img.shields.io/badge/Status-Work_In_Progress-orange?style=for-the-badge" alt="Status: WIP">
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License: MIT">
  <img src="https://img.shields.io/badge/.NET-10.0-purple?style=for-the-badge&logo=dotnet" alt=".NET 10">
  <img src="https://img.shields.io/badge/React-18-cyan?style=for-the-badge&logo=react" alt="React 18">

</div>

---

## 🚧 Status: Work In Progress

**RoyVerify** is currently under active development. The core architecture for number provisioning and real-time messaging is established, but many features are in the prototype stage.

> **Note**: This project uses a Mock Provider by default for demonstration. Integration with live providers (Telnyx, SMSPool) is architectural but requires valid API keys.

---

## ⚡ Introduction

**RoyVerify** is a state-of-the-art platform designed to solve the problem of SMS verification for modern applications. 

Unlike standard "temp number" sites, RoyVerify is built with a **premium, hacker-aesthetic UI** and a **high-performance .NET 10 backend**, ensuring that verification codes are delivered instantly via WebSockets.

## 🚀 Features

*   **Cyberpunk/Glassmorphism UI**: A visually stunning interface built with Tailwind CSS and Framer Motion.
*   **Real-Time Delivery**: Verification codes appear instantly using **SignalR**—no page refreshes required.
*   **Multi-Provider Architecture**: Designed to bypass VoIP restrictions by switching between providers (Telnyx, SMSPool, Real SIMs) seamlessly.
*   **Secure API**: Built on the bleeding edge of **.NET 10** for maximum performance and security.

---

## 🛠 Tech Stack

### **Backend**
*   **C# .NET 10** (Web API)
*   **SignalR** (Real-time Communication)
*   **Clean Architecture** Principles

### **Frontend**
*   **React 18** + **Vite**
*   **TypeScript**
*   **Tailwind CSS** (Styling)
*   **Lucide React** (Iconography)

---

## 🔋 Getting Started

### Prerequisites
*   [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) (Preview/RC)
*   [Node.js](https://nodejs.org/) (v18+)

### Installation

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/Ayomide-R/Roy-Verify.git
    cd Roy-Verify
    ```

2.  **Start the Backend**
    ```bash
    cd Roy.VirtualSms.Api
    dotnet run
    ```
    *Server will start at `http://localhost:5030`*

3.  **Start the Frontend**
    ```bash
    cd ../client-app
    npm install
    npm run dev
    ```
    *Client will start at `http://localhost:5173`*

---

## 🗺 Roadmap

- [x] **Core Architecture Setup** (.NET 10 + React)
- [x] **Real-time SignalR Pipeline**
- [x] **Mock Number Renting**
- [ ] **Database Integration** (PostgreSQL/SQL Server)
- [ ] **Live Telnyx/Twilio Integration**
- [ ] **User Authentication & Billing**
- [ ] **"Real SIM" Provider Strategy** (Bypass VoIP checks)

---

<div align="center">
  <p>Crafted with ❤️ by the RoyVerify Team</p>
</div>
