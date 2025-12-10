

src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js">


window.addEventListener("scroll", function() {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 150) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });




document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

  
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('active');
      i.querySelector('.faq-toggle').textContent = '+';
    });

    
    if (!isActive) {
      item.classList.add('active');
      item.querySelector('.faq-toggle').textContent = '×';
    }
  });
});




    (function() {
      emailjs.init("Vv77NbHrMmuljQnh-"); // حط هنا ال User ID
    })();

    document.getElementById("contact-form").addEventListener("submit", function(e) {
      e.preventDefault();
      emailjs.sendForm("service_nsm1cc6b", "template-sa9tj8k", this)
        .then(function() {
          alert("✅ تم إرسال رسالتك بنجاح!");
        }, function(error) {
          alert("❌ حصل خطأ: " + JSON.stringify(error));
        });
    });







 




  
  