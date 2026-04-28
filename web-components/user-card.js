class UserCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const name = this.getAttribute('name') || 'Usuario';
    const email = this.getAttribute('email') || 'correo@email.com';
    const image = this.getAttribute('image') || 'https://via.placeholder.com/100';

    this.shadowRoot.innerHTML = `
      <style>
        .card {
          font-family: Arial;
          border: 1px solid #ccc;
          border-radius: 10px;
          padding: 15px;
          width: 250px;
          text-align: center;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        img {
          width: 100px;
          border-radius: 50%;
        }
      </style>

      <div class="card">
        <img src="${image}">
        <h3>${name}</h3>
        <p>${email}</p>
      </div>
    `;
  }
}

customElements.define('user-card', UserCard);