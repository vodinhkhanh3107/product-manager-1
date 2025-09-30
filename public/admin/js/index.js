// Lọc

const statusButtons = document.querySelectorAll("[button-status]");

if (statusButtons) {
  statusButtons.forEach((item) => {
    item.addEventListener("click", () => {
      const url = new URL(window.location.href);
      const status = item.getAttribute("button-status");
      if (status) {
        url.searchParams.set("status", status);
      } else {
        url.searchParams.delete("status");
      }
      window.location.href = url;
    });
  });
}

// End Lọc

// Tim kiếm
const formSearch = document.querySelector("[form-search]");

if (formSearch) {
  formSearch.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputSearch = formSearch.querySelector("input[type='text']");
    const url = new URL(window.location.href);
    const keyword = inputSearch.value;
    if (inputSearch.value) {
      url.searchParams.set("keyword", keyword);
      window.location.href = url;
    }
  });
}
// End Tim kiếm

// Xóa tìm kiếm
const buttonDelete = document.querySelector("[button-delete]");

if (buttonDelete) {
  buttonDelete.addEventListener("click", () => {
    const url = new URL(window.location.href);
    const keyword = url.searchParams.get("keyword");
    if (keyword) {
      url.searchParams.delete("keyword");
      window.location.href = url;
    }
  });
}

//End Xóa tìm kiếm

// Phân trang

const buttonPages = document.querySelectorAll(".pagination li");
console.log(buttonPages);

if (buttonPages) {
  buttonPages.forEach((item) => {
    item.addEventListener("click", () => {
      const buttonPage = item.getAttribute("button-page");
      const url = new URL(window.location.href);
      const page = url.searchParams.get("page");
      url.searchParams.set("page", buttonPage);
      window.location.href = url;
    });
  });
}

// End phân trang

// Show alert
const alertSucces = document.querySelector("[alert]");
if(alertSucces){
  const time = Number(alertSucces.getAttribute("time-alert"));
  setTimeout(() => {
    alertSucces.classList.add("hidden");
  },time);
  console.log(time)
}

// End Show Elert