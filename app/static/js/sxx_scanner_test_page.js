"use strict";
document.addEventListener('DOMContentLoaded', function () {
    const letFormSelect = document.querySelector('form');
    letFormSelect.addEventListener('submit', function (event) {
        //event listener will see if url form gets  submitted with valid url
        event.preventDefault(); // stop the form from refreshing page
        const radar = document.getElementById('loading-spinner');
        const status = document.getElementById('status');
        const submitButton = this.querySelector('button[type="submit"]');
        const resultsContainer = document.getElementById('result_display');
        // Type guards to ensure proper element types
        //better than just using type asssetions everywhere.
        if (!(submitButton instanceof HTMLButtonElement) ||
            !(radar instanceof HTMLElement) ||
            !(status instanceof HTMLElement) ||
            !(resultsContainer instanceof HTMLElement)) {
            return;
        }
        //when form is submitted, this should hopefully disable the submit button during scan process
        //when it gets to finally promise, it should enable.
        submitButton.disabled = true;
        //will show the loading element, while clearing any previous results.
        radar.style.display = 'flex';
        status.textContent = 'Starting scan...';
        resultsContainer.innerHTML = ' ';
        fetch('/scan', {
            method: 'POST',
            //method specifies the request.
            //form data construct collects all form data
            //this refers to form element
            body: new FormData(this)
            //jsonifies data from html
        }).then(response => response.json()).then(data => {
            if (data.error) {
                resultsContainer.innerHTML = `<div class="error">${data.error}</div>`;
            }
            else {
                let html = `<h2>Scan Results</h2>
                    <p class="scaned_url_text">Scanned URL: ${data.results.url}</p>
                    <p class="found_forms_text">Forms Found: ${data.results.form_count}</p>`;
                if (data.results.vulnerable_forms.length > 0) {
                    html += `<p id="vul_detected_notification_TRUE">XSS vulnerabilities found!!</p>`;
                    data.results.vulnerable_forms.forEach((form) => {
                        html += `
                <div class="vulnerable-form">
                    <p class="form_action_text">Action: ${form.action}</p>
                    <p class="form_method_text">Method: ${form.details.method}</p>
                </div>
            `;
                    });
                }
                else {
                    html += `<p id="vul_detected_notification_FALSE">No vulnerabilities found...</p>`;
                }
                resultsContainer.innerHTML = html;
            }
        })
            .catch(error => {
            resultsContainer.innerHTML = `<div class="error">Scan failed!: ${error.message}</div>`;
        }).finally(() => {
            radar.style.display = 'none';
            submitButton.disabled = false;
        });
    });
    const activeInputState = document.getElementById('scan-text-input'); //exclaiminatin mark tels ts that the obj will return a value
    // Also works with this syntax:  " if(activeInputState){kode}"
    activeInputState.addEventListener('click', () => {
        activeInputState.classList.add('clicked-state');
    });
    const scanButtonWeiner = document.getElementById('scan-button');
    //I don't think this does anything?
});
