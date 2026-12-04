$(document).ready(function (t) {

    t.ajax({
        url: "./scripts/ajax/top-bar.html",
        type: "GET",
        dataType: "html",
        async: false,
        success: function (a, p, e) {
            t("#top-bar").html(a);
        }
    });


    t.ajax({
        url: "./scripts/ajax/home-top-menu-part.html",
        type: "GET",
        dataType: "html",
        async: false,
        success: function (a, p, e) {
            t("#navmenu-main").html(a);
        }
    });

    t.ajax({
        url: "./scripts/ajax/home-bottom-menu-part.html",
        type: "GET",
        dataType: "html",
        async: false,
        success: function (a, p, e) {
            t("#footer").html(a);
        }
    });

    t.ajax({
        url: "./scripts/ajax/home-cta-section-part.html",
        type: "GET",
        dataType: "html",
        async: false,
        success: function (a, p, e) {
            t("#cta-section").html(a);
        }
    });

});



