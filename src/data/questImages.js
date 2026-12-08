const imageModules = import.meta.glob('../assets/missoesImg/*.{png,jpg,jpeg,webp}', {
    eager: true,
    import: 'default'
});
export const questImages = Object.fromEntries(
    Object.entries(imageModules).map(([path, url]) => {
        const fileName = path.split('/').pop() ?? "";
        const id = fileName.replace(/\.[^/.]+$/, "");
        return [id, url];
    })
);