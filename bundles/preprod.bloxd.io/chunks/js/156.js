export const id = 156;
export const ids = [156];
export const modules = {
  38746: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => mV,
      f: () => tX,
      g: () => yV,
      i: () => XX,
      k: () => xV,
      m: () => HV
    });
    var tV = PV(2732),
      pV = PV(2750),
      fV = PV(8108),
      IV = PV(6085),
      SV = PV(2745),
      gV = PV(2741);
    const jV = "bloxd-wasmDownloaded",
      ZV = 12;

    function cV(VV) {
      return VV.pathname.slice(VV.pathname.lastIndexOf("/") + 1)
    }

    function bV() {
      try {
        if ("undefined" === typeof localStorage) return null;
        const VV = JSON.parse(localStorage.getItem(jV) ?? "[]");
        return Array.isArray(VV) ? VV.filter((VV => "string" === typeof VV)) : []
      } catch (VV) {
        return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", VV), null
      }
    }
    const kV = Reflect.apply,
      LV = "undefined" === typeof Worker ? void 0 : Worker,
      TV = LV?.prototype.postMessage,
      wV = LV?.prototype.terminate,
      nV = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      eV = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      sV = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      YV = function() {
        try {
          return (0, IV.n)(LV, "Worker", !0) && (0, IV.n)(TV, "postMessage") && (0, IV.n)(wV, "terminate") && (0, IV.n)(sV, "buffer") && void 0 !== nV && void 0 !== eV
        } catch {
          return !1
        }
      }();
    let UV = !1;

    function CV() {
      return YV && !UV
    }
    class lV {
      worker = null;
      failed = !1;
      constructor() {
        if (CV()) try {
          this.worker = OV(), kV(nV, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const VV = this.worker;
        if (this.worker = null, null !== VV && this.failed) throw kV(wV, VV, []), new Error("it did not run");
        return VV
      }
      stop() {
        const VV = this.worker;
        this.worker = null, null !== VV && kV(wV, VV, [])
      }
    }
    class EV {
      decoded;
      worker;
      reject;
      constructor(VV, XV, PV, tV, fV) {
        try {
          this.worker = fV?.take() ?? OV()
        } catch (jV) {
          throw UV = !0, new Error(`The zstd decoder's worker did not start: ${(0,SV.f)(jV)}`)
        }
        const IV = this.worker;
        this.decoded = (0, pV.d)(((XV, pV) => {
          this.reject = pV;
          const fV = (VV, XV) => {
            kV(nV, IV, [VV, XV])
          };
          fV("message", (VV => {
            tV();
            try {
              const tV = kV(eV, VV, []);
              if (!0 === tV) XV();
              else {
                if ("string" === typeof tV) throw tV.startsWith(SV.d) && (UV = !0), new Error(tV);
                PV(tV, kV(gV.p, tV, []))
              }
            } catch (jV) {
              pV(jV)
            }
          })), fV("error", (() => {
            UV = !0, pV(new Error("The zstd decoder's worker did not run"))
          })), fV("messageerror", (() => {
            pV(new Error(`${VV}'s decoder sent a piece that could not be read`))
          }))
        })), (0, gV.P)(this.decoded), kV(TV, IV, [
          [VV, XV]
        ])
      }
      push(VV) {
        kV(TV, this.worker, [VV, [kV(sV, VV, [])]])
      }
      end() {
        kV(TV, this.worker, [null])
      }
      markWorkerFailed() {
        UV = !0
      }
      fail(VV) {
        this.reject(VV), this.terminate()
      }
      terminate() {
        kV(wV, this.worker, [])
      }
    }

    function OV() {
      if (globalThis.Worker !== LV) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(PV.p + PV.u(84), PV.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const FV = Reflect.apply,
      KV = ArrayBuffer,
      rV = "undefined" === typeof Response ? void 0 : Response,
      WV = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      dV = function() {
        let VV;
        void 0 !== WV && new WV({
          __proto__: null,
          start(XV) {
            const {
              enqueue: PV,
              close: tV,
              error: pV
            } = Object.getPrototypeOf(XV);
            VV = {
              enqueue: PV,
              close: tV,
              error: pV
            }
          }
        }, {
          __proto__: null
        });
        return VV
      }(),
      aV = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== dV && (0, IV.n)(rV, "Response", !0) && (0, IV.n)(WV, "ReadableStream", !0) && (0, IV.n)(dV.enqueue, "enqueue") && (0, IV.n)(dV.close, "close") && (0, IV.n)(dV.error, "error") && (0, IV.n)(gV.U, "body") && (0, IV.n)(gV.E, "getReader") && (0, IV.n)(gV.Q, "read")
        } catch {
          return !1
        }
      }();
    async function iV(VV, XV, PV, tV, fV, IV, jV) {
      const ZV = new KV(XV),
        {
          controller: cV,
          compiled: bV
        } = function(VV) {
          try {
            let VV;
            const XV = new WV({
                __proto__: null,
                start(XV) {
                  VV = XV
                }
              }, {
                __proto__: null
              }),
              PV = new rV(XV, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: VV,
              compiled: (0, gV.P)((0, gV.s)((0, gV.$)(PV)))
            }
          } catch (XV) {
            throw new Error(`${VV} could not be streamed into a compile: ${(0,SV.f)(XV)}`)
          }
        }(VV),
        {
          enqueue: kV,
          close: LV,
          error: TV
        } = dV,
        wV = VV => {
          try {
            FV(TV, cV, [VV])
          } catch {}
        };
      let nV = 0;
      const eV = (PV, tV) => {
        if (nV + tV > XV) throw new Error(`${VV} decoded past its module's ${XV} bytes`);
        FV(gV.V, new gV.h(ZV), [new gV.h(PV), nV]);
        try {
          FV(kV, cV, [new gV.h(ZV, nV, tV)])
        } catch {}
        nV += tV
      };
      let sV, YV;
      try {
        sV = new EV(VV, XV, eV, tV, jV)
      } catch (OV) {
        throw wV(OV), OV
      }
      const UV = VV => {
        sV.fail(VV), void 0 !== YV && zV(YV)
      };
      let CV = !1;
      PV.addEventListener("abort", (() => {
        CV && sV.markWorkerFailed(), UV(new Error(`${VV} stalled`))
      }), {
        once: !0
      }), (0, pV.m)(bV, (() => {}), UV);
      try {
        let IV;
        try {
          IV = await fetch(VV, {
            signal: PV
          })
        } catch (OV) {
          throw new Error(`Fetching ${VV} failed: ${(0,SV.f)(OV)}`)
        }
        const {
          ok: jV,
          status: ZV,
          body: cV
        } = function(VV, XV) {
          try {
            const {
              ok: VV,
              status: PV
            } = XV;
            return {
              ok: VV,
              status: PV,
              body: FV(gV.U, XV, [])
            }
          } catch {
            throw new Error(`${VV} came in a response a page script made`)
          }
        }(VV, IV);
        if (!jV) throw new Error(`Fetching ${VV} failed: HTTP ${ZV}`);
        tV();
        const bV = FV(gV.E, cV, []);
        YV = bV;
        const kV = () => {
          zV(bV)
        };
        for ((0, pV.m)(sV.decoded, kV, kV);;) {
          let XV;
          try {
            XV = await FV(gV.Q, bV, [])
          } catch (OV) {
            throw new Error(`Downloading ${VV} failed: ${(0,SV.f)(OV)}`)
          }
          if (XV.done) break;
          tV(), sV.push(XV.value)
        }
        if (CV = !0, sV.end(), await sV.decoded, fV(), nV !== XV) throw new Error(`${VV} ended before its module did`)
      } catch (OV) {
        throw wV(OV), UV(OV), OV
      }
      sV.terminate();
      try {
        FV(LV, cV, [])
      } catch {}
      const lV = await bV;
      return void 0 !== IV && await (0, gV.q)(VV, new gV.h(ZV), {
        sha256: IV.sha256,
        onMismatch: () => {}
      }), lV
    }

    function zV(VV) {
      try {
        (0, gV.P)(VV.cancel())
      } catch {}
    }
    const uV = ".zst.bin",
      vV = 1e3;
    let DV = null;

    function BV(VV) {
      return DV ??= function() {
        const VV = new Map,
          XV = "bloxd_wasm_webgpu:5572922,bloxd_wasm_webgl:5939310,bloxd_wasm_webgl1:5168484,bloxd_wasm_workers:218803,bloxd_wasm_models:478531,bloxd_wasm_client:3906815";
        for (const PV of XV?.split(",") ?? []) {
          const [XV = "", tV] = PV.split(":"), pV = Number(tV);
          Number.isInteger(pV) && pV > 0 && VV.set(XV, pV)
        }
        return VV
      }(), DV.get(VV)
    }
    async function QV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tV = BV(VV.name);
      if (void 0 === tV) return oV(await hV(VV, XV, PV), "cold-wasm");
      const fV = aV ? new lV : null;
      let IV;
      try {
        if (jV = VV.url(), bV()?.includes(cV(jV)) && await async function(VV) {
            const XV = new AbortController;
            let PV;
            const tV = (0, pV.d)((VV => {
              PV = setTimeout((() => {
                XV.abort(), VV(null)
              }), vV)
            }));
            try {
              const PV = fetch(VV.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: XV.signal
                }),
                fV = await (0, pV.l)([PV, tV]);
              return !!fV?.ok && ((0, gV.P)(fV.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(PV)
            }
          }(VV.url())) return fV?.stop(), await async function(VV, XV, PV, tV) {
          let pV = !1;
          const fV = PV && {
            sha256: PV.sha256,
            onMismatch: () => {
              pV = !0
            }
          };
          try {
            return oV(await hV(VV, fV, tV), "warm")
          } catch (IV) {
            const tV = await qV(VV, XV, PV, null);
            if (null === tV) throw pV && PV.onMismatch(), IV;
            return console.warn(`${VV.url().href} from the HTTP cache failed: ${(0,SV.f)(IV)}: loaded its copy instead`), oV(tV, pV ? "warm-refused" : "warm-broken")
          }
        }(VV, tV, XV, PV);
        IV = await qV(VV, tV, XV, fV)
      } finally {
        fV?.stop()
      }
      var jV;
      return null !== IV ? oV(IV, "cold-worker") : oV(await hV(VV, XV, PV), "cold-wasm")
    }

    function oV(VV, XV) {
      return {
        __proto__: null,
        module: VV,
        path: XV
      }
    }

    function hV(VV, XV, PV) {
      return void 0 === BV(VV.name) ? (0, gV.y)(VV.url(), XV, PV) : (0, gV.y)(VV.url(), XV, {
        ...PV,
        hideThen: !0,
        onDownloaded: () => {
          ! function(VV) {
            const XV = bV();
            if (null === XV) return;
            const PV = cV(VV),
              tV = XV.filter((VV => VV !== PV));
            tV.push(PV);
            try {
              localStorage.setItem(jV, JSON.stringify(tV.slice(-ZV)))
            } catch (pV) {
              console.warn(`Bloxd wasm: ${PV} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`, pV)
            }
          }(VV.url()), PV.onDownloaded?.()
        }
      })
    }
    async function qV(VV, XV, PV, tV) {
      if (!aV || !CV()) return null;
      const pV = VV.url(),
        fV = `${pV.href}${uV}`;
      try {
        return await (0, gV.Y)(fV, ((VV, pV, IV) => iV(fV, XV, VV, pV, IV, PV, tV)))
      } catch (IV) {
        return console.warn(`${(0,SV.f)(IV)}: loading ${pV.href} instead`), null
      }
    }
    let GV = null,
      JV = !1;
    const NV = new Map,
      RV = new Map;
    let MV = null;

    function AV(VV) {
      const XV = XV => VV.filter((VV => NV.get(VV)?.state === XV)).length,
        PV = XV("compiled");
      return PV > 0 && PV === VV.length ? "compiled" : PV + XV("compiling") > 0 ? "compiling" : "none"
    }

    function yV() {
      return MV ?? AV([...NV.keys()])
    }

    function xV(VV, XV, PV) {
      return null === GV ? GV = VX(VV, XV, PV?.memoryMaximumBytes) : VV !== GV.build ? console.warn(`Bloxd wasm: ${VV.name} was asked for after ${GV.build.name} started loading, which this thread keeps`) : XV.name !== GV.workers.name && console.warn(`Bloxd wasm: ${XV.name} was asked for workers after ${GV.workers.name}, which this thread keeps`), PV?.reloadFailedDownload && !JV && (0, tV._)() && (JV = !0, GV = VX(GV.build, GV.workers, GV.memoryMaximumBytes)), GV.loaded
    }

    function HV(VV) {
      return null === GV ? (0, pV.d)((VV => {
        VV(!1)
      })) : ((0, tV.Z)() && (GV = VX(GV.build, GV.workers, VV ?? GV.memoryMaximumBytes)), GV.loaded)
    }

    function mV(VV, XV) {
      if (null !== GV) return (0, pV.c)([]);
      const PV = VV.filter((VV => !NV.has(VV.name))).map((VV => {
        const PV = new AbortController,
          tV = {
            compiled: hV(VV, (0, fV.c)(VV.name), {
              priority: XV,
              iV: PV.signal,
              onDownloaded: () => {
                tV.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  tV.downloaded = !1, null !== GV && PV.abort()
                }
              }
            }),
            cancel: PV,
            downloaded: !1,
            state: "compiling"
          };
        return NV.set(VV.name, tV), (0, pV.d)((XV => {
          (0, pV.m)(tV.compiled, (() => {
            tV.downloaded = !0, tV.state = "compiled", XV()
          }), (pV => {
            tV.state = "failed", PV.signal.aborted || console.warn(`Bloxd wasm: ${VV.name}'s compile ahead of the load failed: the load compiles it afresh`, pV), XV()
          }))
        }))
      }));
      return (0, pV.c)(PV)
    }

    function VX(VV, XV, PV) {
      MV ??= AV(XV.name === VV.name ? [VV.name] : [VV.name, XV.name]);
      const fV = (0, tV.H)((async () => {
        (0, IV.J)(), RV.clear();
        const PV = PX(VV),
          tV = XV.name === VV.name ? PV : PX(XV);
        for (const {
            cancel: VV
          }
          of NV.values()) VV.abort();
        NV.clear(), await (0, pV.c)([PV, tV]);
        const fV = await PV,
          SV = await tV;
        return (0, IV.J)(), {
          module: fV,
          workerModule: SV
        }
      }), VV, PV);
      return {
        build: VV,
        workers: XV,
        memoryMaximumBytes: PV,
        loaded: fV
      }
    }

    function XX(VV) {
      return RV.get(VV)
    }

    function PX(VV) {
      const XV = performance.now(),
        PV = NV.get(VV.name);
      NV.delete(VV.name);
      const tV = !0 === PV?.downloaded ? PV : void 0;
      return void 0 !== PV && void 0 === tV && PV.cancel.abort(), (0, pV.d)(((PV, fV) => {
        const IV = (tV, pV) => {
            RV.set(VV.name, {
              path: pV,
              ms: performance.now() - XV
            }), PV(tV)
          },
          SV = () => {
            (0, pV.m)(pX(VV), (VV => {
              let {
                module: XV,
                path: PV
              } = VV;
              IV(XV, PV)
            }), fV)
          };
        void 0 === tV ? SV() : (0, pV.m)(tV.compiled, (VV => {
          IV(VV, "ahead")
        }), SV)
      }))
    }
    async function tX(VV, XV) {
      const {
        module: PV
      } = await pX(VV, {
        retries: XV
      });
      return PV
    }
    async function pX(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await QV(VV, (0, fV.c)(VV.name), XV)
    }
  },
  8108: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV
    });
    var tV = PV(2741);
    const pV = {
      bloxd_wasm: () => "b6fb4d60eb768c74a4aff6623995128faa8249e2657347cca0bd3d9e27aac3af",
      bloxd_wasm_client: () => "518998ad9c6c8725666b761a3665e47940659f6056430c8daaa6294f8e9ef698",
      bloxd_wasm_workers: () => "0494b81f3d7b90da70292de1a1c052cc749ea567dc2d80264adf0dd18625a09f",
      bloxd_wasm_models: () => "56f1634c04429eec9cce4d0cfd29e22206c3580b5c0b0348e908d64612a71e20",
      bloxd_wasm_webgpu: () => "85a659a9d74209d3fa22f0e8ad42ad1a6bd63d9f6f3243376c227edb68f02339",
      bloxd_wasm_webgl: () => "c1e636700dd7a6f2bf394d44626845cec1d6e389891b284cc7368f296a118ab2",
      bloxd_wasm_webgl1: () => "d1c9f38844c53a79c52ae26d40b820e9609bc86d067f3f4ea580c48c25402837",
      bloxd_wasm_replay: () => "ee6ca64c2040430be0cdcef895604d71f81a5659ab8b91c56697bdc0984ae021",
      bloxd_wasm_recorder: () => "6ba6f3c1bd9b86112e5816810d05b1e1e61c909e747c33911fe8ca77d4255aac",
      bloxd_wasm_anim: () => "278e206a60a3e742d65ea14eefd6c33c9c57430786f0944a5f2a03350d2377b5",
      bloxd_wasm_textures: () => "0ed7bc3899d2098f292f7693bddd19ee59c1420752937dd8b5c8f5875142c5a6",
      bloxd_wasm_shader_pack: () => "0066ecf5e369f8532291239c997407a95b2a5eaff77ee40e1c4f9cb4ac4c2241"
    };
    var fV = PV(6085);

    function IV(VV) {
      const XV = Object.prototype.hasOwnProperty.call(pV, VV) ? pV[VV]() : void 0;
      if (void 0 !== XV) return {
        sha256: XV,
        onMismatch: fV.G
      };
      throw new tV.f(`${VV} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);