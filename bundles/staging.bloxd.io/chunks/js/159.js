export const id = 159;
export const ids = [159];
export const modules = {
  38103: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Ur,
      e: () => pL,
      g: () => Qr,
      i: () => LL,
      m: () => Vr,
      p: () => zr
    });
    var pr = tr(2622),
      sr = tr(2636),
      Kr = tr(7907),
      Cr = tr(5943),
      br = tr(2629),
      kr = tr(2627);
    const Sr = "bloxd-wasmDownloaded",
      Rr = 12;

    function Nr(rr) {
      return rr.pathname.slice(rr.pathname.lastIndexOf("/") + 1)
    }

    function yr() {
      try {
        if ("undefined" === typeof localStorage) return null;
        const rr = JSON.parse(localStorage.getItem(Sr) ?? "[]");
        return Array.isArray(rr) ? rr.filter((rr => "string" === typeof rr)) : []
      } catch (rr) {
        return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", rr), null
      }
    }
    const qr = Reflect.apply,
      Br = "undefined" === typeof Worker ? void 0 : Worker,
      ar = Br?.prototype.postMessage,
      er = Br?.prototype.terminate,
      Zr = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      vr = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      wr = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      xr = function() {
        try {
          return (0, Cr.j)(Br, "Worker", !0) && (0, Cr.j)(ar, "postMessage") && (0, Cr.j)(er, "terminate") && (0, Cr.j)(wr, "buffer") && void 0 !== Zr && void 0 !== vr
        } catch {
          return !1
        }
      }();
    let jr = !1;

    function gr() {
      return xr && !jr
    }
    class cr {
      worker = null;
      failed = !1;
      constructor() {
        if (gr()) try {
          this.worker = fr(), qr(Zr, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const rr = this.worker;
        if (this.worker = null, null !== rr && this.failed) throw qr(er, rr, []), new Error("it did not run");
        return rr
      }
      stop() {
        const rr = this.worker;
        this.worker = null, null !== rr && qr(er, rr, [])
      }
    }
    class lr {
      decoded;
      worker;
      reject;
      constructor(rr, Lr, tr, pr, Kr) {
        try {
          this.worker = Kr?.take() ?? fr()
        } catch (Sr) {
          throw jr = !0, new Error(`The zstd decoder's worker did not start: ${(0,br.g)(Sr)}`)
        }
        const Cr = this.worker;
        this.decoded = (0, sr.k)(((Lr, sr) => {
          this.reject = sr;
          const Kr = (rr, Lr) => {
            qr(Zr, Cr, [rr, Lr])
          };
          Kr("message", (rr => {
            pr();
            try {
              const pr = qr(vr, rr, []);
              if (!0 === pr) Lr();
              else {
                if ("string" === typeof pr) throw pr.startsWith(br.e) && (jr = !0), new Error(pr);
                tr(pr, qr(kr.r, pr, []))
              }
            } catch (Sr) {
              sr(Sr)
            }
          })), Kr("error", (() => {
            jr = !0, sr(new Error("The zstd decoder's worker did not run"))
          })), Kr("messageerror", (() => {
            sr(new Error(`${rr}'s decoder sent a piece that could not be read`))
          }))
        })), (0, kr.S)(this.decoded), qr(ar, Cr, [
          [rr, Lr]
        ])
      }
      push(rr) {
        qr(ar, this.worker, [rr, [qr(wr, rr, [])]])
      }
      end() {
        qr(ar, this.worker, [null])
      }
      markWorkerFailed() {
        jr = !0
      }
      fail(rr) {
        this.reject(rr), this.terminate()
      }
      terminate() {
        qr(er, this.worker, [])
      }
    }

    function fr() {
      if (globalThis.Worker !== Br) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(tr.p + tr.u(84), tr.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const ur = Reflect.apply,
      Hr = ArrayBuffer,
      Er = "undefined" === typeof Response ? void 0 : Response,
      Yr = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Fr = function() {
        let rr;
        void 0 !== Yr && new Yr({
          __proto__: null,
          start(Lr) {
            const {
              enqueue: tr,
              close: pr,
              error: sr
            } = Object.getPrototypeOf(Lr);
            rr = {
              enqueue: tr,
              close: pr,
              error: sr
            }
          }
        }, {
          __proto__: null
        });
        return rr
      }(),
      ir = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Fr && (0, Cr.j)(Er, "Response", !0) && (0, Cr.j)(Yr, "ReadableStream", !0) && (0, Cr.j)(Fr.enqueue, "enqueue") && (0, Cr.j)(Fr.close, "close") && (0, Cr.j)(Fr.error, "error") && (0, Cr.j)(kr.X, "body") && (0, Cr.j)(kr.L, "getReader") && (0, Cr.j)(kr.U, "read")
        } catch {
          return !1
        }
      }();
    async function nr(rr, Lr, tr, pr, Kr, Cr, Sr) {
      const Rr = new Hr(Lr),
        {
          controller: Nr,
          compiled: yr
        } = function(rr) {
          try {
            let rr;
            const Lr = new Yr({
                __proto__: null,
                start(Lr) {
                  rr = Lr
                }
              }, {
                __proto__: null
              }),
              tr = new Er(Lr, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: rr,
              compiled: (0, kr.S)((0, kr.x)((0, kr.bb)(tr)))
            }
          } catch (Lr) {
            throw new Error(`${rr} could not be streamed into a compile: ${(0,br.g)(Lr)}`)
          }
        }(rr),
        {
          enqueue: qr,
          close: Br,
          error: ar
        } = Fr,
        er = rr => {
          try {
            ur(ar, Nr, [rr])
          } catch {}
        };
      let Zr = 0;
      const vr = (tr, pr) => {
        if (Zr + pr > Lr) throw new Error(`${rr} decoded past its module's ${Lr} bytes`);
        ur(kr.Y, new kr.j(Rr), [new kr.j(tr), Zr]);
        try {
          ur(qr, Nr, [new kr.j(Rr, Zr, pr)])
        } catch {}
        Zr += pr
      };
      let wr, xr;
      try {
        wr = new lr(rr, Lr, vr, pr, Sr)
      } catch (fr) {
        throw er(fr), fr
      }
      const jr = rr => {
        wr.fail(rr), void 0 !== xr && Dr(xr)
      };
      let gr = !1;
      tr.addEventListener("abort", (() => {
        gr && wr.markWorkerFailed(), jr(new Error(`${rr} stalled`))
      }), {
        once: !0
      }), (0, sr.s)(yr, (() => {}), jr);
      try {
        let Cr;
        try {
          Cr = await fetch(rr, {
            signal: tr
          })
        } catch (fr) {
          throw new Error(`Fetching ${rr} failed: ${(0,br.g)(fr)}`)
        }
        const {
          ok: Sr,
          status: Rr,
          body: Nr
        } = function(rr, Lr) {
          try {
            const {
              ok: rr,
              status: tr
            } = Lr;
            return {
              ok: rr,
              status: tr,
              body: ur(kr.X, Lr, [])
            }
          } catch {
            throw new Error(`${rr} came in a response a page script made`)
          }
        }(rr, Cr);
        if (!Sr) throw new Error(`Fetching ${rr} failed: HTTP ${Rr}`);
        pr();
        const yr = ur(kr.L, Nr, []);
        xr = yr;
        const qr = () => {
          Dr(yr)
        };
        for ((0, sr.s)(wr.decoded, qr, qr);;) {
          let Lr;
          try {
            Lr = await ur(kr.U, yr, [])
          } catch (fr) {
            throw new Error(`Downloading ${rr} failed: ${(0,br.g)(fr)}`)
          }
          if (Lr.done) break;
          pr(), wr.push(Lr.value)
        }
        if (gr = !0, wr.end(), await wr.decoded, Kr(), Zr !== Lr) throw new Error(`${rr} ended before its module did`)
      } catch (fr) {
        throw er(fr), jr(fr), fr
      }
      wr.terminate();
      try {
        ur(Br, Nr, [])
      } catch {}
      const cr = await yr;
      return void 0 !== Cr && await (0, kr.v)(rr, new kr.j(Rr), {
        sha256: Cr.sha256,
        onMismatch: () => {}
      }), cr
    }

    function Dr(rr) {
      try {
        (0, kr.S)(rr.cancel())
      } catch {}
    }
    const Tr = ".zst.bin",
      Jr = 1e3;
    let Wr = null;

    function Pr(rr) {
      return Wr ??= function() {
        const rr = new Map,
          Lr = "bloxd_wasm_webgpu:5569701,bloxd_wasm_webgl:5936049,bloxd_wasm_webgl1:5165270,bloxd_wasm_workers:218803,bloxd_wasm_models:478531,bloxd_wasm_client:3903336";
        for (const tr of Lr?.split(",") ?? []) {
          const [Lr = "", pr] = tr.split(":"), sr = Number(pr);
          Number.isInteger(sr) && sr > 0 && rr.set(Lr, sr)
        }
        return rr
      }(), Wr.get(rr)
    }
    async function or(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pr = Pr(rr.name);
      if (void 0 === pr) return Or(await Ar(rr, Lr, tr), "cold-wasm");
      const Kr = ir ? new cr : null;
      let Cr;
      try {
        if (Sr = rr.url(), yr()?.includes(Nr(Sr)) && await async function(rr) {
            const Lr = new AbortController;
            let tr;
            const pr = (0, sr.k)((rr => {
              tr = setTimeout((() => {
                Lr.abort(), rr(null)
              }), Jr)
            }));
            try {
              const tr = fetch(rr.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Lr.signal
                }),
                Kr = await (0, sr.q)([tr, pr]);
              return !!Kr?.ok && ((0, kr.S)(Kr.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(tr)
            }
          }(rr.url())) return Kr?.stop(), await async function(rr, Lr, tr, pr) {
          let sr = !1;
          const Kr = tr && {
            sha256: tr.sha256,
            onMismatch: () => {
              sr = !0
            }
          };
          try {
            return Or(await Ar(rr, Kr, pr), "warm")
          } catch (Cr) {
            const pr = await dr(rr, Lr, tr, null);
            if (null === pr) throw sr && tr.onMismatch(), Cr;
            return console.warn(`${rr.url().href} from the HTTP cache failed: ${(0,br.g)(Cr)}: loaded its copy instead`), Or(pr, sr ? "warm-refused" : "warm-broken")
          }
        }(rr, pr, Lr, tr);
        Cr = await dr(rr, pr, Lr, Kr)
      } finally {
        Kr?.stop()
      }
      var Sr;
      return null !== Cr ? Or(Cr, "cold-worker") : Or(await Ar(rr, Lr, tr), "cold-wasm")
    }

    function Or(rr, Lr) {
      return {
        __proto__: null,
        module: rr,
        path: Lr
      }
    }

    function Ar(rr, Lr, tr) {
      return void 0 === Pr(rr.name) ? (0, kr.A)(rr.url(), Lr, tr) : (0, kr.A)(rr.url(), Lr, {
        ...tr,
        hideThen: !0,
        onDownloaded: () => {
          ! function(rr) {
            const Lr = yr();
            if (null === Lr) return;
            const tr = Nr(rr),
              pr = Lr.filter((rr => rr !== tr));
            pr.push(tr);
            try {
              localStorage.setItem(Sr, JSON.stringify(pr.slice(-Rr)))
            } catch (sr) {
              console.warn(`Bloxd wasm: ${tr} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`, sr)
            }
          }(rr.url()), tr.onDownloaded?.()
        }
      })
    }
    async function dr(rr, Lr, tr, pr) {
      if (!ir || !gr()) return null;
      const sr = rr.url(),
        Kr = `${sr.href}${Tr}`;
      try {
        return await (0, kr.ab)(Kr, ((rr, sr, Cr) => nr(Kr, Lr, rr, sr, Cr, tr, pr)))
      } catch (Cr) {
        return console.warn(`${(0,br.g)(Cr)}: loading ${sr.href} instead`), null
      }
    }
    let Ir = null,
      Xr = !1;
    const Mr = new Map,
      hr = new Map;
    let mr = null;

    function Gr(rr) {
      const Lr = Lr => rr.filter((rr => Mr.get(rr)?.state === Lr)).length,
        tr = Lr("compiled");
      return tr > 0 && tr === rr.length ? "compiled" : tr + Lr("compiling") > 0 ? "compiling" : "none"
    }

    function Qr() {
      return mr ?? Gr([...Mr.keys()])
    }

    function Vr(rr, Lr, tr) {
      return null === Ir ? Ir = rL(rr, Lr, tr?.memoryMaximumBytes) : rr !== Ir.build ? console.warn(`Bloxd wasm: ${rr.name} was asked for after ${Ir.build.name} started loading, which this thread keeps`) : Lr.name !== Ir.workers.name && console.warn(`Bloxd wasm: ${Lr.name} was asked for workers after ${Ir.workers.name}, which this thread keeps`), tr?.reloadFailedDownload && !Xr && (0, pr.fb)() && (Xr = !0, Ir = rL(Ir.build, Ir.workers, Ir.memoryMaximumBytes)), Ir.loaded
    }

    function zr(rr) {
      return null === Ir ? (0, sr.k)((rr => {
        rr(!1)
      })) : ((0, pr.db)() && (Ir = rL(Ir.build, Ir.workers, rr ?? Ir.memoryMaximumBytes)), Ir.loaded)
    }

    function Ur(rr, Lr) {
      if (null !== Ir) return (0, sr.h)([]);
      const tr = rr.filter((rr => !Mr.has(rr.name))).map((rr => {
        const tr = new AbortController,
          pr = {
            compiled: Ar(rr, (0, Kr.b)(rr.name), {
              priority: Lr,
              Dr: tr.signal,
              onDownloaded: () => {
                pr.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  pr.downloaded = !1, null !== Ir && tr.abort()
                }
              }
            }),
            cancel: tr,
            downloaded: !1,
            state: "compiling"
          };
        return Mr.set(rr.name, pr), (0, sr.k)((Lr => {
          (0, sr.s)(pr.compiled, (() => {
            pr.downloaded = !0, pr.state = "compiled", Lr()
          }), (sr => {
            pr.state = "failed", tr.signal.aborted || console.warn(`Bloxd wasm: ${rr.name}'s compile ahead of the load failed: the load compiles it afresh`, sr), Lr()
          }))
        }))
      }));
      return (0, sr.h)(tr)
    }

    function rL(rr, Lr, tr) {
      mr ??= Gr(Lr.name === rr.name ? [rr.name] : [rr.name, Lr.name]);
      const Kr = (0, pr.J)((async () => {
        (0, Cr.D)(), hr.clear();
        const tr = tL(rr),
          pr = Lr.name === rr.name ? tr : tL(Lr);
        for (const {
            cancel: rr
          }
          of Mr.values()) rr.abort();
        Mr.clear(), await (0, sr.h)([tr, pr]);
        const Kr = await tr,
          br = await pr;
        return (0, Cr.D)(), {
          module: Kr,
          workerModule: br
        }
      }), rr, tr);
      return {
        build: rr,
        workers: Lr,
        memoryMaximumBytes: tr,
        loaded: Kr
      }
    }

    function LL(rr) {
      return hr.get(rr)
    }

    function tL(rr) {
      const Lr = performance.now(),
        tr = Mr.get(rr.name);
      Mr.delete(rr.name);
      const pr = !0 === tr?.downloaded ? tr : void 0;
      return void 0 !== tr && void 0 === pr && tr.cancel.abort(), (0, sr.k)(((tr, Kr) => {
        const Cr = (pr, sr) => {
            hr.set(rr.name, {
              path: sr,
              ms: performance.now() - Lr
            }), tr(pr)
          },
          br = () => {
            (0, sr.s)(sL(rr), (rr => {
              let {
                module: Lr,
                path: tr
              } = rr;
              Cr(Lr, tr)
            }), Kr)
          };
        void 0 === pr ? br() : (0, sr.s)(pr.compiled, (rr => {
          Cr(rr, "ahead")
        }), br)
      }))
    }
    async function pL(rr, Lr) {
      const {
        module: tr
      } = await sL(rr, {
        retries: Lr
      });
      return tr
    }
    async function sL(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await or(rr, (0, Kr.b)(rr.name), Lr)
    }
  },
  7907: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr
    });
    var pr = tr(2627);
    const sr = {
      bloxd_wasm: () => "7eec61b849b3e3608a92ad2f134f535ca661b6b6f7c410702eb8327cb55d00ab",
      bloxd_wasm_client: () => "438896046f53e6010ca75893647aaf183980c3be16ca18e37ec1dee89a100d3f",
      bloxd_wasm_workers: () => "e85e7c87cd2d2abc4105a7d40d706d672ac6445122e02a98e7728bb118b756ec",
      bloxd_wasm_models: () => "c05c4a11e9c8f1378622e1fa5e8a38f37c5f3cdebcaea05b6597ee4c035fb308",
      bloxd_wasm_webgpu: () => "6ed04059fc460db364c33b6149923851080049fce628eb76233af392f89cdb8f",
      bloxd_wasm_webgl: () => "54708c9c614631c5c1602f4d421fcea88237ba57df7e664ce3644b71c18d7cac",
      bloxd_wasm_webgl1: () => "4265a117e891996e8695f9d077bb35b9c5492e22c6a7c4b42df5d89d01a17228",
      bloxd_wasm_replay: () => "72935ce39cc195137e17f791b46638466720a8ac6381002fa6e8151aa1beaed0",
      bloxd_wasm_recorder: () => "af9e9bb64e7af4b0c4793570369c00d088affa6790c320e970be99e3c9bef353",
      bloxd_wasm_anim: () => "22d00eea6e019556785b43f4aca3f5f18af90ab00b280f0d1d9a4a1492c110f5",
      bloxd_wasm_textures: () => "7aa2794a84919f195944e7e90040b18c045b046a47d0eddf950545e65ad6d306",
      bloxd_wasm_shader_pack: () => "c3ecb569ab369e2bbe27569e4a7d5e2243a3e75a488347fba7ab82a926a27f7e"
    };
    var Kr = tr(5943);

    function Cr(rr) {
      const Lr = Object.prototype.hasOwnProperty.call(sr, rr) ? sr[rr]() : void 0;
      if (void 0 !== Lr) return {
        sha256: Lr,
        onMismatch: Kr.C
      };
      throw new pr.g(`${rr} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);