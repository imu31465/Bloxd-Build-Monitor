export const id = 99;
export const ids = [99];
export const modules = {
  56221: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      createWorldgenWorker: () => Yk,
      prefetchWorldgenWorker: () => ik,
      stopWorldgenWorkerPrefetch: () => Gk,
      worldgenWorkerReady: () => wk,
      worldgenWorkerScriptUrl: () => Vk
    });
    const Xk = new(Ck(42298).d)(new URL(Ck.p + Ck.u(98), Ck.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Sk = !1,
      Tk = !1;

    function wk() {
      return Sk = !0, Xk.ready()
    }

    function ik() {
      Xk.ready()
    }

    function Gk() {
      Sk || Tk || (Tk = !0, Xk.cancel())
    }

    function Vk() {
      return Xk.href
    }

    function Yk() {
      return Xk.start()
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);