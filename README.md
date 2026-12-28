# 🎄 𝕾𝖑𝖊𝖎𝖌𝖍-𝖙𝖍𝖊-𝖈𝖔𝖉𝖊 3.0 — A Shared Christmas Tree

Welcome to **𝕾𝖑𝖊𝖎𝖌𝖍-𝖙𝖍𝖊-𝖈𝖔𝖉𝖊 3.0**! 🎅✨  
You are invited to contribute a unique, coded ornament to our shared virtual Christmas tree. Your creation will be dynamically loaded into a detailed **3D living room scene**, where visitors can orbit the room and inspect your work in an isolated 3D viewer.

---

## 📝 Participant Registration

> [!IMPORTANT]
> To be officially registered for this event and receive your certificate, you **must** add your details to the participant list below.

### How to Register
1. Copy this template:
   ```text
   | Name | College | Sem & Branch | Email | Phone | GitHub Username |
   ```
2. Edit this `README.md` file.
3. Paste your filled-in details as a new row at the bottom of the table below.

### Registered Participants

| Name | College | Sem & Branch | Email | Phone | GitHub Username |
| :--- | :--- | :--- | :--- | :--- | :--- |
| John Doe | ABC Institute | Sem 4, CSE | john@gmail.com | +91 9876543210 | `johndoe123` |
|MOHAMMED MUHSIN | | | mohammedmuhsin285@gmail.com| | muhsin4647 |

---

## 🛠️ How to Participate

To get your decoration on the tree, submit your files via a **GitHub Pull Request**. Follow these steps carefully:

### Step 1: Fork, Clone & Keep Upstream Updated
1. Navigate to the `sleigh-the-code-submissions` repository.
2. Click the **Fork** button in the top-right corner to create a copy of the repo in your own GitHub account.
3. Clone your forked repository to your local machine:
   ```bash
   git clone [https://github.com/](https://github.com/)[YOUR_USERNAME]/sleigh-the-code-submissions.git
   cd sleigh-the-code-submissions
   ```
4. **Keep your fork synced with upstream** before making any further changes to avoid merge conflicts:
   * **On GitHub:** Click **"Sync fork" → "Update branch"** on your forked repo page, then run `git pull origin main` locally.
   * **Or via Git CLI:**
     ```bash
     # Add the original repository as upstream (only needed once)
     git remote add upstream [https://github.com/](https://github.com/)[ORIGINAL_OWNER]/sleigh-the-code-submissions.git

     # Fetch and merge the latest changes before editing
     git fetch upstream
     git merge upstream/main
     ```

> [!IMPORTANT]
> Always pull the latest updates from the **upstream** repository before making further changes in your folder or editing the `README.md`.

---

### Step 2: Create Your Submission Folder
Create a folder named **exactly** after your GitHub username **directly inside the `submissions/` directory**.

> [!CAUTION]
> * **Do NOT make any changes in other participants' folders.** Never edit, rename, or delete someone else's files.
> * **Double-check your folder location:** Make sure you create your folder directly under `submissions/` — do **not** accidentally create your folder inside another person's folder.
> * **Sample Reference:** A sample folder named `ann rose mathew` is already created inside `submissions/` for reference. Use it as a guide, and do not modify it.

**Required Directory Structure:**
```text
sleigh-the-code-submissions/
└── submissions/
    ├── ann rose mathew/            # Sample folder for reference (do not edit)
    │   ├── metadata.json
    │   └── [sample-asset].glb
    └── [your-github-username]/     # Create YOUR folder directly under submissions/
        ├── metadata.json
        └── [your-asset-file].glb   # (or .png)
```

---

### Step 3: Create Your Asset
You can submit either a **3D model** or a **2D image**.

#### 🧊 Option A: 3D Decoration *(Recommended)*
* **Format:** `.glb` (Binary glTF) only.
* **Origin:** The model must be centered at the origin `(0, 0, 0)`. If it is offset, it will not rotate or zoom correctly in the viewer.
* **Geometry:** A complete 360-degree model. No background planes, floors, or lighting rigs.
* **Textures:** All materials and textures must be embedded within the `.glb` file.
* **Optimization:** Keep polygon counts low to ensure the scene remains smooth for all users.
* **Scale:** Design it to be a small ornament (e.g., a bauble, a tiny toy, a star).

#### 🖼️ Option B: 2D Decoration
* **Format:** `.png` only.
* **Transparency:** Must have a fully transparent background.
* **Alignment:** Ensure the artwork is centered within the image canvas.
* **Style:** The asset will be rendered as a non-tone-mapped plane to preserve your original colors.

---

### Step 4: Create the `metadata.json` File
The system uses a strict metadata check to place your ornament and register your participation. Create a file named `metadata.json` inside your folder with this exact structure:

```json
{
  "name": "Your Full Name",
  "college": "Your College/University Name",
  "sem_branch": "Semester X, Branch Name",
  "email": "yourname@gmail.com",
  "phone": "+91 XXXXXXXXXX",
  "type": "3D",
  "asset": "your-ornament.glb"
}
```

> [!IMPORTANT]
> **MANDATORY INFORMATION:** Please fill out all fields in `metadata.json` accurately. This data is required for the 3D scene credits and certification. Submissions with missing or placeholder information will be rejected.

---

### Step 5: Submit via Pull Request
1. Sync with upstream one more time if needed, then add, commit, and push your changes (including your update to the **Participant Registration** list in this `README.md`):
   ```bash
   git add .
   git commit -m "Add ornament submission and registration for [Your Name]"
   git push origin main
   ```
2. Go to the original `sleigh-the-code-submissions` repository on GitHub.
3. Click **"Compare & pull request"** and submit it for review.

---

## ✅ Submission Checklist

Before submitting your Pull Request, verify the following:

- [ ] I synced my repository with the **upstream** repo before making changes.
- [ ] I added my details to the **Participant Registration** table in the `README.md`.
- [ ] My folder is created **directly inside `submissions/`** (not inside someone else's folder) and matches my GitHub username exactly.
- [ ] I have **not** made any changes inside other participants' folders (including the `ann rose mathew` sample folder).
- [ ] I included a `metadata.json` file with all personal details accurately filled out.
- [ ] The `type` field in my JSON (`"3D"` or `"2D"`) matches my asset file extension.
- [ ] **(3D)** My model is a `.glb` file and is centered at `(0, 0, 0)`.
- [ ] **(3D)** I removed all floor planes, lighting rigs, and background objects.
- [ ] **(2D)** My image is a `.png` file with a fully transparent background.
- [ ] My asset filename in the folder matches the `asset` field in `metadata.json` exactly.
