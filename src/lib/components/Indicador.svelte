<script>
    let { titulo, valor, detalhe = '' } = $props();
</script>

<article>
    <p>{titulo}</p>
    <strong>{valor}</strong>
    <small>{detalhe}</small>
</article>

<style>
    article { border: 1px solid #ccc; padding: 10px; }
    p { margin: 0; color: #555; }
    strong { display: block; font-size: 1.5rem; }
    small { color: #777; }
</style>
