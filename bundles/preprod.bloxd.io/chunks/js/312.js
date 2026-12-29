export const id = 312;
export const ids = [312];
export const modules = {
  44960: (kk, ek, Ck) => {
    function Xk(kk) {
      return `hidden ${kk.changes} changes, ${Math.round(kk.hiddenMs)} ms`
    }
    Ck.d(ek, {
      c: () => Sk,
      g: () => Xk
    });
    class Sk {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(kk) {
        this.changes++, document.hidden ? this.hiddenSinceMs = kk : this.hiddenSinceMs >= 0 && (this.hiddenMs += kk - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(kk) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? kk - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44964: (kk, ek, Ck) => {
    function Xk(kk) {
      return "string" === typeof kk ? kk : kk.key
    }
    Ck.d(ek, {
      c: () => Sk,
      d: () => Xk
    });
    class Sk {
      constructor(kk, ek) {
        this.layout = ek, this.layers = new Map;
        const Ck = kk.split("\n"),
          Xk = ek.imagesPerAtlas.reduce(((kk, ek) => kk + ek), 0);
        Ck.length === Xk && ek.blockAtlasUrls.length === ek.imagesPerAtlas.length ? Ck.forEach(((kk, ek) => {
          this.layers.set(kk, ek)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${Ck.length} texture names for the built atlas's ${Xk} layers`)
      }
      cell(kk, ek) {
        const Ck = this.layers.get(kk);
        if (void 0 === Ck) return null;
        const {
          blockAtlasUrls: Xk,
          imagesPerAtlas: Sk,
          blockAtlasWidth: Tk
        } = this.layout;
        let wk = 0,
          ik = Ck;
        for (; ik >= Sk[wk];) ik -= Sk[wk], wk++;
        return {
          key: `atlas:${Ck}`,
          sheetUrl: Xk[wk],
          top: ik * Tk,
          size: Tk,
          fileUrl: ek
        }
      }
    }
  },
  44972: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Qk,
      f: () => Kk,
      g: () => Yk,
      j: () => dk,
      m: () => Gk,
      o: () => Vk,
      r: () => ik
    });
    var Xk = Ck(2417),
      Sk = Ck(26);
    const Tk = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function wk() {
      return (0, Xk.n)("frame")
    }

    function ik(kk, ek) {
      if (!wk()) return ek();
      const Ck = performance.now();
      try {
        return ek()
      } finally {
        const ek = performance.now() - Ck;
        Tk[kk] += ek, Tk.maxMs = Math.max(Tk.maxMs, ek)
      }
    }

    function Gk(kk) {
      wk() && (kk ? Tk.modelPageDraws++ : Tk.pageDraws++)
    }

    function Vk() {
      wk() && Tk.workerDraws++
    }

    function Yk() {
      wk() && Tk.workerAskedMs < 0 && (Tk.workerAskedMs = performance.now())
    }

    function dk() {
      wk() && Tk.workerStartedMs < 0 && (Tk.workerStartedMs = performance.now())
    }
    let uk = null;

    function Kk() {
      return uk
    }

    function Qk() {
      return {
        ...Tk
      }
    }
    Sk.k.subscribe("gameJoined", (() => {
      wk() && (Tk.maxMs = 0, uk = {
        atJoin: Qk(),
        joinedMs: performance.now()
      })
    }))
  },
  44950: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => vk,
      h: () => mk,
      i: () => Lk,
      k: () => Mk,
      n: () => Hk,
      o: () => qk,
      p: () => bk,
      q: () => jk
    });
    var Xk = Ck(795),
      Sk = Ck(116);
    const Tk = new(Ck(42298).d)(new URL(Ck.p + Ck.u(2), Ck.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var wk = Ck(44956),
      ik = Ck(1152),
      Gk = Ck(3202),
      Vk = Ck(44964),
      Yk = Ck(44972);
    const dk = 1e4,
      uk = 3e4,
      Kk = 2e3,
      Qk = 1e4;
    let Jk = null,
      Pk = null,
      xk = null,
      ck = 0,
      Ak = !1,
      yk = 0,
      Uk = null,
      Rk = -1;
    const lk = new Map;
    let pk = null;
    const nk = new Map,
      fk = new Map,
      Zk = new Map,
      ak = new Map;

    function qk(kk) {
      const ek = new Promise(((ek, Ck) => {
        const Xk = new Image;
        Xk.crossOrigin = "anonymous", Xk.fetchPriority = "high", Xk.onload = () => {
          ek(Xk)
        }, Xk.onerror = () => {
          Ck(new Error(`A block icon's texture did not load: ${kk.slice(0,100)}`))
        }, Xk.src = kk
      }));
      return (0, Gk.f)(ek)
    }

    function bk(kk) {
      let ek = ak.get(kk);
      if (void 0 === ek) {
        ek = (0, ik.g)(qk(kk), Qk, "the block atlas sheet timed out"), ak.set(kk, ek);
        const Ck = () => {
          ak.delete(kk)
        };
        ek.then(Ck, Ck)
      }
      return ek
    }

    function rk(kk) {
      var ek, Ck;
      Ak || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${kk}`), Ak = !0, null === (ek = Jk) || void 0 === ek || ek.terminate(), Jk = null, Pk = null, nk.clear(), Zk.clear(), fk.clear();
      for (const {
          answer: Xk
        }
        of lk.values()) Xk(null);
      lk.clear(), null === (Ck = pk) || void 0 === Ck || Ck()
    }

    function Mk() {
      return null !== Pk
    }

    function jk() {
      return (0, Yk.g)(), xk ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Xk.c.ios_icon_worker_v1 && (0, Sk.isWebKit)()) return;
        const kk = performance.now();
        Uk = kk;
        try {
          Jk = await async function() {
            return await Tk.ready(), Tk.start()
          }()
        } catch (Vk) {
          return void rk(`did not start (${String(Vk)})`)
        }
        let ek = () => {};
        const Ck = new Promise((kk => {
          ek = kk
        }));
        Jk.onmessage = Ck => {
          let {
            data: Xk
          } = Ck;
          if ("started" === Xk.type) Pk = Jk, Rk = performance.now() - kk, (0, Yk.j)(), ek();
          else if ("failed" === Xk.type) rk(`failed a draw (${Xk.message})`);
          else {
            var Sk;
            const kk = lk.get(Xk.id);
            kk && (kk.icon && ((0, wk.g)(Xk.id), (0, Yk.o)()), kk.answer(Xk), lk.delete(Xk.id)), null === (Sk = pk) || void 0 === Sk || Sk()
          }
        }, Jk.onerror = kk => {
          kk.preventDefault(), rk(`stopped (${kk.message||"its script did not load or run"})`), ek()
        };
        const Gk = `did not start in ${uk/1e3} s`;
        await (0, ik.g)(Ck, uk, Gk).catch((() => {
          rk(Gk)
        }))
      }(), xk
    }

    function Lk() {
      return Ak ? {
        worker: "stopped",
        workerStartMs: Rk
      } : null !== Pk ? {
        worker: "started",
        workerStartMs: Rk
      } : null !== Uk ? {
        worker: "starting",
        workerStartMs: performance.now() - Uk
      } : {
        worker: "none",
        workerStartMs: Rk
      }
    }

    function zk() {
      if (null !== pk || 0 === lk.size) return;
      const kk = new Promise((kk => {
          pk = kk
        })),
        ek = `did not answer in ${dk/1e3} s`;
      (0, ik.g)(kk, dk, ek).then((() => {
        pk = null, zk()
      }), (() => {
        pk = null, rk(ek)
      }))
    }

    function hk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      kk.postMessage(ek, Ck)
    }

    function Dk(kk, ek, Ck) {
      let Xk = kk.get(ek);
      return void 0 === Xk && (Xk = Ck(), Xk.catch((() => {
        kk.get(ek) === Xk && kk.delete(ek)
      })), kk.set(ek, Xk)), Xk
    }
    async function Ek(kk, ek, Ck) {
      try {
        const Xk = await createImageBitmap(ek);
        hk(kk, Ck(Xk), [Xk])
      } catch (Xk) {
        rk(`could not take an image (${String(Xk)})`)
      }
    }

    function sk(kk, ek) {
      const Ck = (0, Vk.d)(ek);
      return Dk(nk, Ck, (async () => {
        if ("string" !== typeof ek) try {
          return void await
          function(kk, ek) {
            let {
              sheetUrl: Ck,
              key: Xk,
              top: Sk,
              size: Tk
            } = ek, wk = Zk.get(Ck);
            if (void 0 === wk) {
              const ek = [];
              wk = {
                cells: ek,
                sent: Ik(kk, Ck, ek)
              }, Zk.set(Ck, wk)
            }
            return wk.cells.push({
              key: Xk,
              top: Sk,
              size: Tk
            }), wk.sent
          }(kk, ek)
        } catch {}
        const Xk = await qk("string" === typeof ek ? ek : ek.fileUrl);
        await Ek(kk, Xk, (kk => ({
          type: "texture",
          key: Ck,
          bitmap: kk
        })))
      }))
    }
    async function Ik(kk, ek, Ck) {
      try {
        const Xk = await createImageBitmap(await bk(ek));
        hk(kk, {
          type: "sheet",
          bitmap: Xk,
          cells: Ck
        }, [Xk])
      } finally {
        Zk.delete(ek)
      }
    }
    async function tk(kk, ek) {
      jk();
      const Ck = Pk;
      if (null === Ck) return null;
      if (await kk(Ck), Pk !== Ck) return null;
      const Xk = await Wk(Ck, ek);
      return "drawn" === (null === Xk || void 0 === Xk ? void 0 : Xk.type) ? Xk.url : null
    }

    function Wk(kk, ek, Ck) {
      const Xk = ++yk;
      return new Promise((Sk => {
        const Tk = ek(Xk);
        lk.set(Xk, {
          icon: "draw" === Tk.type || "drawModel" === Tk.type,
          answer: Sk
        }), hk(kk, Tk, Ck), zk()
      }))
    }
    async function Hk(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Sk = jk();
      if (Ak) return "no_worker";
      if (ck > 0) return "late";
      let Tk = !1;
      const Gk = (async () => {
        var ik;
        if (null === Pk && await Sk, null === Pk || Tk) return "no_worker";
        const Gk = kk.slice();
        if ((0, wk.i)(), null !== Xk) {
          const kk = [...lk.values()].filter((kk => {
            let {
              icon: ek
            } = kk;
            return ek
          })).length;
          Xk.markSent(yk, kk, lk.size - kk)
        }
        const Vk = await Wk(Pk, (kk => ({
          type: "levels",
          id: kk,
          png: Gk,
          flipY: ek,
          bleed: Ck
        })), [Gk.buffer]);
        return "levels" !== (null === Vk || void 0 === Vk ? void 0 : Vk.type) ? "no_worker" : null !== (ik = Vk.image) && void 0 !== ik ? ik : "unread"
      })();
      try {
        return await (0, ik.g)(Gk, Kk, `no levels in ${Kk/1e3} s`)
      } catch (Vk) {
        if (!(Vk instanceof ik.e)) throw null === Xk || void 0 === Xk || Xk.markUnsent(), Vk;
        Tk = !0, ck++;
        const kk = () => {
          ck--
        };
        return Gk.then(kk, kk), "late"
      }
    }

    function vk(kk, ek, Ck) {
      return tk((ek => Promise.all([kk.top, kk.left, kk.right].map((kk => sk(ek, kk))))), (Xk => {
        const {
          top: Sk,
          left: Tk,
          right: wk,
          itemType: ik
        } = kk;
        return {
          type: "draw",
          id: Xk,
          top: (0, Vk.d)(Sk),
          left: (0, Vk.d)(Tk),
          right: (0, Vk.d)(wk),
          itemType: ik,
          size: ek,
          outlineWidth: Ck
        }
      }))
    }

    function mk(kk, ek, Ck, Xk) {
      return tk((Ck => function(kk, ek, Ck) {
        return Dk(fk, ek, (async () => {
          const {
            texture: Xk,
            ...Sk
          } = await Ck();
          await Ek(kk, await qk(Xk), (kk => ({
            type: "model",
            name: ek,
            bitmap: kk,
            geometry: Sk
          })))
        }))
      }(Ck, kk, ek)), (ek => ({
        type: "drawModel",
        id: ek,
        name: kk,
        size: Ck,
        outlineWidth: Xk
      })))
    }
  },
  44956: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Kk,
      g: () => Yk,
      i: () => dk
    });
    var Xk = Ck(1727),
      Sk = Ck(44960);
    const Tk = -1,
      wk = new Set;
    let ik = null;

    function Gk(kk) {
      let {
        startTime: ek,
        duration: Ck
      } = kk;
      for (const Xk of wk) Xk.addLongTask(ek, ek + Ck)
    }

    function Vk() {
      for (const kk of wk) kk.noteVisibility()
    }

    function Yk(kk) {
      for (const ek of wk) ek.addIconAnswered(kk)
    }

    function dk() {
      for (const kk of wk) kk.addPictureSent()
    }

    function uk() {
      var kk;
      wk.clear(), document.removeEventListener("visibilitychange", Vk), null === (kk = ik) || void 0 === kk || kk.disconnect(), ik = null
    }
    class Kk {
      constructor() {
        this.hidden = new Sk.c, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === wk.size && (document.addEventListener("visibilitychange", Vk), ik = (0, Xk.e)("longtask", Gk)), wk.add(this)
      }
      markSent(kk, ek, Ck) {
        this.sent = {
          atMs: performance.now(),
          lastId: kk,
          iconsAhead: ek,
          iconsAheadLeft: ek,
          iconsAheadMs: Tk,
          iconsDrawn: 0,
          otherPictures: Ck
        }
      }
      markUnsent() {
        this.sent = null
      }
      noteVisibility() {
        this.hidden.changed(performance.now())
      }
      addPictureSent() {
        null !== this.sent && this.sent.otherPictures++
      }
      addIconAnswered(kk) {
        null !== this.sent && (this.sent.iconsDrawn++, kk <= this.sent.lastId && (this.sent.iconsAheadLeft--, this.sent.iconsAheadMs = performance.now() - this.sent.atMs))
      }
      addLongTask(kk, ek) {
        this.stallMs += Math.max(ek - Math.max(kk, this.askedMs), 0)
      }
      report(kk) {
        var ek;
        let {
          worker: Ck,
          workerStartMs: Xk
        } = kk;
        null === (ek = ik) || void 0 === ek || ek.takeRecords().forEach(Gk);
        const Sk = performance.now(),
          wk = {
            waitedMs: Sk - this.askedMs,
            hiddenMs: this.hidden.totals(Sk).hiddenMs,
            workerStartMs: Xk,
            ...this.sentNumbers(Sk),
            stallMs: null === ik ? Tk : this.stallMs
          };
        uk();
        const Vk = {
          worker: Ck
        };
        for (const [Tk, ik] of Object.entries(wk)) Vk[Tk] = String(Math.round(ik));
        return Vk
      }
      sentNumbers(kk) {
        if (null === this.sent) return {
          sentAfterMs: Tk,
          iconsAhead: Tk,
          iconsAheadMs: Tk,
          iconsDrawn: Tk,
          otherPictures: Tk
        };
        const {
          atMs: ek,
          iconsAhead: Ck,
          iconsAheadLeft: Xk,
          iconsAheadMs: Sk,
          iconsDrawn: wk,
          otherPictures: ik
        } = this.sent;
        return {
          sentAfterMs: ek - this.askedMs,
          iconsAhead: Ck,
          iconsAheadMs: Xk > 0 ? kk - ek : Sk,
          iconsDrawn: wk,
          otherPictures: ik
        }
      }
      end() {
        wk.delete(this), 0 === wk.size && uk()
      }
    }
  },
  42298: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk
    });
    const Xk = {
      wait: function(kk) {
        return new Promise((ek => {
          setTimeout(ek, kk)
        }))
      },
      stallMs: 2e4
    };
    class Sk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xk;
        this.url = kk, this.options = ek, this.timing = Ck, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = kk
      }
      ready() {
        if (null === this.fetched) {
          const kk = new AbortController;
          this.fetchAbort = kk, this.fetched = this.fetchWithRetries(kk.signal).then((ek => (this.fetchAbort === kk && (this.fetchAbort = null), ek)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(kk) {
        for (let ek = 0;; ek++) {
          const Ck = new URL(this.url);
          if (ek > 0 && Ck.searchParams.set("cache-bust", `${Date.now()}-${ek}`), await this.fetchWhole(Ck, kk)) return this.scriptUrl = Ck, !0;
          if (ek >= 3 || kk.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ek), kk.aborted) return !1
        }
      }
      async fetchWhole(kk, ek) {
        const Ck = new AbortController;
        let Xk;
        const Sk = () => {
            clearTimeout(Xk), Xk = setTimeout((() => {
              Ck.abort()
            }), this.timing.stallMs)
          },
          Tk = () => {
            Ck.abort()
          };
        ek.addEventListener("abort", Tk, {
          once: !0
        }), Sk();
        try {
          var wk;
          const ek = await fetch(kk, {
            signal: Ck.signal
          });
          if (!ek.ok) return !1;
          const Xk = null === (wk = ek.body) || void 0 === wk ? void 0 : wk.getReader();
          if (!Xk) return !1;
          for (;;) {
            const {
              done: kk
            } = await Xk.read();
            if (kk) return !0;
            Sk()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Xk), ek.removeEventListener("abort", Tk)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);