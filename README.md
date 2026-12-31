<p align="center">
  <a href="./icons/pc.svg"><img src="./icons/pc.svg" width="196" alt="Pixel-art desktop computer smiling beside a potted plant"></a>
</p>

<h1 align="center">Tasfia Sumat’s Desktop</h1>

<p align="center">
  A Windows 98–inspired portfolio built with HTML, CSS, and JavaScript.
</p>

<p align="center">
  <a href="./assets/Tasfia-Binte-Jahangir-CV.pdf">View my CV</a> ·
  <a href="https://github.com/TasfiaSumat">GitHub</a> ·
  <a href="https://www.linkedin.com/in/tasfia-binte-jahangir-sumat">LinkedIn</a> ·
  <a href="mailto:tasfia.sumat@gmail.com">Email</a>
</p>

## Welcome to my desktop

I’m Tasfia, a Computer Science and Engineering graduate from East West University. I work on data analysis, machine learning, and information retrieval. At [DHMAI Network Research Group](https://dhmairg.net/), I explore how networks operate when IoT devices have limited resources.

I wanted visitors to explore my work the way they might browse files on my computer. The portfolio opens with `welcome.txt`, a command prompt listing my skills, and a contact window. Start with **Projects** to see what I’ve built.

## Desktop shortcuts

| Shortcut | What opens |
| --- | --- |
| <img src="./icons/about.svg" width="24" alt=""> **About Me** | My background, education, and academic recognition |
| <img src="./icons/projects.svg" width="24" alt=""> **Projects** | Three project files with methods, tools, and results |
| <img src="./icons/research.svg" width="24" alt=""> **Research** | Notes on legal AI, multilingual search, computer vision, and networking |
| <img src="./icons/terminal.svg" width="24" alt=""> **Skills** | A command prompt that groups tools by discipline |
| <img src="./icons/experience.svg" width="24" alt=""> **Experience** | My research, teaching, and professional roles |
| <img src="./icons/contact.svg" width="24" alt=""> **Contact** | `get_in_touch.txt` with email, GitHub, and LinkedIn links |
| <img src="./icons/cv.svg" width="24" alt=""> **My CV** | Options to view or download my CV as a PDF |

Click or double-click a shortcut, or focus it and press **Enter**. Drag a title bar to move a window and double-click it to maximize or restore. Use the taskbar to switch windows. **Start → Arrange windows** brings back the opening layout.

On phones, one window takes the foreground. Tap **Start** to open another section or minimize the current window to reveal the shortcuts.

## Selected projects

### <img src="./icons/retention.svg" width="26" alt=""> Customer Retention & Churn Analysis

I used SQL and Python to analyze 7,043 records from IBM’s public Telco sample. Churn was 42.71% among month-to-month customers and 2.83% among customers with two-year contracts. These figures describe an association. The campaign estimates depend on assumptions about costs and retained revenue.

[Open the live dashboard](https://tasfiasumat.github.io/customer-retention-intelligence/) · [Browse the project repository](https://github.com/TasfiaSumat/customer-retention-intelligence)

<details>
<summary>View four illustrated report summaries</summary>

| [Overview](./reports/1.svg) | [Customer segments](./reports/2.svg) |
| --- | --- |
| [![Churn rate and contract comparison](./reports/1.svg)](./reports/1.svg) | [![Churn by contract length](./reports/2.svg)](./reports/2.svg) |
| [Campaign assumptions](./reports/3.svg) | [Model evaluation](./reports/4.svg) |
| [![Retention campaign scenario assumptions](./reports/3.svg)](./reports/3.svg) | [![Logistic regression evaluation on held-out data](./reports/4.svg)](./reports/4.svg) |

</details>

### <img src="./icons/legal.svg" width="26" alt=""> Multilingual Legal Information Retrieval & RAG

I built a system that retrieves legal evidence across Bangla and English. It combines BGE-M3 embeddings and FAISS with BM25 keyword search, then reranks the retrieved passages before generating a response.

### <img src="./icons/vision.svg" width="26" alt=""> Object Detection with YOLO, RF-DETR & Self-Supervised Learning

I compared features learned with DINOv3, SimCLR, and BYOL against random initialization and COCO-pretrained models. I evaluated detection performance using mean average precision, precision, recall, and F1.

## Run locally

Clone the repository and open [index.html](./index.html) in a browser. There are no dependencies to install or build steps to run.

```sh
git clone https://github.com/TasfiaSumat/portfolio_website.git
cd portfolio_website
```

For a local server on Windows, run the following command with Python installed, then visit [localhost:8000](http://localhost:8000).

```sh
py -m http.server 8000
```

## How it works

| File | Responsibility |
| --- | --- |
| [index.html](./index.html) | Portfolio content, project directory, and document links |
| [styles.css](./styles.css) | Window frames, responsive layouts, and reduced-motion styles |
| [script.js](./script.js) | Window focus and dragging, Start menu, taskbar, clock, optional sounds, and report tabs |
| [icons/](./icons/) | Pixel artwork and desktop shortcuts |
| [reports/](./reports/) | SVG summaries for the churn analysis |
| [assets/](./assets/) | PDF copies of my CV |
