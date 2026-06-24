window.onload = () => {
  const form = document.getElementById("contactForm");
  form.onsubmit = (event) => {
    event.preventDefault();
    $("#submit-loader").show();
    const data = new FormData(event.target);
    fetch(event.target.action, {
      method: form.method,
      body: data,
      headers: {
        Accept: "application/json",
      },
    })
      .then((response) => {
        $("#submit-loader").hide();
        $("#message-success").show();
        form.reset();
      })
      .catch((error) => {
        $("#message-success").hide();
        $("#submit-loader").hide();
        $("#message-warning").html(
          "Error sending the form. You can also reach me by email or WhatsApp."
        );
        $("#message-warning").show();
      });
  };
};

