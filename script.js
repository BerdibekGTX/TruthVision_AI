// Smooth scrolling for anchor links
$('a[href^="#"]').on('click', function(e) {
    e.preventDefault();
    var target = $(this.getAttribute('href'));
    if(target.length) {
        $('html, body').stop().animate({
            scrollTop: target.offset().top - 70
        }, 800);
    }
});

// Active navigation link on scroll
$(window).scroll(function() {
    var scrollPos = $(document).scrollTop();
    
    $('.nav-link').each(function() {
        var currLink = $(this);
        var refElement = $(currLink.attr("href"));
        
        if (refElement.length && refElement.position().top - 100 <= scrollPos && 
            refElement.position().top + refElement.height() > scrollPos) {
            $('.nav-link').removeClass("active");
            currLink.addClass("active");
        }
    });
});

// Highlight current page in navigation
$(document).ready(function() {
    var currentPage = window.location.pathname.split('/').pop();
    
    $('.nav-link').each(function() {
        var linkPage = $(this).attr('href');
        
        if(linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            $(this).addClass('active');
        } else {
            $(this).removeClass('active');
        }
    });
});

// Form validation and submission
$('#contactForm').on('submit', function(e) {
    e.preventDefault();
    
    var name = $('#name').val().trim();
    var email = $('#email').val().trim();
    var message = $('#message').val().trim();
    
    // Basic validation
    if(name === '' || email === '' || message === '') {
        alert('Please fill in all required fields.');
        return false;
    }
    
    // Email validation
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    // Success animation
    $(this).find('button[type="submit"]').text('Sending...').prop('disabled', true);
    
    setTimeout(function() {
        $('#contactForm')[0].reset();
        $('#contactForm button[type="submit"]').text('Send Message').prop('disabled', false);
        alert('Message sent successfully! We will get back to you soon.');
    }, 1500);
    
    return false;
});

// Fade in animation on scroll for cards
$(window).scroll(function() {
    $('.card').each(function() {
        var bottom_of_object = $(this).offset().top + $(this).outerHeight() / 3;
        var bottom_of_window = $(window).scrollTop() + $(window).height();
        
        if(bottom_of_window > bottom_of_object) {
            $(this).animate({'opacity':'1'}, 500);
        }
    });
});

// Initialize cards with opacity for fade-in effect
$(document).ready(function() {
    $('.card').css('opacity', '0');
    
    // Trigger scroll event to check visibility on page load
    setTimeout(function() {
        $(window).scroll();
    }, 100);
});

// Navbar collapse on mobile after clicking link
$('.navbar-nav>li>a').on('click', function(){
    $('.navbar-collapse').collapse('hide');
});