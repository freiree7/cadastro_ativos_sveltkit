<script>
    import "../app.css";
    let { children } = $props();
</script>

<header class="topbar">
    <div class="shell nav-inner">
        <a class="brand" href="/">Ativos.kit</a>
        <nav aria-label="Navegação principal">
            <a href="/">Painel</a>
            <a href="/sobre">Sobre a PoC</a>
        </nav>
    </div>
</header>
{@render children()}
