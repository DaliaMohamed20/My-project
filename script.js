$(function() {
  // تبديل الألوان بين الوضع الفاتح والداكن
  $('#theme-toggle').click(function() {
    let dark = $('html').attr('data-bs-theme') === 'dark';
    $('html').attr('data-bs-theme', dark ? 'light' : 'dark');
    $(this).text(dark ? '🌙 Dark Mode' : '☀️ Light Mode');
  });

  // تصفية المشاريع حسب النوع
  $('.filter-btn').click(function() {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    let type = $(this).data('filter');
    $('.project-item').each(function() {
      $(this).toggle(type === 'all' || $(this).data('category') === type);
    });
  });

  // عرض تفاصيل المشروع في نافذة
  $('.project-details').click(function() {
    $('#modalTitle').text($(this).data('title'));
    $('#modalDescription').text($(this).data('description'));
    bootstrap.Modal.getOrCreateInstance('#projectModal').show();
  });

  // التحقق من الحقول أثناء الكتابة
  $('#contactForm input').on('input', function() {
    $(this).toggleClass('is-valid', this.checkValidity());
    $(this).toggleClass('is-invalid', !this.checkValidity());
  });

  // التحقق عند الإرسال
  $('#contactForm').submit(function(e) {
    e.preventDefault();
    let valid = true;
    $(this).find('input').each(function() {
      if (!this.checkValidity()) {
        $(this).addClass('is-invalid');
        valid = false;
      }
    });
    if (valid) {
      alert('Your message has been checked successfully!');
      this.reset();
      $(this).find('input').removeClass('is-valid is-invalid');
    }
  });
});
