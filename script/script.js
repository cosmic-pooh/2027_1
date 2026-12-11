window.addEventListener("load", function () {

    const loading = document.getElementById("loading");
    const logo = document.getElementById("logo");
    const siteContent = document.querySelector(".site-content");

    if (!loading || !logo) return;

    // 再読み込みかどうかを判定
    const navigation = performance.getEntriesByType("navigation")[0];
    const isReload = navigation?.type === "reload";

    // 同じタブで再訪した場合はローディングを省略
    if (sessionStorage.getItem("loadingPlayed") === "true" && !isReload) {
        loading.style.display = "none";
        if (siteContent) {
            siteContent.classList.add("is-visible");
        }
        document.body.classList.remove("is-loading");
        return;
    }

    sessionStorage.setItem("loadingPlayed", "true");


    // ローディング中はスクロール禁止
    document.body.classList.add("is-loading");
    window.scrollTo(0, 0);

    let finished = false;

    // ローディング終了処理
    function finishLoading() {

        if (finished) return;
        finished = true;

        // SVGの完成状態
        logo.classList.add("done");

        // 完成したロゴを少し表示
        setTimeout(function () {

            // ローディング画面をフェードアウト
            loading.classList.add("is-finished");

            // メインサイトを表示
            if (siteContent) {
                siteContent.classList.add("is-visible");
            }

            // フェードアウト完了後
            setTimeout(function () {

                loading.style.display = "none";

                // スクロール解除
                document.body.classList.remove("is-loading");

            }, 1000);

        }, 1500);
    }

    // VivusでSVGアニメーション開始
    if (typeof Vivus !== "undefined") {

        new Vivus("logo", {

            start: "autostart",
            duration: 250,
            type: "scenario",
            pathTimingFunction: Vivus.EASE

        }, function () {

            finishLoading();

        });

    } else {

        // Vivusが読み込めなかった場合
        finishLoading();

    }

});

/* ==========================
   PC用メガメニュー
========================== */

const csrBtn = document.getElementById("csrBtn");
const megaMenu = document.getElementById("megaMenu");
const header = document.querySelector(".header");

if (csrBtn && megaMenu && header) {

    csrBtn.addEventListener("mouseenter", () => {
        if (window.innerWidth > 767) {
            megaMenu.classList.add("show");
            csrBtn.classList.add("active");
        }
    });

    megaMenu.addEventListener("mouseenter", () => {
        megaMenu.classList.add("show");
        csrBtn.classList.add("active");
    });

    header.addEventListener("mouseleave", () => {
        megaMenu.classList.remove("show");
        csrBtn.classList.remove("active");
    });
}

/* ====================================
   NEW MOBILE NAVIGATION
==================================== */

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggle && mobileMenu) {

  const workItem = mobileMenu.querySelector(
    '[data-menu="work"]'
  );

  const workButton = workItem?.querySelector(
    ".mobile-work-button"
  );

  // メニューを開く・閉じる
  function setMenu(open) {

    mobileMenu.classList.toggle("show", open);
    menuToggle.classList.toggle("active", open);
    document.body.classList.toggle("menu-open", open);

    menuToggle.setAttribute(
      "aria-expanded",
      String(open)
    );

    menuToggle.setAttribute(
      "aria-label",
      open ? "メニューを閉じる" : "メニューを開く"
    );

    mobileMenu.inert = !open;

    if (!open && workItem) {
      workItem.classList.remove("active");

      if (workButton) {
        workButton.setAttribute("aria-expanded", "false");
      }
    }
  }

  // ハンバーガーボタン
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("show");
    setMenu(!isOpen);
  });

  // Workのアコーディオン
  if (workItem && workButton) {

    workButton.addEventListener("click", () => {

      const isActive = workItem.classList.toggle("active");

      workButton.setAttribute(
        "aria-expanded",
        String(isActive)
      );

    });
  }

  // リンクを押したら閉じる
  mobileMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
      setMenu(false);
    });

  });

  // ESCキーで閉じる
  document.addEventListener("keydown", (event) => {

    if (
      event.key === "Escape" &&
      mobileMenu.classList.contains("show")
    ) {
      setMenu(false);
      menuToggle.focus();
    }

  });

  // PC表示に戻ったら閉じる
  window.addEventListener("resize", () => {

    if (window.innerWidth > 767) {
      setMenu(false);
    }

  });

  // 初期状態
  setMenu(false);
}

// ページトップへ戻るボタン
document.addEventListener("DOMContentLoaded", function () {

    const pageTop = document.getElementById("page-top");

    if (!pageTop) return;

    // スクロール量によって表示・非表示
    function togglePageTop() {
        if (window.scrollY >= 300) {
            pageTop.classList.add("show");
        } else {
            pageTop.classList.remove("show");
        }
    }

    // スクロールしたとき
    window.addEventListener("scroll", togglePageTop, {
        passive: true
    });

    // ページ読み込み時にも確認
    togglePageTop();

    // クリックすると一番上へ
    pageTop.addEventListener("click", function (e) {
        e.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});

/* ==========================
   作品画像の拡大表示
========================== */

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("image-modal");
    const modalImage = document.getElementById("modal-image");
    const images = document.querySelectorAll(".works-grid img");

    if (!modal || !modalImage) return;

    const closeButton = modal.querySelector(".modal-close");

    // 画像を拡大する
    images.forEach(function (image) {

        function openImage() {
            modalImage.src = image.currentSrc || image.src;
            modalImage.alt = image.alt;

            modal.showModal();
            document.body.classList.add("modal-open");
        }

        image.addEventListener("click", openImage);

        // キーボード操作にも対応
        image.tabIndex = 0;
        image.setAttribute("role", "button");

        image.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openImage();
            }
        });
    });

    // ×ボタンで閉じる
    closeButton.addEventListener("click", function () {
        modal.close();
    });

    // 画像の外側をクリックすると閉じる
    modal.addEventListener("click", function (e) {
        if (e.target === modal) {
            modal.close();
        }
    });

    // 閉じたときにスクロールを解除
    modal.addEventListener("close", function () {
        document.body.classList.remove("modal-open");
    });

});

function adjustPageTop() {
   const button = document.getElementById("page-top");
   const footer = document.querySelector("footer");
   if (!button || !footer) return;
   if (window.innerWidth <= 767) {
       const footerTop = footer.getBoundingClientRect().top;
       const windowHeight = window.innerHeight;
       const overlap = windowHeight - footerTop;
       button.style.bottom = Math.max(15, overlap + 15) + "px";
   } else {
       button.style.bottom = "";
   }
}
window.addEventListener("scroll", adjustPageTop);
window.addEventListener("resize", adjustPageTop);
window.addEventListener("load", adjustPageTop);

document.addEventListener("DOMContentLoaded", () => {

    if (!("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll(
        ".work-heading, .works-grid img"
    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });

    }, {
        threshold: 0.1
    });

    targets.forEach((target, index) => {
        target.classList.add("scroll-reveal");

        target.style.setProperty(
            "--reveal-delay",
            `${(index % 3) * 0.12}s`
        );

        observer.observe(target);
    });

});