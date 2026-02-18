(function () {

    function getAddress() {
        const input = document.querySelector('.hl-address-autocomplete input');
        return input ? input.value : '';
    }

    function createOrUpdateMap() {

        const address = getAddress();

        if (!address) {
            console.log("No address yet");
            return;
        }

        const encoded = encodeURIComponent(address);

        // Slide 2 container
        const slide2 = document.querySelector('.slide-no-2');

        if (!slide2) {
            return;
        }

        let mapWrapper = document.getElementById('dynamic-map-wrapper');

        if (!mapWrapper) {

            mapWrapper = document.createElement('div');
            mapWrapper.id = 'dynamic-map-wrapper';
            mapWrapper.style.margin = '20px 0';
            mapWrapper.style.position = 'relative';
            mapWrapper.style.width = '100%';
            mapWrapper.style.paddingBottom = '56.25%';
            mapWrapper.style.height = '0';
            mapWrapper.style.overflow = 'hidden';

            const iframe = document.createElement('iframe');
            iframe.id = 'dynamic-map-iframe';
            iframe.style.position = 'absolute';
            iframe.style.top = '0';
            iframe.style.left = '0';
            iframe.style.width = '100%';
            iframe.style.height = '100%';
            iframe.style.border = '0';

            mapWrapper.appendChild(iframe);

            // Insert at top of slide 2
            slide2.prepend(mapWrapper);
        }

        const iframe = document.getElementById('dynamic-map-iframe');

        iframe.src = `https://maps.google.com/maps?q=${encoded}&z=15&output=embed`;

    }


    // NEXT button click
    document.addEventListener('click', function (e) {

        if (e.target.closest('.ghl-footer-next')) {
            setTimeout(createOrUpdateMap, 600);
        }

    });


    // Address change listener
    const input = document.querySelector('.hl-address-autocomplete input');

    if (input) {

        input.addEventListener('change', createOrUpdateMap);
        input.addEventListener('blur', createOrUpdateMap);

        const observer = new MutationObserver(createOrUpdateMap);

        observer.observe(input, {
            attributes: true,
            attributeFilter: ['value']
        });
    }


})();
