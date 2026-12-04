$(document).ready(function (t) {

    t.ajax({
        url: "../scripts/ajax/inner-top-bar.html",
        type: "GET",
        dataType: "html",
        async: false,
        success: function (a, p, e) {
            t("#top-bar").html(a);
        }
    });


    t.ajax({
        url: "../scripts/ajax/inner-top-menu-part.html",
        type: "GET",
        dataType: "html",
        async: false,
        success: function (a, p, e) {
            t("#navmenu-main").html(a);
        }
    });

    t.ajax({
        url: "../scripts/ajax/inner-bottom-menu-part.html",
        type: "GET",
        dataType: "html",
        async: false,
        success: function (a, p, e) {
            t("#footer").html(a);
        }
    });

     t.ajax({
        url: "../scripts/ajax/inner-cta-section-part.html",
        type: "GET",
        dataType: "html",
        async: false,
        success: function (a, p, e) {
            t("#cta-section").html(a);
        }
    });

});



