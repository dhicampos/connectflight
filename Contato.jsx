import React, { useState } from 'react';

// Página de contato com formulário simples para envio de mensagem.
const Contato = () => {
  const [formData, setFormData] = useState({ nome: '', email: '', mensagem: '' });

  // Atualiza o estado do formulário conforme o usuário digita.
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Trata o envio do formulário. Neste projeto de exemplo apenas exibe um alert.
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Mensagem enviada! Em breve entraremos em contato.');
    setFormData({ nome: '', email: '', mensagem: '' });
  };

  return (
    <section className="page">
      <h2>Contato</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Nome:
          <input
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Mensagem:
          <textarea
            name="mensagem"
            value={formData.mensagem}
            onChange={handleChange}
            required
          />
        </label>
        <button type="submit">Enviar</button>
      </form>
    </section>
  );
};

export default Contato;