export const id = 76;
export const ids = [76];
export const modules = {
  54270: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      startPageTexturePackFeed: () => nf
    });
    var bf = If(1387),
      ef = If(36),
      Lf = If(54264);

    function nf(ff, tf) {
      const If = new Lf.e({
        store: ef.h,
        warn: ff,
        oneShot: tf,
        fetchLatest: async ff => {
          const tf = await fetch(`${bf.clientSideServerUrls.texturePackUrl}/${ff}.json`, {
            cache: "reload"
          });
          if (!tf.ok) throw new Error(`fetching texture pack ${ff} answered HTTP ${tf.status}`);
          return await tf.json()
        }
      });
      return (0, Lf.g)(If), If
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);