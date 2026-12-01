<script>
    import { enhance } from "$app/forms";
    import Indicador from "$lib/components/Indicador.svelte";

    // data vem de +page.server.js; form contém a resposta das ações.
    let { data, form } = $props();
    let busca = $state("");
    let filtro = $state("Todos");

    // Os valores são recalculados quando suas dependências mudam.
    let disponiveis = $derived(
        data.ativos.filter((a) => a.status === "Disponível").length,
    );
    let emUso = $derived(data.ativos.length - disponiveis);
    let visiveis = $derived(
        data.ativos.filter((a) => {
            const texto = `${a.codigo} ${a.nome}`.toLowerCase();
            return (
                texto.includes(busca.trim().toLowerCase()) &&
                (filtro === "Todos" || a.status === filtro)
            );
        }),
    );
</script>

<svelte:head><title>Ativos.kit | Painel</title></svelte:head>
<main class="shell main">
    <h1>Cadastro de ativos</h1>
    <section class="stats" aria-label="Indicadores">
        <Indicador
            titulo="Total de ativos"
            valor={data.ativos.length}
            detalhe="Registros cadastrados"
        />
        <Indicador
            titulo="Disponíveis"
            valor={disponiveis}
            detalhe="Prontos para uso"
        />
        <Indicador
            titulo="Em uso"
            valor={emUso}
            detalhe="Equipamentos ocupados"
        />
    </section>

    <section class="panel">
        <div class="section-title">
            <div>
                <h2>Novo ativo</h2>
            </div>
        </div>
        <form
            class="create-form"
            method="POST"
            action="?/cadastrar"
            use:enhance
        >
            <label>
                Código<input
                    name="codigo"
                    placeholder="Ex.: NTB-004"
                    maxlength="24"
                    required
                />
            </label>
            <label>
                Nome do equipamento<input
                    name="nome"
                    placeholder="Ex.: Notebook Dell"
                    maxlength="80"
                    required
                />
            </label>
            <button class="primary" type="submit">+ Cadastrar</button>
        </form>
        {#if form?.mensagem}
            <p class:erro={!form.sucesso} class="feedback" role="status">
                {form.mensagem}
            </p>
        {/if}
    </section>

    <section class="panel">
        <div class="section-title">
            <div>
                <h2>Inventário</h2>
                <p>{visiveis.length} de {data.ativos.length} ativos exibidos</p>
            </div>
        </div>
        <div class="filters">
            <label>
                Buscar ativo<input
                    type="search"
                    bind:value={busca}
                    placeholder="Código ou nome"
                />
            </label>
            <label>
                Status<select bind:value={filtro}>
                    <option>Todos</option><option>Disponível</option><option>
                        Em uso
                    </option>
                </select>
            </label>
        </div>
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>Código</th><th>Equipamento</th><th>Status</th><th>
                            Ações
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {#each visiveis as ativo (ativo.codigo)}
                        <tr>
                            <td class="code">{ativo.codigo}</td><td>
                                {ativo.nome}
                            </td>
                            <td>
                                <span
                                    class="status"
                                    class:ocupado={ativo.status === "Em uso"}
                                >
                                    {ativo.status}
                                </span>
                            </td>
                            <td>
                                <div class="actions">
                                    <form
                                        method="POST"
                                        action="?/alternar"
                                        use:enhance
                                    >
                                        <input
                                            type="hidden"
                                            name="codigo"
                                            value={ativo.codigo}
                                        />
                                        <button
                                            type="submit"
                                            class="secondary"
                                            aria-label={"Alterar status de " +
                                                ativo.codigo}
                                        >
                                            Alterar status
                                        </button>
                                    </form>
                                    <form
                                        method="POST"
                                        action="?/excluir"
                                        use:enhance
                                    >
                                        <input
                                            type="hidden"
                                            name="codigo"
                                            value={ativo.codigo}
                                        />
                                        <button
                                            type="submit"
                                            class="delete"
                                            aria-label={"Excluir " +
                                                ativo.codigo}
                                        >
                                            Excluir
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    {:else}
                        <tr>
                            <td colspan="4" class="empty">
                                Nenhum ativo encontrado.
                            </td>
                        </tr>
                    {/each}
                </tbody>
            </table>
        </div>
    </section>
</main>
