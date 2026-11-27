

/* =========================
   CUSTOM KEY CURSOR & TOY BOX
========================= */
const keyCursor = document.getElementById("keyCursor");
const toyBoxScene = document.getElementById("toyBoxScene");

window.addEventListener("mousemove", (e) => {
    if (keyCursor) {
        keyCursor.style.left = `${e.clientX}px`;
        keyCursor.style.top = `${e.clientY}px`;
    }
});

let isBoxOpened = false;

if (toyBoxScene) {
    toyBoxScene.addEventListener("click", () => {
        if (!isBoxOpened) {
            toyBoxScene.classList.add("opened");
            isBoxOpened = true;
        }
    });
}

/* =========================
   FALLING STARS GENERATOR
========================= */
const introStarsContainer = document.getElementById("introStars");

function spawnStar() {
    if (!introStarsContainer) return;

    const star = document.createElement("span");
    star.classList.add("falling-star");
    star.textContent = "⭐";

    const leftPos = Math.random() * 98;
    const size = Math.floor(Math.random() * 16) + 20;
    const duration = (Math.random() * 2.5 + 3.5).toFixed(1);

    star.style.left = `${leftPos}vw`;
    star.style.fontSize = `${size}px`;
    star.style.animationDuration = `${duration}s`;

    introStarsContainer.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, parseFloat(duration) * 1000);
}

let starInterval = setInterval(spawnStar, 400);

/* =========================
   INTRO TYPING & START BUTTON
========================= */
const typingText = document.getElementById("typing-text");
const message =
    "Haii!! Selamat datang di web SDGs Viola. Ayok kita mulai!";

const startBtn = document.getElementById("startBtn");
const intro = document.getElementById("intro");
const mainWebsite = document.getElementById("mainWebsite");

let index = 0;

window.addEventListener("load", () => {
    if (sessionStorage.getItem("introSudahMuncul") === "true") {

        if (intro) {
            intro.classList.add("hide");
            intro.style.display = "none";
        }

        if (mainWebsite) {
            mainWebsite.classList.add("show");
        }

        document.body.style.overflow = "auto";
        document.body.classList.remove("custom-cursor-body");

        if (keyCursor) {
            keyCursor.style.display = "none";
        }

        clearInterval(starInterval);

    } else {

        function typeWriter() {
            if (typingText && index < message.length) {
                typingText.textContent += message.charAt(index);
                index++;
                setTimeout(typeWriter, 50);
            }
        }

        setTimeout(typeWriter, 700);
    }
});

if (startBtn) {
    startBtn.addEventListener("click", () => {

        sessionStorage.setItem("introSudahMuncul", "true");

        if (intro) intro.classList.add("hide");
        if (mainWebsite) mainWebsite.classList.add("show");

        document.body.style.overflow = "auto";
        document.body.classList.remove("custom-cursor-body");

        if (keyCursor) keyCursor.style.display = "none";

        clearInterval(starInterval);

        setTimeout(() => {
            if (intro) intro.style.display = "none";
        }, 900);
    });
}
                                                                                    

/* =========================
   DROPDOWN MENU
========================= */
const dropdowns = document.querySelectorAll(".nav-dropdown");

dropdowns.forEach(dropdown => {
    const trigger = dropdown.querySelector(".dropdown-trigger");

    if (!trigger) return;

    trigger.addEventListener("click", (event) => {
        event.stopPropagation();

        dropdowns.forEach(other => {
            if (other !== dropdown) {
                other.classList.remove("open");

                other.querySelector(".dropdown-trigger")
                    ?.setAttribute("aria-expanded", "false");
            }
        });

        const isOpen = dropdown.classList.toggle("open");
        trigger.setAttribute("aria-expanded", isOpen);
    });
});

document.addEventListener("click", () => {
    dropdowns.forEach(dropdown => {
        dropdown.classList.remove("open");

        dropdown.querySelector(".dropdown-trigger")
            ?.setAttribute("aria-expanded", "false");
    });
});

document.querySelectorAll(".dropdown-menu a").forEach(link => {
    link.addEventListener("click", () => {
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove("open");

            dropdown.querySelector(".dropdown-trigger")
                ?.setAttribute("aria-expanded", "false");
        });
    });
});

/* ==================================================
   17 INTERACTIVE SDGs CARDS
================================================== */
const sdgsCardsData = [
    {
        name: "Tanpa Kemiskinan",
        description: "Mengakhiri kemiskinan dan memastikan semua orang mendapatkan kebutuhan dasar, seperti makanan, tempat tinggal, pendidikan, dan kehidupan yang layak."
    },
    {
        name: "Tanpa Kelaparan",
        description: "Mengakhiri kelaparan, memperbaiki gizi, meningkatkan ketahanan pangan, dan mendukung pertanian yang berkelanjutan."
    },
    {
        name: "Kehidupan Sehat dan Sejahtera",
        description: "Memastikan semua orang mendapatkan pelayanan kesehatan yang baik dan memiliki kesempatan untuk hidup sehat."
    },
    {
        name: "Pendidikan Berkualitas",
        description: "Memberikan pendidikan yang berkualitas, adil, dan merata agar semua orang memiliki kesempatan untuk belajar."
    },
    {
        name: "Kesetaraan Gender",
        description: "Memberikan hak dan kesempatan yang sama bagi perempuan dan laki-laki dalam berbagai bidang kehidupan."
    },
    {
        name: "Air Bersih dan Sanitasi Layak",
        description: "Memastikan semua orang mendapatkan air bersih dan fasilitas sanitasi yang aman serta layak."
    },
    {
        name: "Energi Bersih dan Terjangkau",
        description: "Menyediakan energi yang terjangkau, dapat diandalkan, dan lebih ramah lingkungan bagi semua orang."
    },
    {
        name: "Pekerjaan Layak dan Pertumbuhan Ekonomi",
        description: "Mendorong pertumbuhan ekonomi dan menyediakan pekerjaan yang layak, aman, serta memberikan kesempatan bagi masyarakat."
    },
    {
        name: "Industri, Inovasi dan Infrastruktur",
        description: "Membangun infrastruktur yang kuat, mengembangkan industri, dan mendorong inovasi serta teknologi."
    },
    {
        name: "Berkurangnya Kesenjangan",
        description: "Mengurangi perbedaan kesempatan dan kesejahteraan di dalam masyarakat maupun antarnegara."
    },
    {
        name: "Kota dan Permukiman yang Berkelanjutan",
        description: "Menciptakan kota dan tempat tinggal yang aman, nyaman, inklusif, serta ramah lingkungan."
    },
    {
        name: "Konsumsi dan Produksi yang Bertanggung Jawab",
        description: "Menggunakan barang dan sumber daya secara bijak, mengurangi sampah, serta menghindari pembelian dan penggunaan barang secara berlebihan."
    },
    {
        name: "Penanganan Perubahan Iklim",
        description: "Mengambil tindakan untuk menghadapi perubahan iklim dan mengurangi dampaknya terhadap bumi."
    },
    {
        name: "Ekosistem Lautan",
        description: "Melindungi laut, menjaga kehidupan bawah laut, dan menggunakan sumber daya laut secara berkelanjutan."
    },
    {
        name: "Ekosistem Daratan",
        description: "Melindungi hutan, menjaga keanekaragaman hayati, dan mencegah kerusakan lingkungan di daratan."
    },
    {
        name: "Perdamaian, Keadilan dan Kelembagaan yang Tangguh",
        description: "Menciptakan masyarakat yang damai, memberikan keadilan bagi semua orang, dan membangun lembaga yang bertanggung jawab."
    },
    {
        name: "Kemitraan untuk Mencapai Tujuan",
        description: "Mendorong kerja sama antara negara, organisasi, perusahaan, dan masyarakat untuk mencapai tujuan pembangunan berkelanjutan."
    }
];

/* =========================
   CREATE 17 FLIP CARDS
========================= */
const sdgsCardsContainer = document.getElementById("sdgsCards");

if (sdgsCardsContainer) {
    sdgsCardsData.forEach((goal, index) => {
        const card = document.createElement("button");

        card.type = "button";
        card.classList.add("sdgs-flip-card");
        card.setAttribute("aria-pressed", "false");
        card.setAttribute("aria-label", `Balik kartu SDG ${index + 1}`);

        card.innerHTML = `
            <div class="sdgs-card-inner">
                <div class="sdgs-card-front">
                    <img
                        src="sdgs${index + 1}.png"
                        alt="Ikon SDG ${index + 1}"
                    >

                    <span class="sdgs-card-number">
                        SDG ${index + 1}
                    </span>

                    <span class="sdgs-card-name">
                        ${goal.name}
                    </span>
                </div>

                <div class="sdgs-card-back">
                    <h3>SDG ${index + 1}</h3>
                    <p>${goal.description}</p>
                </div>
            </div>
        `;

        card.addEventListener("click", () => {
            const isFlipped = card.classList.toggle("flipped");
            card.setAttribute("aria-pressed", String(isFlipped));
        });

        sdgsCardsContainer.appendChild(card);
    });
}

/* ==================================================
   INTERACTIVE SDGs BOOK: CONTRIBUTION TO INDONESIA
================================================== */
const sdgsData = [
    {
        name: "Tanpa Kemiskinan",
        description: "Dengan mengurangi kemiskinan, masyarakat Indonesia bisa mendapatkan kehidupan yang lebih layak. Mereka juga memiliki kesempatan lebih besar untuk memperoleh pendidikan, kesehatan, dan pekerjaan."
    },
    {
        name: "Tanpa Kelaparan",
        description: "Tujuan ini membantu Indonesia meningkatkan ketahanan pangan dan memperbaiki gizi masyarakat. Pertanian yang lebih baik juga dapat membantu petani dan menjaga persediaan makanan."
    },
    {
        name: "Kehidupan Sehat dan Sejahtera",
        description: "Masyarakat yang sehat dapat belajar dan bekerja dengan lebih baik. Pelayanan kesehatan yang merata juga membantu Indonesia meningkatkan kualitas hidup penduduknya."
    },
    {
        name: "Pendidikan Berkualitas",
        description: "Pendidikan yang berkualitas membantu masyarakat Indonesia memiliki pengetahuan dan keterampilan. Dengan begitu, generasi muda bisa lebih siap menghadapi masa depan dan membangun negara."
    },
    {
        name: "Kesetaraan Gender",
        description: "Kesempatan yang sama bagi perempuan dan laki-laki membuat lebih banyak orang bisa berkontribusi dalam pembangunan Indonesia, baik dalam pendidikan, pekerjaan, maupun kepemimpinan."
    },
    {
        name: "Air Bersih dan Sanitasi Layak",
        description: "Akses air bersih dan sanitasi yang baik dapat mengurangi risiko penyakit. Hal ini membantu masyarakat hidup lebih sehat dan membuat lingkungan tempat tinggal menjadi lebih layak."
    },
    {
        name: "Energi Bersih dan Terjangkau",
        description: "Energi yang bersih dan mudah dijangkau dapat mendukung kegiatan rumah tangga, sekolah, dan industri. Indonesia juga bisa mengurangi ketergantungan pada sumber energi yang mencemari lingkungan."
    },
    {
        name: "Pekerjaan Layak dan Pertumbuhan Ekonomi",
        description: "Pekerjaan yang layak membantu masyarakat memperoleh penghasilan dan meningkatkan kesejahteraan keluarga. Pertumbuhan ekonomi juga dapat membuka lebih banyak kesempatan kerja di Indonesia."
    },
    {
        name: "Industri, Inovasi dan Infrastruktur",
        description: "Infrastruktur yang baik dan perkembangan teknologi dapat membantu kegiatan ekonomi serta mempermudah hubungan antarwilayah. Industri dan inovasi juga dapat membuat Indonesia lebih maju."
    },
    {
        name: "Berkurangnya Kesenjangan",
        description: "Mengurangi kesenjangan dapat membuat masyarakat dari berbagai daerah memiliki kesempatan yang lebih adil. Pembangunan Indonesia pun bisa dirasakan lebih merata."
    },
    {
        name: "Kota dan Permukiman yang Berkelanjutan",
        description: "Kota yang aman, tertata, dan ramah lingkungan dapat meningkatkan kenyamanan masyarakat. Transportasi dan tempat tinggal yang lebih baik juga mendukung kehidupan sehari-hari."
    },
    {
        name: "Konsumsi dan Produksi yang Bertanggung Jawab",
        description: "Kebiasaan menggunakan barang secara bijak dapat mengurangi sampah dan pemborosan sumber daya. Jika masyarakat dan perusahaan menerapkannya, lingkungan Indonesia akan lebih terjaga."
    },
    {
        name: "Penanganan Perubahan Iklim",
        description: "Tindakan menghadapi perubahan iklim dapat membantu Indonesia mengurangi dampak banjir, kekeringan, dan bencana lainnya. Lingkungan yang lebih terjaga juga penting bagi kehidupan generasi mendatang."
    },
    {
        name: "Ekosistem Lautan",
        description: "Melindungi laut dapat menjaga keanekaragaman hayati dan sumber daya perikanan Indonesia. Hal ini juga mendukung kehidupan nelayan dan masyarakat yang tinggal di daerah pesisir."
    },
    {
        name: "Ekosistem Daratan",
        description: "Menjaga hutan dan lingkungan daratan dapat melindungi hewan serta tumbuhan. Hutan yang terawat juga membantu menjaga keseimbangan alam dan mengurangi risiko kerusakan lingkungan."
    },
    {
        name: "Perdamaian, Keadilan dan Kelembagaan yang Tangguh",
        description: "Keadilan dan lembaga yang bertanggung jawab dapat menciptakan masyarakat yang lebih aman dan percaya kepada pemerintah. Hal ini penting agar pembangunan Indonesia berjalan dengan baik."
    },
    {
        name: "Kemitraan untuk Mencapai Tujuan",
        description: "Kerja sama antara pemerintah, masyarakat, sekolah, perusahaan, dan negara lain dapat membantu Indonesia menyelesaikan berbagai masalah. Dengan bekerja sama, tujuan pembangunan bisa lebih mudah dicapai."
    }
];

/* =========================
   BOOK ELEMENTS & TABS
========================= */
const bookTabs = document.getElementById("bookTabs");

const pageNumber = document.getElementById("pageNumber");
const goalImage = document.getElementById("goalImage");
const goalName = document.getElementById("goalName");
const goalTitle = document.getElementById("goalTitle");
const goalDescription = document.getElementById("goalDescription");

const previousGoal = document.getElementById("previousGoal");
const nextGoal = document.getElementById("nextGoal");
const bookCounter = document.getElementById("bookCounter");

let currentGoal = 0;

/* =========================
   CREATE 17 NUMBER TABS
========================= */
if (bookTabs) {
    sdgsData.forEach((goal, index) => {
        const tab = document.createElement("button");

        tab.classList.add("book-tab");
        tab.textContent = index + 1;
        tab.type = "button";

        tab.setAttribute(
            "aria-label",
            "Lihat SDG " + (index + 1) + ": " + goal.name
        );

        tab.addEventListener("click", () => {
            showGoal(index);
        });

        bookTabs.appendChild(tab);
    });
}

/* =========================
   SHOW SELECTED SDG
========================= */
function showGoal(index) {
    currentGoal = index;

    const selectedGoal = sdgsData[index];

    if (pageNumber) {
        pageNumber.textContent = "SDG " + (index + 1);
    }

    if (goalName) {
        goalName.textContent = selectedGoal.name;
    }

    if (goalTitle) {
        goalTitle.textContent = selectedGoal.name;
    }

    if (goalDescription) {
        goalDescription.textContent = selectedGoal.description;
    }

    if (goalImage) {
        goalImage.src = "sdgs" + (index + 1) + ".png";
        goalImage.alt = "Ikon SDG " + (index + 1);
    }

    if (bookCounter) {
        bookCounter.textContent = (index + 1) + " / 17";
    }

    /* HIGHLIGHT ANGKA YANG DIPILIH */
    const allTabs = document.querySelectorAll(".book-tab");

    allTabs.forEach((tab, tabIndex) => {
        tab.classList.toggle(
            "active",
            tabIndex === index
        );
    });

    /* PREVIOUS DAN NEXT */
    if (previousGoal) {
        previousGoal.disabled = index === 0;
    }

    if (nextGoal) {
        nextGoal.disabled = index === sdgsData.length - 1;
    }
}

/* =========================
   PREVIOUS BUTTON
========================= */
if (previousGoal) {
    previousGoal.addEventListener("click", () => {
        if (currentGoal > 0) {
            showGoal(currentGoal - 1);
        }
    });
}

/* =========================
   NEXT BUTTON
========================= */
if (nextGoal) {
    nextGoal.addEventListener("click", () => {
        if (currentGoal < sdgsData.length - 1) {
            showGoal(currentGoal + 1);
        }
    });
}

/* =========================
   SHOW FIRST SDG
========================= */
showGoal(0);