# Nomad: Multidisciplinary Cancer Treatment Consensus App

Tags: Healthcare, UI/UX
Company: Roche
Timeframe: 3 months | 2020

A digital tool that enables healthcare professionals to **discuss breast cancer cases and reach therapeutic consensus** remotely, bringing multidisciplinary collaboration into one shared digital space

# Background

In breast cancer treatment in Latin America, decisions are made through **multidisciplinary collaboration** between gynecologic oncologists, surgeons, radiologists, and pathologists. However, coordinating face-to-face meetings among busy specialists proved increasingly difficult. Cases would remain open for weeks, and information was scattered across emails, printed reports, and messaging apps.

**Nomad** was created to centralize this process — enabling doctors to **create, discuss, and document patient cases** within a secure platform, ensuring continuity of care even when in-person meetings aren’t possible.

![image.png](Nomad%20Multidisciplinary%20Cancer%20Treatment%20Consensus/image.png)

# Research and Insights

I began with **in-depth interviews** and **workflow observations** of specialists involved in breast cancer care. This helped to map the full ecosystem of interactions, data types, and responsibilities involved in reaching treatment decisions.

## **Key insights from interviews:**

- Complex cases require in-person meetings.
- Structured **patient histories** are critical for case review.
- Doctors need the **ability to add specialists** (psychologists, nutritionists, palliative care) as cases evolve.
- A **basic profile** with contact information is essential.
- **Imaging and test results** are best reviewed on desktop.
- An **updated reference library** with protocols is highly valued.
- **Reminders and notifications** improve participation and timeliness.

![Necessity tree.](Nomad%20Multidisciplinary%20Cancer%20Treatment%20Consensus/image%201.png)

Necessity tree.

## **Synthesized Needs**

Data traffic analysis shows task importance percentages. The top 25% (three tasks) are most relevant and should be prioritized. 80% are secondary, while the last three are necessary but not priorities. This order will guide the alpha architecture.

![image.png](Nomad%20Multidisciplinary%20Cancer%20Treatment%20Consensus/image%202.png)

# Defining the Experience

## Permissions and Roles

Three main user types were identified with distinct permissions:

- **Case Creator (Head Doctor)** – Creates, edits, and manages cases; uploads clinical files; leads discussions; and finalizes treatment decisions.
- **Invited Collaborator (Specialists)** – Participates in discussions, uploads test results, votes on decisions.
- **Reporter (Pathologist)** – Provides reports and clarifications; limited access to confidential data.

![image.png](Nomad%20Multidisciplinary%20Cancer%20Treatment%20Consensus/image%203.png)

# Structuring

## Information Architecture

Incorporating feedback from a cardsorting, the architecture evolved into a cleaner, more intuitive structure where doctors could:

- Access **patient cases** grouped by status.
- View **case discussions and therapeutic decisions** in one thread.
- Manage **contacts and team members** through their profile.
- Receive **case updates and discussion alerts** in the notification center.

![image.png](Nomad%20Multidisciplinary%20Cancer%20Treatment%20Consensus/image%204.png)

# The Solution

## 📱 **Mobile App – for Case Collaboration**

![image.png](Nomad%20Multidisciplinary%20Cancer%20Treatment%20Consensus/image%205.png)

Displays the **case list** with key patient data and status filters. Users can **create or update cases** through a categorized form, receive **color-coded notifications** for direct mentions, and access a **summary view** to review or edit patient information. 

![image.png](Nomad%20Multidisciplinary%20Cancer%20Treatment%20Consensus/image%206.png)

![Creating a new patient case.](Nomad%20Multidisciplinary%20Cancer%20Treatment%20Consensus/image%207.png)

Creating a new patient case.

A **discussion chat** enables specialists to exchange insights, propose treatments, and reach multidisciplinary consensus.

![image.png](Nomad%20Multidisciplinary%20Cancer%20Treatment%20Consensus/image%208.png)

## 💻 **Desktop App – for Data and Case Management**

Serves as the **central database interface**, allowing administrators to manage users, patient records, and case archives. It provides structured access to all data, ensuring consistency, traceability, and long-term clinical documentation.

![image.png](Nomad%20Multidisciplinary%20Cancer%20Treatment%20Consensus/image%209.png)