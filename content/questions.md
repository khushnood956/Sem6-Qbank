# Semester 6 — Finals Question Bank (Assignments & Final Past Papers 2024–2026)

> **Scope:** Questions only (no solutions or answers) extracted from all 6 subject folders in `D:\University\SEMESTER 6`, covering **Theory Assignments**, **Lab Assignments**, and **Final / Terminal Past Papers (2024, 2025, 2026)**.

## Table of Contents
1. [Advanced Web Technologies (AWT)](#1-advanced-web-technologies-awt)
2. [Computer Networks (CN)](#2-computer-networks-cn)
3. [Introduction to Computer Vision (ICV)](#3-introduction-to-computer-vision-icv)
4. [Linear Algebra (LA)](#4-linear-algebra-la)
5. [Mobile Application Development (MAD)](#5-mobile-application-development-mad)
6. [Theory of Automata (TOA)](#6-theory-of-automata-toa)

---

## 1. Advanced Web Technologies (AWT)

### Theory Assignments

#### Assignment 1: Architecting a Full-Stack System — CampusRide University Transport System
*(Source: `Theory\Assignment\1\SP24-BCS-051_AWT(th)_AS01.docx` — student submission only; original prompt descriptions are not present in the file, only the task structure below)*
- **Task 1: Business Layer**
  - (a) User Stories and Acceptance Criteria
  - (b) Business Rules
  - (c) Measurable Non-Functional Requirements
  - (d) System Sizing and Load Calculations
- **Task 2: Infrastructure and Application Layers**
  - (a) Component Placement and Service Models
  - (b) Stateful and Stateless Components
  - (c) Topology and Cross-Cutting Concerns
  - (d) Single Points of Failure and Mitigation
  - (e) Graceful Degradation
- **Task 3: Architectural Style Comparison and ADR**
- **Task 4: Data and Consistency**
- **Appendix A:** Layered View Diagram
- **Appendix B:** Deployment View Diagram

#### Assignment 2 (titled "Lab Assignment 2"): Multi-Tenant Single Sign-On (SSO) Authentication System
*(Source: `Theory\Assignment\2\Lab Assignment 2.docx`)*
- **Title:** Design and Development of a Multi-Tenant Single Sign-On (SSO) Application
- **1. Assignment Objective:**
  Develop a secure, multi-tenant Single Sign-On (SSO) application that allows users to authenticate once and access multiple registered applications without repeatedly entering their credentials. The system must support OAuth 2.0 and/or OpenID Connect (OIDC) for authentication and authorization, tenant-specific security configurations, Multi-Factor Authentication (MFA), secure password hashing, access and refresh token management, and social login integration with Google and Facebook.
- **2. Functional Requirements:**
  - **A. User Authentication and SSO:**
    1. Implement a centralized authentication service.
    2. Allow users to register, sign in, sign out, and manage their accounts.
    3. Enable users to access multiple registered applications using a single authenticated session.
    4. Implement OAuth 2.0 and/or OpenID Connect for secure integration with client applications.
    5. Support role-based access control (RBAC) for users and administrators.
    6. Provide a mechanism for registered applications to redirect users to the centralized SSO login page.
  - **B. Multi-Tenant Management:**
    1. Implement a multi-tenant architecture in which multiple organizations can use the same SSO platform.
    2. Provide a separate administrative dashboard for each tenant.
    3. Allow tenant administrators to configure their authentication and security policies.
    4. Ensure that users, applications, configurations, and authentication data are isolated between tenants.
    5. Allow each tenant to register and manage multiple client applications.
  - **C. Multi-Factor Authentication (MFA):**
    1. Allow tenant administrators to enable or disable MFA according to their security policies.
    2. Implement an additional authentication factor, preferably using a Time-Based One-Time Password (TOTP) authenticator application.
    3. Require users to complete MFA when it is enabled by their tenant.
    4. Provide secure MFA enrollment, verification, recovery codes, and account recovery procedures.
  - **D. Password Security and Hashing:**
    1. Store passwords using a secure, salted password-hashing algorithm such as Argon2id or bcrypt.
    2. Never store passwords in plaintext or use reversible encryption for password storage.
    3. Validate password strength and implement protection against repeated failed login attempts.
    4. Provide secure password reset and change-password functionality.
  - **E. Access and Refresh Token Management:**
    1. Generate short-lived access tokens after successful authentication.
    2. Implement refresh tokens to allow users to obtain new access tokens without repeatedly signing in.
    3. Validate token signatures, expiration, issuer, audience, and relevant authorization claims.
    4. Implement secure token storage, refresh-token rotation, and revocation.
    5. Support logout and session termination, including appropriate handling of refresh tokens.
    6. Use HTTPS for all authentication and token-related communications.
  - **F. Social Login Integration:**
    1. Integrate Google Sign-In using Google-supported OAuth 2.0 and OpenID Connect flows.
    2. Integrate Facebook Login using Meta's supported OAuth flow.
    3. Allow tenants to enable or disable social login providers according to their requirements.
    4. Link social identities to user accounts securely and prevent unauthorized account linking.
    5. Handle authentication failures, callback validation, and user consent appropriately.
  - **G. Application Integration:**
    1. Develop at least two sample client applications that use the SSO service.
    2. Demonstrate that a user can sign in to the first application and access the second application without entering credentials again, provided the SSO session remains valid.
    3. Protect client application routes and APIs using appropriate authentication and authorization checks.
    4. Demonstrate how a new application can be registered and integrated with the SSO service.
- **3. Administrative Dashboard:**
  Develop an administrative dashboard that provides:
  - Create, update, activate, and deactivate tenants.
  - Manage tenant users and roles.
  - Register and manage client applications.
  - Configure MFA requirements.
  - Enable or disable Google and Facebook login.
  - Configure token lifetimes and session policies within safe platform limits.
  - View authentication events and security audit logs.
  - Monitor failed login attempts and suspicious authentication activity.
- **4. Non-Functional Requirements:**
  1. **Security:** Follow secure authentication practices and protect against common web application vulnerabilities.
  2. **Tenant Isolation:** Prevent unauthorized access to another tenant's users, applications, or configuration.
  3. **Scalability:** Support the addition of tenants and client applications without redesigning the system.
  4. **Maintainability:** Use modular, well-structured code and documented APIs.
  5. **Usability:** Provide a responsive and user-friendly login interface and administrative dashboard.
  6. **Reliability:** Handle expired tokens, failed authentication, and unavailable identity providers.

### Lab Assignments

#### Lab Assignment 03 — Graded Lab Tasks
*(Source: `Lab\Assignment03\question.jpeg`)*
- **Task 1 (40 min):** `/dashboard` (SSR) showing course occupancy from the API with a typed response, an error state if the API is down, and a seat bar per course.
- **Task 2 (take-home, 30 min):** `/catalogue` (ISR, 120 s) with a build-output screenshot and a one-paragraph justification of each page's strategy.

#### Lab Assignment 4 — Student Course Registration System
*(Source: `Lab\As04\Adv web lab assign 4.docx`)*
- **Q1.** Develop a protected `/dashboard` page for a Student Course Registration System using React and React Query (TanStack Query). The dashboard should display the course registrations of the currently signed-in student. Implement the following functionality:
  1. **Authentication and Route Protection:** Restrict access to `/dashboard` so that only authenticated students can view the page. If a user is not logged in, redirect them to the login page.
  2. **Fetch Registrations:** Use the `useQuery` hook from TanStack Query to retrieve the signed-in student's course registrations from the backend API. Use the query key `['registrations', regNo]`, where `regNo` represents the authenticated student's registration number.
  3. **Display Registration Details:** Show the registered courses in a structured table containing Course Code, Course Title, Credit Hours, and Semester.
  4. **Calculate Credit Hours:** Calculate and display the total credit hours of all courses registered by the student.
  5. **Handle Application States:** Implement appropriate UI messages for Loading, Empty, Error (with an option to retry fetching the data), and Success.
  6. **Component Structure:** Organize the implementation using reusable React functional components and ensure proper separation of authentication, data fetching, and UI rendering.
- **Q2.** Develop a testing suite for the Student Course Registration System using Jest and React Testing Library to verify that React components, form validation, and data-fetching hooks work correctly. Implement exactly six test cases covering:
  1. **Component Test 1:** Verify that the Student Dashboard component renders successfully and displays the dashboard heading and student information.
  2. **Component Test 2:** Verify that the course registration table displays the correct course codes, course titles, and credit hours.
  3. **Form Validation Test 1:** Verify that the registration form does not submit when required fields are empty and displays appropriate validation messages.
  4. **Form Validation Test 2:** Verify that the registration form rejects invalid input, such as an incorrectly formatted registration number or invalid course selection.
  5. **Data Hook Success Test:** Test the `useQuery` data-fetching hook to ensure that it successfully retrieves student registration data from the API and returns the expected course records.
  6. **Data Hook Failure Test:** Test the data-fetching hook when the API request fails. Verify that the hook returns an appropriate error state and displays the relevant error message.
- **Q3.** Develop a comprehensive testing suite for the `PATCH /courses/:code` endpoint of a Student Course Registration System using Jest, Supertest, and Postman. The endpoint allows authorized administrators to update existing course information while enforcing appropriate validation and access-control rules. Implement at least the following four test cases:
  1. **Valid Course Update (200 OK):** Send a `PATCH` request with valid updated course information (such as course title, credit hours, or semester). Verify that the server returns `200 OK` and the course information is successfully updated in the database.
  2. **Attempt to Change Course Code (422 Unprocessable Entity):** Send a `PATCH` request that attempts to modify the course code. Verify that the server rejects the request with status `422` and returns the error code `READ_ONLY_FIELD`.
  3. **Unknown Course (404 Not Found):** Send a `PATCH` request using a course code that does not exist in the database. Verify that the server returns `404 Not Found` with an appropriate error message.
  4. **Unauthorized Student Access (403 Forbidden):** Send a `PATCH` request using a valid student authentication token instead of an administrator token. Verify that the server rejects the request with `403 Forbidden` and does not modify the course information.

#### Additional Lab Questions (`Lab\final\question.txt`)
- **Assignment 3:** Implement any Next.js app and deploy it on Vercel. Write down the steps and process screenshots.
- **Assignment 4:** For a frontend Next.js application, what are security concerns and how to mitigate those?

### Final / Terminal Past Papers (2024–2026)
- *No final/terminal past papers (2024–2026) were found in the folder.*

---

## 2. Computer Networks (CN)

### Theory Assignments

#### Assignment 1 (CSC340 – Computer Networks, BCS6AB | Marks: 30 | CLO1)
1. Compare circuit-switching and packet-switching networks based on the following criteria:
   - (a) Reserving network resources ahead of data being sent.
   - (b) Utilizing network resources efficiently.
   - (c) Guaranteeing uniform network quality of service during the connection.
2. Consider the scenario shown in Figure *(diagram in original)* in which a server is connected to a router by a 100 Mbps link with a 50 ms propagation delay. Initially, this router is also connected to two routers, each over a 50 Mbps link with a 200 ms propagation delay. A 1 Gbps link connects a host and a cache (if present) to each of these routers and we assume that this link has 0 propagation delay. All packets in the network are 20,000 bits long.
   - (a) What is the end-to-end delay from when a packet is transmitted by the server to when it is received by the client? In this case, we assume there are no caches, there is no queuing delay at the routers, and the packet processing delays at routers and nodes are all 0.
   - (b) Here we assume that client hosts send requests for files directly to the server (caches are not used or off in this case). What is the maximum rate at which the server can deliver data to a single client if we assume no other clients are making requests?
3. You are transmitting a 10,000 bits packet over a 2000 km fiber optic link. How fast/slow should the transmission rate on the link be so that the propagation delay on the link is approximately equal to the packet transmission time?
4. There is a user of Instagram who wants connectivity to the nearest Instagram server which has 15 routers on the way. The entire length of optical fiber cable is 6543 km between two host entities. The average processing delay at each router is 2 msec and there is no congestion on the link. The propagation delay is subject to refractive index of optical fiber equal to 1.5; the speed of light is universal constant of $3 \times 10^8\text{ m/sec}$. Calculate the end-to-end delay of data in one direction. Ignore transmission delays.
5. Which layers in the Internet protocol stack does a router process? Which layers does a link-layer switch process? Which layers does a host process?
6. In a system where 100 MB of application data must be transmitted, the following overheads are included: a 10-byte application layer header, a 20-byte transport layer header, a 20-byte network layer header, an 18-byte data link layer header, and a 4-byte trailer. Each segment/packet/frame is capable of carrying up to 500 bytes of application data. Determine the total amount of data transferred over the physical layer in bytes to transmit the entire 100 MB of application data.

#### Assignment 2 (CSC340 – Computer Networks, BAI-4 / BCS-4B | Marks: 40 | CLO2)
1. Suppose the HTML file references eight very small objects on the same server. Neglecting transmission times, how much time elapses with:
   - (a) Non-persistent HTTP with no parallel TCP connections?
   - (b) Non-persistent HTTP with the browser configured for 5 parallel connections?
   - (c) Persistent HTTP?
2. Suppose Alice, with a Web-based e-mail account (such as Hotmail or Gmail), sends a message to Bob, who accesses his mail from his mail server using POP3. Discuss how the message gets from Alice's host to Bob's host. Be sure to list the series of application-layer protocols that are used to move the message between the two hosts.
3. Answer the following questions based on your knowledge about DNS:
   - (a) Explore the various `whois` databases on the Internet. Use them to obtain the names of two DNS servers. Indicate which `whois` databases you used.
   - (b) Use `nslookup` on your local host to send DNS queries to three DNS servers: your local DNS server and the two DNS servers you found in part (a). Try querying for Type A, NS, and MX reports. Summarize your findings.
   - (c) Use `nslookup` to find a Web server that has multiple IP addresses. Does the Web server of your institution (school or company) have multiple IP addresses?
4. Consider distributing a file of $F = 15\text{ Gbits}$ to $N$ peers. The server has an upload rate of $u_s = 30\text{ Mbps}$, and each peer has a download rate of $d_i = 2\text{ Mbps}$ and an upload rate of $u$. For $N = 10, 100, \text{ and } 1,000$ and $u = 300\text{ Kbps}, 700\text{ Kbps}, \text{ and } 2\text{ Mbps}$, prepare a chart giving the minimum distribution time for each of the combinations of $N$ and $u$ for both client-server distribution and P2P distribution.
5. Is it possible for two UDP segments to be sent from the same socket with source port 5723 at a server to two different clients? Is it possible for two TCP segments with source port 80 to be sent by the sending host to different clients? Briefly explain why.
6. Consider this scenario for RDT 2.2 (no losses). Two packets are sent. The first packet and its ACK are not corrupted. The second packet is corrupted, but when it is sent a second time, the packet is not corrupted, but the ACK is. Draw a time-space diagram / flow describing this scenario, showing how RDT 2.2 recovers and delivers packets to the receiving application.
7. Consider the GBN protocol with a sender window size of 4 and a sequence number range of 1,024. Suppose that at time $t$, the next in-order packet that the receiver is expecting has a sequence number of $k$. Assume that the medium does not reorder messages. What are the possible sets of sequence numbers inside the sender's window at time $t$? Justify your answer.
8. Suppose host A is sending a large file to host B over a TCP connection. The two end hosts are 10 msec apart (20 msec RTT) connected by a 1 Gbps link. Assume that they are using a packet size of 1000 bytes to transmit the file. Also assume for simplicity that ACK packets are extremely small and can be ignored.
   - At least how big would the window size (in packets) have to be for the channel utilization to be greater than 80%?
   - Assuming infinite initial threshold, no losses and competing traffic, approximately how long (in seconds) would it take for the normal slow start mechanism to achieve 80% utilization?

#### Assignment 3 (CSC340 – Computer Networks, BCS-6AB | CLO3)
1. A company is granted the site address `181.56.0.0`. The company needs 956 subnets. How many subnets will be created and how many addresses will be in each subnet?
2. Consider a subnet with prefix `128.119.40.128/26`. Give an example of one IP address (of form `xxx.xxx.xxx.xxx`) that can be assigned to this network. Suppose an ISP owns the block of addresses of the form `128.119.40.64/26`. Suppose it wants to create four subnets from this block, with each block having the same number of IP addresses. What are the prefixes (of form `a.b.c.d/x`) for the four subnets?
3. Consider the following network *(diagram in original)*. With the indicated link costs, use Dijkstra's shortest-path algorithm to compute the shortest path from $x$ to all network nodes. Show how the algorithm works.
4. Consider the network shown below *(diagram in original)*, and assume that each node initially knows the costs to each of its neighbors. Consider the distance-vector algorithm and show the distance table entries at node $z$.

#### Assignment 4 (CSC340 – Computer Networks, BCS-6A | CLO3 & CLO4)
1. Consider the network shown in Figure *(diagram in original)*. Suppose AS3 and AS2 are running OSPF for their intra-AS routing protocol. Suppose AS1 and AS4 are running RIP for their intra-AS routing protocol. Suppose eBGP and iBGP are used for the inter-AS routing protocol. Initially suppose there is no physical link between AS2 and AS4.
   - (a) Router 3c learns about prefix $x$ from which routing protocol: OSPF, RIP, eBGP, or iBGP?
   - (b) Router 3a learns about $x$ from which routing protocol?
   - (c) Router 1c learns about $x$ from which routing protocol?
   - (d) Router 1d learns about $x$ from which routing protocol?
2. A network using CSMA/CD has a bandwidth of 10 Mbps. If the maximum propagation time (including the delays in the devices and ignoring the time needed to send a jamming signal) is 25.6 µs, what is the minimum size of the frame?
3. Answer the following questions:
   - **3.1** Let's suppose you want to share a file confidentially with your friend via a symmetric key cryptosystem. How can a Public Key cryptosystem be used to securely transmit the key along with determining the integrity of the file?
   - **3.2** In what way does a hash provide a better message integrity check than a checksum (such as the Internet checksum)?
   - **3.3** It is claimed that without Authentication, Message Integrity becomes useless and vice versa. Do you agree with it? Why / why not?
   - **3.4** To enable secure communication, the website presents a certificate mentioning its public key. Is it secure enough? Why / why not?
   - **3.5** What does "triangle routing" mean in mobile and wireless networks?
   - **3.6** Suppose the IEEE 802.11 RTS and CTS frames were as long as the standard DATA and ACK frames. Would there be any advantage to using the CTS and RTS frames? Why or why not?
   - **3.7** As a mobile node gets farther and farther away from a base station, what are two actions that a base station could take to ensure that the loss probability of a transmitted frame does not increase?
   - **3.8** Differentiate between:
     - (a) Path loss vs. Multipath propagation
     - (b) Active vs. passive scanning
     - (c) Visited vs. home networks

### Lab Assignments

#### Lab Assignment 1 — DNS (CSC340, Wireshark Lab)
- **Part 1: Know Your Setup**
  1. Determine your host's IPv4 Address, Default Gateway, and DNS Server Address.
- **Part 2: nslookup Basics, No Wireshark**
  1. `nslookup www.comsats.edu.pk`: what IP address(es) are returned?
  2. `nslookup -type=NS comsats.edu.pk`: list the name servers returned.
  3. `nslookup -type=MX gmail.com`: list the mail servers returned.
  4. `nslookup www.google.com 8.8.8.8`: which server answered? Is the answer marked "Non-authoritative"? Why do you think so?
- **Part 3: Capturing DNS from Web Browsing**
  - **Q1 (Transport Protocol & Ports):** Does DNS use TCP or UDP? What are the source and destination ports of the query?
  - **Q2 (Destination IP of the Query):** To which IP address was the query sent? Does it match the DNS server from Part 1?
  - **Q3 (Query Types & Transaction ID):** Identify the query types observed and compare the Transaction IDs between each DNS query and its corresponding response.
  - **Q4:** In the response, check the flags: is the Response bit set? Is Recursion available? What does it mean?
  - **Q5:** How many answers does the response contain? For each answer, write the name, type, TTL, and IP address.
  - **Q6:** Find the Time field (`dns.time`) in the response. How long did the DNS lookup take?
  - **Q7:** Remove the `dns` filter and use `tcp.flags.syn == 1 && tcp.flags.ack == 0`. Does the destination IP of the first SYN packet match one of the IP addresses from the DNS response? Explain why this happens.
- **Part 4: Capturing nslookup Traffic**
  - **Q1:** `nslookup` first sends an extra query before your actual query (a reverse lookup for your DNS server's name). What is the Type of that first query?
  - **Q2:** For `www.cisco.com`: what is the query type, and how many answers are in the response?
  - **Q3:** For `-type=NS comsats.edu.pk`: what query type do you see? Which name servers are listed in the response? Are their IP addresses also given (check the Additional records section)?
  - **Q4:** Does the DNS query message itself contain any answers? Why or why not?
- **Part 5: DNS Caching**
  - **Q1:** Did your computer send a new DNS query for Site X this time? Explain what happened and why.
  - **Q2:** Now run `ipconfig /flushdns` and visit Site X once more. What changed in the capture?
  - **Q3:** In one or two lines, explain how DNS caching helps improve performance.

#### Lab Assignment 2 — VLSM Addressing & Configuration (CSC-2202 | Total Marks: 10 | CLO-5)
- **Scenario:** Design, implement, and test a VLSM addressing scheme for a customer using the network address `10.1.1.0/24` to meet the following host requirements:
  - LAN 1: 47 hosts
  - LAN 2: 28 hosts
  - LAN 3: 11 hosts
  - LAN 4: 5 hosts
  - WAN (R1–R2): 2 hosts
- **Design Requirements:**
  - Create the addressing design following curriculum guidelines for subnet ordering.
  - Subnets must be contiguous with no unused address space between subnets.
  - Provide the most efficient subnet possible for the point-to-point link between the routers.
  - Document the design in a table (Subnet Description, Number of Hosts Needed, Network Address/CIDR, First Usable Host Address, Broadcast Address).
- **Configuration Requirements:**
  - Assign the first usable IP addresses in the appropriate subnets for the LAN links and the WAN link (or last usable IP address for the WAN link as specified).
  - Assign the second usable IP addresses in the appropriate subnets to the switches; the switch management interface should be reachable from hosts on all of the LANs.
  - Assign the last usable IP addresses in the appropriate subnets to the hosts.
  - Verify IP connectivity and troubleshoot connectivity issues so all hosts and devices are reachable over the network.

#### Lab Assignment 3 — Socket Programming in Java (CSC340 | Total Marks: 15 | CLO-5)
- **Task 1: Multi-user Chat Room** (`ChatServer.java` and `ChatClient.java`)
  - Support multiple concurrent users on the chat server using a main thread `accept()` loop, `ClientHandler` threads, and a `CopyOnWriteArrayList`.
  - Prompt each user for a name before displaying the chat window; server Swing `JTextArea` logs connected messages with user address; client window shows a welcome message from the server.
  - Client GUI includes a message history panel, profile picture, text field, Send button, Setting button (change background color), Image button (choose a file), and Upload button (send image to server, saved as `image.jpg`).
  - Use a receiving thread on the client and a TCP protocol over `DataInputStream`/`DataOutputStream` supporting `name`, `"MSG"`, `"IMG"` (length + bytes), and server-to-client `WELCOME`, `MSG`, or `INFO`.
- **Task 2: Calculator Client/Server** (`CalcServer.java` and `CalcClient.java`)
  - Client starts with server IP address and port, prompts the user for simple arithmetic expressions (e.g., `1 + 2`, `3 * 4`), sends them over TCP to the server, and displays the reply in a loop until Ctrl+C.
  - Multi-threaded server validates input with a regular expression (`number operator number`), handles invalid input and division by zero with error messages instead of crashing, and returns the evaluated result.
- **Task 3: E-mail Server and Client** (`EmailServer.java` and `EmailClient.java`)
  - Server supports two users (`Dave` and `Karen`), each with a mailbox holding at most 10 messages stored in a synchronized `Map<String, List<String>>`.
  - Support `send` (adds `"Sender: message"` to the other user's mailbox if fewer than 10 messages; ignores if full), `read` (sends message count, then each message, then empties the mailbox), and `quit` (closes connection).

#### Lab Assignment 4 — Packet Tracer Skill Integration Challenge (labCN-Fall26)
- **Scenario:** `Central`, ISP cluster, and `Web` server are preconfigured. Create a new IPv4 addressing scheme for 4 subnets using `192.168.0.0/24` (Staff: 100 hosts, Sales: 50 hosts, IT: 25 hosts, Guest to be added later: 25 hosts), complete `R1` security and interface configurations, and configure SVI and basic security on switches `S1`, `S2`, and `S3`.
- **Tasks:**
  1. **IPv4 Addressing:** Subnet `192.168.0.0/24` for Staff (100), Sales (50), IT (25), and Guest (25); document assigned IPv4 addresses in the Addressing Table and record the Guest subnet.
  2. **PC Configurations:** Configure IPv4 address, subnet mask, and default gateway on Staff, Sales, and IT PCs; assign IPv6 unicast, link-local addresses, and default gateways per the Addressing Table.
  3. **R1 Configurations:** Set device name; disable DNS lookup; set `CUIenpa55` as encrypted privileged EXEC password and `CUIconpa55` as console password with login enabled; enforce minimum password length of 10 characters; encrypt all plaintext passwords; configure unauthorized-access MOTD banner; configure and enable Gigabit Ethernet interfaces with IPv4 and IPv6 addresses; configure SSH (domain `CUI-lab.com`, 1024-bit RSA key, VTY SSH access with local authentication, user `Admin1` privilege 15 with encrypted password `Admin1pa55`); set 5-minute inactivity timeout on console and VTY lines; configure login blocking for 3 minutes after 4 failed attempts within 2 minutes.
  4. **Switch Configuration (`S1`, `S2`, `S3`):** Set device name; configure SVI interface IPv4 address/subnet mask and default gateway; disable DNS lookup; set `CUIenpa55` (encrypted privileged EXEC) and `CUIconpa55` (console + login); set 5-minute inactivity timeout on console and VTY lines; encrypt all plaintext passwords.
  5. **Connectivity Requirements:** Browse `www.cui.pka` and `www.cui6.pka` from Staff, Sales, and IT PCs; verify all PCs can ping all other devices.

### Final / Terminal Past Papers (2024–2026)

- **Theory Final / Terminal Past Papers:** None found in folder.
- **Lab Terminal Exam — CN Lab Fall 2026 (`Lab\Lab final\Terminal labCN fall26.pdf`):**
  - **Part 1: Initialize, Reload and Configure Basic Device Settings**
    - Erase startup configurations and VLANs from routers (`R1`, `R2`) and switches (`S1`, `S2`) and reload.
    - Configure `R1` and `R2`: disable DNS lookup; set hostname (`R1`/`R2`), domain name `ccna-lab.com`; set encrypted privileged EXEC password (`enyourname`) and console password (`conyourname`); set minimum password length 10 characters; create local admin user (`admin` / `admin1pass`); configure VTY lines for local database login and SSH-only access; encrypt plaintext passwords; configure MOTD banner; configure and activate `G0/0/1`, `G0/0/0` (description + IPv4), and `Lo0` (IPv4) per Addressing Table; generate 1024-bit RSA key.
    - Configure `S1` and `S2`: disable DNS lookup; set hostname (`S1`/`S2`), domain name `lab.com`; set encrypted privileged EXEC (`enyourname`) and console (`conyourname`) passwords; shut down all unused interfaces; create local admin user (`admin` / `admin1pass`); set VTY lines to local login and SSH-only; encrypt plaintext passwords; configure MOTD banner; generate 1024-bit RSA key; configure VLAN 1 SVI IPv4 address and default gateway.
  - **Part 2: Configure Single-Area OSPFv2**
    - On `R1` and `R2`: configure OSPF process ID `1`; set router IDs (`0.0.0.1` for `R1`, `0.0.0.2` for `R2`); configure network statements with matching wildcard masks for locally attached networks (excluding `R2` `Lo0` from the OSPF process).
  - **Part 3: Optimize Single-Area OSPFv2**
    - On `R1`: configure passive interfaces for all interfaces not directly connected to an OSPF neighbor; set reference bandwidth to 1 Gigabit; configure `Lo0` as a point-to-point OSPF network to report its configured mask; set hello timer to 30 seconds.
    - On `R2`: configure passive interfaces for non-neighbor interfaces; set reference bandwidth to 1 Gigabit; configure a static default route with `Lo0` as exit interface and advertise default information into OSPF; set hello timer to 30 seconds; set OSPF priority to `50` to favor `R2` in DR/BDR election.
  - **Part 4: Configure Access Control, NAT, and Perform Configuration Backup**
    - Configure `PC-A` (`192.168.1.50/24`, GW `192.168.1.1`) and `PC-B` (`10.67.1.50/24`, GW `10.67.1.1`) and test Ping, HTTPS (`https://209.165.201.1`), and SSH (`209.165.201.1`).
    - Create and apply named ACL `R2-SECURITY` on `R2` to: allow HTTP/HTTPS to `209.165.201.1` only from `10.0.0.0/8`, deny SSH to `209.165.201.1`, permit all other traffic, and filter traffic originating from `R1`; verify with post-ACL tests.
    - Configure NAT/PAT on `R1`: remove `192.168.1.0/24` from OSPF; create an ACL matching `192.168.1.0`; configure PAT between the ACL and outside interface `G0/0/0`; mark inside/outside NAT interfaces.
    - Back up the running configuration of all devices to the TFTP server on `PC-B`.

---

## 3. Introduction to Computer Vision (ICV)

### Theory Assignments

#### Assignment 1 – SP 2026 (Stereo Vision & Depth Estimation)
*Source: `Theory\Computer Vision\Computer Vision\Assignments\Theory Assignments\Assignment 1 SP26 -.docx` (16-March-2026, Max Marks: 20, CLO-1)*
- **Scenario:** A robotics company is designing an autonomous delivery robot that navigates sidewalks and avoids obstacles using two front-mounted cameras (a stereo vision system) to estimate the distance of objects such as pedestrians, walls, bicycles, and street poles.
- **Task 1:** Draw a detailed diagram that explains how stereo vision allows the robot to estimate the distance of objects.
- **Task 2:** Given the following 3×3 blocks:
  - Left Image Block: `[[12, 15, 14], [10, 11, 13], [14, 16, 15]]`
  - Candidate 1 from Right Image: `[[11, 14, 13], [9, 10, 12], [13, 15, 14]]`
  - Candidate 2 from Right Image: `[[12, 15, 14], [10, 11, 13], [14, 16, 15]]`
  1. Compute **SAD (Sum of Absolute Differences)** for both candidates.
  2. Identify the best match.
  3. If the pixel position in the left image is **120** and the best match in the right image is **108**, compute the **disparity**.
- **Task 3:** Compute the distance of the object from the robot if the stereo camera system has focal length = 8 mm and baseline distance = 100 mm. *(Additional points for deriving the "formula for distance calculation" using the diagram in Task 1.)*

#### Assignment 03 (Vision Transformers on CIFAR-10)
*Source: `Theory\Assignment\3\Question.txt` (also in `Lab\Lab Assignment\04\MISC\theory assignment 3\Question.txt`)*
- **Problem Statement:** Develop an image classification system using a Vision Transformer (ViT) architecture on the CIFAR-10 dataset (subset of ~5,000 training images and 1,000 testing images) in Google Colab.
- **Task 1 – Understanding Visual Representation (2 Marks):** Explain image patch extraction and patch embeddings, positional encoding and its importance, and the self-attention mechanism and how it captures relationships between image patches. Include a simple architectural diagram illustrating the flow of an image through a Vision Transformer.
- **Task 2 – Implementation (3 Marks):** Implement a ViT-based image classification model using Python and PyTorch or TensorFlow in Google Colab (dataset loading/preprocessing, image patching and embedding, ViT model configuration, training and validation, and classification of test images; may use a lightweight pretrained model like DeiT-Tiny or a small ViT from scratch).
- **Task 3 – Experimental Evaluation (2 Marks):** Evaluate the trained model using classification accuracy, confusion matrix, and precision, recall, and F1-score. Present results using appropriate graphs or visualizations.
- **Task 4 – Critical Analysis and Interpretation (3 Marks):**
  1. How does self-attention help Vision Transformers capture relationships between different image regions?
  2. What are the limitations of Vision Transformers when trained on small datasets?
  3. How could a probabilistic graphical model, such as a Bayesian Network or Conditional Random Field (CRF), complement a neural network in visual pattern recognition? Support answers with observations from your experiment.

#### Assignment 3 – SP 2026 (Deep Learning for Medical Image Analysis)
*Source: `Theory\Computer Vision\Computer Vision\Assignments\Theory Assignments\Assignment 3 SP26.docx` (3-May-2026, Max Marks: 10, CLO-3)*
- **Scenario:** A healthcare startup is developing an AI system to analyze medical images (e.g., chest X-rays or skin lesion images) to classify diseases, segment affected regions, and improve diagnosis accuracy.
- **Task 1:**
  1. Explain how a Neural Network (NN) processes an image for classification.
  2. Why are simple fully connected networks not suitable for image data?
  3. Suggest a small NN architecture for classifying low-resolution images.
- **Task 2:**
  1. Explain the role of convolution layers, pooling layers, and activation functions.
  2. How does CNN preserve spatial information compared to NN?
  3. Design a simple CNN architecture for image classification (you may draw a diagram).
- **Task 3:**
  1. Compare shallow CNN vs deep CNN.
  2. Explain why deeper networks perform better in visual tasks.
  3. Suggest a suitable CNN architecture for medical image classification and justify your choice.
- **Task 4:**
  1. What is U-Net, and why is it widely used for medical image segmentation?
  2. Explain the role of encoder, decoder, and skip connections.
  3. Draw a simple U-Net architecture.
  4. How would U-Net help in identifying diseased regions?
- **Task 5:**
  1. What is a Vision Transformer (ViT)?
  2. How does it differ from CNN in processing images?
  3. What are the advantages of transformers in capturing global features?
  4. In which situations would you prefer a transformer over CNN?
- **Task 6:** You are asked to build a system for disease classification and region segmentation:
  1. Which model would you choose for classification and for segmentation?
  2. Justify your choice using concepts learned.
  3. Can multiple models be combined? If yes, how?
- **Task 7:** Discuss at least two challenges (limited data, noise in images, class imbalance) and suggest solutions using neural network techniques.
- **Task 8:** Suggest how probabilistic reasoning (uncertainty estimation, confidence scores) can improve the reliability of predictions.

#### Assignment 04 (Representation Learning, VAE & CVAE on MNIST)
*Source: `Theory\Assignment\4\question.txt` (Total: 10 Marks)*
- **Question 1 – Conceptual and Analytical Understanding (3 Marks):**
  - **a. Representation Learning (1 Mark):** What is representation learning in computer vision? Explain how a learned feature representation differs from manually designed features. Give one practical example.
  - **b. Perceptual Grouping (1 Mark):** Explain how the Gestalt principles of similarity and proximity help a computer vision system identify meaningful visual structures. Provide a practical example.
  - **c. Generative Models (1 Mark):** Differentiate between discriminative and generative models. Explain why a generative model can learn the underlying data distribution and generate new images.
- **Question 2 – Mathematical and Analytical Understanding (2 Marks):**
  - **a.** Explain the roles of the encoder, latent space, and decoder in a VAE. (1 Mark)
  - **b.** A VAE uses the loss function $L = L_{\text{reconstruction}} + \beta D_{KL}$. If the reconstruction loss is 45 and the KL-divergence loss is 10, calculate the total loss when $\beta = 0.5$. Explain what may happen to the reconstruction quality and latent representation if $\beta$ is increased substantially. (1 Mark)
- **Question 3 – Practical Programming and Experimental Analysis (5 Marks):** *Image Generation and Representation Learning Using a Conditional Variational Autoencoder (CVAE) on MNIST (28×28 grayscale digits 0–9) in PyTorch / Google Colab.*
  - **a. Data Preparation (0.5 Mark):** Load MNIST, normalize images, and display at least 10 sample images with their corresponding labels.
  - **b. Model Implementation (1.5 Marks):** Implement a CVAE with an encoder, a latent space characterized by mean and variance, a reparameterization mechanism, a decoder conditioned on digit labels, and reconstruction + KL-divergence loss.
  - **c. Training and Image Generation (1 Mark):** Train the model on MNIST, generate at least 10 new images by providing different digit labels, and display them in a grid indicating target labels.
  - **d. Experimental Analysis (1 Mark):** Investigate how changing the latent dimension (e.g., 2 versus 10) affects the learned representation and generated images, with visual evidence.
  - **e. Critical Discussion (1 Mark):** How does conditioning help a CVAE generate a particular digit? What limitations did you observe in the generated images? How could learned representations contribute to other computer vision tasks, such as visual recognition or motion estimation?

#### Assignment 4 – SP 2026 (Generative Models & Representation Learning)
*Source: `Theory\Computer Vision\Computer Vision\Assignments\Assignment 4 SP26.docx` (15-May-2026, Max Marks: 10, CLO-4)*
- **Scenario:** A digital media company wants to develop an AI-based system that can generate realistic human faces and artworks, organize visual patterns automatically, create image variations based on user input, and learn meaningful representations from complex image data.
- **Task 1:**
  1. What is representation learning?
  2. Why is representation learning important for visual data analysis?
  3. Explain how deep learning models automatically learn useful image features instead of using handcrafted features.
- **Task 2:**
  1. Explain the concept of perceptual grouping in images.
  2. How does the human visual system group similar visual patterns?
  3. Discuss how perceptual grouping can help AI systems understand scenes or objects.
- **Task 3:**
  1. What are generative models?
  2. Differentiate between discriminative models and generative models.
  3. Explain how generative models learn the distribution of image data.
  4. Give two real-world applications of generative image models.
- **Task 4:**
  1. Explain how representation learning improves generative models.
  2. Discuss the role of latent space in generative modeling.
  3. How can learned representations help generate realistic images?
- **Task 5:**
  1. What is a conditional generative model?
  2. How is it different from a normal generative model?
  3. Explain one scenario where conditional image generation is useful (e.g., text-to-image generation, image colorization, medical image enhancement).
- **Task 6:** Suppose a hospital wants to generate synthetic medical images to increase training data for disease detection systems:
  1. Which generative model would you recommend and why?
  2. What are the benefits of generating synthetic medical data?
  3. Discuss possible risks or ethical concerns of AI-generated medical images.
- **Task 7:** Research modern generative models—GAN, Variational Autoencoder (VAE), and Diffusion Model—and explain for each: how it works, one major advantage, and one limitation.
- **Task 8:** Draw a simple diagram showing image generation using a generative model, and briefly explain each stage.

### Lab Assignments

#### Lab Assignment 03 – Motion Analysis (SSD & Lucas-Kanade Optical Flow)
*Source: `Lab\Lab Assignment\03\MISC\LabAssignment03_Question.txt`*
- **Task 1:** You are designing a drone-based surveillance system. Use SSD to estimate motion in aerial footage and identify areas with the most activity.
- **Task 2:** Implement Lucas-Kanade Optical Flow to track the movement of a vehicle in a traffic video and visualize the trajectory.
- **Task 3:** Compare SSD and Optical Flow on the same frame pair. Write a short analysis discussing accuracy, smoothness, and computational cost.
- **Task 4:** Using webcam input, apply real-time Lucas-Kanade optical flow to detect and display user motion.
- **Task 5:** In a medical imaging scenario (e.g., ultrasound heart images), estimate tissue motion using SSD or Lucas-Kanade and suggest which method is more reliable and why.

#### Lab Assignment 04 – Vision Transformers (ViT) on CIFAR-10
*Source: `Lab\Lab Assignment\04\MISC\questions.txt` (Implementation of Theory Assignment 03, with viva)*
- **Problem:** Develop an image classification system using a Vision Transformer (ViT) architecture on the CIFAR-10 dataset (subset of ~5,000 training images and 1,000 testing images) in Google Colab.
- **Task 1 (2 Marks):** Explain image patch extraction and patch embeddings, positional encoding and its importance, and the self-attention mechanism and how it captures relationships between image patches. Include a simple architectural diagram illustrating the flow of an image through a ViT.
- **Task 2 (3 Marks):** Implement a ViT-based image classification model using Python and PyTorch or TensorFlow in Google Colab (dataset loading/preprocessing, image patching and embedding, ViT model configuration, training and validation, and classification of test images; may use DeiT-Tiny or a small ViT architecture).
- **Task 3 (2 Marks):** Evaluate the trained model using classification accuracy, confusion matrix, and precision, recall, and F1-score, presenting results with appropriate graphs or visualizations.
- **Task 4 (3 Marks):** Answer: (1) How does self-attention help ViTs capture relationships between different image regions? (2) What are the limitations of Vision Transformers when trained on small datasets? (3) How could a probabilistic graphical model (Bayesian Network or CRF) complement a neural network in visual pattern recognition? Support with observations from your experiment.

### Final / Terminal Past Papers (2024–2026)

#### Final Term Examination – Fall 2025 (December 2025)
*Source: `Theory\Computer Vision\Computer Vision\computer vision final.pdf` (identical to `past papers\WhatsApp Image 2026-04-15 at 21.50.05.jpeg` and `21.50.03.jpeg`)*
*Course: Computer Visions | Instructor: Dr. Tahir Mustafa Madni | Marks: 50 | Time: 180 minutes | Dated: Dec 2025*

- **Q# 01 (CLO 1 – 10 Marks):** Answer the following:
  - **a)** In a digital image, the intensity of a pixel is represented using 8 bits. i) Calculate the total number of possible intensity levels in the image. ii) If an image has a resolution of 640 × 480 pixels, compute the total number of pixels. iii) Explain briefly how increasing the number of intensity levels improves visual quality in computer vision applications such as medical imaging or object recognition.
  - **b)** Explain how image filtering and image warping differ in computer vision. Use the expressions $g(x) = h(f(x))$ and $g(x) = f(h(x))$ to support your explanation, where $f(x)$ is original image intensity at pixel location $x$, $g(x)$ is output image, $h(\cdot)$ is transformation function, and $x$ is spatial coordinates (pixel location).
  - **c)** Explain the differences between Gaussian and average filters in terms of: kernel weighting, edge preservation, and noise reduction.
  - **d)** Why is rectification important in stereo vision?
  - **e)** If a point shifts from (10, 20) to (13, 22) in two frames over 0.1 seconds, compute the 2D velocity (along x axis and y axis).

- **Q# 02 (CLO 2 – 10 Marks):**
  - **a)** In an encoder-decoder-based approach for semantic segmentation, describe the process of applying downsampling and upsampling for a given 4×4 scenario (`[[2, 3, 10, 8], [6, 7, 0, 3], [8, 5, 0, 1], [3, 1, 9, 4]]` → downsampled 2×2 → upsampled 4×4). *(4 marks)*
  - **b)** In stereo matching algorithm (with reference stereo triangulation diagram), clearly elaborate how we can compute depth from disparity ($\text{disparity} = \text{baseline} \cdot f / z$). Given two cameras with a baseline of 20 cm, focal length $f = 600$ pixels, and disparity 30 pixels, compute the depth in meters. *(3 marks)*
  - **c)** In the given scenario (10 noisy observations around ground truth curve $\sin(2\pi x)$ on $x \in [0, 1]$), explain how you can interpolate 1D data using polynomial curve fitting. *(3 marks)*

- **Q# 03 (CLO 3 – 5 Marks):** Provide a step-by-step explanation of your calculations for a simple CNN model with the following architecture:
  - Input layer: $128 \times 128 \times 3$ (image size and channels)
  - Convolutional layer: 8 filters, $3 \times 3$ kernel, stride 1, padding 1
  - Max-pooling layer: $2 \times 2$ pooling window, stride 2
  - Fully connected layer: 256 neurons
  - **a)** Calculate total number of trainable parameters in the model. *(2.5 marks)*
  - **b)** Calculate the output volume size after each layer. *(2.5 marks)*

- **Q# 04 (5 Marks):** Compute for the following 6×6 input image `[[3,0,1,2,7,4], [1,5,8,9,3,1], [2,7,2,5,1,3], [0,1,3,1,7,8], [4,2,1,6,2,8], [2,4,5,2,3,9]]` and 3×3 filter `[[1,0,-1], [1,0,-1], [1,0,-1]]`:
  - **a)** Step 1: Compute the convolution of the 6×6 image with the 3×3 filter. *(1.5 marks)*
  - **b)** Step 2: Apply max pooling with 2×2 filters with stride of 2. *(1.5 marks)*
  - **c)** Step 3: Apply 2×2 transposed convolution (using conv kernel `[[3,1], [1,5]]`), with stride of 1 and a pad of 0 for upsampling. *(2 marks)*

- **Q# 05 (5 Marks):** You are designing a vision-based deep learning system using Transformers to model complex visual patterns. Apply your understanding of attention mechanisms and explain where and why you would use the following in computer vision tasks: **a)** Self-Attention, **b)** Cross-Attention, and **c)** Masked Attention.

- **Q# 06 (CLO 4 – 5 Marks):** Two images $I_1(x, y) = \begin{bmatrix} 3 & 5 \\ 2 & 7 \end{bmatrix}$ and $I_2(x, y) = \begin{bmatrix} 4 & 6 \\ 3 & 8 \end{bmatrix}$ are given. Use the sum of squared difference (SSD) formula $SSD(dx, dy) = \sum_{x,y} (I_1(x,y) - I_2(x+dx, y+dy))^2$ to analyse the motion:
  - **a)** Calculate SSD between $I_1$ and $I_2$ for the translational alignment at $(dx, dy) = (0, 0)$. *(1.5 marks)*
  - **b)** Compute SSD for the shift of $(dx, dy) = (1, 0)$ (1 pixel right shift in x-direction & zero padding, i.e., $I_2 = \begin{bmatrix} 6 & 0 \\ 8 & 0 \end{bmatrix}$). *(1.5 marks)*
  - **c)** Which alignment gives the lowest SSD value? *(2 marks)*

- **Q# 07 (5 Marks):** Given the following values at a certain pixel in two consecutive video frames, use the optical flow constraint equation $I_x u + I_y v + I_t = 0$, with $I_x = 4$, $I_y = 3$, $I_t = -10$:
  - **a)** If $u = 1$, compute the value of $v$. *(1.5 marks)*
  - **b)** If $v = 2$, compute the value of $u$. *(1.5 marks)*
  - **c)** Check if motion vector $u = 1$ and $v = 2$ satisfy the optical flow constraint or not. *(2 marks)*

- **Q# 08 (5 Marks):**
  - **a)** Explain the concept of generative modelling in computer vision and describe how it differs from discriminative modelling. *(1.5 marks)*
  - **b)** Discuss at least three major generative model families, such as: I. Variational Autoencoders (VAEs), II. Generative Adversarial Networks (GANs), III. Diffusion Models, IV. Normalizing Flows. *(1.5 marks)*
  - **c)** For each model family, analyze: I. Core architecture and mathematical foundations, II. Strengths and limitations, III. Example applications in computer vision (e.g., image synthesis, denoising, segmentation, anomaly detection, image-to-image translation). *(2 marks)*

---

## 4. Linear Algebra (LA)

### Assignments

#### Assignment #1 (`LA assignment 1.pdf` — Fall 2026)

1. Define the following terms and give one suitable example of each:
   (i) Matrix  
   (ii) Square matrix  
   (iii) Diagonal matrix  
   (iv) Augmented matrix  
   (v) Permutation matrix
2. Determine whether each matrix is in Row Echelon Form (REF). Justify your answer.
   $$A = \begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 0 & 0 & 2 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \\ 0 & 2 & 3 \end{bmatrix}$$
3. Reduce the following matrix completely to Reduced Row Echelon Form (RREF). Show all elementary row operations.
   $$A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 4 & 1 \\ -1 & -2 & 2 \end{bmatrix}$$
   Identify the pivot positions in the final matrix.
4. Consider
   $$x + y + z = 4,$$
   $$2x + 2y + 2z = 8,$$
   $$x - y + z = 2.$$
   Reduce the augmented matrix to RREF. Determine the basic and free variables and express the solution parametrically.
5. Why must all zero rows appear at the bottom of a matrix in Row Echelon Form?
6. A system reduces to
   $$\left[\begin{array}{ccc|c} 1 & 0 & 2 & 4 \\ 0 & 1 & -3 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right].$$
   Identify the basic variables and free variables. Does the system have a unique solution or infinitely many solutions?
7. Construct a $3 \times 4$ augmented matrix in RREF that represents a system with infinitely many solutions and exactly one free variable.
8. Explain why a system of linear equations can have one solution, infinitely many solutions, or no solution, but cannot have exactly two or exactly five solutions.

#### Assignment #2 (`Assignment#2(LA)-6AB.pdf` — Fall 2026)

1. Consider the matrix equation $Ax = b$, where
   $$A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 5 & 1 \\ 1 & 3 & 2 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 2 \\ 7 \\ 5 \end{bmatrix}.$$
   (i) Solve the matrix equation using Gaussian elimination.  
   (ii) Use the rank of $A$ and the augmented matrix $[A|b]$ to justify whether the system has a unique solution, infinitely many solutions, or no solution.
2. Consider the vectors
   $$V_1 = \begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}, \quad V_2 = \begin{bmatrix} 2 \\ 1 \\ 3 \end{bmatrix}, \quad V_3 = \begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix}.$$
   (i) Determine whether the vectors are linearly independent using the homogeneous equation $c_1V_1 + c_2V_2 + c_3V_3 = 0$.  
   (ii) Justify your conclusion using the determinant or rank of the corresponding matrix.
3. Consider the vectors
   $$V_1 = \begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}, \quad V_2 = \begin{bmatrix} 2 \\ 1 \\ 3 \end{bmatrix}, \quad V_3 = \begin{bmatrix} 3 \\ 3 \\ h \end{bmatrix}.$$
   (i) Find the value of $h$ for which the vectors are linearly dependent.  
   (ii) For that value of $h$, express one vector as a linear combination of the other two to verify the dependence.
4. Let $T: \mathbb{R}^2 \to \mathbb{R}^2$ be defined by
   $$T(x, y) = (2x - y, x + 3y).$$
   (i) Find the standard matrix $A$ representing $T$ using the standard basis vectors.  
   (ii) Compute $T(2, -1)$ using matrix multiplication.  
   (iii) Prove that $T$ is a linear transformation by verifying both additivity and scalar multiplication.
5. Consider the coefficient matrix
   $$A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 4 & -2 \\ 1 & 1 & 1 \end{bmatrix}$$
   and the vector
   $$\mathbf{b} = \begin{bmatrix} 3 \\ 6 \\ 2 \end{bmatrix}.$$
   (i) Solve the homogeneous system $Ax = 0$ using Gaussian elimination. Determine whether it has non-trivial solutions and justify your answer.  
   (ii) Solve the non-homogeneous system $Ax = b$. Use the ranks of $A$ and $[A|b]$ to justify the nature of its solution set.  
   (iii) Verify, using your results, that the difference between any two solutions of the non-homogeneous system is a solution of the corresponding homogeneous system.

#### Assignment #3 (`Assignment 3.docx`)
- *Note:* `Assignment 3.docx` in `D:\University\SEMESTER 6\Linear Algebra` is actually a **Theory of Automata** assignment (`THEORY OF AUTOMATA ASSIGNMENT :03 (CLO-3)`), not Linear Algebra. No Linear Algebra Assignment #3 was found in the folder.

#### Assignment #4 (`Assignment#04(LA).pdf` — Fall 2026)

1. Determine whether $\lambda = 4$ is an eigenvalue. If it is, find a corresponding eigenvector. [§5.1, Ex. 7, p. 273]
   $$A = \begin{bmatrix} 3 & 0 & -1 \\ 2 & 3 & 1 \\ -3 & 4 & 5 \end{bmatrix}$$
2. Find a basis for each eigenspace for $\lambda = 1$ and $\lambda = 5$. [§5.1, Ex. 9, p. 274]
   $$A = \begin{bmatrix} 5 & 0 \\ 2 & 1 \end{bmatrix}$$
3. Find bases for the eigenspaces corresponding to $\lambda = 1, 2$ and $3$. [§5.1, Ex. 13, p. 274]
   $$A = \begin{bmatrix} 4 & 0 & 1 \\ -2 & 1 & 0 \\ -2 & 0 & 1 \end{bmatrix}$$
4. Compute the characteristic polynomial, eigenvalues and a basis for each eigenspace. [§5.2, Ex. 2, p. 281]
   $$A = \begin{bmatrix} 5 & 3 \\ 3 & 5 \end{bmatrix}$$
5. Use the characteristic polynomial to determine all eigenvalues and corresponding eigenspace bases. [§5.2, Ex. 13, p. 282]
   $$A = \begin{bmatrix} 6 & -2 & 0 \\ -2 & 9 & 0 \\ 5 & 8 & 3 \end{bmatrix}$$
6. Find the singular values by computing the eigenvalues of $A^T A$. [§7.4, Ex. 3, p. 425]
   $$A = \begin{bmatrix} 2 & 3 \\ 0 & 2 \end{bmatrix}$$
7. Compute a full singular value decomposition $A = U\Sigma V^T$. Verify the reconstruction and orthogonality of $U$ and $V$. [§7.4, Ex. 5, p. 425]
   $$A = \begin{bmatrix} -2 & 0 \\ 0 & 0 \end{bmatrix}$$
8. Compute a full singular value decomposition $A = U\Sigma V^T$. Verify the reconstruction and orthogonality of $U$ and $V$. [§7.4, Ex. 8, p. 425]
   $$A = \begin{bmatrix} 4 & 6 \\ 0 & 4 \end{bmatrix}$$
9. Compute a full singular value decomposition $A = U\Sigma V^T$. Verify the reconstruction and orthogonality of $U$ and $V$. [§7.4, Ex. 9, p. 425]
   $$A = \begin{bmatrix} 3 & -3 \\ 0 & 0 \\ 1 & 1 \end{bmatrix}$$
10. Compute a full singular value decomposition $A = U\Sigma V^T$. Verify the reconstruction and orthogonality of $U$ and $V$. [§7.4, Ex. 12, p. 425]
    $$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \\ -1 & 1 \end{bmatrix}$$
11. Test whether $A$ is orthogonal using $A^T A$. If it is, determine its inverse. [§7.1, Ex. 9, p. 401]
    $$A = \begin{bmatrix} -4/5 & 3/5 \\ 3/5 & 4/5 \end{bmatrix}$$
12. Test whether $A$ is orthogonal using $A^T A$. If it is, determine its inverse. [§7.1, Ex. 10, p. 401]
    $$A = \begin{bmatrix} 1/3 & 2/3 & 2/3 \\ 2/3 & 1/3 & -2/3 \\ 2/3 & -2/3 & 1/3 \end{bmatrix}$$
13. Test whether $A$ is orthogonal using $A^T A$. If it is, determine its inverse. [§7.1, Ex. 11, p. 401]
    $$A = \begin{bmatrix} 2/3 & 2/3 & 1/3 \\ 0 & 1/3 & -2/3 \\ 5/3 & -4/3 & -2/3 \end{bmatrix}$$

### Final / Terminal Past Papers (2024–2026)

None found in folder.

---

## 5. Mobile Application Development (MAD)

### Theory Assignments

#### Theory Assignment 1 (`Theory/Assignment/1/CSC303_Theory_Assignment.docx`)
- **Question 1: Flutter Architecture and Core Principles [3 Marks]**
  - **(a) [1.5 marks]** Define the widget tree, the element tree and the render tree in your own words. Write one or two sentences for each, explaining what each tree is responsible for.
  - **(b) [1.5 marks]** The lecture states that Flutter follows the principle of "composition over inheritance". Explain what this means, using a profile card made of a `Container`, a `Column`, `Text` and an `Icon` as your example. Do not describe it by creating a subclass of a parent card; explain how the simple widgets are combined instead.
- **Question 2: Stateless and Stateful Widgets (Code-Based) [3 Marks]**
  Given the following `LikeButton` widget code:
  ```dart
  class LikeButton extends StatefulWidget {
    int likes = 0;
    @override
    State<LikeButton> createState() => _LikeButtonState();
  }
  class _LikeButtonState extends State<LikeButton> {
    @override
    Widget build(BuildContext context) {
      return ElevatedButton(
        onPressed: () {
          likes++;
          setState(() {});
        },
        child: Text("Likes: $likes"),
      );
    }
  }
  ```
  - **(a) [1 mark]** Identify two problems in the code above and explain why each one is a problem. Refer to the stateful widget structure taught in the lecture (where the state should be stored and how it should be changed).
  - **(b) [1 mark]** Rewrite the corrected version of the `LikeButton` code, keeping the same behaviour (a button that shows the number of likes and increases it on each press).
  - **(c) [1 mark]** Explain the purpose of the `initState()` method and the `dispose()` method in a `StatefulWidget`. Give one realistic example of a situation in which each method is needed.
- **Question 3: Hot Reload, Hot Restart and the Development Workflow [4 Marks]**
  - **(a) [2 marks]** For each scenario below, state whether Hot Reload or Hot Restart should be used, and give a one-sentence justification (using the difference between state preservation and full re-initialisation):
    1. Changing the background colour of a `Container` on the home screen.
    2. Changing the initial value of a global variable, for example `"int appVersion = 1;"`, that is declared outside any class.
    3. Adding a new `Text` widget to an existing `Column` while a counter on the same screen currently shows 7.
    4. Changing the code in `main()` that decides which user is logged in before `runApp()` is called.
  - **(b) [1 mark]** Explain why a counter that shows the value 7 keeps showing 7 after a Hot Reload, but returns to 0 after a Hot Restart. Refer to what each operation rebuilds.
  - **(c) [1 mark]** Write the steps to (i) create a new Flutter project named `campus_app` from the command line, (ii) navigate into the project folder and run it, and (iii) state the keys you press in the terminal to trigger Hot Reload and Hot Restart while the app is running.

#### Theory Assignment 2 (`Theory/Assignment/2/theory-assign(2)(1).docx`)
- **Part A: Short Answer Questions (4 Marks)**
  - **Q1 [1 mark]:** Explain the roles of Android Studio and the Flutter SDK in constructing a Flutter mobile application front-end. List the steps required to create a new Flutter project and set up an Android Virtual Device.
  - **Q2 [1 mark]:** Differentiate between Hot Reload and Hot Restart. State one situation in which each is the appropriate choice while building the user interface.
  - **Q3 [1 mark]:** Differentiate between a `StatelessWidget` and a `StatefulWidget`. Explain how `setState()` updates the UI, using a favourite button as an example.
  - **Q4 [1 mark]:** Describe how `Container`, `Card`, `Row` and `Column` widgets can be combined to construct an attractive product tile for a mobile application. Mention the padding, decoration and alignment properties you would use.
- **Part B: Technical Construction Task (6 Marks)**
  - **Q5 [6 marks]:** Using the latest Flutter technologies, construct a front-end screen named Profile Card that satisfies the following requirements:
    - (1 mark) Create a new Flutter project named `profile_card_app` and use `MaterialApp` with `ThemeData(useMaterial3: true)`, with a `Scaffold` and an `AppBar`.
    - (2 marks) Build a `Card` widget that contains an `Image` widget (loaded from the `assets` folder), a `Text` widget and an `Icon` widget, arranged with `Column` and `Row`.
    - (1 mark) Wrap the content in a `Container` with padding and a `BoxDecoration` that defines a background colour and `borderRadius`.
    - (1 mark) Declare a custom font in `pubspec.yaml` and apply it to the name text using `TextStyle(fontFamily: ...)`.
    - (1 mark) Write a paragraph of 80 to 100 words explaining why the design is attractive and which latest Flutter technologies it uses.

#### Theory Assignment 3 (`Theory/Assignment/3/Assignment3(T).docx`)
- **Question 1: SwipeBoard – Gesture-Driven Task Board [10 Marks]**
  Develop a phone app to manage daily tasks on a board with three columns (`To Do`, `In Progress`, `Done`) where every action on a task is performed with a gesture and the board persists across app restarts. Task model fields: `id`, `title`, `description`, `priority` (low / medium / high), `column`, `isStarred`, `dueDate`, and `position`.
  - **(a) Multi-screen navigation and data passing [2 marks]:**
    - (i) Register three named routes: `'/'` (Board), `'/edit'` (Add/Edit Task), and `'/detail'` (Task Detail).
    - (ii) The Edit screen receives an existing task (or nothing for a new task) as a route argument and returns the created or edited task with `Navigator.pop(context, task)`. The Board must use the returned value; do not let the Edit screen change the board directly.
    - (iii) Use a `Hero` animation so that the coloured priority tag of a task flies from the Board to the Detail screen.
    - (iv) Validate the form: the title cannot be empty and the due date cannot be in the past. Show the errors in the form.
  - **(b) Gesture interactions [3 marks]:**
    - (i) Move between columns: wrap each card in `LongPressDraggable` and each column in a `DragTarget`. The target column must change colour while a card hovers over it.
    - (ii) Work-in-progress limit: the `In Progress` column may hold at most 3 tasks. Reject a drop that breaks this rule (`onWillAcceptWithDetails`) and show a `SnackBar` explaining why.
    - (iii) Swipe to delete: wrap each card in `Dismissible`. Swiping left asks for confirmation (`confirmDismiss`) and then deletes the task with an Undo action in a `SnackBar`. Swiping right moves the task straight to `Done`.
    - (iv) Double tap a card to star or un-star it. Tap opens the Detail screen. The Detail screen has an Edit button that opens the Edit screen.
    - (v) Every card must use `Material` + `InkWell` + `Ink` so that the splash and highlight effects are visible.
  - **(c) State management with Provider [2 marks]:**
    - (i) Keep all board data in one `TaskBoardModel extends ChangeNotifier`, provided at the top of the app with `ChangeNotifierProvider`.
    - (ii) All three screens must read the same model (`context.watch` / `context.read`). Do not use `setState` for task data (only for purely visual state such as hover colour).
    - (iii) Expose methods such as `addTask`, `updateTask`, `moveTask`, `deleteTask`, `undoDelete` and `toggleStar`. Widgets must not change the task list directly.
  - **(d) Persistent storage [2 marks]:**
    - (i) Write `toJson()` and `fromJson()` for the `Task` class and save the whole board as a JSON string with `shared_preferences`.
    - (ii) Save after every change and restore on start-up, keeping each task's column, order, star and due date.
    - (iii) A deleted task must stay recoverable with Undo. If the app is closed while the Undo `SnackBar` is still showing, the task must not come back on the next start.
    - (iv) Show a loading indicator while the board is being restored, and handle corrupted or missing data without crashing.
  - **(e) Overdue badge with Stack and Positioned [1 mark]:**
    - (i) Show a bell icon in the `AppBar` with a red badge (`Stack` + `Positioned`) that counts the overdue tasks that are not in `Done`.
    - (ii) Tapping the bell shows only overdue tasks; tapping again shows all tasks. The badge disappears when the count is 0.
- **Question 2: Swipe Reflex – Gesture Game with a Cloud Leaderboard [10 Marks]**
  Develop a reflex game where the screen shows one command at a time (`TAP`, `DOUBLE TAP`, `HOLD`, `SWIPE UP`, `SWIPE DOWN`, `SWIPE LEFT`, or `SWIPE RIGHT`) and the player must perform that gesture on a large play area before time runs out, with scores stored online and a live leaderboard.
  - **(a) Gesture recognition engine [3 marks]:**
    - (i) Detect all seven commands on one play area. Swipes must be classified by your own code in `onPanEnd` from `details.velocity.pixelsPerSecond`: the dominant axis gives the direction, and a swipe slower than 300 px/s is ignored.
    - (ii) Write the classifier as a separate, testable Dart function (e.g. `GestureKind classifySwipe(Offset velocity)`), and include at least four unit tests for it (one per direction) using `flutter_test`.
    - (iii) A correct gesture adds 1 point; a wrong or missing gesture costs one of 3 lives. Show the lives as heart icons and the score in the top-left corner using `Stack` + `Positioned`.
    - (iv) Give instant feedback: the play area flashes green for correct and red for wrong (`InkWell`/`Ink` or an animated colour).
  - **(b) Game logic, timers and app lifecycle [2 marks]:**
    - (i) The game lasts 45 seconds or until all lives are lost. The time allowed per command starts at 2.0 s and decreases by 0.1 s for every 5 points, down to a minimum of 0.8 s.
    - (ii) Use `Timer` / `Timer.periodic` and cancel every timer in `dispose()`. No timer may keep running after the game screen is closed.
    - (iii) Using `WidgetsBindingObserver`, pause the game automatically when the app goes to the background and show a "Resume" overlay when it returns.
  - **(c) Cloud backend: online leaderboard [3 marks]:**
    - (i) Store each finished game in Google Firebase Cloud Firestore in a collection `scores` with fields `playerName`, `score`, `accuracy` (correct / total, as %), `durationSec`, and `createdAt` (`FieldValue.serverTimestamp()`).
    - (ii) The Leaderboard screen shows the top 10 scores ordered by `score` (and by `accuracy` when scores are equal) using a `StreamBuilder`. Handle loading, empty and error states.
    - (iii) Offline support: if saving fails (no internet), add the score to a pending queue stored locally with `shared_preferences`. Retry the queue automatically on the next app start and show a small sync-status icon (synced / pending).
    - (iv) Write and include Firestore security rules so that a client can only create score documents with valid fields (`score >= 0`, name of 3–15 characters) and can never update or delete them.
  - **(d) Navigation and data passing [1 mark]:**
    - (i) Screens: Start -> Game -> Result -> Leaderboard, using named routes. The Result screen receives `score`, `accuracy` and `lives left` as route arguments.
    - (ii) Animate the final score from the Game screen to the Result screen with a `Hero`. "Play again" must start a fresh game without stacking old screens (`pushNamedAndRemoveUntil`).
  - **(e) Player profile and personal best [1 mark]:**
    - (i) Ask for the player name once, save it locally, and pre-fill it on later launches.
    - (ii) Store the personal best locally and show it on the Start screen. Show a "New record!" banner on the Result screen when it is beaten.

#### Theory Assignment 4 (`Theory/Assignment/4/theory-assignment-4.docx`)
Turn the `firebase_demo` app into a complete Student Records app backed by Firebase Realtime Database (under `"students"` with `name`, `rollNo`, `semester`).
- **Task 1: A Student model class**
  - Create `lib/student.dart` with `key`, `name`, `rollNo`, `semester`, `factory Student.fromSnapshot(DataSnapshot s)` (completing `semester` safely with `?? 0`), and `Map<String, dynamic> toMap()`.
- **Task 2: Show the students live**
  - Below the form, add a live list of all students sorted by `rollNo` using `StreamBuilder<DatabaseEvent>` on `database.child('students').orderByChild('rollNo').onValue`.
  - Complete `// TODO 1`: if `students` is empty, show `"No students yet"`.
  - Complete `// TODO 2`: `ListView.builder` with a `ListTile` for each student (`title` = name, `subtitle` = `"Roll No 101 · Semester 4"`).
- **Task 3: Delete with confirmation**
  - Add a delete `IconButton` as the trailing widget of each `ListTile`.
  - Pressing it opens an `AlertDialog`: `"Delete Ali (101)?"` with Cancel and Delete buttons.
  - Only Delete removes the record using `remove()` on `students/<key>`, then shows a `SnackBar` `"Student deleted"`.
- **Task 4: Edit a student on a second screen**
  - Tapping a `ListTile` opens `EditStudentPage` using `Navigator.push` and passes the `Student` object.
  - Pre-fill three `TextField`s with the student's current name, roll number and semester.
  - "Save Changes" checks that no field is empty and that `semester` is between 1 and 8 (otherwise show a `SnackBar` and do not save).
  - Save with `update()` on `students/<key>`, then go back with `Navigator.pop(context)`.
- **Task 5: Search and summary**
  - Add a `TextField` above the list; as the user types, filter the students list inside `StreamBuilder` (case-insensitive) by name without re-reading Firebase.
  - Above the list show one summary line: `Total: 5 students | Average semester: 4.8`, updating automatically when students are added, edited or deleted.
- **Task 6: Short questions**
  1. In Task 4, what would happen to the record if you used `set({'name': newName})` instead of `update()`? Try it on one test student and write what you saw in the console.
  2. We save students with `push()`. What problem could appear if two students are saved at the same moment with the same hand-made key, such as `"student1"`?
  3. Write the Security Rule that allows reading and writing `students` only for signed-in users.
- **Bonus:** Add a "Promote All" button that increases every student's semester by 1 (skipping semester 8), and show a small green `Graduated` label for students in semester 8.

#### Material: Assignment 1 (`Theory/material/Assignment 1(2).docx`)
- **Question 1:** Write a program that takes command line arguments of types string, integer and decimal value. In the case of a string, its length should be displayed; for an integer value, it should be multiplied by 100; and for a decimal value, take its power of 3.
- **Question 2:** Write a Dart program that defines a record type `(String, int)` to store the `name` and `age` of a person. Create three records for different people, access the fields, and print out their details.
- **Question 3:** Working with Lists of Records: Define a record `(String, int, double)` for `name`, `age`, and `grade`. Create a list of at least 5 student records, loop through the list, and print each student's details.
- **Question 4:** Filtering Records: Define a list of student records `(String, int, double)` for `name`, `age`, and `grade`. Filter the list to print only the students with grades greater than 75.
- **Question 5:** Write a Dart program that sorts a list of integers (e.g., `[34, 12, 56, 9, 45]`) in both ascending and descending order, printing the list after each sorting operation.
- **Question 6:** Write a Dart program that takes two sets of integers (e.g., `{1, 2, 3, 4}` and `{3, 4, 5, 6}`), uses `.union()` to find the union of both sets, and prints the result.
- **Question 7:** Write a Dart program that searches for a specific student in a `Map` of student names and grades using `containsKey()`. If the student exists, print their grade; otherwise, print a message saying that the student was not found.
- **Question 8:** Write a Dart program that combines two lists (`List<int> list1 = [1, 2, 3]; List<int> list2 = [4, 5, 6];`) using the spread operator and prints the result.

#### Material: Assignment 2 (`Theory/material/Assignment 2.docx`)
- **Task: Develop a Course Catalog App in Flutter**
  1. **Course List Screen:**
     - Create a screen titled `Course Catalog` displaying `Mathematics`, `Physics`, `Chemistry`, `Biology`, and `Computer Science` using `ListView.builder`.
     - Display each course using a `ListTile` containing a book icon, course name, and subtitle `"Tap to view details"`.
     - Add a text field with label `"Enter Student Name"`.
     - Provide a button labeled `"Select Degree Start Date"` that opens a date picker allowing selection up to the current date, and display the selected date on the screen.
     - Provide a `FloatingActionButton` (`+`) that adds a new course (`New Course 1`, `New Course 2`, etc.) to the list.
  2. **Course Selection and Navigation:**
     - When a user taps a course, check whether the student has entered their name; if empty, show a `SnackBar` with `"Please enter your name"`.
     - Otherwise, navigate to a new screen using `Navigator.push()` and pass the selected course name, student name, and selected degree start date.
  3. **Course Detail Screen:**
     - Create a separate screen titled `Course Detail` displaying the student name, selected course name, degree start date, and welcome message `"Happy Learning!"`.
     - Provide a `Back` button that returns to `Course Catalog` using `Navigator.pop()`.

### Lab Assignments

#### Lab Assignment 1 (`Lab/Assignment/1/CSC303_Lab_Assignment.docx`)
- **Question 1: Campus Records Management (Dart OOP and Collections) [4 Marks]**
  Create console project `q1_campus_records` (`bin/main.dart`):
  - **(a) [1 mark]** Create a base class `Person` with `id` (`String`), `name` (`String`), and `age` (`int`). Derive `Student` (`cgpa`, `semester`, `admissionDate`) and `Teacher` (`salary`, `designation`, `department`, `joiningDate`) using `super` parameters in their constructors.
  - **(b) [0.5 marks]** Create at least three `Student` objects and three `Teacher` objects in `main()`, stored in two separate lists.
  - **(c) [1.5 marks]** Prompt the user for an ID via `stdin.readLineSync()`, search both lists, and print full details (using overridden `toString()`) if found, or `"No record found with ID <id>"` if not found.
  - **(d) [0.5 marks]** Using `where()` and `forEach()`, print `id`, `name`, and `cgpa` of every student whose `cgpa` is strictly greater than `3.7`.
  - **(e) [0.5 marks]** Make the `Student` constructor reject any `cgpa` outside `0.0` to `4.0` by throwing an `ArgumentError` with a helpful message; test creating one invalid `Student` inside a `try-catch` block in `main()` and print the error message.
- **Question 2: Grade Dashboard Using Stateless Widgets [3 Marks]**
  Create Flutter project `q2_grade_dashboard` with `GradeCard` in `lib/grade_card.dart` and dashboard in `lib/main.dart` (both `StatelessWidget`):
  - **(a) [0.5 marks]** `MaterialApp` + `Scaffold` (`AppBar` title `"Grade Dashboard"`), body showing `GridView.count` (`crossAxisCount: 2`) with one `GradeCard` per student for at least six students.
  - **(b) [0.5 marks]** `GradeCard` receives `name` (`String`) and `marks` (`int`) as required named constructor parameters.
  - **(c) [0.5 marks]** Compute grade inside `GradeCard` (`<50` F, `50–59` E, `60–69` D, `70–79` C, `80–89` B, `>=90` A).
  - **(d) [1 mark]** Style each card with `Container` + `BoxDecoration` (`borderRadius: 12`) and grade-based background colour (A green, B blue, C teal, D orange, E deepOrange, F red). Show name, marks (`"Marks: 72"`), grade (`"Grade: C"`), and `Icons.check_circle` (pass) or `Icons.cancel` (fail).
  - **(e) [0.5 marks]** Use `const` constructors and `super.key` wherever allowed.
- **Question 3: Event Registration Form Using Stateful Widgets [3 Marks]**
  Create Flutter project `q3_registration_form` with `RegistrationForm` (`StatefulWidget`) in `lib/registration_form.dart` inside a `Scaffold` (`AppBar` title `"Event Registration"`):
  - **(a) [0.5 marks]** Implement `createState()`, declare two `TextEditingController` objects (full name and email), and release them in `dispose()`.
  - **(b) [1 mark]** Add two `TextField` widgets (`hintText` `"Full name"` and `"Email"`) and an `ElevatedButton` labelled `"Register"`. On press, validate in order (using `trim()`) and show a `SnackBar` for the first error: `"Name is required"`, `"Email is required"`, `"Enter a valid email"` (missing `"@"`).
  - **(c) [0.75 marks]** If valid, call `setState()` to set `isRegistered = true`, display `"Registered: <name> (<email>)"`, and disable the Register button (`onPressed: null`).
  - **(d) [0.75 marks]** Add a `"Reset"` `ElevatedButton` that clears both controllers, hides the summary, and re-enables the Register button.

#### Lab Assignment 2 (`Lab/Assignment/2/lab-Assignment-2(1).docx`)
- **Part A: Dart Program, Student Result Manager (3 Marks)**
  - **Q1 [3 marks]:** Implement a Dart program satisfying:
    - Class `Student` with `name` and `List<int>` of marks, and `calculateAverage()` using a `for` loop.
    - Class `GraduateStudent` extending `Student` and overriding a method that returns the grade.
    - `if-else if` ladder to decide the grade and `switch-case` to print a remark for each grade.
    - `while` or `do-while` loop to print each mark, and `break` to stop when an invalid mark (`< 0`) is found.
    - Top-level function `printReport(Student s)` called from `main()`.
    - Variables declared with both `var` and `final`, and comments explaining each block.
- **Part B: Flutter Application, Course Catalog App (5 Marks)**
  - **Q2 [5 marks]:** Implement a Flutter application named `course_catalog`:
    - (1 mark) Create the project, configure Flutter SDK and AVD, and run on the emulator.
    - (1 mark) Build main layout using `Scaffold`, `AppBar`, `Column`, `Row`, and a `Container` with `BoxDecoration` (colour and `borderRadius`).
    - (1 mark) Create at least three `Card` widgets, each containing an `Image` from `assets`, an `Icon`, and a `Text` using a custom font declared in `pubspec.yaml`.
    - (1 mark) Create a `StatelessWidget` for the header and a `StatefulWidget` for each course item where an `IconButton` toggles a favourite status using `setState()`.
    - (1 mark) Change the `Container` background colour, apply Hot Reload, then apply Hot Restart, and write 3–4 lines describing what was observed in each case.
- **Part C: Practical Implementation Questions (2 Marks)**
  - **Q3 [2 marks]:**
    - (1 mark) Write a Dart function `countPassed(List<int> marks, int passMark)` using a `for` loop and `if` statement to return the count of marks `>= passMark`; call from `main()` and print result.
    - (1 mark) Write a Flutter `StatelessWidget` named `StatsRow` displaying a `Container` with padding containing a `Row` of three `Icon` widgets, each followed by a `Text` label, wrapped in `MaterialApp` and `Scaffold`.

#### Lab Assignment 3 (`Lab/Assignment/3/CSC303_Lab_Assignment_3.docx`)
- **Question 1 [10 Marks]:** Solve three tasks using gestures and `Stack`:
  - **Task 1: Gesture Square (4 marks):** Display a coloured square in the centre of the screen supporting `onTap` (change colour to green), `onDoubleTap` (resize `100x100` to `150x150`), `onLongPress` (show `SnackBar` `"You performed a long press!"`), `onVerticalDragUpdate` (display vertical movement value in a `Text`), and `onHorizontalDragUpdate` (display horizontal movement value in a `Text`).
  - **Task 2: Profile Picture with Online Indicator (3 marks):** Using `Stack` and `Positioned`, display a circular profile picture (`CircleAvatar`), a small green circular container at the bottom-right corner, and a `"Online"` text label below the picture.
  - **Task 3: Notification Badge (3 marks):** Display a notification bell icon (`Icons.notifications`) with a small red circular badge at the top-right showing the count (starting from 0 or 1); tapping increments the count via `setState()`, and long-pressing resets it to 0 (bonus).
- **Question 2: Gesture Playground [10 Marks]**
  Two-screen app with persistent storage:
  - **Requirement 1 (2 marks):** `Stack` body filling the screen, a `100x100` coloured box placed with `Positioned(left: x, top: y)` starting near centre, and a top-left status panel showing the last gesture and latest `dx` / `dy` values.
  - **Requirement 2 (2 marks):** `GestureDetector` on the box: `onTap` (random colour), `onDoubleTap` (toggle size `100x100` <-> `150x150`), `onLongPress` (`SnackBar` `"Box reset!"` and reset position), `onPanUpdate` (move box by `details.delta.dx` / `dy`).
  - **Requirement 3 (1 mark):** Top-right bell icon with red badge (`Stack` + `Positioned`) showing total gestures performed on the box; long press on bell resets counter to 0.
  - **Requirement 4 (1 mark):** Bottom-centre `"Reset All"` button built with `Material` + `InkWell` + `Ink` (with visible `splashColor` and `highlightColor`) that resets position, size, colour, status text, and counter.
  - **Requirement 5 (2 marks):** Summary icon button in `AppBar` opens `"Gesture Summary"` screen via `Navigator.push`, passing tap, double tap, long press, and drag counts via constructor. Include a `"Clear History"` button that pops returning `true`, resetting all counts and badge on the main screen.
  - **Requirement 6 (2 marks):** Use `shared_preferences` to persist total gesture count, per-gesture counts, box colour, and box position (`x`, `y`), restoring on startup and clearing on `"Reset All"` / `"Clear History"`.

#### Lab Assignment 4 (`Lab/Assignment/4/Flutter_Lab_Task_GridView_DataTable.docx`)
Create Flutter project `lab_grid_table` with a home screen having two buttons (`Book Corner` and `Result Sheet`):
- **Task 1: Campus Book Corner (GridView) [10 Marks]**
  1. Create `Book` class (`title`, `author`, `price`, `icon`) and a list of at least 8 books in `lib/models/book.dart`.
  2. Display books with `GridView.builder` (`itemCount: books.length`).
  3. Use `SliverGridDelegateWithFixedCrossAxisCount` (`crossAxisSpacing: 10`, `mainAxisSpacing: 10`, padding `10`, `childAspectRatio` making tiles taller than wide).
  4. Each tile is a `Card` showing icon, title, author (smaller grey font), and price (`"Rs. 850"`).
  5. Tapping a tile toggles it in the cart; items in cart show a coloured border and a small tick in the top-right corner (`Stack` + `Positioned`).
  6. `AppBar` shows cart count (e.g. `"Cart: 3"`) and total cart price.
  7. Add an `AppBar` icon button to switch the grid between 2 and 3 columns dynamically.
- **Task 2: Lab Result Sheet (DataTable and SelectableText) [10 Marks]**
  1. Create `Student` class (`regNo`, `name`, `email`, `marks`) and a list of at least 8 students (at least 2 failing).
  2. Display in a `DataTable` with columns `Reg No`, `Name`, `Marks`, `Grade`, building rows with `map()`.
  3. Implement `String gradeOf(int marks)` (`>=85` A, `70–84` B, `55–69` C, `50–54` D, `<50` F).
  4. Style table with `headingRowColor`, `columnSpacing`, and light red rows for failing students (`marks < 50`).
  5. Wrap `DataTable` in `SingleChildScrollView(scrollDirection: Axis.horizontal)`.
  6. Below the table, show a summary line: number of students, class average (1 decimal place), and highest marks with student name.
  7. Selecting a row (`onSelectChanged`) displays `"Long-press the email to copy it"` and the selected student's email as `SelectableText`.

### Final / Terminal Past Papers (2024–2026)
None found in folder.

---

## 6. Theory of Automata (TOA)

### Assignments

#### Assignment 1 (`Assignments/1/Assignment # 1.docx` — CLO-1, Due: 26-09-2026)
1. Obtain the regular expressions for the languages given by:
   - (a) $L_1 = \{a^{2n}b^{2m+1} \mid n \ge 0, m \ge 0\}$
   - (b) $L_2 = \{a, bb, aa, abb, ba, bbb, \dots\}$
   - (c) $L_3 = \{w \in \{0,1\}^* \mid w \text{ has no pair of consecutive zeros}\}$
   - (d) $L_4 = \{\text{strings of 0's and 1's ending in } 00\}$
2. Determine whether or not the following languages on $\Sigma = \{a\}$ are regular:
   - (a) $L = \{a^n : n \ge 2, n \text{ is a prime number}\}$
   - (b) $L = \{a^n : n \text{ is not a prime number}\}$
   - (c) $L = \{a^n : n = k^3 \text{ for some } k \ge 0\}$
   - (d) $L = \{a^n : n = 2^k \text{ for some } k \ge 0\}$
   - (e) $L = \{a^n : n \text{ is the product of two prime numbers}\}$
   - (f) $L = \{a^n : n \text{ is either prime or the product of two or more prime numbers}\}$
   - (g) $L^*$, where $L$ is the language in part (a).
3. Determine all strings in $L((a+b)^*b(a+ab)^*)$ of length less than four.
4. Find a regular grammar that generates the language on $\Sigma = \{a,b\}$ consisting of all strings with no more than three $a$'s.
5. Show that the language $L = \{vwv : v, w \in \{a,b\}^*, |v| = 2\}$ is regular.
6. For $\Sigma = \{a, b\}$, construct DFA that accepts the following set of strings:
   - (a) all strings with exactly one `a`
   - (b) all strings with an even number of `a`'s and an odd number of `b`'s
   - (c) all strings with at least one `a` and exactly two `b`'s
   - (d) $L = \{w : |w| \bmod 3 = 0\}$
   - (e) $L = \{w_1 ab w_2 : w_1 \in \{a,b\}^*, w_2 \in \{a,b\}^*\}$
7. Determine the DFA that accepts the language $L(ab(a + ab^*(a + aa)))$.
8. Determine a DFA that accepts all strings on $\{0,1\}$ except those containing the substring `001`.
9. Consider the set of strings on $\{0,1\}$ defined by the requirements below. For each, construct an accepting DFA:
   - (a) Every `00` is followed immediately by a `1`. (e.g., `101`, `0010`, `0010011001` are in the language, `0001` and `00100` are not.)
   - (b) All strings containing `00` but not `000`.
   - (c) The leftmost symbol differs from the rightmost one.
   - (d) Every substring of four symbols has at most two `0`'s. (e.g., `001110` and `011001` are in the language, `10010` is not.)
   - (e) All strings of length five or more in which the fourth symbol from the right end is different from the leftmost symbol.
   - (f) All strings in which the leftmost two symbols and the rightmost two symbols are identical.
10. Construct an NFA for the state table given below:
    - $\delta(q_0, 0) = \{q_0, q_1\}$, $\delta(q_0, 1) = \{q_3\}$
    - $\delta(q_1, 0) = \{q_0\}$, $\delta(q_1, 1) = \{q_1, q_3\}$
    - $\delta(q_2, 0) = \emptyset$, $\delta(q_2, 1) = \{q_0, q_2\}$
    - $\delta(q_3, 0) = \{q_1, q_2, q_3\}$, $\delta(q_3, 1) = \{q_1\}$
11. Design an NFA with no more than five states for the set $\{abab^n : n > 0\} \cup \{aba^n : n \ge 0\}$.
12. Find an NFA with four states for $L = \{a^n : n \ge 0\} \cup \{b^n a : n \ge 1\}$.
13. Determine an NFA accepting the language:
    - (a) $L_1 = \{x \mid x \in \{a,b,c\}^* \text{ and } x \text{ contains the pattern } abac\}$
    - (b) $L_2 = \{a^* \cup b^*\}$
14. Find a DFA that accepts the complement of the language defined by the NFA in Figure 2.8 (states $q_0$ start; $q_0 \xrightarrow{a} q_1 \xrightarrow{a} q_2 \xrightarrow{a} q_3$ (accepting); $q_0 \xrightarrow{a} q_4 \xrightarrow{a} q_5$ (accepting) with $q_5 \xrightarrow{a} q_4$).
15. Convert the incomplete DFA over $\Sigma = \{a,b\}$ into a standard DFA (start state $s_0$ with self-loop $b$, $s_0 \xrightarrow{a} s_1 \xrightarrow{a} s_2$ (accepting)).
16. Convert the given NFA into an equivalent DFA (start $q_0$; $q_0 \xrightarrow{\lambda, 0} q_1$ (accepting); $q_1 \xrightarrow{0} q_0$, $q_1 \xrightarrow{1} q_1$, $q_1 \xrightarrow{0,1} q_2$; $q_2 \xrightarrow{0} q_2$, $q_2 \xrightarrow{1} q_1$).
17. Determine an NFA accepting $\{ab, ba\}$ and use it to find a DFA accepting it.
18. Find minimal DFAs for the following languages. In each case prove that the result is minimal:
    - (a) $L = \{a^n b^m : n \ge 2, m \ge 1\}$
    - (b) $L = \{a^n b : n \ge 0\} \cup \{b^n a : n \ge 1\}$
    - (c) $L = \{a^n : n \ge 0, n \ne 3\}$
19. Minimize the states in the DFA depicted in the diagram (states $q_0$ (start), $q_1, q_2, q_3$ (accepting), $q_4$, $q_5$ (accepting): $q_0 \xrightarrow{0} q_1, q_0 \xrightarrow{1} q_3$; $q_1 \xrightarrow{0} q_0, q_1 \xrightarrow{1} q_3$; $q_2 \xrightarrow{0} q_1, q_2 \xrightarrow{1} q_4$; $q_3 \xrightarrow{0,1} q_5$; $q_4 \xrightarrow{0,1} q_3$; $q_5 \xrightarrow{0,1} q_5$).
20. Consider the DFA shown in figure (states $q_0$ (start), $q_1$ (accepting), $q_2$ (accepting), $q_3$, $q_4$ (accepting), $q_5$: $q_0 \xrightarrow{0} q_3, q_0 \xrightarrow{1} q_1$; $q_1 \xrightarrow{0} q_2, q_1 \xrightarrow{1} q_5$; $q_2 \xrightarrow{0} q_2, q_2 \xrightarrow{1} q_5$; $q_3 \xrightarrow{0} q_0, q_3 \xrightarrow{1} q_4$; $q_4 \xrightarrow{0} q_2, q_4 \xrightarrow{1} q_5$; $q_5 \xrightarrow{0,1} q_5$).

#### Assignment 2 (`Assignments/2/Assignment # 2(1).docx` — CLO-2, Due: 17-10-2026)
**Part I: Moore Machines**
1. Design a Moore machine for a binary input sequence such that if it has a substring `101`, the machine outputs `A`, if the input has substring `110`, it outputs `B`, otherwise it outputs `C`.
2. Construct a Moore machine that determines whether an input string contains an even or odd number of `1`'s. The machine should give `1` as output if an even number of `1`'s are in the string and `0` otherwise.

**Part II: Mealy Machines**
3. Construct a Mealy machine $M$ that takes as input strings of `0`'s and `1`'s. Its output is to be a string of `0`'s until the first `1` occurs in the input, at which time it will switch to printing `1`'s. This is to continue until the next `1` is encountered in the input, when the output reverts to `0`. The alternation continues every time a `1` is encountered. For example, $F_M(0010010) = 0011100$.
4. Design a Mealy machine that scans a sequence of input of `0` and `1` and generates output `A` if the input string terminates in `00`, output `B` if the string terminates in `11`, and output `C` otherwise.

**Part III: Interconversion of Two Machines**
5. Convert the given Moore Machine to Mealy Machine (states $q_0/0$ (start), $a_1/1$, $q_2/1$: $q_0 \xrightarrow{a} a_1, q_0 \xrightarrow{b} q_2$; $a_1 \xrightarrow{b} a_1, a_1 \xrightarrow{a} q_2$; $q_2 \xrightarrow{a} q_2, q_2 \xrightarrow{b} q_0$).
6. Convert the given Mealy Machine to Moore Machine (states $q_0$ (start), $q_1, q_2$: $q_0 \xrightarrow{b/0} q_0, q_0 \xrightarrow{a/1} q_1$; $q_1 \xrightarrow{a/1} q_0, q_1 \xrightarrow{b/1} q_2$; $q_2 \xrightarrow{b/0} q_1, q_2 \xrightarrow{a/1} q_0$).

**Pumping Lemma for Regular Languages** (Prove that each language is nonregular)
7. $\{a^n b^{n+1}\} = \{abb, aabbb, aaabbbb, \dots\}$
8. $\{a^n b^n a^n\} = \{aba, aabbaa, aaabbbaaa, aaaabbbbaaaa, \dots\}$
9. $\text{DOUBLE} = \{ss \mid s \in \{a,b\}^*\}$
10. $\text{TRAILING-COUNT} = \{s a^{|s|} \mid s \in \{a,b\}^*\}$

**Closure Properties of Regular Languages**
Let $\Sigma = \{a,b\}$, $L_1 =$ all words of two or more letters that begin and end with the same letter, and $L_2 =$ all words that contain the substring $aba$. Make regular expressions and DFAs for $L_1$ and $L_2$, and prove by combining DFAs that:
11. $L_1 \cup L_2$ is regular.
12. $L_1 \cap L_2$ is regular.
13. $L_1 \cdot L_2$ is regular.
14. $(L_1)^*$ is regular, and $(L_2)^*$ is regular.
15. Complement of $L_1$ is regular, and complement of $L_2$ is regular.

**Container Classes (Myhill-Nerode Theorem)**
16. Consider the DFA over $\{0,1\}$ ($Q_0$ start; $Q_1, Q_2, Q_5$ accepting; transitions: $\delta(Q_0,0)=Q_1, \delta(Q_0,1)=Q_2$; $\delta(Q_1,0)=Q_3, \delta(Q_1,1)=Q_4$; $\delta(Q_2,0)=Q_4, \delta(Q_2,1)=Q_3$; $\delta(Q_3,0)=Q_5, \delta(Q_3,1)=Q_5$; $\delta(Q_4,0)=Q_5, \delta(Q_4,1)=Q_5$; $\delta(Q_5,0)=Q_5, \delta(Q_5,1)=Q_5$). Minimize the DFA using Myhill-Nerode Theorem.
17. Consider the DFA over $\{0,1\}$ (start $u$, accepting $r$; $u \xrightarrow{0} p, u \xrightarrow{1} t$; $p \xrightarrow{0} q, p \xrightarrow{1} s$; $t \xrightarrow{0} s, t \xrightarrow{1} q$; $q \xrightarrow{0,1} r$; $s \xrightarrow{0,1} r$; $r \xrightarrow{0,1} r$):
    - (a) Using the Myhill–Nerode theorem, find the number of equivalence classes for the language recognized by the DFA. Show the equivalence classes and corresponding states.
    - (b) Minimize the given DFA using the Myhill–Nerode theorem and draw the minimized DFA.

#### Assignment 3 (`Assignments/3/Assignment 3.docx` — CLO-3, Due: 28-11-2026)
**Part I: Non-Context-Free Languages & Pumping Lemma for CFL**
1. Show that the language $L = \{a^n b^n c^n : n \ge 0\}$ is not context-free.
2. Show that the language $L = \{ww : w \in \{a,b\}^*\}$ is not context-free.
3. Study the CFG for EVENPALINDROME ($S \to aSa \mid bSb \mid \Lambda$). List all derivation trees that do not have two equal nonterminals on the same line of descent (no self-embedded nonterminal).
4. Show that the language $L = \{a^n b^m a^n b^m : n, m \ge 1\}$ is not context-free.
5. Consider the grammar for $a^*ba^*$: $S \to AbA$, $A \to Aa \mid \Lambda$. (i) Convert to one without $\Lambda$-productions. (ii) Chomsky-ize this grammar. (iii) Find all words that have derivation trees with no self-embedded non-terminals.
6. Consider the grammar for $\{a^n b^n\}$: $S \to aSb \mid ab$. (i) Chomsky-ize this grammar. (ii) Find all derivation trees that do not have self-embedded non-terminals.
7. Prove that $\{a^n b^n a^n b^n \mid n \ge 1\}$ is non-context-free.
8. Show that $\{a^n b^n c^n d^n \mid n \ge 1\}$ is non-context-free.
9. Prove that $\{a^n b^n a^n b^n a^n \mid n \ge 1\}$ is non-context-free.
10. Consider $\{a^n b^n c^m \mid n, m \ge 1, n \text{ not necessarily } = m\}$. Is it context-free? Prove your answer.
11. Is $\{a^n b^{2n} a^n \mid n \ge 1\}$ context-free? If so, find a CFG for it; if not, prove so.
12. *(Duplicate of Q.10 in source file)* Consider $\{a^n b^n c^m \mid n, m \ge 1\}$. Is it context-free? Prove your answer.

**Closure Properties of Context-Free Languages**
13. Are two CFLs closed under Union? Give 1 complete example (2 CFLs, their CFGs and PDAs, and combining PDAs).
14. Are two CFLs closed under Concatenation? Give 1 complete example (2 CFLs, their CFGs and PDAs, and concatenating PDAs).
15. Are two CFLs closed under Intersection? Give 1 complete example.
16. Is a CFL closed under Complement? Give 1 complete example.
17. Is a CFL closed under Kleene Closure? Give 1 complete example (e.g., write a CFG for $\text{PALINDROME}^*$ from $S \to aSa \mid bSb \mid a \mid b \mid \Lambda$).
18–20. *(Textbook examples/exercises from Peter Linz Ch. 6 on removing useless, $\lambda$-, and unit-productions: $G = (\{A,B\},\{a,b,c\},A,P)$ with $A \to a \mid aaA \mid abBc, B \to abbA \mid b$; $S \to aSb \mid \lambda \mid A, A \to aA$; $S \to aS \mid A \mid C, A \to a, B \to aa, C \to aCb$; $S \to ABaC, A \to BC, B \to b \mid \lambda, C \to D \mid \lambda, D \to d$; $S \to Aa \mid B, B \to A \mid bb, A \to a \mid bc \mid B$.)*

#### Assignment 4 (`Assignments/4/TOA. Assignment 4.docx` — CLO II-III, Due: 12-12-26)
1. Design a Turing Machine that accepts the language $\{a^n b^n\}$.
2. Design a TM that accepts the language $\{b^n a^{n+1}\}$.
3. Design a TM that accepts the language $\{b^n a^{2n}\}$.
4. Design a Turing Machine that accepts Palindrome.
5. Design a Turing Machine that accepts the language EVEN-EVEN (strings with an even number of $a$'s and an even number of $b$'s).
6. Design a TM that accepts the language EQUAL (strings with the same number of $a$'s and $b$'s).
7. Design a TM that accepts the language of all strings that have a double $a$ in them somewhere.
8. Construct a TM that accepts the language of all words that contain the substring $bbb$.
9. Construct a TM that accepts the language of all words that do not contain the substring $bbb$.
10. Design a Turing machine that recognizes $L = \{0^{2^n} \mid n \ge 0\}$.
11. Design a Turing machine that recognizes $L = \{w\#w \mid w \in \{0,1\}^*\}$.
12. Design a Turing machine that recognizes $L = \{a^i b^j c^k \mid i \times j = k \text{ and } i,j,k \ge 1\}$.
13. Design a deterministic Turing machine (DTM) to accept $L = \{a^i b^i c^i \mid i \ge 0\}$.
14. Define a DTM (specify 5-tuple, use multi-tape if necessary) to accept: (a) $\{xx \mid x \in \{0,1\}^*\}$; (b) $\{x \mid x \in \{0,1\}^* \text{ and } x = x^R\}$.
15. Design a TM that adds two unary numbers ($x + y$).
16. Create a TM that loops forever on all words ending in $a$ and crashes on all others.
17. Create a TM that loops forever on the input string $bab$ leaving the TAPE different each time through the loop.
18. Show that the recursiveness problem of Type-0 grammars is unsolvable.
19. Show that the problem of determining whether or not a TM over $\{0,1\}$ will ever print the symbol `1`, with a given tape configuration, is unsolvable.
20. Show that there exists a TM for which the halting problem is unsolvable.

---

#### Batch SP23 / FA24 / SP25 Assignments (`Theory of Automata/Assignments/BATCH SP23/Description/` & `BATCH FA23/`)

- **Assignment #1 (`ToA_Assignment#1.pdf` — BCS4B, CLO-1)**
  1. Mention 5 accepted strings for each language: (1) length $> 3$ and prefix `bb` over $\Sigma=\{a,b\}$; (2) $L=\{a^n b^n \mid n \in \mathbb{N}\}$; (3) even number of `0`'s and odd number of `1`'s over $\{0,1\}$; (4) exactly two `a`'s and more than three `b`'s over $\{a,b\}$; (5) PALINDROME over $\{a,b\}$ with length $\le 5$.
  2. Convert the given $\varepsilon$-NFA for $(aa+bb)^*$ (states $0$ (start) to $7$ (accepting)) to DFA.
  3. Convert the given $\varepsilon$-NFA for $(a+b)^*$ (states $0$ (start) to $7$ (accepting)) to DFA.

- **Assignment 1 (`ToA_SP25_A1.pdf` — BCS-4A/4B-SP25, Due: 30/03/25)**
  1. For each language, mention 5 strings that belong to it and 5 that do not: (1) length $> 3$ and postfix `bb` over $\{a,b\}$; (2) $L=\{a^{2n}b^n \mid n \in \mathbb{N}\}$; (3) odd number of `0`'s and even number of `1`'s over $\{0,1\}$; (4) at least two `a`'s and at most three `b`'s over $\{a,b\}$; (5) PALINDROME over $\{aa, bb\}$ with word length $\le 5$.
  2. Find a string that disproves the greedy longest-prefix-crossing-off algorithm for testing membership in $S^*$ where $S = \{aa, ba, aba, abaab\}$.
  3. (3.1) Let $T$ be any set containing $S$ and closed under concatenation; show $T$ contains $S^*$. (3.2) Explain why "$S^*$ is the smallest set closed under concatenation that contains $S$." (3.3) What is the smallest set, closed under concatenation, that contains both $P$ and $Q$?

- **Assignment #2 (`ToA_Assignment#2.pdf` — BCS4B-FA24, CLO-2)**
  1. For CFG $G$: $R \to XRX \mid S$, $S \to aTb \mid bTa$, $T \to XTX \mid X \mid \varepsilon$, $X \to a \mid b$, answer: (a) variables of $G$, (b) terminals of $G$, (c) start variable, (d) 3 strings in $L(G)$, (e) 3 strings not in $L(G)$, (f–n) True/False on derivations ($T \Rightarrow aba$, $T \stackrel{*}{\Rightarrow} aba$, $T \Rightarrow T$, $T \stackrel{*}{\Rightarrow} T$, $XXX \stackrel{*}{\Rightarrow} aba$, $X \stackrel{*}{\Rightarrow} aba$, $T \stackrel{*}{\Rightarrow} XX$, $T \stackrel{*}{\Rightarrow} XXX$, $S \stackrel{*}{\Rightarrow} \varepsilon$), (o) English description of $L(G)$.
  2. Construct CFGs over $\{0,1\}$ for: (a) $\{w \mid w \text{ contains at least three 1s}\}$; (b) $\{w \mid w \text{ starts and ends with the same symbol}\}$; (c) $\{w \mid |w| \text{ is odd}\}$; (d) $\{w \mid |w| \text{ is odd and middle symbol is } 0\}$; (e) $\{w \mid w = w^R\}$.
  3. Design a Mealy machine for 2's complement and convert it to a Moore machine.
  4. Convert the given Mealy machine ($q_0, q_1, q_2, q_3$) to a Moore machine.

- **Assignment 2 (`ToA_SP25_A2.pdf` — BCS-4A/4B-SP25, Due: 10/04/25)**
  1. Convert the $\varepsilon$-NFA (states $1$ (start), $2$ (accepting), $3$: $1 \xrightarrow{a} 3, 1 \xrightarrow{\varepsilon} 3, 1 \xrightarrow{b} 2$; $2 \xrightarrow{a} 2$; $3 \xrightarrow{a,b} 2$) to DFA.
  2. Construct an NFA for the state table ($\delta(q_0,0)=\{q_0,q_1\}, \delta(q_0,1)=\{q_3\}$; $\delta(q_1,0)=\{q_0\}, \delta(q_1,1)=\{q_1,q_3\}$; $\delta(q_2,0)=\emptyset, \delta(q_2,1)=\{q_0,q_2\}$; $\delta(q_3,0)=\{q_1,q_2,q_3\}, \delta(q_3,1)=\{q_1\}$) and convert it to DFA.
  3. Consider the given Mealy machine ($s_0$ (start), $s_1, s_2, s_3$): (3.1) construct state table, (3.2) convert to Moore machine and construct its state table, (3.3) determine output for `10011`, `110001`, `01010101010`, `11110000`, `0010` for both machines.

- **Assignment 3 (`ToA_Assignment#3.pdf` — BCS-4B-FA24, Due: 14/11/24)**
  1. Demonstrate with an example a computational problem that cannot be solved by a finite automaton but can be solved by a PDA.
  2. Given $L = \{a^n b^n : n \ge 1\}$: (1) construct CFG, (2) convert CFG to CNF, (3) convert CNF to PDA.
  3. Using a trace table, trace INPUT TAPE and STACK on the given nondeterministic PDA (accepting even-length words) for: (1) `abab`, (2) `babaa`, (3) `aaa`, (4) `bb`.

- **Assignment 4 (`ToA_Assignment#4.pdf` [FA24, Due: 29/12/24] & `ToA_SP25_A4.pdf` [SP25, Due: 15/06/25])**
  1. Create a TM that loops forever on all words ending in $a$ and crashes on all others.
  2. Create a TM that loops forever on the input string $bab$ leaving the TAPE different each time through the loop.
  3. Design a TM that accepts $\{b^n a^{n+1}\}$.
  4. Design a TM that accepts $\{b^n a^{2n}\}$.
  5. Construct a TM that accepts all words containing the substring $bbb$.
  6. Construct a TM that accepts all words not containing the substring $bbb$.

### Final / Terminal Past Papers (2024–2026)

#### Final Examination — Fall 2024 (Date: 10-Jan-2025, BCS-4 A & B, Instructors: Salman Aslam & Osama Subhani Khan, Total Marks: 50)
- **Q.1 [4 Marks] (CLO1):**
  - 1.1 Consider an automatic washing machine that starts the washing process by pressing the start button after a coin is inserted into it. It completes one wash cycle after going through different states and returns to the original state of accepting coins for the next wash. The user can stop the machine by pressing the cancel button at any state. Design a 5-tuple Finite Automata to represent the working of this machine.
- **Q.2 [2+4=6 Marks] (CLO1):**
  - 2.1 What is the language accepted by the given $\varepsilon$-NFA (states $9$ (start) to $10$ (accepting) with $\varepsilon$-transitions around $1 \xrightarrow{a} 2 \xrightarrow{b} 4$ and $5 \xrightarrow{c} 6$)?
  - 2.2 Design the DFA after converting the given NDFA ($q_0$ (start), $q_1, q_2$) through subset construction. Write the final regular expression of the DFA.
- **Q.3 [3+3=6 Marks] (CLO2):**
  - 3.1 Given the CFG $S \to E$, $E \to E + T \mid E - T \mid T$, $T \to T * F \mid T / F \mid F$, $F \to \text{integer} \mid (E)$, draw the parse tree of equation `4 + 2 * 3`.
  - 3.2 Show that the grammar $S \to abSb \mid a \mid aAb$, $A \to bS \mid aAAb$ is ambiguous.
- **Q.4 [7 Marks] (CLO2):**
  - 4.1 Convert the CFG $S \to aSbb \mid abb$ to Chomsky Normal Form (CNF) and then construct its PDA.
- **Q.5 [3+5+4=12 Marks] (CLO3):**
  - 5.1 Design an even-even Turing Machine that accepts strings having even number of $a$'s and $b$'s.
  - 5.2 Assemble a Turing Machine from the given summary table (states `START 1` through `5`, `HALT`, transitions on $a, b, A, B, \Delta$) and state its language.
  - 5.3 Make a summary table for the given Turing Machine (`START 1` $\xrightarrow{(a,a,R),(b,b,R)} 2 \xrightarrow{(b,b,R)} 3$ with self-loop $(a,a,R),(b,b,R)$ and $3 \xrightarrow{(\Delta,\Delta,R)}$ `HALT 4`).
- **Q.6 [3+4+2+2=11 Marks] (CLO4):**
  Consider the given Non-Deterministic Pushdown Automaton (NPDA):
  - 6.1 Show that the word `aa` can be accepted by this PDA by demonstrating a trace of its path to ACCEPT.
  - 6.2 Show that the word `babaaa` can be accepted by this PDA by demonstrating a trace of its path indicating exactly where we must take the branch from `READ1` to `READ2`.
  - 6.3 Show that the string `babaaab` cannot be accepted.
  - 6.4 Show that the string `babaaaa` cannot be accepted.
- **Q.7 [4 Marks]:**
  - 7.1 Prove that $abcabc \in L((a+b+c)^* a (a+b+c)^*)$.

#### Final Examination — Spring 2025 (`toa terminal sp25.JPG`, Date: 03-Jul-2025, BCS-4 A & B, Instructor: Osama Subhani Khan, Total Marks: 50)
- **Q.1 [4+2=6 Marks] (CLO1):**
  - 1.1 Draw the Chomsky Hierarchy and describe all the formal languages that are categorized by Chomsky.
  - 1.2 Categorize the power of different kinds of Automata studied in this course.
- **Q.2 [4+4=8 Marks] (CLO2):**
  - 2.1 Design a Mealy Machine to represent a traffic light control system (starts with green light on; stays for a minimum time, e.g., 10 seconds, then changes when a car comes up or timer expires; Green $\to$ Yellow $\to$ Red when timer expires; Red $\to$ Orange $\to$ Green; bottom edge of photo cropped).

#### Final Examination — Undated Page 2 (`TOA.JPG`, likely 2024–2025 Final)
- **Q.3 (b):** What is the language of the given Deterministic Finite Automata? (start state $\xrightarrow{a}$ accepting state with self-loop $a$ and $b$-cycle to non-accepting state; start state $\xrightarrow{b}$ accepting state with self-loop $b$ and $a$-cycle to non-accepting state).
- **Q.4 [4 Marks] (CLO2):** Prove that $L((a+b)c) = L(ac + bc)$.
- **Q.5 [2.5+2.5=5 Marks] (CLO2):**
  - i. Show that the grammar $S \to aSbS \mid bSaS \mid \varepsilon$ is ambiguous.
  - ii. Eliminate useless productions from: $S \to a \mid aA \mid B \mid C$, $A \to aB \mid \varepsilon$, $B \to Aa$, $C \to cCD$, $D \to ddd$.
- **Q.6 [5 Marks]:** Reduce the given CFG $S \to abSb \mid a \mid aAb$, $A \to bS \mid aAAb$ to Chomsky Normal Form (CNF).
