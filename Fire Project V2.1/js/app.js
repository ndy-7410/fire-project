const downloadItems = [
  // Links (links)

  {
    title: "Bruce",
    description: "Firmware for ESP32",
    category: "links",
    iconColor: "#ff6b00",
    downloadUrl: "https://bruce.computer/",
    previewImage: "picture/logo_bruce.png",
  },
  {
    title: "Hack Starter",
    description: "By unveroleone",
    category: "links",
    iconColor: "#ff6b00",
    downloadUrl: "https://github.com/unveroleone/HackStarter-Kit",
    previewImage: "picture/Hack-Starter.png",
  },
  {
    title: "Lilygo Shop",
    description: "For buy T-Embed / T-Display",
    category: "links",
    iconColor: "#ff6b00",
    downloadUrl: "https://lilygo.cc/",
    previewImage: "picture/logo_lilygo.png",
  },
  {
    title: "M5 Stack Shop",
    description: "For buy M5StickC / Cardputer",
    category: "links",
    iconColor: "#ff6b00",
    downloadUrl: "https://m5stack.com/?ref=egvxttpk&sub_id=",
    previewImage: "picture/logo_m5-shop.png",
  },
  {
    title: "Ezgif",
    description: "For resize and other",
    category: "links",
    iconColor: "#ff6b00",
    downloadUrl: "https://ezgif.com/",
    previewImage: "picture/logo_ezgif.png",
  },

  //T-Embed (tembed)

  {
    title: "T Embed Square",
    description: "By unknown",
    category: "tembed",
    iconColor: "#ff6b00",
    downloadUrl: "https://mega.nz/folder/K7oADBDQ#hbj9a5pXv0I_R53eoHTEoA",
    previewImage: "picture/T-Embed_Square.png",
  },
  {
    title: "T Embed Flipper Zero",
    description: "By unknown",
    category: "tembed",
    iconColor: "#ff6b00",
    downloadUrl: "https://mega.nz/folder/b3hjEKaK#Gd7Ln2xBbVgALk5gJbOQgA",
    previewImage: "picture/T-Embed_Flipper_Zero.png",
  },
  {
    title: "T Embed Flipper Apps",
    description: "By xhe",
    category: "tembed",
    iconColor: "#ff6b00",
    downloadUrl: "https://mega.nz/folder/Tz4ixByT#HIWJw182iz1qLrbiB8_Lcg",
    previewImage: "picture/T-Embed_Flipper_Apps.png",
  },
  {
    title: "T Embed Boot Screen",
    description: "Size 320x170",
    category: "tembed",
    iconColor: "#ff6b00",
    downloadUrl: "https://mega.nz/folder/HiYgTJzY#mwxltk0WtKbembEi-K6Pow",
    previewImage: "picture/Boot_Screen.gif",
  },

  //M5stick (m5stick)

  {
    title: "M5 Stick Square",
    description: "By D7FEX",
    category: "m5stick",
    iconColor: "#ff6b00",
    downloadUrl: "https://mega.nz/folder/T2gURZbb#Y5OH3nLP-ovZh2K6Nnk_tg",
    previewImage: "picture/M5-Stick_Square.png",
  },
  {
    title: "M5 Stick Boot Screen",
    description: "Size 240x235",
    category: "m5stick",
    iconColor: "#ff6b00",
    downloadUrl: "https://mega.nz/folder/nzhgwYJD#TE4_Y5fcrFxDenQPniz-Ig",
    previewImage: "picture/Boot_Screen.gif",
  },

  // {
  //   title: "M5 Stick PCB", // V1
  //   description: "By Popin",
  //   category: "m5stick",
  //   iconColor: "#ff6b00",
  //   downloadUrl: "https://poppin.info/products/m5stickc-pcb-for-nrf24-cc1101",
  //   previewImage: "M5-Stick_PCB_Poppin.png"
  // },

  {
    title: "M5 Stick DESTROYER PCB", //V2
    description: "By Popin (V2)",
    category: "m5stick",
    iconColor: "#ff6b00",
    downloadUrl: "https://poppin.info/products/m5stickc-pcb-v2-pre-order",
    previewImage: "picture/M5-Stick_DESTROYER_PCB_Poppin.png",
  },
  {
    title: "M5 Stick PCB",
    description: "By Hack Lab",
    category: "m5stick",
    iconColor: "#ff6b00",
    downloadUrl: "https://www.hacklab-shop.com/",
    previewImage: "picture/M5-Stick_PCB_Hack Lab.png",
  },

  // {
  //   title: "",
  //   description: "",
  //   category: "",
  //   iconColor: "#ff6b00",
  //   downloadUrl: "",
  //   previewImage: ""
  // },
];

const downloadsGrid = document.querySelector(".downloads-grid");
const searchInput = document.getElementById("searchInput");
const categoryBtns = document.querySelectorAll(".category-btn");
const template = document.getElementById("download-item-template");

let currentCategory = "script";
let searchTerm = "";

function createDownloadItem(item) {
  const clone = template.content.cloneNode(true);

  if (item.category !== "tools" && item.previewImage) {
    const img = document.createElement("img");
    img.src = item.previewImage;
    img.alt = item.title;

    clone
      .querySelector(".download-item")
      .insertBefore(img, clone.querySelector(".title"));
  }

  clone.querySelector(".title").textContent = item.title;
  clone.querySelector(".description").textContent = item.description;
  clone.querySelector(".size").textContent = item.size;

  const downloadBtn = clone.querySelector(".download-btn");
  downloadBtn.addEventListener("click", () => {
    window.location.href = item.downloadUrl;
  });

  return clone;
}

function filterItems() {
  return downloadItems.filter((item) => {
    const matchesCategory =
      currentCategory === "all" || item.category === currentCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });
}

function updateDisplay() {
  downloadsGrid.innerHTML = "";
  const filtered = filterItems();
  filtered.forEach((item) => {
    downloadsGrid.appendChild(createDownloadItem(item));
  });
}

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  updateDisplay();
});

categoryBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    updateDisplay();
  });
});

updateDisplay();
