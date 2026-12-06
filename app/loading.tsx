const PokemonListLoading = () => {
  return (
    <div
      role="status"
      className="flex h-full items-center justify-center gap-3 text-lg text-muted-foreground"
    >
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-primary" />
      Loading Pokemon...
    </div>
  );
};

export default PokemonListLoading;
