<script lang="ts">
    let { id }:{ id: string | number } = $props();
</script>

<div id='player{id}' class="player">

</div>

<style>
    .player {
        background-color: antiquewhite;
        width: 10vw;
        height: 10vh;
    }
</style>