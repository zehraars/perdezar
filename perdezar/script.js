document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const selectedModel = params.get("model");
  const modelSelect = document.getElementById("perde-modeli");

  if (selectedModel && modelSelect) {
    modelSelect.value = selectedModel;
  }
  const orderForm = document.querySelector(".order-form");
  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const adSoyad = document.getElementById("ad-soyad")?.value.trim();
      const telefon = document.getElementById("telefon")?.value.trim();
      const model = document.getElementById("perde-modeli")?.value;
      const olcu = document.getElementById("pencere-olcusu")?.value.trim();

      if (!adSoyad || !telefon || !model || !olcu) return;

      const orders = JSON.parse(localStorage.getItem("perdezar_orders") || "[]");
      orders.push({ adSoyad, telefon, model, olcu, tarih: new Date().toISOString() });
      localStorage.setItem("perdezar_orders", JSON.stringify(orders));

      showFormMessage(orderForm, `Talebiniz alındı, ${adSoyad}. En kısa sürede aranacaksınız.`);
      orderForm.reset();
    });
  }

  const reviewForm = document.querySelector(".review-form");
  if (reviewForm) {
    const listContainer = ensureReviewsList(reviewForm);
    renderReviews(listContainer);

    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const ad = document.getElementById("gorus-ad")?.value.trim();
      const eposta = document.getElementById("eposta")?.value.trim();
      const puan = document.getElementById("puan")?.value;
      const metin = document.getElementById("gorus-metni")?.value.trim();

      if (!ad || !eposta || !puan || !metin) return;

      const reviews = JSON.parse(localStorage.getItem("perdezar_reviews") || "[]");
      reviews.unshift({ ad, puan, metin });
      localStorage.setItem("perdezar_reviews", JSON.stringify(reviews));

      renderReviews(listContainer);
      showFormMessage(reviewForm, "Görüşünüz kaydedildi, teşekkür ederiz.");
      reviewForm.reset();
    });
  }
});

function showFormMessage(form, text) {
  let msg = form.parentElement.querySelector(".js-feedback");
  if (!msg) {
    msg = document.createElement("p");
    msg.className = "js-feedback";
    msg.style.marginTop = "10px";
    msg.style.fontSize = "12.5px";
    msg.style.color = "#634632";
    msg.style.fontWeight = "600";
    form.appendChild(msg);
  }
  msg.textContent = text;
}

function ensureReviewsList(form) {
  let box = document.getElementById("saved-reviews");
  if (!box) {
    box = document.createElement("div");
    box.id = "saved-reviews";
    box.style.marginTop = "16px";
    box.style.display = "flex";
    box.style.flexDirection = "column";
    box.style.gap = "8px";
    form.parentElement.appendChild(box);
  }
  return box;
}

function renderReviews(container) {
  const reviews = JSON.parse(localStorage.getItem("perdezar_reviews") || "[]");
  container.innerHTML = "";

  reviews.slice(0, 3).forEach((item) => {
    const card = document.createElement("div");
    card.style.border = "1px solid #e7dfd3";
    card.style.borderRadius = "6px";
    card.style.padding = "10px 12px";
    card.style.fontSize = "12px";
    card.style.background = "#faf7f2";

    const title = document.createElement("strong");
    title.textContent = `${item.ad} · ${item.puan}/5`;

    const body = document.createElement("p");
    body.style.marginTop = "4px";
    body.style.color = "#5a4f46";
    body.textContent = item.metin;

    card.append(title, body);
    container.appendChild(card);
  });
}