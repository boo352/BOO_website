// هنا تكتب أسماء ملفات القصص والصور التي أضفتها في المجلدات
const stories = [
  
 
];

const images = [
  "1.png",
  "2.png",
  "3.png",
  "4.png",
  "5.png",
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "1.webp",
  "2.webp",
  "4.webp",
  "5.webp",
  "6.webp",
  
 
  // أضف المزيد هنا
];



// عرض الصور
const gallery = document.getElementById("gallery");
images.forEach(file => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `<img src="images/${file}" alt="">`;
  gallery.appendChild(card);
});
