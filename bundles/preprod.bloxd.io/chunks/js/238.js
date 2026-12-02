export const id = 238;
export const ids = [238];
export const modules = {
  36479: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      i: () => IV,
      j: () => fV
    });
    var tV = PV(70);
    const pV = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(VV) {
        var XV;
        return null !== (XV = this.inFlight.get(VV)) && void 0 !== XV ? XV : 0
      }
      setInFlight(VV, XV) {
        this.getInFlight(VV) !== XV && (this.inFlight.set(VV, XV), this.notify())
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      getLanding(VV) {
        var XV, PV;
        return null !== (XV = null === (PV = this.landings.get(VV)) || void 0 === PV ? void 0 : PV.at(-1)) && void 0 !== XV ? XV : null
      }
      hasLanding(VV, XV) {
        var PV, tV;
        return null !== (PV = null === (tV = this.landings.get(VV)) || void 0 === tV ? void 0 : tV.includes(XV)) && void 0 !== PV && PV
      }
      addLanding(VV, XV) {
        var PV;
        const tV = null !== (PV = this.landings.get(VV)) && void 0 !== PV ? PV : [];
        return this.landings.set(VV, [...tV, XV]), this.notify(), () => {
          this.landings.set(VV, this.landings.get(VV).filter((VV => VV !== XV))), this.notify()
        }
      }
      notify() {
        for (const VV of this.listeners) VV()
      }
    };

    function fV(VV, XV) {
      const [PV, fV] = (0, tV.useState)((() => pV.getInFlight(VV)));
      return (0, tV.useLayoutEffect)((() => {
        const XV = () => {
          fV(pV.getInFlight(VV))
        };
        return XV(), pV.subscribe(XV)
      }), [VV]), Math.max(0, XV - PV)
    }

    function IV(VV, XV) {
      let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, tV.useLayoutEffect)((() => {
        if (PV) return pV.addLanding(VV, XV.current)
      }), [VV, XV, PV])
    }
  },
  42532: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(42534);
    async function pV() {
      const {
        averageColors: VV
      } = await PV.e(249).then((() => PV(36663)));
      return new tV.b(VV)
    }
  },
  42493: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV
    });
    var tV = PV(39595),
      pV = PV(1338),
      fV = PV(1406),
      IV = PV(41440),
      SV = PV(41491);
    class gV {
      constructor(VV, XV) {
        var PV;
        this.classes = VV, this.distanceKey = XV, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.KL = !1, this.AY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.AY), null === (PV = window.visualViewport) || void 0 === PV || PV.addEventListener("resize", this.AY)
      }
      bindMarker(VV) {
        const XV = this.refs.get(VV);
        if (XV) return XV;
        const PV = XV => {
          var tV;
          null === (tV = this.markers.get(VV)) || void 0 === tV || tV.stopObserving(), this.markers.delete(VV), XV && !this.KL ? (this.markers.set(VV, this.mount(XV)), this.refs.set(VV, PV)) : this.refs.delete(VV)
        };
        return this.refs.set(VV, PV), PV
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(VV) {
        this.render = VV
      }
      update(VV, XV, PV, tV, pV) {
        const fV = this.markers.get(VV);
        fV && (fV.target ??= [0, 0, 0], fV.target[0] = XV, fV.target[1] = PV, fV.target[2] = tV, this.place(fV), this.Vf(fV, pV && Math.hypot(XV - pV[0], PV - pV[1], tV - pV[2])))
      }
      dispose() {
        var VV;
        this.KL = !0, window.removeEventListener("resize", this.AY), null === (VV = window.visualViewport) || void 0 === VV || VV.removeEventListener("resize", this.AY);
        for (const XV of this.markers.values()) XV.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(VV) {
        const {
          render: XV,
          viewport: PV
        } = this;
        if (!XV || !VV.target) return;
        const tV = (50 - XV.screenBandPct.y) / 100 * PV.height,
          pV = {
            x: VV.halfSize.width + 8,
            top: VV.halfSize.height + 8,
            bottom: VV.halfSize.height + VV.labelsBelow + tV
          },
          fV = XV.projectWorldPosToViewport(VV.target),
          gV = null !== fV && void 0 !== fV ? fV : XV.projectWorldPosToScreenPos(VV.target),
          jV = (0, SV.b)({
            x: gV.x,
            y: gV.y,
            text: fV
          }, pV, PV);
        (0, IV.e)(VV.root, Math.round(100 * jV.x) / 100, Math.round(100 * jV.y) / 100)
      }
      Vf(VV, XV) {
        if (null === XV) return void(null !== VV.metres && (VV.metres = null, VV.distance.textContent = ""));
        const PV = Date.now();
        (null === VV.metres || (0, tV.c)(XV, VV.metres, VV.metresShownAt)) && (VV.metres = Math.round(XV), VV.metresShownAt = PV, VV.distance.textContent = (0, pV.B)(fV.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(VV.metres)
        }))
      }
      mount(VV) {
        const XV = {
            root: VV,
            distance: VV.querySelector(`.${this.classes.distance}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          PV = VV.querySelector(`.${this.classes.labels}`),
          tV = new ResizeObserver((() => {
            XV.halfSize = {
              width: Math.max(VV.offsetWidth, PV.offsetWidth) / 2,
              height: VV.offsetHeight / 2
            }, XV.labelsBelow = PV.offsetTop + PV.offsetHeight - VV.offsetHeight, this.place(XV)
          }));
        return tV.observe(VV, {
          box: "border-box"
        }), tV.observe(PV, {
          box: "border-box"
        }), XV.stopObserving = () => {
          tV.disconnect()
        }, XV
      }
    }
  },
  42508: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => kI
    });
    const tV = ["market", "demolition", "mining", "woodcutting", "farming"];
    var pV = PV(70),
      fV = PV(32),
      IV = PV(41641),
      SV = PV(3759),
      gV = PV(3750),
      jV = PV(42493),
      ZV = PV(4910);
    const cV = "greenvilleBackpackView";
    class bV {
      constructor(VV, XV) {
        this.mZ = VV, this.onCentredBurst = XV, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Oc(VV) {
        if ("hide" === VV[0]) this.view = null;
        else if ("show" === VV[0]) {
          var XV, PV;
          const tV = VV[3];
          this.view = {
            yc: VV[1],
            shardsPerItem: VV[2],
            total: tV.reduce(((VV, XV) => {
              let [, PV] = XV;
              return VV + PV
            }), 0),
            contents: tV,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (XV = null === (PV = this.view) || void 0 === PV ? void 0 : PV.unload) && void 0 !== XV ? XV : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${VV[0]} with no backpack shown`);
          if ("unload" === VV[0]) {
            const XV = this.view.total >= this.view.yc && !(0, ZV.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: VV[1],
                bursting: XV
              }
            }, XV && this.startBurst()
          } else {
            var tV, pV;
            const XV = VV[1],
              PV = this.view.contents.find((VV => {
                let [PV] = VV;
                return PV === XV
              })),
              fV = this.view.contents.filter((VV => {
                let [PV] = VV;
                return PV !== XV
              })),
              IV = null !== (tV = null === PV || void 0 === PV ? void 0 : PV[1]) && void 0 !== tV ? tV : 0,
              SV = null !== (pV = null === PV || void 0 === PV ? void 0 : PV[2]) && void 0 !== pV ? pV : 0;
            "shard" === VV[0] ? this.view = {
              ...this.view,
              contents: [...fV, [XV, IV, SV + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...fV, [XV, IV + 1, 0]],
              arrival: {
                item: XV,
                token: ++this.arrivalToken,
                fromShards: SV > 0
              }
            }
          }
        }
        this.mZ(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var VV;
          this.burstTimer = null;
          const XV = null === (VV = this.view) || void 0 === VV ? void 0 : VV.unload;
          XV && (this.view = {
            ...this.view,
            unload: {
              ...XV,
              bursting: !1
            }
          }, this.mZ(this.view))
        }), 900)
      }
    }
    var kV = PV(1250),
      LV = PV.n(kV),
      TV = PV(39510),
      wV = PV(2288),
      nV = PV(4036),
      eV = PV(1728);
    const sV = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPQAAAF1CAYAAADftMc3AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAgAElEQVR42u3dCZgsV1k38Pk+c++dXqd79n1funt6uqd79qVn37e75M7dl5CEkIQsJCRAEiAJBAUUWURRfCAIRlBABP2QRUBQZBFBPhBBBZVFg5oQboCEkHuP76nu6qmuPrVX9VTVOfU8/yeQyZ1770z95j116pz3lJXt4zV0zdJAGbvYxS7nX0MXF25KnZ5BkJ9APpE+M/uq9PnZ7cT5yVr21WEXuxxyzc3NXZW+sPi2HGZiBk9nvpk6O/eOoTOzNw1fmEmxrxq72GXDK33N3DiA/aocZok8mTo9+/H02bmHIFup3UwN+2qyi137eA1fWLhFB2Rihi7M4/wjDNMfTp+be97gmblB9hVmF7tKcHXfun4I8L3DZMykXBq6OPex1JmZVw6em98cOj1Xzb767GKXmVX54vxU+vTM10qAmZyL8/8weGb27VDJb0idnE+y7wi72KXzGjo3d/vwxQUkTkkgSyR1ZvYJwP3R5MnMg4MnZjb6dycqzfr77kRDM+vdZYfYd55d7oJ8w7Y3fX7+nSTMeoCbiFkqX0+emH7b4InMc9OnMwnNkPuqG7di4Q9tRcMIZzsa/vxGpPKNG5Hw6c2eik52R7DLsVfq4sIMIP2GWsxyyM2CrICZlB/Bc/hHBk/NPJA6ObU+cGY6LPX33YqEtzej4f/gMRMTC39vKxZ632ak8q7NWDizGys7yO4UdjlgiD1/p1HI+VyzWJASQZZM+vTs1wZPZn4Xcn3i5Fwc/303Y5UPykKWz+c2o5Wvhx8Gp1b6KjrY3cMu21xT104Fhs7PP2IVZqmUCjNU64IM706gpdHWZwxgLggMzdFGNPzdzUjovfBD4oVQ0afn5squYncWu0p+JU9MzQOeb5USshrgVmGe3Eyh9YEa8yBL58pGX+grSz2hr7C7jF0luWD4ebdUdSw1ZlLMxjw714dMrcoKmekM/nykyf8edqexy1rIR+ZCqZOZ92h9ni0lZmPICyGPHB+HIXYL2gRk4liBeb2v8qmJtgBKNfoQA80ua2exT0wvAc5/MWPmuZSQ1QMvxDy1OYjW4zVEzFqBq6nKy72hHw83+znMDDS7rH1ePjXzYrNeI9kBs9QzOI95DobYaiErIVeDebY7hIYA8+CZmTfDD5fzGPRwe8WH2Z3HLlOv0aOLVbDo4r1uxSz+842dnETLEkNsPVGCvBatRJPtgSzmUxkusFecz39CPgCNIF4yeHrmPjxCiu3O+dldyS5dF6z4WoVXUv8KcXVV5jO9BbPY/dUlgYyzFKlEIy2SmInB+8Rhh9mXk6cybwHkFwdOT0TYncouZczn5u/lIMulxJj5m14YszAvLETQkf7KkmGe7QppgpwHDavoYE+4KPM/TJ+Z+xB8nntTZzOLifMrPnYHs4u7cAsgqAB/rIhZJXArMUtF0xD7xCRaH2/lMJNi+hA7JjvE1gk6G+HXIHUq83fpszO/CfMBF5IXpnvZnU3jK6nzMxsA87u6MIti5tBYC2Y54GLMma1BdDhRLYlZC3I1VXkxWqV5iK0WtPLXYfpR+OcHB89m7oEtrQtDNwx52R1f5ua12LMvMwOymZiNQi4I16tsL4vzfZohS0XVQpGuCg7y0IWFbC7qixi0ka8JbCP9Ej+rPnbNcg9T4IaqfCIzBUs4vwjDbHdiFkEeOTaG1sZaTMO8HSNnbxa7Ck20Bwsxk752OkCb9TUizaoPX7M0N7E74WFCHHZFj00cjawPIS6bw0/Ej078CPYHcwstnDrElsI8vZZEh+NVlkIWZiVWhUZbA8qYpSID2gLMxKQvLnxx+OLSb4xcWDyXvm6um4lxEmhRoutDT/cfHn0scXzyKdgfjKSquGmQRQALYhDz3GwPQKzKxXrMc7mFIrogywGHZ/9SQJbJDyB/PHTNwotHnrM8O3fNXDlT5BDQRORQxQeOjj+RODEFUGZLg1kLcPEQ+ygMsUdbBJilYg7mjXg1zGIHzcd8fj6/9j3/eXMpIeai0UIuXxg6O/umobMzZ4ZOLnQxVQ4CLUxsewQHqvgYVPGpp7lh+oUF6zGrzNRaAh0ZqFaBWRm4mqq8DAtFhpp81mGWAK0FuAWYSfl+6tTM+9PnZu+G12Yzsd1d1qXFQaCLEj88+kT82PgTyRPwPhSG6aWGzA2xZ7p1Qi4OdBbhIocZtjtyGyryeE5mzMesEjQxFxdKhVniNJSZz6fOzr4xdW729MiZad291rYilSuwPv47W9HKv1iPhh9ahzZQK11+dnySlaCLsjP2FFfFd6e5Kg7tfS2DPHJ0FK2rGmJrw0wKhoyXik60BoowS0U3ZCOgDcyqG4Us0/zxe7C0+H1wSMJd6VOzGXgvfkDpXt2MVd0r07vtH6E548MbfeEb12OhFANtJWhRIhvDKLo18kRsZ/SJgWOT8D502hTM06sD6Ei82nLIfBb7wtwQm8N8UhmzFuBy+8cNY9Ywq242Zpklwlcgn4PVba9PnZk7NXhqrp2/R9e7/TXb0cr3a9x7fmkrGvr4RrTylfD6cGu7N1DNQFsIuiibI0/FtkYf6z8y/nOYVYebXRvmhZketAMVUxgrMWc6gnuQTY5SdxfTISsA37eDEi7Mf3d6M/mZzXjVj0zpFBMNfwOG7G/fiIWft9UfSjLQVoImBap4NFfFEyeniJAnVuJoNd1UhJkUMzCvwucZb/EXYOZvQKOQVXV7UQPaimd3Awcl6G3LPLsUs7rt0483IqGPQQfWV8x3B193NBKoYqCtBF1UxYd/Ft0ceSx+dPyZxC4Ah3fjmWQDNyE11xtGCzDLvNqbhacGuBC5qiE2nsVu9hExGwWtZedafsa6xJhLdVDCyOkMWp5oL1kPt/VI6JmptsBjrEKXGvTGUFEmEg2/wKDFme0Jobm+KrTSl/2myaEu2GghM8ROw/MyXlzDR7zDzGrMYtAFsWpWXedBCXoxT+0MobVEreHeberbPoWfGMGvGZt832OgbQB6fKABkUCTUlDFIwTMhHBD7FZ/AWYpCPzHrYAsC9rKWXUT2jKr/bvNLUUN927TgnmuK/gU37+NgXYgaHEysDxzDmAvAfC13lDRjbMA/x4vElGDWQiaFDMwE0FbPategoMSRk9No6XxNsO921QPsbm2T9nVfAy0m0B3FGemNws5A00IMGQ88aYGsxJouaG6LtClmlW3uL/69OFh7vCCUnWKWY7iDTP+/Ay+eJ84vF25PX1yaty5oA+PMtCiTHdWZKtyDrTaIasqyAZbOnGgTYK83wclzMMsdqmaMXJDbH7DjOD9utI+8fTZ2demzs1fnTg71+wY0P07o0gcqkHzE2AQPKtuBmizWjqZVZ3386CEsTMwi21wiK0FMx5iT/EbZkQLZhTXvRd+T74NhzL+wdCZ2dvgf485CrQa4DSAxr9HbGv4Sfz7ww6zyyn8jT4/pwm0mZ1gzABtSjtmvUNsmMXeTtYZ7t2meogNcySjLX7JFXCKm1jkvydPD5+b/zRU8dekz8wcS51abnQMaFJoAU34YXaZ/zPB8AxBx00iaCtaOgmf6Usxq25m48cFmMU22rtNU2dVwhBbCXTRf6P9+/UvkN9Pnc7cmtzNjDoKNGy4KAhFoItHK5sjl7gqfnzqEu74Aj+1LWnpRAJt5ay6GZjHTk+jtYk2w40lVA+xoVPMVK6zqtJadcWtpTq+Z6IGjk8NnZ37FGwnfXXy1PTRoXOZBseAJoUW0BxqPGoRPJ6oHapraeukFrRZs+pGMWdgiL2TrLWs7VPR4QXwvIzbPnFAVaxVV9wnbgyzVP4J8i4Y3d2SOjU37CjQJOC0gJYaqsePTVwSDtW1tHTSAnq/D0pYWIxa3oyxoO1Tj+jwAhULaRS3jZoLWSo/g3wyeXr6V2A0dXhkd67eMaDFoQy05FA9uTt1BS+XVNPdxRTMFh6UMA5rsddhLXapMG/2V+VnsQuG0CpWxSluIbUes1QX12/BcUfvHDw78/z0mekhx4DWhtx9oIveGuyMXI4fHn984OrJJ/E3Nn1+QTPo/eyvPr2dRjuJWsO92zR1Vm0JkGeqVayK0/I1KCFmUn4Cj22fgMm2X06dm9mJn16scwxoaeAUgCZ2fBm9FD8y/hjXCOIk3viQsR3k7BA7Yrh3mxbMs7nDCyRfPalY3qr3a8H9sC0dZomGmJlvQs+234MFMDfF1tO3OAY0aYJNsNuqcOmmG0GLJhTx7wHft8vxIxOPWz2rrmqIDWux18fbTGv7pNhZFf6borZPCqClFsbompiU+T1LAlkQ3AykezH5496l9FsdDZrPZLJBEqYScieDFkY4qx4/Cr3bTJxVV5zF3k7BELvG0rZPQsx4FluuKpM2rsgtW9X82lAjOCsx92+Poo5M7OftU1HUNZ94LTWgpYC7DTRpVh1+zeNGZtVlh9gLkZI0Y+TDd1ZVe9iAmmWsakGbes6aCelbTT2NIfOhGrRSeND45nE4aOKsevzI2GNqZ9VJmTg1hVbHWg33blOLeQ0mvsbbAnnMRkEXRO1yWzNOK9HRR508xB74sRAzA60CNL9P1m2gtc6qizMDs9jbcD6Y0d5taqvyEn94AWmTigmglfaJW41ZC/J++H51TseeEWMuAN27lj7K3ywMNIWgFWbV8TCdxzw33o5m++A5FrLeF0LQWldz7zZNQ+yu7DZWyV1nJoKW2ie+H5hJ6VtNP0WCLAtaHAbal0VEG2jxfbA9+mz/9thjI5m+p4vaOsHqrHno3baKe7dFQ6pwy/Vu44fYE23ZBhPwWoa4AMZK0Fp/cFgJGTfCxLPY7VMxZBi0InJKQKvdJ+5W0HyGJ7sVXwXid8PCKr4laNCouCVS2FkVIPORWtVmBWg9IwGrMMMoCWax+5/JYrYIdAFuCkHL7RNnoCWQ94TRfKQKOmyGOORSoGf4yUgBZjnQOOL/1ghovUN7K0D3rQ//bA8yA10y0AX7w7dGuDDQCu/8ocXTbG8ld5TQKiBfhao8keusKgYqB5r038r+OgnQsuBNfNWkeoi9wA+xGWhbgLaypZMrQIuCO4pgzHjiTQ1Mqf9O1Q8C0edRrOAWvksmDrGnY78gY7Yx6L61NHWgzWrp5EbQIznQeFZdDqbw9ZkR0Fp6hpdqoUhkLf1TacgOAC0ObaD1tnRyM2j+jQJePFGAm7AARi/oov7gCttIrYYM7/9RD8xid870I1eBVoPc7aDVdntxM2jh9z+ynn5aagGMHtDEhv8a9oibjRn/vTpn489izFSAFof0Z5gC0AvwqsSNoKW2ktICWu77DgcWPpXEBxaeziiClj3BQ2PTB7lZdY1rsX/KQzYDdM/SoPNA98FNKA4PWhy3guYqd+73KcWsul1BF1TyjaEn1A7VjYBWMypQHGIfm+AWiogxGwGNf61rQE8myKCNIHca6FIdlGBX0OLwQ3V+n7jcWnW1oNVgVkLObXec6b9MwqwXNP9rqQStFrgbQFtxUIJTQMv9On6fOL9WXQm0EcjCwBD7J1KQ9YAW/1oGGi9R7CwODxqfGYzjFtBmHJTgBtDiKO0TNwo5ibc7zsUvkRDqBU36tQy0BGgcvMuHBtBaD0pwI2ilfeJGMOOvcftk9IocRK2gpX5tHjTeDy2+QRhoOkErvfsfnurW1bvNCaCl9onj5/HY9uhjambVRUPsJ6Wed/WAhtdbsr9WHrRK4DSAxr8HzaCFGZnq0dW7zZGgZX4fPKsO1fxHRbPqkMTuJOqazQ6xzQLNYTYVtARyWkCr3StOO2g54G4CTZpVh+/DY3D08C/k3hXrAZ3HbDnoLbpBk4Az0PridNB8epaTT5kFugAyA1160Nw3fzXNxeqWTm4DPQxfZ/4VIQMtgZmB3n/Qmts6MdDUg5bEbGvQQpSUgTajpZNbQUv9sKcCtBxkLaDjW8Nz0cPj98V2xj4Y2xr9fslBi0MZaD1vDdwMGl4RcaEKtBrMakGLr8TuaEf/zvhF2MXzFgD+pSh0fCwpaDngDDQ1oIUhvRt3DWi1mPWCLrruv///JrZHFwD5S+Em+FP4S/6gpKAVMsGBDuXiftDczcP/PpSC5v87R4PWAlkFaHj3/Vrdh8TPbw4M7a53/+32ZgRNbQ/CF3jUJqBJcS/oUs2q2xU0KY4ArQezBOh8gwO9oF++Urn84Frltx9crUJ87l+tRjdvtKATm71oeXsADe0M2Qi0NHC3gbZqVt1JoJWG6vsOWi9mAuiCjiV6QD+4UnWPELJc7lqrR8/Z7ETbW1E0tTNoI9B7yeAVTLhvtCTogONBm3lQgtNBEzvAmAi6dzn5tCTmWYOYRaCLWhBpAf3AXKD6/pWq971irRrhqEVdUMXXcBVvRSe2etDCRj8aXB+0DWhxsqADrgRtZC0+A62wBHQlKYPZHNCSPcXUgr5/tXINEP8bj1kqalA/tF5dkBetQxXf6ECbGxE0uTFgG9DTnUEGmhLQSvvEjYLew2wctGyTQDWgYYh9nxJktcDFmEl5cL0GPR+exXc3urNVfGOQgbYR6FEAbWbvNruClvp9tIAuhGwcdPtkRD/oexdr62CI/QG9mMV51Xo2D+nI3VDFr1nPVvGJ9cT+gFa5T5xG0GYAdwpopVl1HjQZc79+yHz0gL5/uWYDEH7PTMhS0QP8AajieEZ9dx0/i8fQVClBK+wTZ6D1IXcyaGGiK4MymPuNYdYD+s7Z8CfvWaxEL1+1HrNZyK9OhPcPtCjRzWEGWsU7fxJo/FaBgZbBrAf0LVMVn7thPIRwbpwIXbojE37sxfOVV166VFUSzOLAsN9xoHGsbOnkBtDijLcy0LKQzQAtznPHQ5dvngw9/sLZ8JP3LlVyi0msgsxjlorjQJvY0omBdi9oWcxmgyblxomKSy/IVfGXL1dZDlkqL1uuRrdPV6GLI2F0NB5CS902B22gpRMDzUBbBrqwglfgPHvrdOjxu+bCT94Hw/QH16zHTMp9MIK4LRNG1wDwXajg6xFtoDMC0DglAb3FQIv3QzPQ+w+6KM/LPYu/ZKGSw1YKzKTcNV8JI4owOpsOocOxEFrsllkpJgC9k65BV2/2oPmtATS4nXsnzUCXBLTcUcMM9D6BLk7w2Vugir9oNlvFX7ZsLWS5wGgCXRwOoWMDFWi5t6IAdKY9gG6GHwDiBTJ3rjWg87BGfWMzisZhp1keSKlAwyMA//uUYlbdrqBJlZxq0PP7BppUxSsu3TEDyOez0EqBmZR7FqvQzZNhtNNfgV66rG6N+ktXa9Dz1lvRcajiC1wVH8Z9m0sG2upZdSeALt4HzUDvK2hxbhgP/uL2TOixu+bDP7kHhupyVdwszC+Hz0WK1k0o98J7/FuW6tGp1Xa0utaHRmGNOgauBrlpoC06KMEpoOV+HQO9D6BJuXEyiO6YDaEXLVSahlgJs1bgGDMpdy9Vo+estKDDq3CUzHo/SsAadRJwy0CbdFACA20A9AwDLZubJ0Lo+VMhdPtMCMGsOsIr3KyErIRcCrNUnr9cj06vdqAVqOIjsEYdA8c4SwZ6i4EWNj2wDLSGtkNUg74JQItzy2QFN9H1wrlK9OKFcEkwkz63VtxcVmrQc9da0LGNHjS7EUeJzTQR+H6CHuFAh1wJWupRxBDoGQbaEOiiTO5V8bvnKvNV3ErMUpHDLDU/cNtqIzqz1olWYRPK6GayCPL+gdbWu83JoOUm3WRBz5gIWgYyXaAJuQF+7QsAOD+jXgrMcsC1zObfu1qLngsz6kc3etHsZhwlt4ZsBFoeuF7Qwwsx24GWAs6BNtBMXy/m9unYD3rmk8eoBH3dWEVBrofcNoOH6WGEF7+8dKXaUsh8iG2adLx/v22tEZ1d70RrG1E0tpWyEejiVXnaV4pJT97ZCXQ+CwPmglaBuWOm/2ORxUgVcS/09WNB6kCTgqv4HTN7M+qlwKwH+AOE3LMCVXytFR2DDqxz8F48uTVsG9Di7IHOrsoTAlJ6veZq0GqqMmRqou1p2ZZDGDRsm0Ti0AaaVMXx1+E2mHCDd+PcUNlqzErIH9AQropvdKG1TXgWF1Tx/QbNRwh6ZCmq6n25Ei6pobrtQauA3DvVh1aH69DpVODHukCrAe5m0Dh4cq0g02Hun3fMhhVn1M2ALFW5H9CRe1fq4Fm8DR3b6kNz2wmU3BmxDWi1C2DUnJjhONAqMA9OdqGrByvQycGAeaBJkYL3yTd60Ntu96P7doLuAi3KzQCcq+IZmFEXVXErIGsdiosj/ty3rzehs5tdaH27H43upPcPtMoFMGqOv3Eb6OnxFg4yH0tBiwG88kQAfecDh9CVLx/I50efPIC+/HA5ev/9XvRrF/zo5ox7QJNyKyDH2zhfBMBfahC2kY0rcpAlV72tQRXf4Kt4EiUPj+wP6C11oNUO1Z0Ium+qF62O1BZgLinol2wH0fc/egD9118cRE9//mABanG+Deg/8XoP+t3b/Oje7aCrQHOZ3Mstk9mh+p25lW1q14qbtbVUax91cc5O1NgStJahutNApwRD7H0DjfP377kK/f0fZvPNP7kKfe8jV6EfAPInPn1AFvjjnzyIvvT2cvS+l3vRq8/60U1T7gFNCl7ZditXxeGV2XKlJZDFmPUelHD9eNg2oLmlshtDkkfsugH09HgzEfK+gxbn6++9Cn3nz65C3/9Irop/obiKP/O3e/mn9x5Cf/4aL/rtm/3ons2gq0CTcvNUOL8+/eXL1kJWixz3b7thotI2oMdhiC13ZrbaWXyzQONZ9eGJTlNARyZ70RoMsXeTAWeAJuVbUMW/C1X8e39+AD32qULQ4vzw4wfRX7/1IHr/Ax5XghYHGkIg2E6KtO4XN/ughHu5/eJV6Fy6Eu3E9hd0Ecx9BD07046OJ+DvMNYujTmjDnR6shMdHwxymB0Nms/f/UE2+H//8wevQv/+4QPoPz96EP30b/ZAf/GRA+jdr/4ldP+xABWgiyt47p04vDLD+8VJVdxszKTgj985W4WuHa3keret9tEHenOigcMsCzqjDnQGZrF5yK4DTco/vB/++Z5f4jDjvOJ4gKtetIEmP4tnV7fxw/T9OigBd325Car42XS4oIqrAT3eUYGmJztQbD1d0G3VUtAKz95SkPGs+nYKuswO+OVBZ5RB989G0XpuiE0VaJy/ekcxaFJoA82HX+gDbZ24Kn43PIvfx7VT2p+DEnC3mTugiuMOrEcHoDljDxn0egTaPi3t9Vx/AbwXPwOr25ZhjfrIRjJ/1KvloEW/ju82I8S8MNPBQeZDBJ0hhIB5KNONdgcDRMwMtExoAy3RRx3dOZPdhPJyiWF5KQ5KwI8JN8IE2+lUCK1Ac8ZjAF3qZBR+cc6dy7Xo4moL2lrrQVNrca6KC4FbDZqfVd+cbCjATASdUQd6eqxFEjIDrTLX59ZmX08h6CLg47kqDgtfMPCH1qr37bAEOcxSuXG5Ee1C15eFdZhMWt+r4laAxrPqOzAZKMZcBDqjDDo2E0HL0B76SNzPQJsJWhzaQJPW4t8IXV/uxJNti9nXVftxUILe5o+4ip9faUWbqz1oElfx3FJQubXqakAvzHYQIYtBj050KIIemu7mIPOxFDQscNi8PRN+1a2Z0Mdvmqj4HyOgv+JA0HLIaQFd1IF1IsgtX30xPIvjybZXru3PQQl6d7Xdut6MTm12o5WtfjS8XbxxQwn0xni9LGbVoGdi3BBbiNly0EUND2bCA7dPh2+G/B6sS/66GtCnYFiyGG8C0AdcAZrPzfh10SR9oCX6qHNVHL+XfmC1yraYSXnxej26dr0d7WxF0PRWEsUFByWQQCthVgM6Nr03xDYL9G7C/6Xzw+F4mZHr1vXKIMDehp/Yvwzf1J/jb6wY9FaiBg13t7imQotBk0IbaFIVxwtf+L3iela3lbp5hDC35Kr4MlTxIajii7PtHFQzQA/DQhESZCOgT6UCbysz+zqZ9D4KgfeNPvSc4QB67lgQ3j9WoO1ENUp1NlEFWhY4BaCJfdRzVfzFuK2TzOo2Ox2UgP88141WqEKsBLorE0Mzue2O5oEOXjqT9t9QZsXFgxZnNRamHrQw/O9LG+iiYTpuzijYK46ruJ0OSsBbXDEarZhJoPun+9DGUE0eohmgTySDX9xN+WNlVl2SoKNZ0H//gavQV3NhoItDG2jSbjloSsk1hMAng75kwXrMUsE73vRAJoEenuri/rewshoFfWow8NYyqy8toEmhHbRVyJ3c5BE/ouCvAzdUx9tJl6oshYxXsV07GoSFLQFTQK8LqrIZoE8MBp44kwpcV1aKyyhoKeA0gxaGe1VGGWjiaShT2cUvd+GDEhaqTMOMt6dibBizWaClZqT1gD6ZDH7u5Gigt6xUl9mgSVEEfcLdoIkLXCgDTT4oIbz3LK4D8y1ToTxks0DLvS/WChpmsd9RVuqrFKBJwDHo97wuGxpBKwGnsa86t7oNH5SwmB2mS0F+qWCIbRZojFIOszbQfrQV9aGduK+OCtA4QtB37ZSji8N+AAevzCbwaq4wdaCLbu4JdlDCc8fwjHquiudemeGTUU4kA0TMekHzKM0AfWzABxtVPGixu5xe0Hdulxf9/ufTfnTdSAAfGs81AqARNDsooTDXjoYkIesBLUZpFPSRfh8HmQ8DrZALQ4Acqjhe7EAjaOoPSjARNAmlXtBH49khthDzPoL2OQL08URxzqT86CJUcTxUvw6eqWgDreWgBAZaHrNe0MehMq/mhtg2Au1D4vCgxyON6JpN2Nd6SwX6g9d60Wd//5BtQItzAv7c52Co/hzA/bzxEJWgi55DFUD+xg1+dOdSkArQckNmPaBxZSZBtinoSg40KduTdeiF5yrRW+4LoA+/xWMb0KScxlV8OFvFrx0JUgeaONnEbcSoQJ/5bU++3fIPPnwQffa3POhdd/u4dQFuA62EWSvonX6fLGbbgV6LSYMWZyLaiJ6zVY1++dYK9O5fhSr+yCHbgJaq4tcAbnyT4JuLNtAPnQ5AixtAnGcAACAASURBVGX5k1B+9jcH0dcfKUd/9iovetNz/egOiSruBNBqMKsFjSe/Vvs8aKmn3Hmgk+2NBVELHGdnqg7deTaM3nyPD334tw5Jgv6dew6gC6PekoEmVvFBPzo/FEDPAeR4K6nbQd+YCXKr+b76R9Bi+U+zp6H88OMH0E8+K38ayg/+H/RRz1XxB3NV3M6g1UJWC/po3MdB5iMFeSEX24MmRQ51oq0BRZpqUaK1Bp0Z9qJ7j5ej37nrIPrQrx9An/rdq9Cv3XxI1ey21aDFOSmo4vi5G28ndSNoUr7xx1ehf4Me6v/xkexBCVK4cV/1H3/mIPr/7ypHf/KgD73pWj+6a7HCNqC1YlYCvdPvLcAsBXrB6aDlgPOgB1qq0dVxLxce6Llhr2rMpQadz8BeTsPqn/PpbBXXUrGdBlocrop/EB93tFfF5U5D+fcPHUJ/+QYPeuQlXvSas4F9Aa0HsxToE/B9X+krL8JMAr3gRtBcOrIZaK9HvY01BaB3E8VxAmhxTiR86Cw34RbkNtO7FTRpFx0+0+zbf3oAfRcq+X994mAR6n/98FXoj15zFbpvu7Sg8VpsvZhJoK9O+IiQxaAXJEItaDXA7QaalPyz+DCu4hWuBS3OV96dPZkUH3f0pUeuym+6ednh0oHmd0qZBXo75pXFzINeYKD1xQmgxTkJP+G51W0wTMe7i/AqNzeCFuYvH/6lAtCmHpQgAZrHbAZovLECr8VWwoyzwEDrB300XhgngCblrGB127UjQepAGzooQQRaCNkM0HhjhRrIS93ZMNAmgibFCaCLqjieUYcqfi23ui27hJU20KoPShCAJmHWDRogqxliCzEz0CUAbTrwgdKG/7viNeq4emeb8gWpAy2JPAdaCrMe0NwQu8ejGTMDvQ+g87CFcBwAWpxTgz5uvziu3jdOVFAJmkM9UiGLWSvoqzUOsRloO4Ie0ADcJqBJOYs3oXCTbcGCKs5AK0PGK752YIi90qsfs21Bn4D90BB0IumlE7QcchuDFr/mO53ywcq2vYMSGGhyTuTWYmPMSqDnux0OWhjcaJ9a0Lkci2fjBNCknM+9MhNOttEM+uoBfx6yHGgMmQ8D7ULQpDgBtDhnclX8pkyAMtAwi93vKcJMAi3E7DLQlWgQ1mMz0OriBND5yj3i1XUaihNB47XYqwTIJNBizEZAc8tCO2wImhQG2hrk+wFa7UkoekBfXGpAh1ON6MxoLbp+srLkoPHk14oMZh40CbIR0ItOA60InIHWBdwOoJWQawF9cq4JTUc78pnrb0ObyWa0O1SPTg9Bb21Aes1IyBLQm5Fsny8l0HKY9YBedANocfDWSR50X24/NH8zHenPhkbQSsjtClrNSSgk0Ecz9WiqrwXNRNsLYBekr8lU0McT0OdLsBNKDvNyj3mgic0O3AQ6lavcUqBJmeoKoLWonyrQwugdwZQatBxyHjTuRrMzXVewP36ouwWN9bYA5FY0FWnj7o+p7mrTQB8h9PmSgszHDNCLDHRhVvu8KNIQRM3VIS4tNSHu/4+2B9FCbwAdhm8ULaBJcQJoPp9++16vODFoYQba6rjmF2aAvhqq8maU3EpXDrMZoBcZ6MLMdPlRa00FJJQHTUpXXQUabAmgyc4AWon4qQKtBJxm0LsJ+Va6cpiNgJ7vOqTYJJBK0BsRL6oLBbjUh4KoIQyVuqoCtQHyluoKSeC4iscag2i4LYjmevBPaB81oMXJru5zFuh4axb0ZFc1LHYJoOdNagedPUeqXBE0CbIR0BgzA60CNCn14QBqqAxyVbxNqorXhLl014fQYFsFmujwo+U+H2WgxXEG6NHOqvxS293cVlJuCWuuIQQZtB+2O+4tFJFDJYdZD2geMwOtE3QRcL6KQ/Vuq93DTEoLJNZcgUbaAmgeqvhOzEcRaGnkGPRDFzzo4XsOoT9/80H05ffZAzSxAyvsNNuF4NZO10PvtjPpYNFzcSlACyEz0CaCLgjAxqmvrEANMExvBeCtCsi7oIonm4NoqtOP1iI+ykAXRvh3feG2B73hlkPofa+G3tu/Zx/QxwY8iu+SrQZNwmxb0LDX1vGgSWmorNir4rVk3I1V+L8Jor6GABqFKr6Aq3g/PaBJn4v/u1+X8aJXnC9HD993CH3kzQfQl99LJ2gpzLYGjTfQC+MG0OLsVXE82RbkMEulszaIEs0BroqvwLM4TaClgPNV/E1QxR95lQd96uFDsqDf/tBBR4Ne7s3GFaBx1vqrXAVamJqQH9Vyvz6AGisD8KwdRE0ywHEVx+/FuWfxbj/Xf4oW0KTM9tZw39+VoQZ0y8kq9IYXBdEH3+SBZ/EDHOhfu8uLRiPyp6rYGTSPmYF2EGhSaiH4480AXL6Kh1AnvBfPPovjDfM+qkDP5ECTcusJdYccmgfaYypoIWbXgRZuuKABdDHwbBVvqsJVvCJXxUPE4HfmkYa9GXU9VdwNoNXGHNAe00CLIRsFzTXitzNoUtwOujgBQA7P4+FgftGLFPBsFQ+hREuuikd8rhpyGzmZ1DhoT0GMgpbCrAd0wckaTgMtBVwMGm+fPNrvDtCk4M+Jqzd+FpcDjmfcY40V3Bp1UhV3MmitwPWD9pgKWg6zVtBFR+U4HTQffOokzkBrQ34/NAaNI/6GuQG0OFwVr8wufsHBmKXei/c0wHvxlgo0jXeaRXyuAa2EnAc93F4l20e9ELTHNNDzXdmYBZp49pXbQMdb6xVB4/e+bgMtDsaN34vj9edKq9u4Kt6U3Wm2mHsv7hbQwuYX8bZa7t4QgiYlC1o+WkHzmM0ALXuYHQPtTtBS78Vx5eZ2mikg764PQhUPogw8i68TqribQe/EzAUtxGwUtOLplLSCruWGqXSBLgYuUcUJm1H4Kj7Wka3i+AQIBloetBiyUdBK1ZmBlggtoItSmZ1Nb8ztNMOR2y/eC6/M0ngraXcQbfX7GWgBaCnMekArPTcz0AqgZYG7GTQOaSspfmVWJbOVVFDF402wlbQTdidFAsQq7nbQXBPALvNAK81qM9A6QAvDQ6MFdHH4Kh4AwIVVnLTCDT+LD3ENIYLQeN7vatD5rp4mgVZ658xAmwhaHHpAkxtC1HKr27JDdblNKPjjcXgWH28PoKVeaH8bcwfogja9BkErrQazHWhY7PEoXvDhJtBKyN0Muq7o65JdvloPVby1JrvCTQ45ruI4q70+x4Em9t02ABp/3LGgxTFy+qQdQRfiDlAEmrBGPeznqngzruLV4p1lFaimwl90P9gdtGQjfZ2g+Y8z0A4BTQotoKW+Jg2QyoAPQMv3JMvYDLTsyRgaQYs/zkA7GLQycPeCxqmHyuwk0DxCs0CTPu4q0In2hqLQBFqcWgaaC94+afRkUqOghRDNAC31cT2g8ydqOAG0GuBuBl38Z6AXtJGTSY2AFg+TjYBWilbQBeddORE0MUWgqwo+t5tAq0FOE2jVJ5PmQI90qActNYGlF/RSj7mgi06idA3oXOJt9ainsboItDBH4u4DXbS6jWLQkieTAui+3H5occdZEmi510t6QOcPeTcBtOQ50Qy0W0GTQi9oHHx/SIEW5ljco7j4QwtocVU1Cnqhm4FmoNUCZ6ChSpsHmvTMawT0QjcDTQQtvpHpBE0IA20aaKkZaT2g+S2ZDLRK0KTQCLroz81Aawat9K5YK2hhswQG2gBoEnDaQBP/Lgy0bHU2E7S4+wkDbSJoUtWmETQJOAOtPNTWAlqq0SADbTFo9dsr3QuaPyBAzw86N4BWmtXWClquBbAtQR/p9zwKQXzcBFoKOW2gVf+gy4GuBtB8H3UngZZ736wHNP6cjgfNZ7HPnaCNYHMLaMkfdCLQpNgVtNICEi2ghRWfgXYYaC0A3Qya+3OqAI0z22cf0HgVmdLyTi2gxc/iRkDvxG0EeqE3jAZhiR4ObaClQDLQ9gLNr/E2A7TUTLle0It2Bk0KTaBJMKkGLdoPvR+ghbuvjIKWe4+tB/SiE0GrAc6DjrdWuw60luG420GrPZXUDNCkvdFGQCsdJq8FtHgRiqNBk4JB4y1yGDT/eYVbJ90EWg45baDVnEzKg8b7ofEppGpAS3Uu0QNaCbJW0Is0gE4ogM6fbeVS0EVrsikGLW5+gUHzDQ7ERwzzEYKW6ymmFbRazGpBLzLQlIImHudDJ+gBOE5WCTTO4X7lJoFaQGvBLAd6pdcLrY798Dm9gNfDQAtB6zn9wjWgZYAz0OaB1gpZDvQaQN6Khguy0VcBwAPwcR/8fh4GWs8JGK4EbcJGCwa6ELRezCTQ63BOmBgzKZvRENqOhv9svS/8oo1oaGa9u+wQ9aCVgNMAWlcjfQZa8f2yVtB4iL0ZqVCFWTqhL2xEKt+4EQmf3uyp6KQetFk3rtNBKwFnoI1DFoJe64MhdiRsEHNuaB4pyPc3IqH3bUTDd2/GwpkbhsoOjHVXBhloykGLQztoszDjrPcFTYFMwEzMYlfoU4a3TzLQDLRbQJsFebXPC5hDJcO81hd6cqItgEabA6+1ZD80A00vaPy1Fd4LTgBtalWO+OF5OSwZ06tyT+jSSIsfDTX7rQO9GnUvaNLpFgw0HDkLX9PKYDFocewG2kzMm5GgLGYtwNVgznRWcJD5MNAmgVYDnIHOge6zE2hzh9haMUtFCfJqbogtxGwpaO70yY7GgtAEmnxGFQNtH9BmTnz5SwaZG2J3h54cbi7GXHLQWoG7DbTuiu1C0EZPJjUG2sQhdjRYUsyZjiARsi1AKyHnQQ8AaP6sIjeBVj0spwS0lpNJ9YM2B/IaDLG3YyH4PSq5WI15rS98abwtIIvZlqCTgr3R+dMnBaCvFmU76i7QROCUgpY7mRSDxnvlRzoqC/fHS4I2cxY7kIcsFfOH2H5FzPYH3cZAE4+XpRl0/oc9GbQ4WdBmYfZws9hKmNUiN2OIzUC7ALTVwN0EGp8+acUQ22i2wYfCLDZSM8R2JWjhhgsaQZuNnIEuzEZfwFTIcsGYF7qgKrf4NWN2JWhSaARtBDgDnUufh5vFLhVmnOn2oC7IVIGWAk4TaC3IGejcEBsWRx3prxLEOsjrkRAaaw2gVKOPgdbbgkgvNreAlgJOO2i8FrsQslyMY17sruAg82GgTQCtBZ9bQRv9czoftAeeYSs0YJYHrgYznsUWYjYCGr/agipvDPRuwvuosK2uW0DL3egMtMQ7cweDXuvzoZ1Y2CDmbDa5FkJ7IQ6xYRZ7DCa+xJj1gh62ArQwK1H3gd5bk23sB4KbQYcDXlQd9CLSHnm7gtY2xNaGmZSFnhARsl7Qwwy0OaDNHMa7AXQtNDaQA80Hb5+0C2j8/LrcU4HWe3HltB7zNGGIrRf0MCGWgV6CWTt8wgFtoM2aeGOgrQc933UIzXUF0ExnMJ85eAe80FUBrXYroQ9YpWmQV3sruCF2uslnCujh/QJNCk2gzXhd5jbQ3PnQRk8mNQgaYyaBFme2MwscV3HouFlUxdVgnodRAIbMxyjoYbuBVgLudtBaF7i4GbSeU0mNguYxqwFNRJ6r4su9IdzLSxbzVHugALMR0PzHbQ9aHP7sIgw60lyLkq018M3xceFvCjeBVkJOE2jVJ5PmQVepBi2EbAQ0H/zKCQc/F2PkS91Bbg32Rl92LTY/xDYDtPDjzgQNiTXXSYLmsxHxuBJ0wQEBlIMmAY/n9kNj0PzoTRgxaBJms0AXpTNAhKwXtPjjDLQLQJMb5NMJmjtquLVWFjSf7ZhHErNloDvMAS31cQbapaCtAs5A7z9ouY9TAJrUuoc+0KRNFgy080ArhVLQysBpAG1WC2IGmoG2GWjSgej0gTbr0AAGmoG2IWgxHvpAmxoGet9BQ/N9Blo+9IEWf50YaGeAHm0JGAdN2g/tLtDFwGkDTYocaPxn5kEx0KUBjTFbBhpnJepW0H4GWgo4gOb3Q0sBY6DNBc1DZqAZaNNPyRR2LJFDNtNjH9Dz3QEOYSlAG4UsBi3GbClofPokA81A2xk0tyQ0B5oUM0GbhZkHTcLMQJcYdOHrInpBc+dDGzyZ1Ajogp1XMqCVgKsFXSrMjgGdANDHB7yuAk1+J0wvaK3A9YIu2kqpAbT6BEyHrDTUtjVoPhzopj3QWdSFcRNoKeA0glZCzoMe7dzbPqkEmtjowCLQVmF2NGhcpZVAH4l7XQt6D5jg81AMuvBk0roi0OLwoOV6itkdtNwrKgbaDaDFYaBlGxwcH3AuaLkFJO4Gzd/ENIKWQc5AOxe03PJOekCTQiNow78fA71foJWaADLQMsAZaAbaTqDVdPVkoGVx61vwwUAz0GaDVtuml4FWAVrrii73g+Y/BwNtNWitfbeVQI8ZB+17NLuKyz2glZDTA1ocBtpM0Hoa6UuBHoF/j2Mi6MKswtlWbgJtRpwPWh75Huji+4GBVn86hlbQPGYGmoE29ferD0uDFiZDMegRA+dWkUALMVsKGp8PzUAz0HYHvQD7ofGxNnysBM2jMwO0GHJJQCfbG4tCM+gaBprLZHe18ZNJDYJe6slGDJoUM0AL0RkFPSKTkoPWAtyNoPV02HQraK2nkpoFmsesFrR24AEiZDNAS31O24CWQ86DHmipzh9OB00JXQVaDXJaQGs6mVQHaCFkI6D5zHbuhQRaCp0e0FLV3hGg+W/eQHvuOFkRaGEO97sPtFldRt0AumjUJgCN98qPdakDTcJsJujCBGXRaQUtN3xnoJ0IWuef3ZWg+eYXLTWqQUthdgJouck1BtpNoFX8XRho54KWe4ftftAa9gi7FrSp+6EZ6P0ErbQohT7QaoG7HLR4DToDbX/QKRW9yBhoKeSUgSaFgbYHaA4yHwbaeJ9sWkGTgDPQpQVdgJmB9lrW+J5G0Ea+Bgy0dtBFmA2Axh8zfJzsCdgPDUF83ATabOBOBK3l65AHDWdc8X3UGWgyaCJkA6D5j5kOms9qLOw60EaRuwW01NeAAx3YAy0OA53DJ4dZB2jhxxjoElUvN4Pmw+2HlgHNJ9NrH9B4+2RpQQdMA036mIWgK9EgfANwaAIth5yBthdofj/0QleIELNBB/IxA7TUx0oCWhzaQAsPi2egsx1L9hu0sMEBGbQycPWgA6aClsu+gFZELgKNt08y0Ay0GaBJHUvUgS6OOtABOkELw2+bw6D7cvuh89sl+/fCQDPQePvk8YQ60FItiPSCzuAjZQUpBB2QDJWgU7mqLQcaZyNCAWgdB9W5FXT+ZFIMumkPtDhi0HI9xcwCzWemM8BAM9A69kNTDJrbDy0Dms8xFU0CGWi7gda5XNHxoBWQM9AMtHNB69hN5UrQ+/h3ZKAZaGtBKwCnAXQpkTPQBkGbcKY0XaAJwGkEbRVwBtoA6EYG2hTQpa3a9gRt1teBgdYJutG8TLRVGAN9atDnKtDWIncOaD1fAwZaI+hGc4M/tymgIUgcN4E2D7hzQav5OuRBwz/5lX04DDQBtMmQ+VgGeq2/ioF2Oeii/dCC42SFoMWhGbSaJoB6MTPQDPS+gJ6xEeiFniCag+WaOFaDVtvVUy9my0GLd1Ex0Ay0fSq0h4sQNClmgdbSplcP5H0BrRY4A+1+0EZOJTUO2qMatBxwNaD19N12LGgp5GLQeD/0UcB7tJ+BditorSeT6gftMQRamPzhdBKg9TbSdxVoHH6L3EBrQ77BAQ9a/A3b6Weg3QpaDjgPeri9Ch2Fz8lHGrSHGFNAi4JBGzkZw7Wg4631DDQDTWx+EW+r5e4NMWhxsqA9pQXdwUAz0Ay0JaB3Ygy040AXHOPCQDPQDLR7QBed00Qz6BIfzMdAM9CWg5ZFThPoEpy+yUAz0PsCmo/eI25cA9pk4Aw0A20L0NpPwHApaFHrIgaaQtCweutRfhWXm0DLAacFtNYfdAz0/oE2bT+0ELQwRk6ftCPowps6wIVG0HLAhfuhxfcDA20daFMbHNAMWhwaQRfsh66QBi1MhmLQZu+yMr1jiRzoRHsDVaCVkTPQdgK9nNsPLQZpFWgzt01a1oJICbQ4tIEWppaB5oL3Qxs9mdQoaIxZCrRa4GpBm91qyNKeYlpBq0HuZtDkPwe9oPWeTGoENI9ZLWgp5GpAW9E3zPagiyIA3dNYDaCLTxh0E2gl4DSBVn0yaQ403j6pFrQQslHQcuFBW9VqyHmgc4m3SYPONzyIuw900cq2cIBq0MSTSQF0X24/tLjjLAk0CbOVoK3sG8ZAuwK0OPSC5o6VhftDCrQwx+LSmO0OWrJrqNtBt1bRCFoFcgYaqrQzQcu2AXYzaD47/T402w3PLa0B1FWnDpD7QIvCQDsStBxmakCLg7+ZK31+NNYeQLFGP2qtpg808c/OQNsW9EhLIBsGWl12Ytkqnm71o+46jIU+0GqAM9ClB53HzEDrz4kEruJwYl+7H0Ub/Ki5ij7Qph4ny0DrAl2A2SBoQ6dPJurqfHBW0WWngiZlG6r4TLcPDbb4UWcdnaD1Ppow0NpAF0E2CHqiPfiGMqPXQL3n0eEmL5pu96DFHg/ainiedTJoUhVf7vWh0TYfiuAqXkkfaLUTinU50NUAml/Zx0BrxKwDdLrJ/8Op9oqTZWZcGDQECZNo8KCRdneA5lELswVVPNPlR0lYDdRZSydoEnASaHEYaAXMGkGPt/o/mWnzNpSZdZFA4yRb3AtanF04InVJUMVbqukDzf05VYDGme2zE+ggmpVZl20maH59t1mgx9sCrysz+5ICnYAbO9EUQsnWaliDWwdrsxtdC5oU/Cw+2eFDA01+1FHDQNsRNF4SyoMmxUzQwt1XRkHDEPs/JlsrjpdZcUmBJiJvCnCVOwmHzyUAq5tB4xyL7wWvK16AybbhXBVvqqQYtGg/dKlBC3deyYHWC1wMWrwv2ghoGGJ/PNPtrymz6tICWphUA/7LBlGqOQyru+Andnu9JOhUWxVa7/U+uysxo+4E0KSsR3xoCqp4Ar7JHbX0gtZzMqle0OKtlFpAi7PQHZIFLdW1RC/osbbAa8usvgyBJqUJkEMVH4TdNPhAskRTuODjo81wQ3R60Fqv9wqcPvmsk0GLcyTugxsMboRWH+qr36viNIKWAi4GjfdD8yeRKoEmNTowClocNT3FtIIebfF/f6I9dKSsFJfpoAviL/p3yXpvQdLwk3CyDSalur1oM+J9Ft6LX3Eq6Dzsfk8+q31eeL+YfRZvr6EXdPHJpHX5BgdHCMcM88AxaLmeYmaDzqbCNNATrf6PTrdWhMtKdVkL2qcImpQRrop7s1U8bryK7ydocbZjXjTXBT/IYOFLbz1e3cZAS4HGOdzvXNCjrcE3lZX6siNocVKNXq6KzwOEjT54Fk9oq+J2Ak3KikQVZ6CdCXoY/pt4nQfFa311DLREEqIMQxWf6YBVYN3eK1crVHG7g+aT79IBW0nn4BFkqDVbxRsrAwy0Q0DjybRIjQf1Vpcz0FpAizMIVXyiFfo0QxVfhyp+XFDFnQaaFO5ZHGbU47n34gy0/UAnGrwcZD4MtAHQpOBn8UwHN0y/DCiedTJocbZxFcfP4lDFI6IqzkCXGDT8u1itpwAzA20B6Hz1bshmCDahZGATynIPgIhmZ9SdCloYfiSyCavbpjuz78XxszgDbT3owSZ4RSmCvK+g4UZ/FN/sNIAmZbwVJts6s1X8mKiKOw100XlU8HdYgh9eI23+gvfiDLQ5oAdEQ2xbgRaHFtDi5Ks4TEptQRUHMFecCpqUzShU8S5cxQNFVRyDbgjD4pie4l/HQAtB+1F/nUcWs+1AKyF3K2hSxlrg3XEnnmzzXIaDAZ51Mmhx8J93AQAPQxVvqfJx/1/p1+DNGW4GPS8DGt8PkZpyyWG2o0CLQwtouSqOn8Whal1xKmg9sRPo5Z5yaMyB1yj4ASmkK2gcdBcZNL6XMGQ+rgOtB7kbQBOfxVuyz+JrUMW3oeuL20EbPZnUOOhyySzhY2a78VsAPyRoCuj+2vICzLKgq7JxBWgl4G4FLUx2jTq0dYLVbfyM+k7Uc8VtoI2cTGoMdLmmFFTxrkAeuRrQ+PsphiwLusrloKVueLeDJoWv4pu4ikeLq7jTQWs5mVQ/6HJTsgT98zIdviuwEwrmR4JE0PE6acx9CpipAq0HuBtAF+0045ozQiviXBWHm/eK20BLnUyKQeO98iMdlYVHI0mCLjczV4abs+h6csHLNfFKL7wOe6otiKI12X+vCnQVOdSCVoPCjaDF4Z/F57I7zZ7FM+quA803v5AAXXTs8IC5mBe6yp/FGyd4dD0KUQRdxUDrCi2gxcGbUKYF+8WPxIuruJtBH4ubB3qq7dBlMTpDoKsY6H1B7mTQpEy0Cqu451kGWnFS7MpIMxmdHtCRXBjofQLuNtBFbxKaPLBfHO8088ASVg9evnqFgc5mHg+xa6XRaQUdYaD3H7nbQZOW5o62eGC/OLRA6vHAJhRzq7hTQE+0lV9WQqcFdISBtkdSgtACumjtPVTxKb6KR4xVcbuDxkPs4SaMzoPMAB2RCANtA9Ck0ACalAnoTjoH+8VXe7yXr9ZQxe0MeqYDD7E9HGYzQEecBnqoMRAZavBeDyub3ga9u75KI2izgTsFtHgV3wi0z5mG3mZ4Rj33LO4o0BOt5Zd5yGaAlqvOtgUtviaayzzpFt9qqtH/Cri5PwI3zH/RBpqPXmxOBU3KJFTx+Y7sjPrxuOeyHUHjIfZQYzkSY9YLWu652XGgSVeq3h9LN3ifB3273j7Y4PsajaC14HMTaFIVH+2wD2jxENsoaLlZbdeALj4ovsw3UO9dh6VyDw3UeT8KN9V/0wZaDqSbQXNptQfo8dbyK91VhyQxawUt985ZK+j+Gs97ypx8Jev9/ckG743J+vKH4VXR12gEnU9DLi4FnYQzzZLNcNwRwE6qOLTQbNB4iJ1qPIQwZjNAy60G0wH6mVjtoReWue2K1ZT54/XeTajir4Iq/nG48f6HOtCkuAF00d/Xj5JNFQC8ClKXmNmqAQAABQJJREFU3YBhEeiZ9vJnI9V7mI2ClsOsA/TXY3WesTJarkSdPz5U770JZtPfAc/iX6cStAxwx4ImBar4YK6Kk44e7m/Jgh5uD8MadekZdSHosZbsEFscvaCVMGsBDW18Hymj/Zqqrg4km7xbsI3wValGz1/AzfkYdaAFcRVoQhVPNIXgbPFqropj0AONFfnludx+cTyjznV94VosX+ZB4yH2YEMxZL2g1UBWDbq6/GloGPiCMnaRr3SzLzHU6L051eB5J9w8/8BAuwS0aH39AHwepU01cB9wxx3115VLYtYKWgtmJdCwh/qr8QbvMFOrZeFLZ7gCFr1sQwX/lVS95xNwAz/OQDsftNrgP6ccZi2gtWKWA91f63kn02nWe/EmXzJd73/+YIPnXXCDfYN20HpR0wJaD2RJ0DWHfgYNEm5lCq1cj94eCsFE206y0fOawXrPJwHjj2gD7dbDEoyCNoJZDDpW4/kKHH0zyMTtwzXc6E0l6/y3QhX//XSD75s0glYC7nbQvQYxC0FHa73vYKpsdE00ByuHWwKH042e18JN+Sl4Ln+CNtBOPCxBD2hhJ07DoGvKfxKv9d7EBDlhwq3Bm4ZNKLfBId2PQL5FI2g9wO0MWtxa11h19nwJr51gUhx6jTYFqtLNgaNQxX8Vbty/TNZ5f0wbaLsdlqAFNKnxvV7M0Mb3bUyEG2fU4T3jUIPvdkD+7mSd759oBG3WbjKrQMudL6XjmflSrNZ7A7vzaRmmNwaq082eYxBcxT+drPNcog10KQ9LUAKtdGictudlzxfjDQej7C6n/Bpp8Y7ATPoLoIq/h6viFIJWA9xs0GpOgVQ9xK4tfyu7k9lVJrEJpTbR4Ll6oMHzumS97zPJes+TtIEmATcLtOpTINVhfiJa472O3bXsKtO2X9wzmmzw3QH//ENY/PLPtIHWe1CCGLTqUyBVgI7Wej4XrTnUw+5OdpUZ3y/uqx9s8u9CJX89VK+/Aug/GaQQtRJwIWhNx7oqgI7Vlr+F3YXssnbCrdkzlqr3vRBWt/0R5Nu0A+dXtykNm7WAhtdbj/fX+C6yu41dpQde7W1INvpPAu43wM392cFGz0/pq9rmgY7Ulv91oq68g91Z7LLNlW7yjA/W++6Cm/29AP07DLQ60NEaz5vZ3cMu21+pFm8jLF89lYYqDjvO/gb2jf+Mgd5LpNbz3/C8fI7dKexy7DXS6JlMN/ruTjV53w9V/F8pBv2ZeKOnhd0R7HLVlWz2NMHmk9PQ1umNUMU/B3nK7aChEcEb2XeeXWX07Bf3TA3U+14Er81wFf83t4Duq/b8MFrtOcW+w+yi+sJD04FGzxl4TfQbgOjzsNDlaaeB7qk+9KkovBlg3012sYtwJRrKMwN1vpfAEtYPQBX/dzuDjtQe+nX2HWMXu8q07DQrbx2s9Z2FTSi/CdtKvwCHF/58v0FDR5H/hF5fu+y7wy52lZnx2sw/A6eg3AMTbX8Cr8y+W0rQsFDkE3gjDPsusItdljWEKG+DfeLnuSre5P0iQH/GCtBw9Myvsq82u9i1H8ib/bNwvvi9uIrDs/j3DIGuKf8BnAd9lH1V2cUum1yD9eXtsAnlQqre+1uA9m/hn79QAxqaEHwsAn3f2FeQXeyy9/V/kk3+eaji90EV/xBMuH1fDDpad+jV7MvELnY59BqpO9QJm1Auwl7xD8Ua/KxpH7vYxS7nXv8L41KhtQ+H9vYAAAAASUVORK5CYII=";
    var YV = PV(1452);
    const UV = (0, pV.forwardRef)((function(VV, XV) {
      let {
        contents: PV,
        yc: tV,
        full: pV,
        children: fV
      } = VV;
      const IV = [...PV].sort(((VV, XV) => {
        let [PV] = VV, [tV] = XV;
        return PV.localeCompare(tV)
      }));
      let SV = 0;
      return (0, YV.jsxs)("div", {
        ref: XV,
        className: "GreenvilleBackpackBag",
        children: [fV, (0, YV.jsx)("img", {
          className: LV()("GreenvilleBackpackArt", {
            Full: pV
          }),
          src: sV,
          alt: "",
          draggable: !1
        }), (0, YV.jsx)("div", {
          className: "GreenvilleBackpackWindow",
          children: IV.map((VV => {
            let [XV, PV] = VV;
            const pV = Math.min(1 - SV, PV / tV),
              fV = (0, YV.jsx)(lV, {
                item: XV,
                below: SV,
                share: pV
              }, XV);
            return SV += pV, fV
          }))
        })]
      })
    }));

    function CV() {
      const VV = new Image;
      VV.src = sV, VV.decode().catch((VV => {
        console.error("[greenville] backpack art failed to load", VV)
      }))
    }
    const lV = (0, pV.memo)((function(VV) {
      let {
        item: XV,
        below: PV,
        share: tV
      } = VV;
      return (0, YV.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${PV})`,
          height: `calc(var(--rise) * ${tV} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((VV, PV) => (0, YV.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, YV.jsx)(wV.e, {
            itemName: XV,
            amount: 0
          })
        }, PV)))
      })
    }));
    var EV = PV(87),
      OV = PV(24),
      FV = PV(2349),
      KV = PV(1338);
    const rV = [{
      transform: "scale(1)"
    }, {
      transform: "scale(1.18, 0.78)",
      offset: .2
    }, {
      transform: "scale(0.88, 1.22) rotate(-5deg)",
      offset: .45
    }, {
      transform: "scale(1.05, 0.96) rotate(3deg)",
      offset: .7
    }, {
      transform: "scale(1)"
    }];

    function WV(VV, XV) {
      const PV = VV.getBoundingClientRect(),
        tV = XV.left + XV.width / 2 - (PV.left + PV.width / 2);
      return VV.animate([{
        transform: `translate(${tV}px, ${XV.bottom-PV.bottom}px) scale(${XV.width/PV.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function dV(VV) {
      let {
        view: XV,
        bursting: PV,
        bagRef: tV,
        cornerBag: fV,
        leftFrom: IV
      } = VV;
      const {
        t: SV
      } = (0, KV.F)(), {
        isTouchScreen: gV
      } = (0, OV.k)(["isTouchScreen"]), jV = (0, pV.useRef)(null), cV = (0, pV.useRef)(PV).current;
      return (0, pV.useLayoutEffect)((() => {
        const VV = jV.current,
          XV = cV || (0, ZV.b)() ? null : WV(VV, fV.current.getBoundingClientRect());
        return () => {
          IV.current = VV.getBoundingClientRect(), null === XV || void 0 === XV || XV.cancel()
        }
      }), [cV, fV, IV]), (0, pV.useLayoutEffect)((() => {
        if (!PV || (0, ZV.b)()) return;
        const VV = tV.current.animate(rV, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          VV.cancel()
        }
      }), [PV, tV]), (0, EV.createPortal)((0, YV.jsxs)("div", {
        className: LV()("GreenvilleBackpackSpotlight", {
          Bursting: PV
        }),
        role: "status",
        children: [(0, YV.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: SV("greenvilleGame:backpackFull")
        }), (0, YV.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, YV.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, YV.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, YV.jsx)("div", {
            ref: jV,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, YV.jsx)(UV, {
              ref: tV,
              contents: XV.contents,
              yc: XV.yc,
              full: !PV
            })
          })]
        }), (0, YV.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: [gV && SV("greenvilleGame:backpackReturnSurfaceTouch"), !gV && (0, YV.jsxs)(YV.Fragment, {
            children: [(0, YV.jsx)(FV.d, {
              noaAction: "SpecialAction2"
            }), SV("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var aV = PV(2298),
      iV = PV(42516);
    const zV = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let uV = 1;

    function vV(VV) {
      let {
        x: XV,
        y: PV
      } = VV;
      return {
        x: Math.min(Math.max(XV, 32), window.innerWidth - 32),
        y: Math.min(Math.max(PV, 32), window.innerHeight - 32)
      }
    }

    function DV(VV) {
      let {
        unload: XV,
        from: PV
      } = VV;
      const tV = (0, nV.c)(),
        [fV, IV] = (0, pV.useState)([]),
        [SV, gV] = (0, pV.useState)([]),
        jV = (0, pV.useRef)(null),
        cV = (0, pV.useRef)(null === XV || void 0 === XV ? void 0 : XV.token);
      (0, pV.useLayoutEffect)((() => {
        if (null !== XV && XV.token !== cV.current && (cV.current = XV.token, !tV && !(0, ZV.b)())) {
          const VV = function(VV, XV) {
            const PV = Math.max(1, Math.min(4, Math.floor(14 / VV.items.length))),
              tV = [];
            for (const [fV, IV] of VV.items) {
              const VV = Math.min(IV, PV);
              for (let XV = 0; XV < VV; XV++) tV.push({
                item: fV,
                gain: XV === VV - 1 ? IV : null
              })
            }
            const pV = {
              x: XV.left + XV.width / 2,
              y: XV.top + .55 * XV.height
            };
            return tV.map(((VV, PV) => {
              let {
                item: fV,
                gain: IV
              } = VV;
              const SV = (240 * (PV + .5) / tV.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                gV = XV.height * (.6 + .35 * Math.random());
              return {
                id: uV++,
                item: fV,
                order: PV,
                from: pV,
                burstTo: vV({
                  x: pV.x + Math.cos(SV) * gV,
                  y: pV.y + Math.sin(SV) * gV
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: IV
              }
            }))
          }(XV, PV.current.getBoundingClientRect());
          IV((XV => [...XV, ...VV]))
        }
      }), [XV]), (0, pV.useEffect)((() => () => {
        var VV;
        null === (VV = jV.current) || void 0 === VV || VV.cancel()
      }), []);
      const bV = (0, pV.useCallback)(((VV, XV) => {
          var PV;
          null !== XV && void 0 !== XV && XV.slot && (null === (PV = jV.current) || void 0 === PV || PV.cancel(), jV.current = XV.element.animate(zV, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== XV && null !== VV.gain) {
            const PV = XV.element.getBoundingClientRect(),
              tV = {
                id: VV.id,
                item: VV.item,
                count: VV.gain,
                at: {
                  x: PV.left + PV.width / 2,
                  y: PV.top
                }
              };
            gV((VV => [...VV, tV]))
          }
          IV((XV => XV.filter((XV => XV.id !== VV.id))))
        }), []),
        kV = (0, pV.useCallback)((VV => {
          gV((XV => XV.filter((XV => XV.id !== VV))))
        }), []);
      return (0, EV.createPortal)((0, YV.jsxs)(YV.Fragment, {
        children: [fV.map((VV => (0, YV.jsx)(QV, {
          flight: VV,
          onLanded: bV
        }, VV.id))), SV.map((VV => (0, YV.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: VV.at.x,
            top: VV.at.y
          },
          onAnimationEnd: () => {
            kV(VV.id)
          },
          children: ["+", VV.count, (0, YV.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, YV.jsx)(wV.e, {
              itemName: VV.item,
              amount: 0
            })
          })]
        }, VV.id)))]
      }), document.body)
    }

    function BV(VV, XV, PV) {
      let {
        x: tV,
        y: pV
      } = VV;
      return `translate(${tV}px, ${pV}px) scale(${XV}) rotate(${PV}deg)`
    }

    function QV(VV) {
      let {
        flight: XV,
        onLanded: PV
      } = VV;
      const tV = (0, pV.useRef)(null);
      return (0, pV.useEffect)((() => {
        const {
          from: VV,
          burstTo: pV,
          spinDeg: fV,
          order: IV
        } = XV, SV = tV.current, gV = SV.animate([{
          transform: BV(VV, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: BV(pV, 1.3, fV),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * IV,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let jV = null;
        return gV.onfinish = () => {
          const VV = function(VV) {
            const XV = aV.gameBridge.latest("hotbar").items.findIndex((XV => (null === XV || void 0 === XV ? void 0 : XV.name) === VV)),
              PV = -1 === XV ? null : (0, iV.c)(XV);
            if (null !== PV) return {
              element: PV,
              slot: !0
            };
            const tV = document.querySelector(".HotBar");
            return null === tV ? null : {
              element: tV,
              slot: !1
            }
          }(XV.item);
          if (null === VV) return void PV(XV, null);
          const tV = VV.element.getBoundingClientRect();
          jV = SV.animate([{
            transform: BV(pV, 1.3, fV),
            easing: "ease-out"
          }, {
            transform: BV({
              x: pV.x,
              y: pV.y - 24
            }, 1.4, 1.1 * fV),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: BV({
              x: tV.left + tV.width / 2,
              y: tV.top + tV.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * IV,
            fill: "both"
          }), jV.onfinish = () => {
            PV(XV, VV)
          }
        }, () => {
          gV.onfinish = null, gV.cancel(), null !== jV && (jV.onfinish = null, jV.cancel())
        }
      }), [XV, PV]), (0, YV.jsx)("div", {
        ref: tV,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, YV.jsx)(wV.e, {
          itemName: XV.item,
          amount: 0
        })
      })
    }
    const oV = [{
        transform: "scale(1)"
      }, {
        transform: "scale(1.12, 0.86)",
        offset: .3
      }, {
        transform: "scale(0.96, 1.05)",
        offset: .65
      }, {
        transform: "scale(1)"
      }],
      hV = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let qV = 1;

    function GV(VV) {
      let {
        controller: XV
      } = VV;
      (0, eV.j)(cV, null), (0, pV.useEffect)(CV, []);
      const PV = XV.getView();
      return null === PV ? null : (0, YV.jsx)(TV.g, {
        placement: "bottomLeft",
        children: (0, YV.jsx)(JV, {
          view: PV
        })
      })
    }

    function JV(VV) {
      let {
        view: XV
      } = VV;
      const PV = (0, nV.c)(),
        [tV, fV] = (0, pV.useState)([]),
        IV = (0, pV.useRef)(null),
        SV = (0, pV.useRef)(null),
        gV = (0, pV.useRef)(null),
        jV = (0, pV.useRef)(null),
        cV = (0, pV.useRef)([]),
        bV = (0, pV.useRef)({
          arrival: XV.arrival,
          showToken: XV.showToken
        }),
        {
          arrival: kV,
          showToken: TV,
          unload: eV
        } = XV,
        sV = null !== eV && eV.bursting;
      (0, pV.useLayoutEffect)((() => {
        var VV;
        if (TV !== bV.current.showToken) fV([]);
        else if (null !== kV && kV.token !== (null === (VV = bV.current.arrival) || void 0 === VV ? void 0 : VV.token) && !(0, ZV.b)()) {
          const VV = {
            id: qV++,
            item: kV.item,
            fromShards: kV.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          fV((XV => XV.length < 6 ? [...XV, VV] : XV))
        }
        bV.current = {
          arrival: kV,
          showToken: TV
        }
      }), [kV, TV]), (0, pV.useEffect)((() => () => {
        for (const VV of cV.current) VV.cancel()
      }), []);
      const CV = (0, pV.useCallback)((() => {
          for (const VV of cV.current) VV.cancel();
          cV.current = [IV.current.animate(oV, {
            duration: 300,
            easing: "ease-out"
          }), jV.current.animate(hV, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        lV = (0, pV.useCallback)((VV => {
          fV((XV => XV.filter((XV => XV.id !== VV)))), CV()
        }), [CV]),
        EV = XV.total - tV.length,
        OV = EV >= XV.yc,
        FV = !PV && (OV || sV);
      (0, pV.useLayoutEffect)((() => {
        const VV = gV.current;
        if (FV || null === VV) return;
        if (gV.current = null, (0, ZV.b)()) return;
        const XV = WV(IV.current, VV);
        return () => {
          XV.cancel()
        }
      }), [FV]);
      const KV = XV.contents.map((VV => {
          let [PV, pV, fV] = VV;
          const IV = tV.filter((VV => VV.item === PV)),
            SV = IV.some((VV => VV.fromShards));
          return [PV, pV - IV.length, SV ? XV.shardsPerItem : fV]
        })),
        rV = KV.filter((VV => {
          let [, XV, PV] = VV;
          return XV > 0 || PV > 0
        })).reverse().slice(0, 4);
      return (0, YV.jsxs)("div", {
        className: LV()("GreenvilleBackpack", {
          Away: FV
        }),
        children: [(0, YV.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, YV.jsx)("span", {
            ref: jV,
            className: LV()("GreenvilleBackpackTotal", {
              Full: OV
            }),
            children: EV
          }), (0, YV.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", XV.yc]
          })]
        }), (0, YV.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, YV.jsx)(UV, {
            ref: IV,
            contents: KV,
            yc: XV.yc,
            full: OV,
            children: tV.map((VV => (0, YV.jsx)(RV, {
              drop: VV,
              onLanded: lV
            }, VV.id)))
          }), FV && (0, YV.jsx)(dV, {
            view: XV,
            bursting: sV,
            bagRef: SV,
            cornerBag: IV,
            leftFrom: gV
          }), (0, YV.jsx)(DV, {
            unload: eV,
            from: FV ? SV : IV
          }), (0, YV.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: rV.length > 0 && (0, YV.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: rV.map((VV => {
                let [PV, tV, pV] = VV;
                return (0, YV.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, YV.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, YV.jsx)(wV.e, {
                      itemName: PV,
                      amount: 0
                    })
                  }), tV > 0 && (0, YV.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", tV]
                  }), pV > 0 && (0, YV.jsx)(NV, {
                    shards: pV,
                    shardsPerItem: XV.shardsPerItem
                  })]
                }, PV)
              }))
            })
          })]
        })]
      })
    }

    function NV(VV) {
      let {
        shards: XV,
        shardsPerItem: PV
      } = VV;
      return (0, YV.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: PV
        }, ((VV, PV) => (0, YV.jsx)("span", {
          className: LV()("GreenvilleBackpackShard", {
            Filled: PV < XV
          })
        }, PV)))
      })
    }

    function RV(VV) {
      let {
        drop: XV,
        onLanded: PV
      } = VV;
      const tV = (0, pV.useRef)(null);
      return (0, pV.useLayoutEffect)((() => {
        const {
          driftEm: VV,
          spinDeg: pV
        } = XV, fV = tV.current.animate([{
          transform: `translate(${VV}em, -3.2em) rotate(${pV}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*VV}em, -2.4em) rotate(${.7*pV}deg) scale(1.1)`,
          opacity: 1,
          offset: .25
        }, {
          transform: "translate(0, 0.3em) rotate(0deg) scale(0.7)",
          opacity: 1,
          offset: .85
        }, {
          transform: "translate(0, 1em) scale(0.5)",
          opacity: 1
        }], {
          duration: 420,
          easing: "cubic-bezier(0.55, 0, 1, 0.45)"
        });
        return fV.onfinish = () => {
          PV(XV.id)
        }, () => {
          fV.onfinish = null, fV.cancel()
        }
      }), [XV, PV]), (0, YV.jsx)("div", {
        ref: tV,
        className: "GreenvilleBackpackFalling",
        children: (0, YV.jsx)(wV.e, {
          itemName: XV.item,
          amount: 0
        })
      })
    }
    var MV = PV(36489),
      AV = PV(3727),
      yV = PV(36479);
    const xV = "gold",
      HV = "Gold Coin";

    function mV() {
      var VV, XV;
      return null !== (VV = null === (XV = (0, AV.k)("currencyAmounts")) || void 0 === XV ? void 0 : XV[xV].amount) && void 0 !== VV ? VV : 0
    }
    const VX = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      XX = [{
        transform: "scale(1)",
        filter: "brightness(1)"
      }, {
        transform: "scale(1.3)",
        filter: "brightness(1.5)",
        offset: .3
      }, {
        transform: "scale(1)",
        filter: "brightness(1)"
      }];
    let PX = 1;

    function tX(VV) {
      var XV;
      let {
        sounds: PV
      } = VV;
      const tV = null === (XV = (0, AV.k)("currencyAmounts")) || void 0 === XV ? void 0 : XV[xV];
      return !tV || tV.hidden ? null : (0, YV.jsx)(pX, {
        gold: tV.amount,
        sounds: PV
      })
    }

    function pX(VV) {
      let {
        gold: XV,
        sounds: PV
      } = VV;
      const tV = (0, nV.c)(),
        [fV, IV] = (0, pV.useState)([]),
        SV = (0, pV.useRef)(null),
        gV = (0, pV.useRef)(null),
        jV = (0, pV.useRef)(null),
        cV = (0, pV.useRef)(null),
        bV = (0, pV.useRef)(XV);
      (0, pV.useLayoutEffect)((() => {
        const VV = XV - bV.current;
        if (bV.current = XV, !(VV <= 0) && (PV.onGain(), !tV && !(0, ZV.b)())) {
          const XV = function(VV) {
            const XV = Math.max(1, Math.min(8, Math.floor(VV))),
              PV = Math.floor(VV / XV),
              tV = [];
            for (let pV = 0; pV < XV; pV++) {
              const fV = -Math.PI / 2 + (1 === XV ? 0 : 2.4 * (pV / (XV - 1) - .5)) + .3 * (Math.random() - .5),
                IV = 40 + 35 * Math.random();
              tV.push({
                id: PX++,
                burst: {
                  x: Math.cos(fV) * IV,
                  y: Math.sin(fV) * IV
                },
                gold: pV === XV - 1 ? VV - PV * (XV - 1) : PV,
                delayMs: 45 * pV,
                step: pV,
                steps: XV
              })
            }
            return tV
          }(VV);
          IV((VV => [...VV, ...XV.slice(0, Math.max(0, 24 - VV.length))]))
        }
      }), [XV]), (0, pV.useEffect)((() => () => {
        var VV;
        null === (VV = jV.current) || void 0 === VV || VV.cancel()
      }), []), (0, pV.useLayoutEffect)((() => () => {
        yV.e.setInFlight(xV, 0)
      }), []);
      const kV = (0, pV.useCallback)(((VV, XV) => {
          cV.current = XV, PV.onCoinLanded(VV.step, VV.steps), IV((XV => XV.filter((XV => {
            let {
              id: PV
            } = XV;
            return PV !== VV.id
          }))))
        }), [PV]),
        LV = fV.length,
        TV = (0, pV.useRef)(LV);
      (0, pV.useEffect)((() => {
        var VV, XV;
        LV < TV.current && (null === (VV = jV.current) || void 0 === VV || VV.cancel(), jV.current = (null !== (XV = cV.current) && void 0 !== XV ? XV : SV.current).animate(0 === LV ? XX : VX, {
          duration: 0 === LV ? 380 : 160,
          easing: "ease-out"
        }));
        TV.current = LV
      }), [LV]);
      const eV = fV.reduce(((VV, XV) => VV + XV.gold), 0);
      return (0, pV.useLayoutEffect)((() => {
        yV.e.setInFlight(xV, eV)
      }), [eV]), (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, YV.jsxs)("div", {
            ref: SV,
            className: "GreenvilleGoldPurseBody",
            children: [(0, YV.jsx)("span", {
              ref: gV,
              className: "GreenvilleGoldPurseIcon",
              children: (0, YV.jsx)(wV.e, {
                itemName: HV,
                amount: 0
              })
            }), (0, YV.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, MV.c)(Math.max(0, XV - eV))
            })]
          })
        }), (0, EV.createPortal)(fV.map((VV => (0, YV.jsx)(fX, {
          coin: VV,
          target: gV,
          onLanded: kV
        }, VV.id))), document.body)]
      })
    }

    function fX(VV) {
      let {
        coin: XV,
        target: PV,
        onLanded: tV
      } = VV;
      const fV = (0, pV.useRef)(null),
        [IV] = (0, pV.useState)((() => yV.e.getLanding(xV))),
        [SV, gV] = (0, pV.useState)(null !== IV);
      return (0, pV.useEffect)((() => {
        const VV = (null !== IV && void 0 !== IV ? IV : PV.current).getBoundingClientRect(),
          {
            burst: pV
          } = XV,
          SV = window.innerWidth / 2,
          jV = window.innerHeight / 2,
          ZV = VV.left + VV.width / 2,
          cV = VV.top + VV.height / 2,
          bV = fV.current.animate([{
            transform: `translate(${SV}px, ${jV}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${SV+.7*pV.x}px, ${jV+.7*pV.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${SV+pV.x}px, ${jV+pV.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${SV+pV.x}px, ${jV+pV.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${ZV}px, ${cV}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: XV.delayMs,
            fill: "both"
          });
        let kV = bV;
        kV.onfinish = () => {
          tV(XV, IV)
        };
        const LV = yV.e.subscribe((() => {
          var VV;
          if (null === IV || kV !== bV || yV.e.hasLanding(xV, IV)) return;
          const pV = PV.current.getBoundingClientRect();
          bV.commitStyles(), kV = fV.current.animate([{
            transform: `translate(${pV.left+pV.width/2}px, ${pV.top+pV.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + XV.delayMs - Number(null !== (VV = bV.currentTime) && void 0 !== VV ? VV : 0)),
            easing: "ease-in",
            fill: "both"
          }), kV.onfinish = () => {
            tV(XV, null)
          }, bV.onfinish = null, bV.cancel(), gV(!1)
        }));
        return () => {
          LV(), kV.onfinish = null, kV.cancel()
        }
      }), [XV, PV, IV, tV]), (0, YV.jsx)("div", {
        ref: fV,
        className: LV()("GreenvilleGoldCoin", {
          IntoMenu: SV
        }),
        children: (0, YV.jsx)(wV.e, {
          itemName: HV,
          amount: 0
        })
      })
    }
    var IX = PV(41418);
    class SX {
      constructor(VV) {
        this.onTimedOut = VV, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IX.b;
        this.timer ??= setTimeout(this.onTimeout, VV)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class gX {
      constructor(VV, XV) {
        this.send = VV, this.onAnswersTimedOut = XV, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const VV = performance.now();
          for (; this.unanswered.length > 0 && VV - this.unanswered[0].sentAtMs >= IX.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new SX(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((VV => {
          let {
            request: XV
          } = VV;
          return XV
        }))
      }
      Yc() {
        return 0 === this.unanswered.length
      }
      push(VV) {
        const XV = this.nextId++;
        this.unanswered.push({
          request: VV,
          id: XV,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(VV, XV)
      }
      takeAnswer(VV) {
        const XV = this.unanswered.findIndex((XV => XV.id === VV));
        if (-1 === XV) return null;
        const {
          request: PV
        } = this.unanswered[XV];
        return this.unanswered.splice(0, XV + 1), this.waitForOldest(), PV
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + IX.b - performance.now()))
      }
    }
    class jX {
      constructor(VV, XV, PV) {
        this.confirmed = VV, this.send = XV, this.onAnswersTimedOut = PV, this.sent = void 0, this.Zg = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new SX(this.onAnswerTimeout)
      }
      confirm(VV) {
        this.confirmed = VV
      }
      getLastPending() {
        var VV, XV;
        return null !== (VV = this.Zg) && void 0 !== VV ? VV : null === (XV = this.sent) || void 0 === XV ? void 0 : XV.sk
      }
      getLatest() {
        var VV;
        return null !== (VV = this.getLastPending()) && void 0 !== VV ? VV : this.confirmed
      }
      Yc() {
        return void 0 === this.sent
      }
      push(VV) {
        void 0 === this.sent ? this.sendPick(VV) : this.Zg = VV
      }
      takeAnswer(VV, XV) {
        var PV;
        this.confirmed = XV, VV === (null === (PV = this.sent) || void 0 === PV ? void 0 : PV.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.Zg = void 0, this.answerTimer.stop()
      }
      sendPick(VV) {
        this.sent = {
          sk: VV,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(VV, this.sent.id)
      }
      sendHeld() {
        const VV = this.Zg;
        return this.sent = void 0, this.Zg = void 0, void 0 !== VV && VV !== this.confirmed && (this.sendPick(VV), !0)
      }
    }
    class ZX {
      constructor(VV, XV, PV) {
        this.closed = VV, this.mZ = XV, this.menu = PV, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = VV
      }
      getView() {
        return this.view
      }
      show(VV) {
        this.set(VV), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(VV) {
        this.view = VV, this.mZ(VV)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const cX = "greenvilleDepotView",
      bX = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class kX extends ZX {
      constructor(VV, XV, PV) {
        super(bX, VV, XV), this.picks = void 0, this.select = VV => {
          this.set({
            ...this.getView(),
            selected: VV
          })
        }, this.sk = VV => {
          const XV = this.getView();
          VV !== XV.picked && (this.picks.push(VV), this.set({
            ...XV,
            picked: VV,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const VV = this.getView();
          VV.open && this.set({
            ...VV,
            picked: this.picks.getLatest()
          })
        }, this.picks = new jX(0, PV, this.onAnswersTimedOut)
      }
      Oc(VV) {
        if ("openDepot" === VV[0]) {
          const XV = VV[4];
          null !== XV && this.picks.takeAnswer(XV, VV[2]);
          const PV = this.getView();
          if (null !== XV && !PV.open) return;
          this.picks.confirm(VV[2]);
          const tV = this.picks.getLatest(),
            pV = !PV.open;
          this.show({
            open: !0,
            explosives: VV[1],
            picked: tV,
            selected: pV ? tV : PV.selected,
            level: VV[3],
            line: pV ? "demolitionDepotIntro" : PV.line
          })
        } else "closeDepot" !== VV[0] && "hide" !== VV[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var LX = PV(1596),
      TX = PV(1736),
      wX = PV(36454),
      nX = PV(5095),
      eX = PV(2271),
      sX = PV(5843);

    function YX(VV) {
      var XV;
      let {
        item: PV,
        className: tV
      } = VV;
      return (0, YV.jsx)(eX.b, {
        className: tV,
        text: null !== (XV = (0, wX.displayNameOf)((0, nX.d)(PV))) && void 0 !== XV ? XV : PV
      })
    }

    function UX(VV) {
      let {
        item: XV
      } = VV;
      return (0, YV.jsx)(wV.e, {
        itemName: XV,
        amount: 0
      })
    }

    function CX(VV) {
      let {
        open: XV,
        onDismiss: PV,
        title: tV,
        className: pV,
        headerExtra: fV,
        tabs: IV,
        status: SV,
        children: gV
      } = VV;
      const jV = `${pV}Title`;
      return (0, YV.jsx)(sX.c, {
        show: XV,
        close: PV,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, YV.jsxs)("section", {
          className: LV()("GreenvilleBoard", pV),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": jV,
          children: [(0, YV.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, YV.jsx)("h2", {
              id: jV,
              className: "VisuallyHidden",
              children: tV
            }), fV, (0, YV.jsx)(TX.g, {
              onClick: PV
            })]
          }), IV, (0, YV.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: gV
          }), SV && (0, YV.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, YV.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: SV.speaker
            }), SV.line]
          })]
        })
      })
    }

    function lX(VV) {
      let {
        tabs: XV,
        selected: PV,
        onSelect: tV
      } = VV;
      return (0, YV.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: XV.map((VV => {
          const XV = VV.id === PV;
          return (0, YV.jsxs)("button", {
            type: "button",
            className: LV()("GreenvilleBoardTab", {
              Selected: XV
            }),
            "aria-pressed": XV,
            "data-pad-tab": !0,
            "data-pad-selected": XV ? "true" : void 0,
            onClick: () => {
              tV(VV.id)
            },
            children: [VV.label, VV.badge]
          }, VV.id)
        }))
      })
    }

    function EX(VV) {
      let {
        className: XV,
        roomy: PV = !1,
        children: tV
      } = VV;
      return (0, YV.jsx)("div", {
        className: LV()("GreenvilleBoardTiles", XV, {
          Roomy: PV
        }),
        style: PV ? {
          "--tile-columns": (fV = pV.Children.count(tV), fV <= 3 ? fV : Math.min(4, Math.ceil(fV / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: tV
      });
      var fV
    }

    function OX(VV) {
      let {
        icon: XV,
        name: PV,
        selected: tV,
        locked: pV = !1,
        className: fV,
        onSelect: IV,
        children: SV
      } = VV;
      return (0, YV.jsxs)("button", {
        type: "button",
        className: LV()("GreenvilleBoardTile", fV, {
          Selected: tV,
          Locked: pV
        }),
        "aria-pressed": tV,
        "data-pad-default-focus": tV || void 0,
        onClick: IV,
        children: [(0, YV.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: XV
        }), (0, YV.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: PV
        }), SV]
      })
    }

    function FX(VV) {
      let {
        icon: XV,
        name: PV,
        badges: tV,
        children: pV
      } = VV;
      return (0, YV.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, YV.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, YV.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, YV.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: XV
            })
          }), (0, YV.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, YV.jsx)("h3", {
              children: PV
            }), tV && (0, YV.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: tV
            })]
          })]
        }), pV]
      })
    }

    function KX(VV) {
      let {
        level: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)();
      return (0, YV.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, YV.jsx)(LX.e, {
          name: "lock"
        }), PV("greenvilleGame:boardLevelBadge", {
          level: XV
        })]
      })
    }

    function rX() {
      const {
        t: VV
      } = (0, KV.F)();
      return (0, YV.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: VV("greenvilleGame:demolitionDepotPicked")
      })
    }

    function WX(VV) {
      let {
        line: XV,
        picked: PV,
        level: tV
      } = VV;
      const pV = XV[3];
      return (0, YV.jsxs)(YV.Fragment, {
        children: [PV && (0, YV.jsx)(rX, {}), pV > tV && (0, YV.jsx)(KX, {
          level: pV
        })]
      })
    }

    function dX(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)(), pV = XV.selected, fV = XV.explosives[pV], [IV, SV, gV, jV, ZV] = fV, cV = pV === XV.picked, bV = jV > XV.level;
      return (0, YV.jsxs)(FX, {
        icon: (0, YV.jsx)(UX, {
          item: IV
        }),
        name: tV(`greenvilleGame:${SV}`),
        badges: bV && (0, YV.jsx)(KX, {
          level: jV
        }),
        children: [(0, YV.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: tV(`greenvilleGame:${gV}`)
        }), (0, YV.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: tV("greenvilleGame:demolitionDepotMaxLive", {
            count: ZV
          })
        }), (0, YV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [cV && (0, YV.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: tV("greenvilleGame:demolitionDepotPicked")
          }), !cV && (0, YV.jsx)(TX.d, {
            disabled: bV,
            onClick: () => {
              PV.sk(pV)
            },
            children: tV("greenvilleGame:demolitionDepotLoad")
          }), bV && (0, YV.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: tV("greenvilleGame:demolitionDepotLocked", {
              level: jV
            })
          })]
        })]
      })
    }

    function aX(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, eV.j)(cX, XV.getView()),
        {
          t: tV
        } = (0, KV.F)();
      return 0 === PV.explosives.length ? null : (0, YV.jsxs)(CX, {
        open: PV.open,
        onDismiss: XV.dismiss,
        title: tV("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, YV.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: tV("greenvilleGame:demolitionDepotLevel", {
            level: PV.level
          })
        }),
        status: {
          speaker: tV("greenvilleGame:demolitionGrubnikName"),
          line: tV(`greenvilleGame:${PV.line}`)
        },
        children: [(0, YV.jsx)(EX, {
          roomy: !0,
          children: PV.explosives.map(((VV, pV) => {
            const [fV, IV, SV, gV, jV] = VV;
            return (0, YV.jsxs)(OX, {
              icon: (0, YV.jsx)(UX, {
                item: fV
              }),
              name: tV(`greenvilleGame:${IV}`),
              selected: pV === PV.selected,
              locked: gV > PV.level,
              className: LV()("GreenvilleDepotCrate", {
                Picked: pV === PV.picked
              }),
              onSelect: () => {
                XV.select(pV)
              },
              children: [(0, YV.jsx)(WX, {
                line: VV,
                picked: pV === PV.picked,
                level: PV.level
              }), (0, YV.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: tV("greenvilleGame:demolitionDepotMaxLive", {
                  count: jV
                })
              }), (0, YV.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: tV(`greenvilleGame:${SV}`)
              })]
            }, fV)
          }))
        }), (0, YV.jsx)(dX, {
          view: PV,
          controller: XV
        })]
      })
    }
    const iX = "greenvilleGarageView",
      zX = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class uX extends ZX {
      constructor(VV, XV, PV) {
        super(zX, VV, XV), this.picks = void 0, this.select = VV => {
          this.set({
            ...this.getView(),
            selected: VV
          })
        }, this.sk = VV => {
          VV !== this.picks.getLastPending() && (this.picks.push(VV), this.set({
            ...this.getView(),
            out: VV,
            awaiting: !this.picks.Yc(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const VV = this.getView();
          VV.open && this.set({
            ...VV,
            out: this.picks.getLatest(),
            awaiting: !this.picks.Yc()
          })
        }, this.picks = new jX(null, PV, this.onAnswersTimedOut)
      }
      Oc(VV) {
        if ("open" === VV[0]) {
          var XV;
          const PV = VV[3];
          null !== PV && this.picks.takeAnswer(PV, VV[2]);
          const tV = this.getView();
          if (null !== PV && !tV.open) return;
          this.picks.confirm(VV[2]);
          const pV = VV[1],
            fV = this.picks.getLatest(),
            IV = !tV.open;
          this.show({
            open: !0,
            cars: pV,
            out: fV,
            awaiting: !this.picks.Yc(),
            selected: IV ? null !== (XV = null !== fV && void 0 !== fV ? fV : pV[0]) && void 0 !== XV ? XV : null : tV.selected,
            line: IV ? "dealershipGarageIntro" : tV.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function vX() {
      const {
        t: VV
      } = (0, KV.F)();
      return (0, YV.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: VV("greenvilleGame:dealershipGarageOut")
      })
    }

    function DX(VV) {
      let {
        car: XV,
        out: PV,
        awaiting: tV,
        controller: pV
      } = VV;
      const {
        t: fV
      } = (0, KV.F)();
      return (0, YV.jsx)(FX, {
        icon: (0, YV.jsx)(UX, {
          item: XV
        }),
        name: (0, YV.jsx)(YX, {
          item: XV
        }),
        children: (0, YV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [PV && (0, YV.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: fV("greenvilleGame:dealershipGarageOut")
          }), (0, YV.jsx)(TX.d, {
            disabled: PV && tV,
            onClick: () => {
              pV.sk(XV)
            },
            children: fV(PV ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function BX(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, eV.j)(iX, XV.getView()),
        {
          t: tV
        } = (0, KV.F)(),
        pV = 0 === PV.cars.length;
      return (0, YV.jsxs)(CX, {
        open: PV.open,
        onDismiss: XV.dismiss,
        title: tV("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: tV("greenvilleGame:dealershipDelName"),
          line: tV(pV ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${PV.line}`)
        },
        children: [!pV && (0, YV.jsx)(EX, {
          roomy: !0,
          children: PV.cars.map((VV => {
            const tV = VV === PV.out;
            return (0, YV.jsx)(OX, {
              icon: (0, YV.jsx)(UX, {
                item: VV
              }),
              name: (0, YV.jsx)(YX, {
                item: VV
              }),
              selected: VV === PV.selected,
              className: LV()("GreenvilleGarageBay", {
                Out: tV
              }),
              onSelect: () => {
                XV.select(VV)
              },
              children: tV && (0, YV.jsx)(vX, {})
            }, VV)
          }))
        }), null !== PV.selected && (0, YV.jsx)(DX, {
          car: PV.selected,
          out: PV.selected === PV.out,
          awaiting: PV.awaiting,
          controller: XV
        })]
      })
    }
    const QX = {
        kind: "intro"
      },
      oX = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: QX
      };

    function hX(VV) {
      let [XV, PV, tV, pV, fV, IV] = VV;
      return {
        slot: XV,
        titleKey: PV,
        items: tV,
        exp: pV,
        gold: fV,
        BZ: IV,
        ready: tV.every((VV => {
          let [, XV, PV] = VV;
          return PV >= XV
        }))
      }
    }

    function qX(VV, XV) {
      return "sell" === XV.action ? function(VV, XV) {
        const PV = VV.sellLines.map((VV => {
          const [PV, , tV] = VV;
          return null !== XV && XV !== PV ? VV : [PV, 0, tV]
        }));
        return {
          ...VV,
          sellLines: PV
        }
      }(VV, XV.item) : "accept" === XV.action ? function(VV, XV) {
        var PV;
        const tV = VV.orders[XV];
        return {
          ...VV,
          tracked: null !== (PV = VV.tracked) && void 0 !== PV ? PV : XV,
          orders: VV.orders.map((VV => VV === tV ? {
            ...VV,
            BZ: !0
          } : VV)),
          sellLines: VV.sellLines.map((VV => {
            const [XV, PV, pV] = VV, fV = tV.items.find((VV => {
              let [PV] = VV;
              return PV === XV
            }));
            return void 0 === fV ? VV : [XV, Math.max(0, PV - fV[1]), pV]
          }))
        }
      }(VV, XV.slot) : "track" === XV.action ? {
        ...VV,
        tracked: XV.slot
      } : {
        ...VV,
        delivering: [...VV.delivering, XV.slot]
      }
    }
    const GX = "greenvilleLumberMillView",
      JX = "greenvilleLumberTrackerView";
    class NX extends ZX {
      constructor(VV, XV, PV, tV) {
        super(oX, VV, PV), this.publishTracker = XV, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = QX, this.selectTab = VV => {
          this.tab = VV, this.set({
            ...this.getView(),
            tab: VV
          })
        }, this.selectOrder = VV => {
          this.selectedSlot = VV, this.set({
            ...this.getView(),
            selectedSlot: VV
          })
        }, this.selectWood = VV => {
          this.selectedWood = VV, this.set({
            ...this.getView(),
            selectedWood: VV
          })
        }, this.accept = VV => {
          this.findOrder(VV).BZ || this.queue({
            action: "accept",
            slot: VV
          })
        }, this.track = VV => {
          this.getView().tracked !== VV && this.findOrder(VV).BZ && this.queue({
            action: "track",
            slot: VV
          })
        }, this.deliver = VV => {
          const XV = this.findOrder(VV);
          XV.BZ && XV.ready && !this.getView().delivering.includes(VV) && this.queue({
            action: "deliver",
            slot: VV
          })
        }, this.sell = VV => {
          this.getView().sellLines.some((XV => {
            let [PV, tV] = XV;
            return tV > 0 && (null === VV || VV === PV)
          })) && this.queue({
            action: "sell",
            item: VV
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new gX(((VV, XV) => {
          tV(function(VV, XV) {
            return "sell" === VV.action ? {
              lumberAction: "sell",
              lumberSellItem: VV.item,
              greenvilleLumberRequestId: XV
            } : {
              lumberAction: VV.action,
              lumberSlot: VV.slot,
              greenvilleLumberRequestId: XV
            }
          }(VV, XV))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Oc(VV) {
        if ("open" === VV[0]) {
          const PV = VV[5],
            tV = null === PV ? null : this.commands.takeAnswer(PV),
            pV = !this.getView().open;
          if (null !== PV && pV) return;
          if (pV) this.onReopened(VV);
          else if (null !== tV) {
            var XV;
            this.line = null !== (XV = function(VV, XV, PV) {
              if ("deliver" === VV.action) {
                const [, tV] = XV[1][VV.slot];
                return PV[1][VV.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: tV
                }
              }
              if ("sell" !== VV.action) return null;
              let tV = 0;
              return XV[3].forEach(((XV, pV) => {
                let [fV, IV] = XV;
                null !== VV.item && VV.item !== fV || (tV += Math.max(0, IV - PV[3][pV][1]))
              })), tV > 0 ? {
                kind: "bought",
                count: tV
              } : null
            }(tV, this.board, VV)) && void 0 !== XV ? XV : this.line
          }
          this.board = VV, this.show(this.getBoardView())
        } else "close" === VV[0] ? this.close() : (this.tracker = null === VV[1] ? null : hX(VV[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(VV) {
        return this.getView().orders.find((XV => XV.slot === VV))
      }
      onReopened(VV) {
        let [, XV, , PV] = VV;
        const tV = XV.map(hX).find((VV => VV.BZ && VV.ready)),
          pV = PV.findIndex((VV => {
            let [, XV] = VV;
            return XV > 0
          }));
        void 0 === tV && -1 !== pV || (this.tab = "orders"), void 0 !== tV && (this.selectedSlot = tV.slot), -1 === pV || this.selectedWood < PV.length && PV[this.selectedWood][1] > 0 || (this.selectedWood = pV), this.line = QX
      }
      getBoardView() {
        const [, VV, XV, PV, tV] = this.board;
        let pV = {
          open: !0,
          orders: VV.map(hX),
          tracked: XV,
          sellLines: PV,
          level: tV,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const fV of this.commands.getPending()) pV = qX(pV, fV);
        return pV
      }
      queue(VV) {
        this.commands.push(VV), this.set(this.getBoardView())
      }
    }
    var RX = PV(1646),
      MX = PV(2337);

    function AX(VV) {
      let {
        amount: XV,
        item: PV = HV,
        Zg: tV,
        inTile: pV = !1,
        iconRef: fV
      } = VV;
      return (0, YV.jsx)(RX.h, {
        delayShow: 200,
        hoverOnly: pV,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, YV.jsx)(yX, {
          item: PV,
          amount: XV,
          Zg: tV
        }),
        children: (0, YV.jsxs)("span", {
          className: LV()("GreenvilleBoardChip", {
            Short: void 0 !== tV && tV < XV
          }),
          children: [(0, YV.jsx)("span", {
            ref: fV,
            className: "GreenvilleBoardChipIcon",
            children: (0, YV.jsx)(UX, {
              item: PV
            })
          }), XV.toLocaleString()]
        })
      })
    }

    function yX(VV) {
      let {
        item: XV,
        amount: PV,
        Zg: tV
      } = VV;
      const {
        t: pV
      } = (0, KV.F)(), fV = (0, MX.d)("itemInfo", (VV => VV[XV]));
      return (0, YV.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, YV.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, YV.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, YV.jsx)(UX, {
              item: XV
            })
          }), (0, YV.jsx)(YX, {
            item: XV,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === fV || void 0 === fV ? void 0 : fV.description) && (0, YV.jsx)(eX.b, {
          text: fV.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== tV && (0, YV.jsxs)("div", {
          className: LV()("GreenvilleChipTooltipHeld", {
            Short: tV < PV
          }),
          children: [(0, YV.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: pV("greenvilleGame:boardYouHave")
          }), (0, YV.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, YV.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: tV.toLocaleString()
            }), ` / ${PV.toLocaleString()}`]
          }), (0, YV.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, YV.jsx)("span", {
              style: {
                width: (PV > 0 ? 100 * Math.min(1, tV / PV) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function xX(VV) {
      let {
        children: XV
      } = VV;
      const PV = (0, pV.useRef)(null);
      (0, yV.i)(xV, PV);
      const tV = (0, yV.j)(xV, mV());
      return (0, YV.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [XV, (0, YV.jsx)(AX, {
          amount: tV,
          iconRef: PV
        })]
      })
    }

    function HX(VV, XV, PV) {
      const tV = (0, pV.useRef)({
          slot: VV,
          BZ: XV
        }),
        fV = (0, pV.useRef)(-1 / 0);
      return (0, pV.useLayoutEffect)((() => {
        tV.current.slot === VV && tV.current.BZ && !XV && (fV.current = performance.now()), tV.current = {
          slot: VV,
          BZ: XV
        }
      }), [VV, XV]), () => {
        performance.now() - fV.current >= 500 && PV(VV)
      }
    }
    const mX = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function VP(VV, XV) {
      return VV.BZ ? VV.ready ? "Ready" : VV.slot === XV ? "Tracking" : "Accepted" : "New"
    }

    function XP(VV) {
      let {
        state: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)();
      return (0, YV.jsx)("span", {
        className: LV()("GreenvilleBoardBadge GreenvilleLumberState", XV, {
          Muted: "Accepted" === XV
        }),
        children: PV(`greenvilleGame:${mX[XV]}`)
      })
    }

    function PP(VV) {
      let {
        order: XV
      } = VV;
      return (0, YV.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: XV.items.map((VV => {
          let [XV, PV, tV] = VV;
          const pV = tV >= PV;
          return (0, YV.jsxs)("span", {
            className: LV()("GreenvilleLumberNeed", {
              Met: pV
            }),
            children: [(0, YV.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, YV.jsx)(UX, {
                item: XV
              })
            }), (0, YV.jsx)(YX, {
              item: XV,
              className: "GreenvilleLumberNeedName"
            }), (0, YV.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(tV, PV).toLocaleString(), "/", PV.toLocaleString()]
            }), (0, YV.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: pV && "\u2713"
            })]
          }, XV)
        }))
      })
    }

    function tP(VV) {
      let {
        order: XV,
        inTile: PV = !1
      } = VV;
      const {
        t: tV
      } = (0, KV.F)();
      return (0, YV.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, YV.jsx)(AX, {
          amount: XV.gold,
          inTile: PV
        }), (0, YV.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: tV("greenvilleGame:boardExpGain", {
            exp: XV.exp
          })
        })]
      })
    }

    function pP(VV) {
      let {
        view: XV,
        order: PV,
        controller: tV
      } = VV;
      const {
        t: pV
      } = (0, KV.F)(), {
        slot: fV,
        items: IV,
        BZ: SV,
        ready: gV
      } = PV, jV = HX(fV, SV, tV.accept), ZV = IV.reduce(((VV, XV) => {
        let [, PV, tV] = XV;
        return VV + Math.max(0, PV - tV)
      }), 0);
      return (0, YV.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!SV && (0, YV.jsx)(TX.d, {
          onClick: jV,
          children: pV("greenvilleGame:lumberBoardAccept")
        }), SV && (0, YV.jsx)(TX.k, {
          disabled: !gV,
          loading: XV.delivering.includes(fV),
          onClick: () => {
            tV.deliver(fV)
          },
          children: pV("greenvilleGame:lumberBoardDeliver")
        }), SV && !gV && (0, YV.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: pV("greenvilleGame:lumberBoardDeliverMissing", {
            count: ZV
          })
        }), SV && fV !== XV.tracked && (0, YV.jsx)(TX.N, {
          onClick: () => {
            tV.track(fV)
          },
          children: pV("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function fP(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)(), pV = XV.orders[XV.selectedSlot], fV = VP(pV, XV.tracked), IV = pV.BZ && pV.slot === XV.tracked;
      return (0, YV.jsxs)(FX, {
        icon: (0, YV.jsx)(UX, {
          item: pV.items[0][0]
        }),
        name: tV(`greenvilleGame:${pV.titleKey}`),
        badges: (0, YV.jsxs)(YV.Fragment, {
          children: [(0, YV.jsx)(XP, {
            state: fV
          }), IV && "Ready" === fV && (0, YV.jsx)(XP, {
            state: "Tracking"
          })]
        }),
        children: [(0, YV.jsx)(PP, {
          order: pV
        }), (0, YV.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: tV("greenvilleGame:lumberBoardReward")
            }), (0, YV.jsx)("dd", {
              children: (0, YV.jsx)(tP, {
                order: pV
              })
            })]
          })
        }), (0, YV.jsx)(pP, {
          view: XV,
          order: pV,
          controller: PV
        })]
      })
    }

    function IP(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)();
      return (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)(EX, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: XV.orders.map((VV => {
            const pV = VP(VV, XV.tracked);
            return (0, YV.jsxs)(OX, {
              icon: (0, YV.jsx)(UX, {
                item: VV.items[0][0]
              }),
              name: tV(`greenvilleGame:${VV.titleKey}`),
              selected: VV.slot === XV.selectedSlot,
              className: LV()("GreenvilleLumberTicket", pV),
              onSelect: () => {
                PV.selectOrder(VV.slot)
              },
              children: [(0, YV.jsx)(XP, {
                state: pV
              }), (0, YV.jsx)(PP, {
                order: VV
              }), (0, YV.jsx)(tP, {
                order: VV,
                inTile: !0
              })]
            }, VV.slot)
          }))
        }), (0, YV.jsx)(fP, {
          view: XV,
          controller: PV
        })]
      })
    }

    function SP(VV) {
      let {
        item: XV
      } = VV;
      return (0, YV.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, YV.jsx)(UX, {
          item: XV
        })
      })
    }

    function gP(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)(), [pV, fV, IV] = XV.sellLines[XV.selectedWood], SV = function(VV, XV) {
        let PV = 0,
          tV = 0;
        for (const pV of VV.orders)
          if (pV.BZ)
            for (const [VV, fV, IV] of pV.items) VV === XV && (PV += fV, tV = IV);
        return Math.min(PV, tV)
      }(XV, pV), gV = XV.sellLines.some((VV => {
        let [, XV] = VV;
        return XV > 0
      }));
      return (0, YV.jsxs)(FX, {
        icon: (0, YV.jsx)(SP, {
          item: pV
        }),
        name: (0, YV.jsx)(YX, {
          item: pV
        }),
        badges: fV > 0 && (0, YV.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: tV("greenvilleGame:lumberBoardSellHeld", {
            count: fV
          })
        }),
        children: [(0, YV.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: tV("greenvilleGame:boardYouHave")
            }), (0, YV.jsx)("dd", {
              children: (SV + fV).toLocaleString()
            })]
          }), (0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: tV("greenvilleGame:lumberBoardSellKept")
            }), (0, YV.jsx)("dd", {
              children: SV.toLocaleString()
            })]
          }), (0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: tV("greenvilleGame:lumberBoardSellSpare")
            }), (0, YV.jsx)("dd", {
              className: LV()("GreenvilleLumberSpare", {
                None: 0 === fV
              }),
              children: fV.toLocaleString()
            })]
          }), (0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: tV("greenvilleGame:lumberBoardSellEach")
            }), (0, YV.jsx)("dd", {
              children: (0, YV.jsx)(AX, {
                amount: IV
              })
            })]
          })]
        }), (0, YV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, YV.jsxs)(TX.k, {
            disabled: 0 === fV,
            onClick: () => {
              PV.sell(pV)
            },
            children: [fV > 0 && tV("greenvilleGame:lumberBoardSell", {
              count: fV
            }), 0 === fV && tV(SV > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, YV.jsx)(TX.d, {
            disabled: !gV,
            onClick: () => {
              PV.sell(null)
            },
            children: tV("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function jP(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)();
      return (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)(EX, {
          className: "GreenvilleLumberWoodPile",
          children: XV.sellLines.map(((VV, pV) => {
            let [fV, IV, SV] = VV;
            return (0, YV.jsxs)(OX, {
              icon: (0, YV.jsx)(SP, {
                item: fV
              }),
              name: (0, YV.jsx)(YX, {
                item: fV
              }),
              selected: pV === XV.selectedWood,
              className: LV()("GreenvilleLumberWood", {
                Spare: IV > 0
              }),
              onSelect: () => {
                PV.selectWood(pV)
              },
              children: [IV > 0 && (0, YV.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: tV("greenvilleGame:lumberBoardSellHeld", {
                  count: IV
                })
              }), (0, YV.jsx)(AX, {
                amount: SV,
                inTile: !0
              })]
            }, fV)
          }))
        }), (0, YV.jsx)(gP, {
          view: XV,
          controller: PV
        })]
      })
    }

    function ZP(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, eV.j)(GX, XV.getView()),
        {
          t: tV
        } = (0, KV.F)(),
        pV = function(VV) {
          const {
            t: XV
          } = (0, KV.F)();
          return "delivered" === VV.kind ? XV("greenvilleGame:lumberTimbertoothThanks", {
            order: XV(`greenvilleGame:${VV.titleKey}`)
          }) : "bought" === VV.kind ? XV("greenvilleGame:lumberTimbertoothBought", {
            count: VV.count
          }) : XV("greenvilleGame:lumberBoardIntro")
        }(PV.line);
      if (0 === PV.orders.length) return null;
      const fV = PV.orders.filter((VV => VV.BZ && VV.ready)).length,
        IV = PV.sellLines.reduce(((VV, XV) => {
          let [, PV] = XV;
          return VV + PV
        }), 0);
      return (0, YV.jsxs)(CX, {
        open: PV.open,
        onDismiss: XV.dismiss,
        title: tV("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, YV.jsx)(xX, {
          children: (0, YV.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: tV("greenvilleGame:lumberBoardLevel", {
              level: PV.level
            })
          })
        }),
        tabs: (0, YV.jsx)(lX, {
          tabs: [{
            id: "orders",
            label: tV("greenvilleGame:lumberBoardOrders"),
            badge: fV > 0 && (0, YV.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: tV("greenvilleGame:lumberBoardReadyCount", {
                count: fV
              })
            })
          }, {
            id: "sell",
            label: tV("greenvilleGame:lumberBoardSellHeading"),
            badge: IV > 0 && (0, YV.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: tV("greenvilleGame:lumberBoardSellHeld", {
                count: IV
              })
            })
          }],
          selected: PV.tab,
          onSelect: XV.selectTab
        }),
        status: {
          speaker: tV("greenvilleGame:lumberTimbertoothName"),
          line: pV
        },
        children: ["orders" === PV.tab && (0, YV.jsx)(IP, {
          view: PV,
          controller: XV
        }), "sell" === PV.tab && (0, YV.jsx)(jP, {
          view: PV,
          controller: XV
        })]
      })
    }

    function cP(VV) {
      let {
        controller: XV
      } = VV;
      (0, eV.j)(JX, null);
      const {
        t: PV
      } = (0, KV.F)(), tV = XV.getTracker();
      return null === tV ? null : (0, YV.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, YV.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: PV(`greenvilleGame:${tV.titleKey}`)
        }), (0, YV.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: tV.items.map((VV => {
            let [XV, PV, tV] = VV;
            return (0, YV.jsxs)("li", {
              className: LV()("GreenvilleTrackerRow", {
                Done: tV >= PV
              }),
              children: [(0, YV.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, YV.jsx)(wV.e, {
                  itemName: XV,
                  amount: 0
                })
              }), (0, YV.jsx)(YX, {
                item: XV,
                className: "GreenvilleTrackerLabel"
              }), (0, YV.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(tV, PV), "/", PV]
              })]
            }, XV)
          }))
        }), tV.ready && (0, YV.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: PV("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const bP = "greenvilleOreBuyerView",
      kP = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class LP extends ZX {
      constructor(VV, XV, PV) {
        super(kP, VV, XV), this.sales = void 0, this.serverLines = [], this.select = VV => {
          this.set({
            ...this.getView(),
            selected: VV
          })
        }, this.sell = VV => {
          this.getView().lines.some((XV => {
            let [PV, , , tV] = XV;
            return tV > 0 && (null === VV || VV === PV)
          })) && (this.sales.push(VV), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const VV = this.getView();
          VV.open && this.set({
            ...VV,
            lines: this.getLines()
          })
        }, this.sales = new gX(PV, this.onAnswersTimedOut)
      }
      Oc(VV) {
        if ("close" !== VV[0]) {
          const [, XV, PV] = VV, tV = "open" === VV[0] ? VV[3] : null;
          null !== tV && this.sales.takeAnswer(tV);
          const pV = this.getView();
          if ((null !== tV || "refresh" === VV[0]) && !pV.open) return;
          this.serverLines = XV;
          const fV = XV.findIndex((VV => VV[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: pV.open ? pV.selected : Math.max(0, fV),
            level: PV
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const VV = this.sales.getPending();
        return this.serverLines.map((XV => {
          const [PV, tV, pV, , fV] = XV;
          return VV.some((VV => null === VV || VV === PV)) ? [PV, tV, pV, 0, fV] : XV
        }))
      }
    }

    function TP(VV) {
      let {
        line: XV,
        level: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)(), [, , pV, fV, IV] = XV;
      return (0, YV.jsxs)(YV.Fragment, {
        children: [fV > 0 && (0, YV.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: tV("greenvilleGame:oreBuyerHeld", {
            count: fV
          })
        }), pV > PV && (0, YV.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, YV.jsx)(LX.e, {
            name: "lock"
          }), tV("greenvilleGame:boardLevelBadge", {
            level: pV
          })]
        }), pV <= PV && IV && (0, YV.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: tV("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function wP(VV) {
      let {
        line: XV
      } = VV;
      return (0, YV.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, YV.jsx)(UX, {
          item: XV[0]
        })
      })
    }

    function nP(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)(), pV = XV.lines[XV.selected], [fV, IV, SV, gV, jV] = pV, ZV = SV > XV.level, cV = XV.lines.some((VV => VV[3] > 0));
      return (0, YV.jsxs)(FX, {
        icon: (0, YV.jsx)(wP, {
          line: pV
        }),
        name: (0, YV.jsx)(YX, {
          item: fV
        }),
        badges: (0, YV.jsx)(TP, {
          line: pV,
          level: XV.level
        }),
        children: [(0, YV.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: tV("greenvilleGame:boardYouHave")
            }), (0, YV.jsx)("dd", {
              className: LV()("GreenvilleOreHeld", {
                None: 0 === gV
              }),
              children: gV.toLocaleString()
            })]
          }), (0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: tV("greenvilleGame:oreBuyerPriceEach")
            }), (0, YV.jsx)("dd", {
              children: (0, YV.jsx)(AX, {
                amount: IV
              })
            })]
          })]
        }), jV && (0, YV.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: tV("greenvilleGame:oreBuyerLegendary")
        }), ZV && (0, YV.jsxs)(YV.Fragment, {
          children: [(0, YV.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: tV("greenvilleGame:oreBuyerLocked", {
              level: SV
            })
          }), (0, YV.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: tV("greenvilleGame:oreBuyerTip")
          })]
        }), (0, YV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, YV.jsxs)(TX.k, {
            disabled: 0 === gV,
            onClick: () => {
              PV.sell(fV)
            },
            children: [gV > 0 && tV("greenvilleGame:oreBuyerSell", {
              count: gV
            }), 0 === gV && tV("greenvilleGame:oreBuyerSellNone")]
          }), (0, YV.jsx)(TX.d, {
            disabled: !cV,
            onClick: () => {
              PV.sell(null)
            },
            children: tV("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function eP(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, eV.j)(bP, XV.getView()),
        {
          t: tV
        } = (0, KV.F)();
      return 0 === PV.lines.length ? null : (0, YV.jsxs)(CX, {
        open: PV.open,
        onDismiss: XV.dismiss,
        title: tV("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, YV.jsx)(xX, {
          children: (0, YV.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: tV("greenvilleGame:oreBuyerLevel", {
              level: PV.level
            })
          })
        }),
        status: {
          speaker: tV("greenvilleGame:oreBuyerName"),
          line: tV("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, YV.jsx)(EX, {
          roomy: !0,
          children: PV.lines.map(((VV, tV) => {
            const [pV, fV, IV, SV, gV] = VV;
            return (0, YV.jsxs)(OX, {
              icon: (0, YV.jsx)(wP, {
                line: VV
              }),
              name: (0, YV.jsx)(YX, {
                item: pV
              }),
              selected: tV === PV.selected,
              locked: IV > PV.level && 0 === SV,
              className: LV()("GreenvilleOreTile", {
                Legendary: gV
              }),
              onSelect: () => {
                XV.select(tV)
              },
              children: [(0, YV.jsx)(TP, {
                line: VV,
                level: PV.level
              }), (0, YV.jsx)(AX, {
                amount: fV,
                inTile: !0
              })]
            }, pV)
          }))
        }), (0, YV.jsx)(nP, {
          view: PV,
          controller: XV
        })]
      })
    }
    const sP = {
      kind: "greet"
    };

    function YP(VV) {
      return VV.every((VV => {
        let [, , XV, PV] = VV;
        return PV >= XV
      }))
    }

    function UP(VV) {
      let [XV, PV, tV, pV, fV, IV] = VV;
      return {
        slot: XV,
        nameKey: PV,
        needs: tV,
        exp: pV,
        gold: fV,
        BZ: IV,
        ready: YP(tV)
      }
    }

    function CP(VV, XV) {
      let [, , PV, tV] = VV;
      return XV ? PV : PV - tV
    }

    function lP(VV, XV) {
      let [PV, tV] = VV;
      return PV === XV.item && null !== tV === XV.golden
    }

    function EP(VV, XV) {
      return (XV.golden ? VV.goldenLines : VV.sellLines).find((VV => lP(VV, XV)))
    }

    function OP(VV, XV) {
      return "sell" === XV.action ? rP(function(VV, XV, PV) {
        const tV = VV => {
          if (null !== XV && !lP(VV, XV)) return VV;
          const [tV, pV, fV, IV, SV] = VV;
          return [tV, pV, fV - CP(VV, PV), PV ? 0 : IV, SV]
        };
        return {
          ...VV,
          sellLines: VV.sellLines.map(tV),
          goldenLines: FP(VV.goldenLines.map(tV))
        }
      }(VV, XV.kind, XV.all)) : "accept" === XV.action ? function(VV, XV) {
        var PV;
        const {
          needs: tV
        } = VV.orders[XV], pV = VV => {
          const [XV, PV, pV, fV, IV] = VV, SV = KP(tV, VV);
          return SV ? [XV, PV, pV, Math.min(pV, fV + SV[2]), IV] : VV
        };
        return {
          ...VV,
          tracked: null !== (PV = VV.tracked) && void 0 !== PV ? PV : XV,
          orders: VV.orders.map((VV => VV.slot === XV ? {
            ...VV,
            BZ: !0
          } : VV)),
          sellLines: VV.sellLines.map(pV),
          goldenLines: VV.goldenLines.map(pV)
        }
      }(VV, XV.slot) : "track" === XV.action ? {
        ...VV,
        tracked: XV.slot
      } : rP(function(VV, XV) {
        const {
          needs: PV
        } = VV.orders[XV], tV = VV => {
          const [XV, tV, pV, fV, IV] = VV, SV = KP(PV, VV);
          return SV ? [XV, tV, pV - SV[2], fV - SV[2], IV] : VV
        };
        return {
          ...VV,
          sellLines: VV.sellLines.map(tV),
          goldenLines: FP(VV.goldenLines.map(tV)),
          delivering: [...VV.delivering, XV]
        }
      }(VV, XV.slot))
    }

    function FP(VV) {
      return VV.filter((VV => {
        let [, , XV] = VV;
        return XV > 0
      }))
    }

    function KP(VV, XV) {
      let [PV, tV] = XV;
      return VV.find((VV => {
        let [XV, pV] = VV;
        return XV === PV && pV === tV
      }))
    }

    function rP(VV) {
      const XV = (XV, PV) => {
          const tV = (null === PV ? VV.sellLines : VV.goldenLines).find((VV => {
            let [PV] = VV;
            return PV === XV
          }));
          return tV ? tV[2] : 0
        },
        PV = VV.orders.map((PV => {
          if (VV.delivering.includes(PV.slot)) return PV;
          const tV = PV.needs.map((VV => {
            let [PV, tV, pV] = VV;
            return [PV, tV, pV, XV(PV, tV)]
          }));
          return {
            ...PV,
            needs: tV,
            ready: YP(tV)
          }
        }));
      return {
        ...VV,
        orders: PV
      }
    }

    function WP(VV) {
      let [, , , XV, PV] = VV;
      return [...XV, ...PV].reduce(((VV, XV) => {
        let [, , PV] = XV;
        return VV + PV
      }), 0)
    }
    const dP = "greenvilleFarmBoardView",
      aP = "greenvilleFarmTrackerView",
      iP = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        goldenLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedOrder: 0,
        selectedProduce: null,
        line: sP
      };
    class zP extends ZX {
      constructor(VV, XV, PV, tV) {
        super(iP, VV, PV), this.publishTracker = XV, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = sP, this.selectTab = VV => {
          this.tab = VV, this.set(this.getBoardView())
        }, this.selectOrder = VV => {
          this.selectedOrder = VV, this.set(this.getBoardView())
        }, this.selectProduce = VV => {
          this.selectedProduce = VV, this.set(this.getBoardView())
        }, this.accept = VV => {
          this.getView().orders[VV].BZ || this.queue({
            action: "accept",
            slot: VV
          })
        }, this.track = VV => {
          const XV = this.getView();
          XV.tracked !== VV && XV.orders[VV].BZ && this.queue({
            action: "track",
            slot: VV
          })
        }, this.deliver = VV => {
          const XV = this.getView(),
            PV = XV.orders[VV];
          PV.BZ && PV.ready && !XV.delivering.includes(VV) && this.queue({
            action: "deliver",
            slot: VV
          })
        }, this.sell = (VV, XV) => {
          this.queueSale({
            item: VV,
            golden: XV
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new gX(((VV, XV) => {
          tV(function(VV, XV) {
            return "sell" !== VV.action ? {
              farmAction: VV.action,
              farmSlot: VV.slot,
              greenvilleFarmRequestId: XV
            } : VV.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: XV
            } : null === VV.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: XV
            } : {
              farmAction: VV.kind.golden ? "sellGolden" : "sell",
              farmSellItem: VV.kind.item,
              greenvilleFarmRequestId: XV
            }
          }(VV, XV))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Oc(VV) {
        if ("open" === VV[0]) {
          const PV = VV[7],
            tV = null === PV ? null : this.commands.takeAnswer(PV),
            pV = !this.getView().open;
          if (null !== PV && pV) return;
          const fV = this.board;
          if (this.board = VV, pV) this.onReopened();
          else if (null !== tV) {
            var XV;
            this.line = null !== (XV = function(VV, XV, PV) {
              const tV = PV[6] - XV[6];
              if (tV <= 0) return null;
              if ("deliver" === VV.action) return {
                kind: "delivered",
                nameKey: XV[1][VV.slot][1],
                gold: tV
              };
              const pV = WP(XV) - WP(PV);
              return "sell" === VV.action && pV > 0 ? {
                kind: "sold",
                count: pV,
                gold: tV
              } : null
            }(tV, fV, VV)) && void 0 !== XV ? XV : this.line
          }
          this.show(this.settleView())
        } else "close" === VV[0] ? this.close() : (this.tracker = null === VV[1] ? null : UP(VV[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = sP;
        const VV = this.toView(this.board).orders.find((VV => VV.BZ && VV.ready));
        VV && (this.tab = "orders", this.selectedOrder = VV.slot)
      }
      queueSale(VV, XV) {
        const {
          sellLines: PV,
          goldenLines: tV
        } = this.getView();
        [...PV, ...tV].some((PV => CP(PV, XV) > 0 && (null === VV || lP(PV, VV)))) && this.queue({
          action: "sell",
          kind: VV,
          all: XV
        })
      }
      toView(VV) {
        let [, XV, PV, tV, pV, fV] = VV;
        return {
          open: !0,
          orders: XV.map(UP),
          tracked: PV,
          sellLines: tV,
          goldenLines: pV,
          level: fV,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let VV = this.toView(this.board);
        for (const XV of this.commands.getPending()) VV = OP(VV, XV);
        return {
          ...VV,
          selectedProduce: this.pickProduce(VV)
        }
      }
      settleView() {
        const VV = this.getBoardView();
        return this.commands.Yc() && (this.selectedProduce = VV.selectedProduce), VV
      }
      pickProduce(VV) {
        var XV, PV;
        const tV = this.selectedProduce;
        if (tV && EP(VV, tV)) return tV;
        if (tV) return {
          item: tV.item,
          golden: !1
        };
        const [pV, fV] = null !== (XV = null !== (PV = VV.goldenLines[0]) && void 0 !== PV ? PV : VV.sellLines.find((VV => {
          let [, , XV] = VV;
          return XV > 0
        }))) && void 0 !== XV ? XV : VV.sellLines[0];
        return {
          item: pV,
          golden: null !== fV
        }
      }
      queue(VV) {
        this.commands.push(VV), this.set(this.getBoardView())
      }
    }
    var uP = PV(1625);

    function vP() {
      const VV = (0, pV.useRef)(null);
      return (0, uP.e)(VV), (0, YV.jsx)("span", {
        ref: VV,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function DP(VV) {
      let {
        item: XV,
        golden: PV
      } = VV;
      return (0, YV.jsx)("span", {
        className: LV()("GreenvilleFarmProduce", {
          Golden: PV
        }),
        children: (0, YV.jsx)(UX, {
          item: XV
        })
      })
    }

    function BP(VV) {
      let {
        item: XV,
        goldenNameKey: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)();
      return null !== PV ? (0, YV.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: tV(PV)
      }) : (0, YV.jsx)(YX, {
        item: XV
      })
    }
    const QP = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function oP(VV, XV) {
      return VV.BZ ? VV.ready ? "Ready" : XV ? "Tracking" : "Accepted" : "New"
    }

    function hP(VV) {
      return VV.needs.some((VV => {
        let [, XV] = VV;
        return null !== XV
      }))
    }

    function qP(VV) {
      let {
        order: XV
      } = VV;
      const [PV, tV] = XV.needs[0];
      return (0, YV.jsx)(DP, {
        item: PV,
        golden: null !== tV
      })
    }

    function GP(VV) {
      let {
        state: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)();
      return (0, YV.jsx)("span", {
        className: LV()("GreenvilleBoardBadge GreenvilleFarmState", XV),
        children: PV(QP[XV])
      })
    }

    function JP(VV) {
      let {
        needs: XV
      } = VV;
      return (0, YV.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: XV.map((VV => {
          let [XV, PV, tV, pV] = VV;
          const fV = pV >= tV;
          return (0, YV.jsxs)("span", {
            className: LV()("GreenvilleFarmNeed", {
              Met: fV,
              Golden: null !== PV
            }),
            children: [(0, YV.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, YV.jsx)(DP, {
                item: XV,
                golden: null !== PV
              })
            }), (0, YV.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, YV.jsx)(BP, {
                item: XV,
                goldenNameKey: PV
              })
            }), (0, YV.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [fV && "\u2713 ", Math.min(pV, tV), "/", tV]
            })]
          }, `${XV}|${PV}`)
        }))
      })
    }

    function NP(VV) {
      let {
        order: XV,
        inTile: PV = !1
      } = VV;
      const {
        t: tV
      } = (0, KV.F)();
      return (0, YV.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, YV.jsx)(AX, {
          amount: XV.gold,
          inTile: PV
        }), (0, YV.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: tV("greenvilleGame:boardExpGain", {
            exp: XV.exp
          })
        })]
      })
    }

    function RP(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)(), pV = XV.orders[XV.selectedOrder], {
        slot: fV,
        nameKey: IV,
        needs: SV,
        BZ: gV,
        ready: jV
      } = pV, ZV = fV === XV.tracked, cV = HX(fV, gV, PV.accept), bV = SV.reduce(((VV, XV) => {
        let [, , PV, tV] = XV;
        return VV + Math.max(0, PV - tV)
      }), 0);
      return (0, YV.jsxs)(FX, {
        icon: (0, YV.jsx)(qP, {
          order: pV
        }),
        name: tV(IV),
        badges: (0, YV.jsxs)(YV.Fragment, {
          children: [(0, YV.jsx)(GP, {
            state: oP(pV, ZV)
          }), hP(pV) && (0, YV.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: tV("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, YV.jsx)(JP, {
          needs: SV
        }), (0, YV.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: tV("greenvilleGame:farmBoardReward")
            }), (0, YV.jsx)("dd", {
              children: (0, YV.jsx)(NP, {
                order: pV
              })
            })]
          })
        }), (0, YV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!gV && (0, YV.jsx)(TX.d, {
            onClick: cV,
            children: tV("greenvilleGame:farmOrderAccept")
          }), gV && ZV && (0, YV.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, YV.jsx)(LX.e, {
              name: "crosshairs"
            }), tV("greenvilleGame:farmOrderTracking")]
          }), gV && !ZV && (0, YV.jsx)(TX.N, {
            onClick: () => {
              PV.track(fV)
            },
            children: tV("greenvilleGame:farmOrderTrack")
          }), gV && (0, YV.jsx)(TX.k, {
            disabled: !jV,
            loading: XV.delivering.includes(fV),
            onClick: () => {
              PV.deliver(fV)
            },
            children: tV("greenvilleGame:farmOrderDeliver")
          }), gV && !jV && (0, YV.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: tV("greenvilleGame:farmBoardMissing", {
              count: bV
            })
          })]
        })]
      })
    }

    function MP(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)();
      return (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)(EX, {
          roomy: !0,
          children: XV.orders.map((VV => (0, YV.jsxs)(OX, {
            icon: (0, YV.jsx)(qP, {
              order: VV
            }),
            name: tV(VV.nameKey),
            selected: VV.slot === XV.selectedOrder,
            className: LV()("GreenvilleFarmBasket", {
              WantsGolden: hP(VV)
            }),
            onSelect: () => {
              PV.selectOrder(VV.slot)
            },
            children: [(0, YV.jsx)(GP, {
              state: oP(VV, VV.slot === XV.tracked)
            }), (0, YV.jsx)(JP, {
              needs: VV.needs
            }), (0, YV.jsx)(NP, {
              order: VV,
              inTile: !0
            })]
          }, VV.slot)))
        }), (0, YV.jsx)(RP, {
          view: XV,
          controller: PV
        })]
      })
    }

    function AP(VV) {
      let {
        line: XV,
        selected: PV,
        onSelect: tV
      } = VV;
      const [pV, fV, IV, , SV] = XV, gV = null !== fV;
      return (0, YV.jsxs)(OX, {
        icon: (0, YV.jsx)(DP, {
          item: pV,
          golden: gV
        }),
        name: (0, YV.jsx)(BP, {
          item: pV,
          goldenNameKey: fV
        }),
        selected: PV,
        className: LV()("GreenvilleFarmCrate", {
          Golden: gV,
          Empty: 0 === IV
        }),
        onSelect: tV,
        children: [gV && (0, YV.jsx)(vP, {}), IV > 0 && (0, YV.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", IV]
        }), (0, YV.jsx)(AX, {
          amount: SV,
          inTile: !0
        })]
      })
    }

    function yP(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)(), pV = [...XV.sellLines, ...XV.goldenLines], fV = pV.some((VV => CP(VV, !1) > 0)), IV = pV.some((VV => CP(VV, !0) > 0));
      return (0, YV.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, YV.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: tV("greenvilleGame:farmBoardPrices")
        }), (0, YV.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, YV.jsx)(TX.d, {
            disabled: !fV,
            onClick: PV.sellSpare,
            children: tV("greenvilleGame:farmStallSellSurplus")
          }), (0, YV.jsx)(TX.I, {
            disabled: !IV,
            onClick: PV.sellAll,
            children: tV("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function xP(VV) {
      let {
        line: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)(), [pV, fV, IV, SV, gV] = XV, jV = null !== fV, ZV = CP(XV, !1);
      return (0, YV.jsxs)(FX, {
        icon: (0, YV.jsx)(DP, {
          item: pV,
          golden: jV
        }),
        name: (0, YV.jsx)(BP, {
          item: pV,
          goldenNameKey: fV
        }),
        badges: jV && (0, YV.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: tV("greenvilleGame:farmBoardGolden")
        }),
        children: [jV && (0, YV.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: tV("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, YV.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: tV("greenvilleGame:boardYouHave")
            }), (0, YV.jsx)("dd", {
              children: IV
            })]
          }), SV > 0 && (0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: tV("greenvilleGame:farmBoardKept")
            }), (0, YV.jsx)("dd", {
              children: SV
            })]
          }), (0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: tV("greenvilleGame:farmBoardSpare")
            }), (0, YV.jsx)("dd", {
              children: ZV
            })]
          }), (0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: tV("greenvilleGame:farmBoardPriceEach")
            }), (0, YV.jsx)("dd", {
              children: (0, YV.jsx)(AX, {
                amount: gV
              })
            })]
          })]
        }), (0, YV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [ZV > 0 && (0, YV.jsx)(TX.k, {
            onClick: () => {
              PV.sell(pV, jV)
            },
            children: tV("greenvilleGame:farmBoardSell", {
              count: ZV
            })
          }), 0 === IV && (0, YV.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: tV("greenvilleGame:farmStallNothing")
          }), IV > 0 && 0 === ZV && (0, YV.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: tV("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function HP(VV) {
      let {
        view: XV,
        produce: PV,
        controller: tV
      } = VV;
      const {
        t: pV
      } = (0, KV.F)(), fV = VV => {
        const [XV, pV] = VV;
        return (0, YV.jsx)(AP, {
          line: VV,
          selected: lP(VV, PV),
          onSelect: () => {
            tV.selectProduce({
              item: XV,
              golden: null !== pV
            })
          }
        }, `${XV}|${null!==pV}`)
      };
      return (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsxs)(EX, {
          children: [(0, YV.jsx)(yP, {
            view: XV,
            controller: tV
          }), XV.goldenLines.length > 0 && (0, YV.jsxs)(YV.Fragment, {
            children: [(0, YV.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: pV("greenvilleGame:farmBoardGoldenCrops")
            }), XV.goldenLines.map(fV), (0, YV.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), XV.sellLines.map(fV)]
        }), (0, YV.jsx)(xP, {
          line: EP(XV, PV),
          controller: tV
        })]
      })
    }

    function mP(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, eV.j)(dP, XV.getView()),
        {
          t: tV
        } = (0, KV.F)(),
        pV = function(VV) {
          const {
            t: XV
          } = (0, KV.F)();
          return "delivered" === VV.kind ? XV("greenvilleGame:tillieDelivered", {
            order: XV(VV.nameKey),
            gold: VV.gold
          }) : "sold" === VV.kind ? XV("greenvilleGame:tillieSold", {
            count: VV.count,
            gold: VV.gold
          }) : XV("greenvilleGame:tillieGreet")
        }(PV.line),
        fV = PV.selectedProduce;
      if (null === fV) return null;
      const IV = function(VV) {
        return VV.orders.filter((VV => VV.BZ && VV.ready)).length
      }(PV);
      return (0, YV.jsxs)(CX, {
        open: PV.open,
        onDismiss: XV.dismiss,
        title: tV("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, YV.jsx)(xX, {
          children: (0, YV.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: tV("greenvilleGame:farmBoardLevel", {
              level: PV.level
            })
          })
        }),
        tabs: (0, YV.jsx)(lX, {
          tabs: [{
            id: "orders",
            label: tV("greenvilleGame:farmBoardOrdersTab"),
            badge: IV > 0 && (0, YV.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: tV("greenvilleGame:farmBoardReadyCount", {
                count: IV
              })
            })
          }, {
            id: "stall",
            label: tV("greenvilleGame:farmBoardStallTab")
          }],
          selected: PV.tab,
          onSelect: XV.selectTab
        }),
        status: {
          speaker: tV("greenvilleGame:farmTillieName"),
          line: pV
        },
        children: ["orders" === PV.tab && (0, YV.jsx)(MP, {
          view: PV,
          controller: XV
        }), "stall" === PV.tab && (0, YV.jsx)(HP, {
          view: PV,
          produce: fV,
          controller: XV
        })]
      })
    }
    var Vt = PV(41423);

    function Xt(VV) {
      let {
        controller: XV
      } = VV;
      (0, eV.j)(aP, null);
      const {
        t: PV
      } = (0, KV.F)(), tV = XV.getTracker();
      return null === tV ? null : (0, YV.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, YV.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: PV(tV.nameKey)
        }), (0, YV.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: tV.needs.map((VV => {
            let [XV, tV, pV, fV] = VV;
            return (0, YV.jsxs)("li", {
              className: LV()("GreenvilleTrackerRow", {
                Done: fV >= pV,
                Golden: null !== tV
              }),
              children: [(0, YV.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, YV.jsx)(wV.e, {
                  itemName: XV,
                  amount: 0
                })
              }), (0, YV.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === tV ? (0, Vt.f)(PV, XV) : PV(tV)
              }), (0, YV.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(fV, pV), "/", pV]
              })]
            }, `${XV}|${tV}`)
          }))
        }), tV.ready && (0, YV.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: PV("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Pt = "greenvillePlaceView",
      tt = "greenvilleMoodView";
    class pt {
      constructor(VV, XV) {
        this.publishPlace = VV, this.publishMood = XV, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Oc(VV) {
        const XV = performance.now();
        switch (VV[0]) {
          case "hudMood": {
            const [, PV, tV, pV, fV, IV, SV] = VV;
            return this.mood = {
              energy: PV,
              earningsPercent: tV,
              breakEvenEnergy: pV,
              restedEndsAt: fV > 0 ? XV + fV : 0,
              adBoosted: IV,
              luckPercent: SV
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [XV, PV, tV] = VV;
            this.place = {
              kind: XV,
              place: PV,
              levels: tV
            };
            break
          }
          case "hudJob": {
            const [XV, PV, tV, pV, fV, IV, SV, gV, jV] = VV;
            this.place = {
              kind: XV,
              place: PV,
              job: tV,
              level: pV,
              expInto: fV,
              expNeeded: IV,
              status: null === SV ? null : ft(SV),
              next: null === gV ? null : {
                item: gV[0],
                nameKey: gV[1],
                level: gV[2]
              },
              stats: jV.map((VV => {
                let [XV, PV, tV, pV] = VV;
                return {
                  stat: XV,
                  value: PV,
                  max: tV,
                  boosted: pV
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [PV, tV, pV, fV, IV, SV, gV, jV, ZV] = VV;
            this.place = {
              kind: PV,
              houseName: tV,
              ownerName: pV,
              isOwner: fV,
              visitorsAllowed: IV,
              pvp: SV,
              parkour: gV,
              runStartedAt: jV < 0 ? null : this.getRunStart(XV - jV),
              bestTimes: ZV.map((VV => {
                let [XV, PV] = VV;
                return {
                  playerName: XV,
                  seconds: PV
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [XV, PV, tV] = VV;
            this.place = {
              kind: XV,
              eliminations: PV,
              wins: tV
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(VV) {
        var XV;
        const PV = "hudHome" === (null === (XV = this.place) || void 0 === XV ? void 0 : XV.kind) ? this.place.runStartedAt : null;
        return null !== PV && Math.abs(PV - VV) < 500 ? PV : VV
      }
    }

    function ft(VV) {
      switch (VV[0]) {
        case "hudTier":
          return {
            kind: VV[0], tierKey: VV[1], locked: VV[2]
          };
        case "hudBay":
          return {
            kind: VV[0], materialKey: VV[1], objectKey: VV[2], percent: VV[3]
          };
        case "hudBayEmpty":
          return {
            kind: VV[0]
          };
        case "hudFarmTier":
          return {
            kind: VV[0], goldenPercent: VV[1]
          }
      }
    }
    var It = PV(5213),
      St = PV(1422),
      gt = PV(219);
    const jt = JSON.parse('{"d":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"f":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Zt = gt.e.wc,
      ct = 1e3 * Zt,
      bt = Zt,
      kt = bt + 2 * Zt,
      Lt = 4 * kt + bt;

    function Tt(VV, XV, PV) {
      return XV >= VV.x0 && XV <= VV.x1 && PV >= VV.z0 && PV <= VV.z1
    }
    const wt = jt.f,
      nt = Object.fromEntries(Object.entries(jt.d).map((VV => {
        let [XV, {
          name: PV
        }] = VV;
        return [XV, PV]
      })));

    function et(VV, XV) {
      return [ct + bt + VV * kt, ct + bt + XV * kt]
    }

    function st() {
      const VV = [];
      wt.forEach(((XV, PV) => {
        XV.forEach(((XV, tV) => {
          if ("residential" !== XV.kind) return;
          const [pV, fV] = et(tV, PV);
          for (const [PV, IV, SV] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) VV.push({
            chunk: [pV / Zt + PV, 0, fV / Zt + IV],
            facing: SV,
            neighbourhood: XV.name
          })
        }))
      }));
      const XV = ct + Lt / 2,
        PV = VV => {
          let {
            chunk: PV
          } = VV;
          return Math.hypot(PV[0] * Zt + Zt / 2 - XV, PV[2] * Zt + Zt / 2 - XV)
        };
      return VV.sort(((VV, XV) => PV(VV) - PV(XV)))
    }
    const Yt = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      Ut = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Ct(VV, XV) {
      switch (XV) {
        case "quarry":
          return nt.quarry;
        case "demolitionYard":
          return nt.industry;
        case "marketStreet":
          return nt.market;
        case "farm":
          return nt.farm;
        case "lumberMill":
          return nt.lumberMill;
        case "supermarket":
          return VV("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return VV(`greenvilleGame:${XV}`)
      }
    }

    function lt(VV) {
      let {
        controller: XV,
        children: PV
      } = VV;
      (0, eV.j)(Pt, null);
      const [tV, fV] = (0, pV.useState)(null);
      (0, It.l)(tV, ".RightElements");
      const IV = XV.getPlace();
      return (0, YV.jsx)(TV.g, {
        placement: "topRight",
        children: (0, YV.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, YV.jsxs)("div", {
            ref: fV,
            className: "GreenvilleHudColumnStack",
            children: [PV, "hudTown" === (null === IV || void 0 === IV ? void 0 : IV.kind) && (0, YV.jsx)(Ot, {
              levels: IV.levels
            }), "hudJob" === (null === IV || void 0 === IV ? void 0 : IV.kind) && (0, YV.jsx)(Ft, {
              job: IV
            }), "hudHome" === (null === IV || void 0 === IV ? void 0 : IV.kind) && IV.bestTimes.length > 0 && (0, YV.jsx)(Kt, {
              home: IV
            }), "hudSpleef" === (null === IV || void 0 === IV ? void 0 : IV.kind) && (0, YV.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, YV.jsx)(Et, {
                rows: [
                  ["greenvilleGame:spleefEliminations", IV.eliminations],
                  ["greenvilleGame:spleefWins", IV.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Et(VV) {
      let {
        rows: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)();
      return (0, YV.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: XV.map((VV => {
          let [XV, tV] = VV;
          return (0, YV.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, YV.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: PV(XV)
            }), (0, YV.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, MV.c)(tV)
            })]
          }, XV)
        }))
      })
    }

    function Ot(VV) {
      let {
        levels: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)();
      return (0, YV.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, YV.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: PV("greenvilleGame:jobs")
        }), (0, YV.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: tV.map(((VV, tV) => {
            const pV = XV[tV];
            return (0, YV.jsxs)("li", {
              className: LV()("GreenvilleJobsStripJob", {
                Max: pV >= 50
              }),
              "aria-label": PV("greenvilleGame:jobLevel", {
                job: PV(`greenvilleGame:${VV}`),
                level: pV
              }),
              children: [(0, YV.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, YV.jsx)(wV.e, {
                  itemName: Yt[VV],
                  amount: 0
                })
              }), (0, YV.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: PV("greenvilleGame:levelShort", {
                  level: pV
                })
              })]
            }, VV)
          }))
        })]
      })
    }

    function Ft(VV) {
      let {
        job: {
          stats: XV,
          next: PV
        }
      } = VV;
      const {
        t: tV
      } = (0, KV.F)();
      return (0, YV.jsxs)(YV.Fragment, {
        children: [XV.length > 0 && (0, YV.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, YV.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: XV.map((VV => {
              let {
                stat: XV,
                value: PV,
                max: pV,
                boosted: fV
              } = VV;
              return (0, YV.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, YV.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: tV(Ut[XV])
                }), (0, YV.jsxs)("span", {
                  className: LV()("GreenvilleTrackerValue", {
                    Boosted: fV
                  }),
                  children: [(0, MV.c)(PV), null !== pV && `/${(0,MV.c)(pV)}`]
                })]
              }, XV)
            }))
          })
        }), null !== PV && (0, YV.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, YV.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: tV("greenvilleGame:nextUnlock")
          }), (0, YV.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, YV.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, YV.jsx)(wV.e, {
                itemName: PV.item,
                amount: 0
              })
            }), (0, YV.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, YV.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: tV(PV.nameKey)
              }), (0, YV.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: tV("greenvilleGame:unlockAtLevel", {
                  level: PV.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Kt(VV) {
      let {
        home: XV
      } = VV;
      const {
        t: PV,
        selectedLanguage: tV
      } = (0, KV.F)(), pV = (0, MX.h)("hiddenPlayerNames");
      return (0, YV.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, YV.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, YV.jsx)(LX.e, {
            name: "trophy"
          }), PV("greenvilleGame:parkourBestTimes")]
        }), (0, YV.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: XV.bestTimes.slice(0, 3).map(((VV, XV) => {
            let {
              playerName: fV,
              seconds: IV
            } = VV;
            return (0, YV.jsxs)("li", {
              className: LV()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === XV
              }),
              children: [(0, YV.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: XV + 1
              }), (0, YV.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, St.g)(fV, pV)
              }), (0, YV.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: PV("greenvilleGame:parkourTime", {
                  seconds: IV.toLocaleString(tV.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${XV}|${fV}`)
          }))
        })]
      })
    }
    const rt = "greenvilleLevelUpsView";
    class Wt {
      constructor(VV) {
        this.publishReveals = VV, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = VV => {
          var XV, PV;
          this.dispose(), this.heldAfterToken = null !== (XV = null === (PV = this.reveals[0]) || void 0 === PV ? void 0 : PV.token) && void 0 !== XV ? XV : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), VV)
        }, this.celebrate = (VV, XV) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: VV,
            gold: XV,
            token: ++this.token
          }])
        }, this.revealed = VV => {
          this.setReveals(this.reveals.filter((XV => XV.token !== VV)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((VV => VV.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Oc(VV) {
        const [XV, PV, tV] = VV;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: XV,
          level: PV,
          unlocks: tV.map((VV => {
            let [XV, PV, tV] = VV;
            return {
              item: XV,
              nameKey: PV,
              level: tV
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(VV) {
        this.reveals = VV, this.publishReveals(this.getReveals())
      }
    }
    const dt = [{
        opacity: 0
      }, {
        opacity: 1,
        offset: .04
      }, {
        opacity: 1,
        offset: .9
      }, {
        opacity: 0
      }],
      it = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      zt = Array.from({
        length: 16
      }, ((VV, XV) => ({
        "--angle": 360 * XV / 16 + XV % 3 * 7 + "deg",
        "--distance": 5 + XV % 4 * 1.2 + "rem",
        "--delay": XV % 5 * 30 + "ms"
      })));

    function ut(VV) {
      let {
        controller: XV
      } = VV;
      (0, eV.j)(rt, null);
      const PV = XV.getReveals();
      return 0 === PV.length ? null : (0, EV.createPortal)((0, YV.jsx)(vt, {
        reveal: PV[0],
        onDone: XV.revealed
      }, PV[0].token), document.body)
    }

    function vt(VV) {
      let {
        reveal: XV,
        onDone: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)(), fV = (0, pV.useRef)(null), IV = "levelUp" === XV.kind ? XV.unlocks : [], SV = 0 === IV.length ? 2600 : 4200;
      return (0, pV.useLayoutEffect)((() => {
        const VV = document.querySelector(".GreenvilleTopBar");
        VV && fV.current.style.setProperty("--top-bar-bottom", `${VV.getBoundingClientRect().bottom}px`)
      }), []), (0, pV.useEffect)((() => {
        const VV = fV.current.animate(dt, {
          duration: SV,
          fill: "both"
        });
        return VV.onfinish = () => {
          PV(XV.token)
        }, () => {
          VV.onfinish = null, VV.cancel()
        }
      }), [XV, SV, PV]), (0, YV.jsxs)("div", {
        ref: fV,
        className: LV()("GreenvilleLevelUpReveal", {
          Plain: 0 === IV.length
        }),
        style: {
          "--reveal-ms": `${SV}ms`,
          "--unlock-count": IV.length
        },
        role: "status",
        children: [IV.length > 0 && (0, YV.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, YV.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, YV.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, YV.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, YV.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: zt.map(((VV, XV) => (0, YV.jsx)("span", {
                style: VV
              }, XV)))
            }), (0, YV.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: IV.map((VV => (0, YV.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, YV.jsx)(wV.e, {
                  itemName: VV.item,
                  amount: 0
                })
              }, `${VV.level}|${VV.nameKey}`)))
            })]
          })
        }), (0, YV.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === XV.kind && (0, YV.jsx)(Dt, {
            levelUp: XV
          }), "celebration" === XV.kind && (0, YV.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: tV(it[XV.celebration], {
              gold: (0, MV.c)(XV.gold)
            })
          })]
        })]
      })
    }

    function Dt(VV) {
      let {
        levelUp: {
          job: XV,
          level: PV,
          unlocks: tV
        }
      } = VV;
      const {
        t: pV
      } = (0, KV.F)(), fV = pV(`greenvilleGame:${XV}`);
      return (0, YV.jsxs)(YV.Fragment, {
        children: [tV.length > 0 && (0, YV.jsxs)(YV.Fragment, {
          children: [(0, YV.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: pV("greenvilleGame:levelUpUnlockHeading", {
              job: fV,
              level: 1 === tV.length ? tV[0].level : PV
            })
          }), (0, YV.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: tV.map((VV => (0, YV.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: pV(VV.nameKey)
            }, `${VV.level}|${VV.nameKey}`)))
          })]
        }), 0 === tV.length && (0, YV.jsxs)(YV.Fragment, {
          children: [(0, YV.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: pV("greenvilleGame:levelUpHeading")
          }), (0, YV.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: pV("greenvilleGame:jobLevel", {
              job: fV,
              level: PV
            })
          })]
        })]
      })
    }
    const Bt = "greenvilleMarketView";

    function Qt(VV) {
      return VV.map((VV => {
        let [XV, PV, tV, pV, fV, IV] = VV;
        return {
          key: `${XV}|${PV}|${tV}|${pV}|${fV}`,
          icon: XV,
          target: [PV, tV, pV],
          item: fV,
          label: IV
        }
      }))
    }
    class ot {
      constructor(VV) {
        this.mZ = VV, this.view = null
      }
      getView() {
        return this.view
      }
      Oc(VV) {
        const XV = performance.now();
        switch (VV[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketIdle":
            this.view = {
              job: null,
              waypoints: Qt(VV[1])
            };
            break;
          case "marketPick":
          case "marketStock": {
            const [PV, tV, pV, fV] = VV;
            this.view = {
              job: {
                kind: PV,
                goods: tV,
                tipEndsAt: fV > 0 ? XV + fV : 0
              },
              waypoints: Qt(pV)
            };
            break
          }
          case "marketDeliver": {
            const [PV, tV, pV, fV, IV, SV] = VV;
            this.view = {
              job: {
                kind: PV,
                parcelsLeft: tV,
                delivered: pV,
                gold: fV,
                endsAt: XV + SV
              },
              waypoints: Qt(IV)
            };
            break
          }
        }
        this.mZ(this.view)
      }
    }
    var ht = PV(39555);
    const qt = [{
      transform: "scale(1)",
      filter: "brightness(1)"
    }, {
      transform: "scale(1.35)",
      filter: "brightness(1.4)",
      offset: .3
    }, {
      transform: "scale(1)",
      filter: "brightness(1)"
    }];

    function Gt(VV) {
      var XV;
      let {
        controller: PV
      } = VV;
      (0, eV.j)(Bt, null);
      const tV = null === (XV = PV.getView()) || void 0 === XV ? void 0 : XV.job;
      return "marketDeliver" !== (null === tV || void 0 === tV ? void 0 : tV.kind) ? null : (0, YV.jsx)(Jt, {
        endsAt: tV.endsAt,
        delivered: tV.delivered
      })
    }

    function Jt(VV) {
      let {
        endsAt: XV,
        delivered: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)(), fV = Math.max(0, Math.ceil((0, ht.e)(XV))), IV = (0, pV.useRef)(null), SV = (0, pV.useRef)(null), gV = (0, pV.useRef)({
        endsAt: XV,
        delivered: PV
      }), [jV, cV] = (0, pV.useState)(null);
      (0, pV.useLayoutEffect)((() => {
        const VV = PV > gV.current.delivered ? Math.round((XV - gV.current.endsAt) / 1e3) : 0;
        var tV;
        (gV.current = {
          endsAt: XV,
          delivered: PV
        }, VV <= 0) || (cV((XV => {
          var PV;
          return {
            seconds: VV,
            token: (null !== (PV = null === XV || void 0 === XV ? void 0 : XV.token) && void 0 !== PV ? PV : 0) + 1
          }
        })), (0, ZV.b)() || (null === (tV = SV.current) || void 0 === tV || tV.cancel(), SV.current = IV.current.animate(qt, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [XV, PV]), (0, pV.useEffect)((() => () => {
        var VV;
        null === (VV = SV.current) || void 0 === VV || VV.cancel()
      }), []);
      const bV = Math.floor(fV / 60);
      return (0, YV.jsxs)("div", {
        className: LV()("GreenvilleMarketCountdown", {
          Urgent: fV < 10
        }),
        role: "timer",
        children: [(0, YV.jsxs)("div", {
          ref: IV,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [bV, ":", String(fV % 60).padStart(2, "0")]
        }), null !== jV && (0, YV.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            cV(null)
          },
          children: tV("greenvilleGame:marketCountdownAdded", {
            seconds: jV.seconds
          })
        }, jV.token)]
      })
    }

    function Nt(VV) {
      var XV;
      let {
        controller: PV
      } = VV;
      (0, eV.j)(Bt, null);
      const tV = null === (XV = PV.getView()) || void 0 === XV ? void 0 : XV.job;
      return tV ? (0, YV.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === tV.kind && (0, YV.jsx)(At, {
          shift: tV
        }), "marketDeliver" !== tV.kind && (0, YV.jsx)(Rt, {
          task: tV
        })]
      }) : null
    }

    function Rt(VV) {
      let {
        task: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)(), tV = "marketPick" === XV.kind && XV.goods.every((VV => {
        let [, XV] = VV;
        return 0 === XV
      }));
      return (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: PV("marketPick" === XV.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, YV.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: XV.goods.map((VV => {
            let [XV, tV, pV] = VV;
            return (0, YV.jsxs)("li", {
              className: LV()("GreenvilleTrackerRow", {
                Done: 0 === tV
              }),
              children: [(0, YV.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, YV.jsx)(wV.e, {
                  itemName: XV,
                  amount: 0
                })
              }), (0, YV.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Vt.f)(PV, XV)
              }), (0, YV.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [pV - tV, "/", pV]
              })]
            }, XV)
          }))
        }), tV && (0, YV.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: PV("greenvilleGame:marketPanelReturn")
        }), !tV && 0 !== XV.tipEndsAt && (0, YV.jsx)(Mt, {
          endsAt: XV.tipEndsAt
        })]
      })
    }

    function Mt(VV) {
      let {
        endsAt: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)(), tV = Math.ceil((0, ht.e)(XV));
      return tV <= 0 ? null : (0, YV.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: PV("greenvilleGame:marketPanelTip", {
          seconds: tV
        })
      })
    }

    function At(VV) {
      let {
        shift: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)();
      return (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: PV("greenvilleGame:marketPanelDeliveries")
        }), (0, YV.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, YV.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, YV.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: PV("greenvilleGame:marketPanelParcels")
            }), (0, YV.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: XV.parcelsLeft
            })]
          }), (0, YV.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, YV.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: PV("greenvilleGame:marketPanelDelivered")
            }), (0, YV.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: XV.delivered
            })]
          }), (0, YV.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, YV.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: PV("greenvilleGame:marketPanelEarned")
            }), (0, YV.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, YV.jsx)(wV.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, YV.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, MV.c)(XV.gold)
            })]
          })]
        }), 0 === XV.parcelsLeft && (0, YV.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: PV("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    const yt = {
      marketNpc: "comment-dots",
      marketShelf: "cart-shopping",
      marketHouse: "house",
      marketDepot: "truck"
    };

    function xt(VV) {
      var XV;
      let {
        market: PV,
        markers: tV
      } = VV;
      (0, eV.j)(Bt, null);
      const pV = null === (XV = PV.getView()) || void 0 === XV ? void 0 : XV.waypoints;
      return null !== pV && void 0 !== pV && pV.length ? (0, YV.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: pV.map((VV => (0, YV.jsx)(Ht, {
          waypoint: VV,
          bind: tV.waypoints.bindMarker(VV.key)
        }, VV.key)))
      }) : null
    }

    function Ht(VV) {
      let {
        waypoint: {
          icon: XV,
          item: PV,
          label: tV
        },
        bind: pV
      } = VV;
      return (0, YV.jsxs)(mt, {
        bind: pV,
        house: "marketHouse" === XV,
        label: tV,
        children: [null !== PV && (0, YV.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, YV.jsx)(wV.e, {
            itemName: PV,
            amount: 0
          })
        }), null === PV && (0, YV.jsx)(LX.e, {
          name: yt[XV]
        })]
      })
    }

    function mt(VV) {
      let {
        bind: XV,
        house: PV,
        label: tV,
        extra: pV,
        children: fV
      } = VV;
      return (0, YV.jsxs)("div", {
        ref: XV,
        className: LV()("GreenvilleMarketWaypoint", {
          House: PV
        }),
        children: [PV && (0, YV.jsx)(Vp, {}), (0, YV.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: fV
        }), pV, (0, YV.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== tV && (0, YV.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: tV
          }), (0, YV.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Vp() {
      const VV = (0, pV.useRef)(null);
      return (0, uP.e)(VV), (0, YV.jsx)("span", {
        ref: VV,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Xp = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class Pp {
      constructor(VV) {
        this.market = VV, this.waypoints = new jV.d(Xp, "greenvilleGame:marketDistance")
      }
      frame(VV, XV) {
        this.waypoints.setRender(VV);
        const PV = this.market.getView();
        if (PV && this.waypoints.hasMarkers())
          for (const {
              key: tV,
              target: pV
            }
            of PV.waypoints) this.waypoints.update(tV, pV[0], pV[1] + 1, pV[2], XV)
      }
    }
    const tp = "greenvilleMapView",
      pp = {
        open: !1
      };
    class fp extends ZX {
      constructor(VV, XV, PV) {
        super(pp, VV, XV), this.nav = PV, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(VV) {
        super.set(VV), this.nav.setFullMapOpen(VV.open)
      }
    }
    var Ip = PV(41632),
      Sp = PV(41617);
    const gp = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function jp(VV, XV) {
      return XV.map(((XV, PV) => {
        const tV = XV.lastIndexOf(" "),
          pV = XV.slice(tV + 1);
        let fV = gp[pV];
        return void 0 === fV && (console.warn(`Greenville street "${XV}" has no suffix abbreviation`), fV = pV), {
          axis: VV,
          line: PV,
          name: XV,
          shortName: XV.slice(0, tV),
          suffix: fV
        }
      }))
    }
    const Zp = {
        eastWest: jp("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: jp("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      cp = {
        kind: "outside"
      };

    function bp(VV, XV, PV) {
      return 100 * (VV + 1) + XV + (PV ? 1 : 0)
    }

    function kp(VV, XV, PV, tV) {
      return {
        x0: ct + VV,
        z0: ct + XV,
        x1: ct + VV + PV - 1,
        z1: ct + XV + tV - 1
      }
    }
    let Lp = null;

    function Tp(VV, XV, PV, tV) {
      if (tV && "outside" !== tV.kind) {
        const {
          box: PV
        } = tV;
        if (!Tt(PV, VV, XV) && Tt({
            x0: PV.x0 - 2,
            z0: PV.z0 - 2,
            x1: PV.x1 + 2,
            z1: PV.z1 + 2
          }, VV, XV)) return tV
      }
      return function(VV, XV, PV) {
        const {
          eastWest: tV,
          northSouth: pV
        } = Zp;
        switch (VV.kind) {
          case "outside":
            return cp;
          case "street": {
            const XV = VV.segment * kt + bt,
              PV = VV.line * kt;
            return {
              kind: "street",
              box: "eastWest" === VV.axis ? kp(XV, PV, kt - bt, bt) : kp(PV, XV, bt, kt - bt),
              street: Zp[VV.axis][VV.line],
              block: 100 * (VV.segment + 1)
            }
          }
          case "junction": {
            const fV = kp(VV.column * kt, VV.row * kt, bt, bt),
              IV = [tV[VV.row], pV[VV.column]],
              SV = "street" === (null === PV || void 0 === PV ? void 0 : PV.kind) ? PV.street : "junction" === (null === PV || void 0 === PV ? void 0 : PV.kind) ? PV.along : null,
              gV = SV && IV.includes(SV) ? SV : Math.abs(Math.sin(XV)) > Math.abs(Math.cos(XV)) ? IV[0] : IV[1];
            return {
              kind: "junction",
              box: fV,
              along: gV,
              cross: gV === IV[0] ? IV[1] : IV[0]
            }
          }
          case "plot": {
            const XV = VV.column * kt + bt + VV.dx * bt,
              PV = VV.row * kt + bt + VV.dz * bt,
              pV = 0 === VV.dz;
            return {
              kind: "plot",
              box: kp(XV, PV, bt, bt),
              plotId: (fV = (ct + XV) / bt, IV = (ct + PV) / bt, Lp || (Lp = new Map(st().map(((VV, XV) => {
                let {
                  chunk: PV
                } = VV;
                return [`${PV[0]},${PV[2]}`, XV + 1]
              })))), Lp.get(`${fV},${IV}`)),
              number: bp(VV.column, 0 === VV.dx ? 30 : 70, pV),
              street: tV[pV ? VV.row : VV.row + 1],
              neighbourhood: VV.neighbourhood
            }
          }
          case "tile": {
            const {
              column: XV,
              row: PV,
              district: pV
            } = VV;
            return {
              kind: "tile",
              box: kp(XV * kt + bt, PV * kt + bt, kt - bt, kt - bt),
              district: pV,
              number: bp(XV, 50, !0),
              street: tV[PV]
            }
          }
        }
        var fV, IV
      }(function(VV, XV) {
        const PV = VV - ct,
          tV = XV - ct;
        if (PV < 0 || tV < 0 || PV >= Lt || tV >= Lt) return {
          kind: "outside"
        };
        const pV = Math.floor(PV / kt),
          fV = Math.floor(tV / kt),
          IV = PV - pV * kt - bt,
          SV = tV - fV * kt - bt;
        if (IV < 0 && SV < 0) return {
          kind: "junction",
          column: pV,
          row: fV
        };
        if (SV < 0) return {
          kind: "street",
          axis: "eastWest",
          line: fV,
          segment: pV
        };
        if (IV < 0) return {
          kind: "street",
          axis: "northSouth",
          line: pV,
          segment: fV
        };
        const gV = wt[fV][pV];
        return "residential" === gV.kind ? {
          kind: "plot",
          column: pV,
          row: fV,
          dx: Math.floor(IV / bt),
          dz: Math.floor(SV / bt),
          neighbourhood: gV.name
        } : {
          kind: "tile",
          column: pV,
          row: fV,
          district: gV.district
        }
      }(VV, XV), PV, tV)
    }

    function wp(VV) {
      switch (VV.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${VV.along.name}|${VV.cross.name}`;
        case "plot":
        case "tile":
          return `${VV.kind}|${VV.number}|${VV.street.name}`;
        case "street":
          return `street|${VV.block}|${VV.street.name}`
      }
    }
    const np = gt.e.wc,
      ep = {
        origin: ct,
        size: Lt,
        LX: -2 * np,
        TX: 4 * np
      },
      sp = new Set(["quarry", "industry"]);
    const Yp = {
        origin: 1562 * np,
        size: 13 * np,
        LX: 0,
        TX: 5 * np
      },
      Up = PV.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Cp = PV(41524),
      lp = PV(41625),
      Ep = PV(42534),
      Op = PV(42532),
      Fp = PV(278);
    const Kp = gt.e.wc;
    class rp {
      constructor(VV, XV, PV) {
        this.api = VV, this.map = XV, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Kp, Kp), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.KL = !1, this.ids = new Uint16Array(Kp * Kp), this.tops = new Int32Array(Kp * Kp), this.edgeIds = new Uint16Array(Kp), this.edgeTops = new Int32Array(Kp), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = VV => {
          this.cancelIdle = null;
          let XV = !1;
          const PV = performance.now();
          let tV = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const pV of this.order) {
              if (!this.readVersions(pV)) continue;
              const fV = !VV.didTimeout && VV.timeRemaining() < 2;
              if (!tV && (fV || performance.now() - PV > 6)) {
                XV = !0;
                break
              }
              tV = !1, this.versions.set(this.current, pV * this.layers), this.paint(pV % this.columns, Math.floor(pV / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(XV ? 0 : 500)
        };
        const {
          origin: tV,
          size: pV,
          LX: fV,
          TX: IV
        } = XV.area;
        this.columns = pV / Kp, this.lowestLayer = fV / Kp, this.layers = (IV - fV) / Kp, this.plots = new Set(PV.map((VV => {
          let {
            chunkX: XV,
            chunkZ: PV
          } = VV;
          return PV * this.columns + XV
        }))), this.heights = new Int32Array(pV * pV).fill(Ep.d), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = pV, this.canvas.height = pV, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== PV.length ? (this.focusOn(tV + pV / 2, tV + pV / 2), Promise.all([(0, Op.d)(), this.drawBakedMap()]).then((VV => {
          let [XV] = VV;
          this.colours = {
            lookup: XV,
            drawn: XV.getDrawnIds()
          }
        }), (VV => {
          console.error("Greenville map: block colours failed to load", VV)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(VV) {
        this.host = VV, null === VV || void 0 === VV || VV.replaceChildren(this.canvas)
      }
      focusOn(VV, XV) {
        const {
          columns: PV
        } = this, {
          origin: tV
        } = this.map.area, pV = Math.min(PV - 1, Math.max(0, Math.floor((VV - tV) / Kp))), fV = Math.min(PV - 1, Math.max(0, Math.floor((XV - tV) / Kp)));
        pV === this.focus.column && fV === this.focus.row || (this.focus = {
          column: pV,
          row: fV
        }, this.order = [...this.plots].sort(((VV, XV) => Math.hypot(VV % PV - pV, Math.floor(VV / PV) - fV) - Math.hypot(XV % PV - pV, Math.floor(XV / PV) - fV))))
      }
      forget(VV, XV) {
        const PV = XV * this.columns + VV;
        this.stale[PV] = 1, this.versions.fill(NaN, PV * this.layers, (PV + 1) * this.layers)
      }
      dispose() {
        var VV, XV;
        null !== this.timer && clearTimeout(this.timer), null === (VV = this.cancelIdle) || void 0 === VV || VV.call(this), this.host = null, this.KL = !0, null === (XV = this.baked) || void 0 === XV || XV.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const VV = await fetch(this.map.imageUrl);
          if (!VV.ok) throw new Error(`HTTP ${VV.status}`);
          const XV = await createImageBitmap(await VV.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.KL) return void XV.close();
          this.baked = XV, this.context.drawImage(XV, 0, 0)
        } catch (VV) {
          console.error("Greenville map: the baked map failed to load", VV)
        }
      }
      schedule(VV) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Fp.c)(this.pass, {
            timeoutMs: 1e3
          })
        }), VV)
      }
      readVersions(VV) {
        const {
          origin: XV
        } = this.map.area, PV = XV / Kp + VV % this.columns, tV = XV / Kp + Math.floor(VV / this.columns);
        let pV = !1;
        for (let IV = 0; IV < this.layers; IV++) {
          var fV;
          const XV = null !== (fV = this.api.getChunkVersion(PV, this.lowestLayer + IV, tV)) && void 0 !== fV ? fV : 0;
          this.current[IV] = XV, pV ||= XV !== this.versions[VV * this.layers + IV]
        }
        return pV
      }
      repaintIfPainted(VV, XV) {
        const PV = XV * this.columns + VV;
        VV < this.columns && XV < this.columns && 1 === this.painted[PV] && this.versions.fill(NaN, PV * this.layers, (PV + 1) * this.layers)
      }
      storeHeights(VV, XV) {
        const {
          size: PV
        } = this.map.area;
        let tV = !1,
          pV = !1;
        for (let fV = 0; fV < this.ids.length; fV++) {
          const IV = fV % Kp,
            SV = Math.floor(fV / Kp),
            gV = (XV * Kp + SV) * PV + VV * Kp + IV,
            jV = 0 === this.ids[fV] ? Ep.d : this.tops[fV];
          this.heights[gV] !== jV && (tV ||= IV === Kp - 1, pV ||= SV === Kp - 1, this.heights[gV] = jV)
        }
        tV && this.repaintIfPainted(VV + 1, XV), pV && this.repaintIfPainted(VV, XV + 1)
      }
      readEdgeHeights(VV, XV, PV, tV, pV) {
        const {
          origin: fV,
          size: IV,
          LX: SV,
          TX: gV
        } = this.map.area;
        this.api.readColumnTops(VV, XV, PV, tV, SV, gV, pV, this.edgeIds, this.edgeTops);
        const jV = PV - VV;
        for (let ZV = 0; ZV < Kp; ZV++) {
          const PV = (XV - fV + Math.floor(ZV / jV)) * IV + VV - fV + ZV % jV;
          this.heights[PV] = 0 === this.edgeIds[ZV] ? Ep.d : this.edgeTops[ZV]
        }
      }
      paint(VV, XV, PV, tV) {
        const {
          origin: pV,
          size: fV,
          LX: IV,
          TX: SV
        } = this.map.area, gV = XV * this.columns + VV, jV = 1 === this.stale[gV];
        this.stale[gV] = 0;
        const ZV = pV + VV * Kp,
          cV = pV + XV * Kp,
          bV = fV - (VV + 1) * Kp,
          {
            ids: kV,
            tops: LV,
            heights: TV
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(jV && (this.context.clearRect(bV, XV * Kp, Kp, Kp), this.baked && this.context.drawImage(this.baked, bV, XV * Kp, Kp, Kp, bV, XV * Kp, Kp, Kp), kV.fill(0), this.storeHeights(VV, XV)));
        this.painted[gV] = 1, this.api.readColumnTops(ZV, cV, ZV + Kp, cV + Kp, IV, SV, tV, kV, LV), this.storeHeights(VV, XV), this.plots.has(gV - 1) || this.readEdgeHeights(ZV - 1, cV, ZV, cV + Kp, tV), this.plots.has(gV - this.columns) || this.readEdgeHeights(ZV, cV - 1, ZV + Kp, cV, tV);
        const wV = this.image.data;
        for (let nV = 0; nV < Kp; nV++)
          for (let tV = 0; tV < Kp; tV++) {
            const pV = 4 * (nV * Kp + Kp - 1 - tV),
              IV = kV[nV * Kp + tV];
            if (0 === IV) {
              wV[pV + 3] = 0;
              continue
            }
            const SV = VV * Kp + tV,
              gV = XV * Kp + nV;
            PV.drawPixel(wV, pV, IV, LV[nV * Kp + tV], TV[(gV - 1) * fV + SV], TV[gV * fV + SV - 1])
          }
        this.context.putImageData(this.image, bV, XV * Kp)
      }
    }
    const Wp = 5 * Math.PI / 180,
      dp = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class ap {
      constructor(VV) {
        this.onTerrainHost = VV, this.terrainHost = null, this.uc = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...dp
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = VV => {
          this.terrainHost = VV, this.onTerrainHost()
        }, this.mountWorld = VV => {
          var XV;
          this.uc = VV, this.written = {
            ...dp
          }, null === (XV = this.worldResize) || void 0 === XV || XV.disconnect(), this.worldResize = null, VV && (this.worldResize = new ResizeObserver((VV => {
            let [XV] = VV;
            this.worldPx = {
              width: XV.contentRect.width,
              height: XV.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(VV))
        }, this.mountArrow = VV => {
          var XV;
          this.arrowTrack = VV, this.arrow = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".GreenvilleNavArrow")) && void 0 !== XV ? XV : null, this.written = {
            ...dp
          }
        }, this.mountGoal = VV => {
          this.goalTrack = VV, VV && (VV.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(VV) {
        this.goal = VV, this.goalTrack && (this.goalTrack.hidden = null === VV), this.written.left = NaN
      }
      write(VV, XV, PV, tV, pV, fV, IV) {
        const {
          uc: SV,
          arrowTrack: gV,
          arrow: jV,
          written: ZV
        } = this;
        if (!SV || !gV || !jV) return;
        const cV = Math.abs(Math.atan2(Math.sin(PV - ZV.heading), Math.cos(PV - ZV.heading))),
          bV = fV !== ZV.scale,
          {
            width: kV,
            height: LV
          } = this.worldPx,
          TV = bV || !(Math.hypot((tV - ZV.left) * kV, (pV - ZV.top) * LV) < 1),
          wV = bV || !(Math.hypot(VV - ZV.u, XV - ZV.v) * Math.min(kV, LV) * fV < 1);
        TV && (this.written.left = tV, this.written.top = pV, SV.style.transform = `translate(${100*tV}%, ${100*pV}%) scale(${fV})`, this.writeGoal(tV, pV, fV)), wV && (this.written.u = VV, this.written.v = XV, gV.style.transform = `translate(${100*VV}%, ${100*XV}%)`), (bV || cV >= Wp) && (jV.style.transform = `translate(-50%, -50%) scale(${1/fV}) rotate(${180+180*PV/Math.PI}deg)`, this.written.heading = PV), bV && (SV.style.setProperty("--greenville-map-unzoom", String(1 / fV)), SV.style.setProperty("--greenville-map-fade", String(IV)), this.written.scale = fV)
      }
      writeGoal(VV, XV, PV) {
        const {
          goal: tV,
          goalTrack: pV
        } = this;
        if (!tV || !pV) return;
        const fV = VV + tV[0] * PV - .5,
          IV = XV + tV[1] * PV - .5,
          SV = Math.min(1, .4 / Math.max(Math.abs(fV), Math.abs(IV)));
        pV.style.transform = `translate(${100*(.5+fV*SV)}%, ${100*(.5+IV*SV)}%)`
      }
    }
    const ip = "greenvilleNavAddress",
      zp = "greenvilleNavPlots",
      vp = "greenvilleNavMarkers",
      Dp = {
        kind: "outside"
      };
    class Bp {
      constructor(VV, XV, PV, tV) {
        this.map = VV, this.publishAddress = XV, this.publishPlots = PV, this.publishMarkers = tV, this.address = Dp, this.addressKey = wp(Dp), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = lp.d, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new ap(this.placeTerrain), this.fullMap = new ap(this.placeTerrain);
        const {
          origin: pV,
          size: fV
        } = VV.area;
        this.logLocalScale = Math.log(fV / 80), this.plots = {
          plots: (VV.city ? st() : []).map(((VV, XV) => {
            let {
              chunk: PV,
              facing: tV
            } = VV;
            return {
              plotId: XV + 1,
              chunkX: PV[0] - pV / gt.e.wc,
              chunkZ: PV[2] - pV / gt.e.wc,
              facing: tV,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(VV) {
        this.terrain = new rp(VV, this.map, this.plots.plots)
      }
      dispose() {
        this.terrain.dispose()
      }
      getAddress() {
        return this.address
      }
      isInSewers() {
        return this.inSewers
      }
      isMapShown() {
        return !this.map.city || "outside" !== this.address.kind
      }
      getPlots() {
        return this.plots
      }
      getMarkers() {
        return this.markers
      }
      getHomeGate() {
        return this.homeGate
      }
      setGoal(VV) {
        const {
          origin: XV,
          size: PV
        } = this.map.area;
        this.minimap.setGoal(VV && [(XV + PV - VV.x) / PV, (VV.z - XV) / PV])
      }
      Oc(VV) {
        const XV = [...this.plots.plots];
        for (const [fV, IV, SV] of "plotsAll" === VV[0] ? VV[1] : [VV[1]]) {
          const VV = XV[fV - 1];
          var PV;
          if (VV.state === IV && VV.mine === SV || (XV[fV - 1] = {
              ...VV,
              state: IV,
              mine: SV
            }), VV.state !== IV) null === (PV = this.terrain) || void 0 === PV || PV.forget(VV.chunkX, VV.chunkZ)
        }
        this.plots = {
          plots: XV,
          animate: "plotsOne" === VV[0]
        };
        const tV = XV.find((VV => VV.mine)),
          pV = this.map.area.origin / gt.e.wc;
        this.homeGate = tV ? function(VV, XV, PV) {
          const tV = VV[0] * Zt,
            pV = VV[2] * Zt,
            fV = Zt / 2 + .5;
          return "north" === XV ? [tV + fV, pV - PV] : [tV + Zt - fV, pV + Zt + PV]
        }([tV.chunkX + pV, 0, tV.chunkZ + pV], tV.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(VV) {
        this.markers = VV.map((VV => {
          const [XV, PV] = [this.toMapUnits(VV[2]), this.toMapUnits(VV[3])];
          return "mapPlace" === VV[0] ? {
            kind: "place",
            place: VV[1],
            x: XV,
            z: PV
          } : {
            kind: "npc",
            face: null === VV[1] ? "npc" : `npc_${VV[1]}`,
            x: XV,
            z: PV
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(VV) {
        VV !== this.fullMapOpen && (this.fullMapOpen = VV, this.fullMapZoom = lp.d, this.placeTerrain())
      }
      setFullMapZoom(VV) {
        this.fullMapZoom = VV
      }
      frame(VV, XV, PV) {
        if (!XV) return;
        const tV = Math.floor(XV[0]),
          pV = Math.floor(XV[1]),
          fV = Math.floor(XV[2]),
          {
            origin: IV,
            size: SV
          } = this.map.area;
        if (tV !== this.block.x || pV !== this.block.y || fV !== this.block.z) {
          tV === this.block.x && fV === this.block.z || (this.terrain.focusOn(tV, fV), this.address = Tp(tV, fV, VV.cameraHeading, this.address)), this.block = {
            x: tV,
            y: pV,
            z: fV
          };
          const XV = this.map.city && (gV = this.address, jV = pV, ZV = this.inSewers, !(jV >= (ZV ? -1 : -3)) && ("street" === gV.kind || "junction" === gV.kind || "tile" === gV.kind && !sp.has(gV.district))),
            PV = wp(this.address);
          PV === this.addressKey && XV === this.inSewers || (this.addressKey = PV, this.inSewers = XV, this.publishAddress(this.address))
        }
        var gV, jV, ZV;
        const cV = performance.now(),
          bV = function(VV, XV, PV, tV) {
            return !VV || tV || "tile" === XV.kind && "quarry" === XV.district ? 1 : PV || "plot" !== XV.kind && "tile" !== XV.kind ? 0 : 1
          }(this.map.city, this.address, PV, this.inSewers);
        if (this.zoom !== bV) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const VV = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(cV - this.lastFrameMs) / 150);
          this.zoom += (bV - this.zoom) * (Number.isNaN(VV) ? 1 : VV), Math.abs(bV - this.zoom) < .002 && (this.zoom = bV)
        }
        this.lastFrameMs = cV;
        const kV = (IV + SV - XV[0]) / SV,
          LV = (XV[2] - IV) / SV,
          TV = VV.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: VV,
            x: XV,
            y: PV
          } = this.fullMapZoom;
          this.fullMap.write(kV, LV, TV, XV, PV, VV, 0)
        } else if (this.isMapShown()) {
          const VV = Math.exp(this.zoom * this.logLocalScale),
            XV = kV + (.5 - kV) * this.zoom - kV * VV,
            PV = LV + (.5 - LV) * this.zoom - LV * VV;
          this.minimap.write(kV, LV, TV, XV, PV, VV, this.zoom)
        }
      }
      toMapUnits(VV) {
        return (VV - this.map.area.origin) / gt.e.wc
      }
    }
    const Qp = Lt / gt.e.wc,
      op = `matrix(-1 0 0 1 ${Qp} 0)`,
      hp = .08,
      qp = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      Gp = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Jp = {
        quarry: Yt.mining,
        industry: Yt.demolition,
        market: Yt.market,
        lumberMill: Yt.woodcutting,
        farm: Yt.farming,
        dealership: "Light Blue Car"
      },
      Np = {
        drillBay: Yt.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Yt.demolition,
        farmField: Yt.farming,
        woods: Yt.woodcutting
      },
      Rp = wt.flatMap(((VV, XV) => VV.map(((VV, PV) => ({
        tile: VV,
        x: 1 + 3 * PV,
        z: 1 + 3 * XV
      }))))),
      Mp = Rp.flatMap((VV => {
        let {
          tile: XV,
          x: PV,
          z: tV
        } = VV;
        return "residential" === XV.kind ? [] : [{
          tile: XV,
          x: PV,
          z: tV
        }]
      })),
      Ap = Rp.flatMap((VV => {
        let {
          tile: XV,
          x: PV,
          z: tV
        } = VV;
        return "residential" === XV.kind ? [{
          name: XV.name,
          x: PV,
          z: tV
        }] : []
      })),
      yp = [...Zp.eastWest, ...Zp.northSouth],
      xp = {
        "--greenville-sewers-fog": 32 / (2 * Lt) * 100 + "%"
      },
      Hp = {
        "--greenville-map-tile": 2 / Qp * 100 + "cqw"
      };

    function mp(VV, XV) {
      return {
        left: (Qp - VV) / Qp * 100 + "%",
        top: XV / Qp * 100 + "%"
      }
    }

    function Vf(VV) {
      let {
        axis: XV,
        line: PV
      } = VV;
      const tV = .3,
        pV = 3 * PV + tV,
        fV = Qp - .6;
      return "eastWest" === XV ? {
        x: tV,
        y: pV,
        width: fV,
        height: .4
      } : {
        x: pV,
        y: tV,
        width: .4,
        height: fV
      }
    }

    function Xf(VV) {
      let {
        controller: XV,
        full: PV = !1
      } = VV;
      const tV = PV ? XV.fullMap : XV.minimap;
      (0, eV.j)(zp, null), (0, eV.j)(ip, null);
      const pV = XV.isInSewers(),
        {
          plots: fV,
          animate: IV
        } = XV.getPlots(),
        {
          city: SV
        } = XV.map;
      return (0, YV.jsxs)("div", {
        className: LV()("GreenvilleNavMap", {
          Full: PV,
          Sewers: pV
        }),
        style: PV ? Hp : void 0,
        children: [(0, YV.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: tV.mountWorld,
          children: (0, YV.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [SV && (0, YV.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Qp} ${Qp}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, YV.jsxs)("g", {
                transform: op,
                children: [(0, YV.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Qp,
                  height: Qp
                }), yp.map((VV => (0, YV.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Vf(VV)
                }, VV.name))), Mp.map((VV => {
                  let {
                    tile: XV,
                    x: PV,
                    z: tV
                  } = VV;
                  return (0, YV.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": XV.district,
                    x: PV,
                    y: tV,
                    width: 2,
                    height: 2
                  }, XV.district)
                })), fV.map((VV => (0, YV.jsx)(pf, {
                  plot: VV,
                  animate: IV
                }, VV.plotId)))]
              })
            }), (0, YV.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: tV.mountTerrain
            }), SV && (0, YV.jsxs)(YV.Fragment, {
              children: [(0, YV.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Qp} ${Qp}`,
                preserveAspectRatio: "none",
                children: (0, YV.jsx)("g", {
                  transform: op,
                  children: fV.map((VV => (0, YV.jsx)("rect", {
                    className: LV()("GreenvilleNavLot", {
                      Vacant: "vacant" === VV.state,
                      Loading: "loading" === VV.state,
                      Mine: VV.mine
                    }),
                    x: VV.chunkX + hp,
                    y: VV.chunkZ + hp,
                    width: .84,
                    height: .84
                  }, VV.plotId)))
                })
              }), pV && (0, YV.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Up,
                alt: "",
                draggable: !1
              }), Mp.map((VV => {
                let {
                  tile: XV,
                  x: PV,
                  z: tV
                } = VV;
                const pV = Jp[XV.district];
                return pV && (0, YV.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: mp(PV + 1, tV + 1),
                  children: (0, YV.jsx)(wV.e, {
                    itemName: pV,
                    amount: 0
                  })
                }, XV.district)
              })), PV && (0, YV.jsx)(Pf, {}), (0, YV.jsx)(tf, {
                controller: XV
              })]
            }), (0, YV.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: tV.mountArrow,
              children: [pV && (0, YV.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: xp
              }), (0, YV.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, YV.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, YV.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), fV.map((VV => VV.mine && (0, YV.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: mp(VV.chunkX + .5, VV.chunkZ + ("north" === VV.facing ? 0 : 1)),
              children: (0, YV.jsx)(LX.e, {
                name: "house"
              })
            }, VV.plotId)))]
          })
        }), !PV && (0, YV.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: XV.minimap.mountGoal,
          children: (0, YV.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, YV.jsx)(LX.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Pf() {
      return (0, YV.jsxs)(YV.Fragment, {
        children: [Mp.map((VV => {
          let {
            tile: XV,
            x: PV,
            z: tV
          } = VV;
          return (0, YV.jsx)("span", {
            className: LV()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: XV.district in Jp
            }),
            style: mp(PV + 1, tV + 1),
            children: nt[XV.district]
          }, XV.district)
        })), Ap.map((VV => {
          let {
            name: XV,
            x: PV,
            z: tV
          } = VV;
          return (0, YV.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: mp(PV + 1, tV + 1),
            children: XV
          }, XV)
        }))]
      })
    }

    function tf(VV) {
      let {
        controller: XV
      } = VV;
      return (0, eV.j)(vp, null), (0, YV.jsx)(YV.Fragment, {
        children: XV.getMarkers().map(((VV, XV) => (0, YV.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: mp(VV.x, VV.z),
          children: ["npc" === VV.kind && (0, YV.jsx)(Cp.d, {
            icon: VV.face
          }), "place" === VV.kind && (0, YV.jsx)(wV.e, {
            itemName: Np[VV.place],
            amount: 0
          })]
        }, XV)))
      })
    }
    const pf = (0, pV.memo)((function(VV) {
      let {
        plot: XV,
        animate: PV
      } = VV;
      const tV = (0, pV.useRef)(null),
        fV = (0, pV.useRef)(XV.state),
        IV = (0, pV.useRef)(null);
      return (0, pV.useLayoutEffect)((() => {
        var VV;
        const pV = fV.current;
        fV.current = XV.state, pV !== XV.state && (null === (VV = IV.current) || void 0 === VV || VV.cancel(), PV && !(0, ZV.b)() && ("built" === XV.state ? IV.current = tV.current.animate(qp, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === XV.state && (IV.current = tV.current.animate(Gp, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [XV.state]), (0, pV.useEffect)((() => () => {
        var VV;
        null === (VV = IV.current) || void 0 === VV || VV.cancel()
      }), []), (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: XV.chunkX + hp,
          y: XV.chunkZ + hp,
          width: .84,
          height: .84
        }), (0, YV.jsx)("rect", {
          ref: tV,
          className: LV()("GreenvilleNavPlotRoof", {
            Loading: "loading" === XV.state,
            Built: "built" === XV.state,
            Mine: XV.mine
          }),
          x: XV.chunkX + hp,
          y: XV.chunkZ + hp,
          width: .84,
          height: .84
        })]
      })
    }));

    function ff(VV) {
      let {
        controller: XV,
        nav: PV
      } = VV;
      const tV = (0, eV.j)(tp, XV.getView()),
        {
          t: fV
        } = (0, KV.F)(),
        IV = (0, pV.useRef)(null);
      return (0, YV.jsx)(CX, {
        open: tV.open,
        onDismiss: XV.dismiss,
        title: fV("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, YV.jsxs)("div", {
          ref: IV,
          className: "GreenvilleMapFrame",
          children: [(0, YV.jsx)(Xf, {
            controller: PV,
            full: !0
          }), (0, YV.jsx)(If, {
            frame: IV,
            nav: PV
          })]
        })
      })
    }

    function If(VV) {
      let {
        frame: XV,
        nav: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)(), fV = (0, Sp.e)(XV, !0, "", 1);
      return (0, pV.useEffect)((() => {
        PV.setFullMapZoom(fV.view)
      }), [PV, fV.view]), (0, YV.jsx)(Ip.c, {
        zoom: fV,
        zoomInLabel: tV("greenvilleGame:mapZoomIn"),
        zoomOutLabel: tV("greenvilleGame:mapZoomOut")
      })
    }
    var Sf = PV(1759);

    function gf(VV) {
      let {
        controller: XV,
        onOpen: PV
      } = VV;
      const [tV, fV] = (0, pV.useState)((() => XV.isMapShown()));
      (0, eV.f)(ip, (() => {
        fV(XV.isMapShown())
      }));
      const IV = (0, nV.c)(),
        {
          isTouchScreen: SV
        } = (0, OV.k)(["isTouchScreen"]),
        {
          t: gV
        } = (0, KV.F)(),
        [jV, ZV] = (0, pV.useState)(null);
      return function(VV) {
        (0, pV.useLayoutEffect)((() => {
          if (!VV) return;
          const XV = VV.closest(".GreenvilleHudColumnStack"),
            PV = new ResizeObserver((() => {
              VV.offsetWidth > 0 && XV.style.setProperty("--greenville-map-width", `${VV.offsetWidth}px`)
            }));
          return PV.observe(VV), () => {
            PV.disconnect()
          }
        }), [VV])
      }(jV), (0, YV.jsx)("div", {
        className: LV()("GreenvilleNavRoom", {
          Hidden: IV || !tV
        }),
        children: (0, YV.jsxs)("button", {
          ref: ZV,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": gV("greenvilleGame:map"),
          ...(0, Sf.f)(PV, "pointerup"),
          onMouseDown: VV => {
            VV.preventDefault()
          },
          children: [(0, YV.jsx)(Xf, {
            controller: XV
          }), (0, YV.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [SV && (0, YV.jsx)(LX.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !SV && (0, YV.jsx)(FV.d, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const jf = PV.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      Zf = PV.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      bf = {
        area: ep,
        imageUrl: jf,
        city: !0
      },
      kf = {
        area: Yp,
        imageUrl: Zf,
        city: !1
      };

    function Lf(VV) {
      return VV >= 75 ? "face-smile" : VV >= 50 ? "face-diagonal-mouth" : VV >= 25 ? "face-worried" : "face-dizzy"
    }

    function Tf(VV) {
      const XV = Math.round(VV);
      return `${XV>0?"+":""}${XV}%`
    }

    function wf(VV) {
      let {
        controller: XV
      } = VV;
      (0, eV.j)(tt, null);
      const PV = XV.getMood();
      return PV ? (0, YV.jsx)(TV.g, {
        placement: "statBars",
        children: (0, YV.jsx)(nf, {
          mood: PV
        })
      }) : null
    }

    function nf(VV) {
      let {
        mood: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)(), tV = function(VV) {
        const [, XV] = (0, pV.useState)(0);
        return (0, pV.useEffect)((() => {
          const PV = VV - performance.now();
          if (PV <= 0) return;
          const tV = window.setTimeout((() => {
            XV((VV => VV + 1))
          }), PV);
          return () => {
            window.clearTimeout(tV)
          }
        }), [VV]), VV > performance.now()
      }(XV.restedEndsAt), {
        energy: fV,
        breakEvenEnergy: IV,
        luckPercent: SV
      } = XV, gV = null !== SV && void 0 !== SV ? SV : XV.earningsPercent;
      return (0, YV.jsxs)("div", {
        className: LV()("GreenvilleMoodChip", {
          Exhausted: fV < 25,
          Rested: tV,
          Tired: !tV && fV < IV && fV >= 25,
          Drained: !tV && fV < 25
        }),
        role: "img",
        "aria-label": PV("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(fV)
        }),
        children: [(0, YV.jsx)(LX.e, {
          name: Lf(fV),
          className: "GreenvilleMoodChipFace"
        }), tV && (0, YV.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: PV("greenvilleGame:moodRestedGlyph")
        }), (0, YV.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${IV}%`
          },
          children: [(0, YV.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, YV.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,fV))/100})`
              }
            })
          }), (0, YV.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === SV && (0, YV.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, YV.jsx)(wV.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, YV.jsxs)("span", {
          className: LV()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(gV) > 0,
            Negative: Math.round(gV) < 0
          }),
          children: [null !== SV && (0, YV.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: PV("greenvilleGame:luck")
          }), Tf(gV)]
        }), XV.adBoosted && (0, YV.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, YV.jsx)(LX.e, {
            name: "bolt"
          })
        })]
      })
    }

    function ef(VV) {
      let {
        controller: XV
      } = VV;
      (0, eV.j)(Pt, null);
      const PV = XV.getPlace();
      return "hudHome" !== (null === PV || void 0 === PV ? void 0 : PV.kind) || null === PV.runStartedAt ? null : (0, YV.jsx)(sf, {
        startedAt: PV.runStartedAt
      })
    }

    function sf(VV) {
      let {
        startedAt: XV
      } = VV;
      const PV = Math.max(0, Math.floor(-(0, ht.e)(XV)));
      return (0, YV.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, YV.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(PV / 60), ":", String(PV % 60).padStart(2, "0")]
        })
      })
    }
    const Yf = "greenvilleSmugglerView",
      Uf = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class Cf extends ZX {
      constructor(VV, XV, PV, tV) {
        super(Uf, VV, XV), this.onBought = tV, this.purchases = void 0, this.day = 0, this.select = VV => {
          this.set({
            ...this.getView(),
            selected: VV
          })
        }, this.buy = VV => {
          const XV = this.getView();
          XV.open && this.purchases.Yc() && !XV.soldOutSlots.includes(VV) && this.purchases.push([this.day, VV])
        }, this.purchases = new gX(((VV, XV) => {
          let [tV, pV] = VV;
          PV(tV, pV, XV)
        }), (() => {}))
      }
      Oc(VV) {
        if ("close" === VV[0]) return void this.close();
        const [, XV, PV, tV, pV, fV] = VV;
        null !== fV && this.purchases.takeAnswer(fV[0]);
        const IV = this.getView();
        if (null !== fV && !IV.open) return;
        this.day = XV;
        const [, SV, gV] = null !== fV && void 0 !== fV ? fV : [null, null, null], jV = PV.findIndex(((VV, XV) => !pV.includes(XV))), ZV = {
          open: !0,
          deals: PV,
          soldOutSlots: pV,
          selected: IV.open ? IV.selected : Math.max(0, jV),
          rotatesAtMs: Date.now() + tV,
          statusKey: null === SV ? gV : "greenvilleGame:smugglerBought",
          boughtSlot: SV
        };
        null === fV ? this.show(ZV) : this.set(ZV), null !== SV && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var lf = PV(41639);
    const Ef = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Of(VV) {
      let {
        deal: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)(), [tV, pV] = XV;
      return (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)(YX, {
          item: tV
        }), pV > 1 && ` ${PV("greenvilleGame:smugglerAmount",{amount:pV})}`]
      })
    }

    function Ff(VV, XV) {
      return VV.boughtSlot === XV ? "bought" : VV.soldOutSlots.includes(XV) ? "soldOut" : "forSale"
    }

    function Kf(VV) {
      let {
        state: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)();
      return (0, YV.jsxs)(YV.Fragment, {
        children: ["bought" === XV && (0, YV.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: PV("greenvilleGame:smugglerJustBought")
        }), "soldOut" === XV && (0, YV.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: PV("greenvilleGame:smugglerSoldOut")
        })]
      })
    }
    const rf = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Wf(VV) {
      let {
        view: XV,
        gold: PV,
        controller: tV
      } = VV;
      const {
        t: pV
      } = (0, KV.F)(), fV = XV.selected, IV = XV.deals[fV], [SV, , gV] = IV, jV = Ff(XV, fV), ZV = gV > PV;
      return (0, YV.jsxs)(FX, {
        icon: (0, YV.jsx)(UX, {
          item: SV
        }),
        name: (0, YV.jsx)(Of, {
          deal: IV
        }),
        badges: (0, YV.jsx)(Kf, {
          state: jV
        }),
        children: [(0, YV.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, YV.jsxs)("div", {
            children: [(0, YV.jsx)("dt", {
              children: pV("greenvilleGame:smugglerPrice")
            }), (0, YV.jsx)("dd", {
              children: (0, YV.jsx)(AX, {
                amount: gV,
                Zg: "forSale" === jV ? PV : void 0
              })
            })]
          })
        }), (0, YV.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === jV && ZV && (0, YV.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pV("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, YV.jsx)(TX.k, {
            disabled: "forSale" !== jV || ZV,
            onClick: () => {
              tV.buy(fV)
            },
            children: pV(rf[jV])
          })]
        })]
      })
    }

    function df(VV) {
      var XV;
      let {
        controller: PV
      } = VV;
      const tV = (0, eV.j)(Yf, PV.getView()),
        pV = mV(),
        {
          t: fV
        } = (0, KV.F)(),
        IV = (0, lf.d)(Ef, tV.rotatesAtMs, tV.open);
      return 0 === tV.deals.length ? null : (0, YV.jsxs)(CX, {
        open: tV.open,
        onDismiss: PV.dismiss,
        title: fV("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, YV.jsx)(xX, {
          children: (0, YV.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: IV
          })
        }),
        status: {
          speaker: fV("greenvilleGame:smugglerName"),
          line: fV(null !== (XV = tV.statusKey) && void 0 !== XV ? XV : "greenvilleGame:smugglerIntro")
        },
        children: [(0, YV.jsx)(EX, {
          roomy: !0,
          children: tV.deals.map(((VV, XV) => {
            const [fV, , IV] = VV, SV = Ff(tV, XV);
            return (0, YV.jsxs)(OX, {
              icon: (0, YV.jsx)(UX, {
                item: fV
              }),
              name: (0, YV.jsx)(Of, {
                deal: VV
              }),
              selected: XV === tV.selected,
              locked: "soldOut" === SV,
              className: LV()("GreenvilleSmugglerPocket", {
                Bought: "bought" === SV
              }),
              onSelect: () => {
                PV.select(XV)
              },
              children: [(0, YV.jsx)(Kf, {
                state: SV
              }), (0, YV.jsx)(AX, {
                amount: IV,
                Zg: "forSale" === SV ? pV : void 0,
                inTile: !0
              })]
            }, XV)
          }))
        }), (0, YV.jsx)(Wf, {
          view: tV,
          gold: pV,
          controller: PV
        })]
      })
    }
    const af = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      zf = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function uf(VV) {
      return VV ? `${VV.number}|${VV.street.name}` : ""
    }

    function vf(VV) {
      let {
        address: XV,
        large: PV,
        rootRef: tV
      } = VV;
      const fV = function(VV) {
          switch (VV.kind) {
            case "junction":
              return [{
                street: VV.along,
                number: null
              }, {
                street: VV.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: VV.street,
                number: VV.number
              }, null];
            case "street":
              return [{
                street: VV.street,
                number: VV.block
              }, null]
          }
        }(XV),
        IV = PV && "plot" === XV.kind ? XV.neighbourhood : null,
        SV = (0, pV.useRef)(null),
        gV = (0, pV.useRef)(null),
        jV = (0, pV.useRef)(fV),
        cV = (0, pV.useRef)({
          large: PV,
          top: 0,
          height: 0
        }),
        bV = (0, pV.useRef)([]),
        kV = (0, pV.useRef)(null);
      (0, pV.useLayoutEffect)((() => {
        const VV = jV.current;
        if (jV.current = fV, (0, ZV.b)()) return;
        const XV = [];
        if (uf(VV[0]) !== uf(fV[0]) && XV.push(SV.current.animate(af, {
            duration: 180,
            easing: "ease-out"
          })), fV[1] && !VV[1] && XV.push(gV.current.animate(zf, {
            duration: 220,
            easing: "ease-out"
          })), XV.length > 0) {
          for (const VV of bV.current) VV.cancel();
          bV.current = XV
        }
      }), [uf(fV[0]), uf(fV[1])]), (0, pV.useLayoutEffect)((() => {
        var VV;
        const XV = tV.current,
          pV = cV.current;
        cV.current = {
          large: PV,
          top: XV.offsetTop,
          height: XV.offsetHeight
        }, pV.large === PV || 0 === pV.height || 0 === XV.offsetHeight || (0, ZV.b)() || (null === (VV = kV.current) || void 0 === VV || VV.cancel(), kV.current = XV.animate([{
          transform: `translateY(${pV.top-XV.offsetTop}px) scale(${pV.height/XV.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [PV, IV, uf(fV[0]), uf(fV[1])]), (0, pV.useEffect)((() => {
        const VV = tV.current,
          XV = new ResizeObserver((() => {
            cV.current = {
              ...cV.current,
              top: VV.offsetTop,
              height: VV.offsetHeight
            }
          }));
        return XV.observe(VV.parentElement), () => {
          var VV;
          XV.disconnect();
          for (const XV of bV.current) XV.cancel();
          null === (VV = kV.current) || void 0 === VV || VV.cancel()
        }
      }), [tV]);
      const [TV, wV] = fV;
      return (0, YV.jsxs)("div", {
        ref: tV,
        className: LV()("GreenvilleNavSign", {
          Large: PV
        }),
        children: [(0, YV.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== IV && (0, YV.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: IV
          }), (0, YV.jsx)(Df, {
            blade: TV,
            textRef: SV
          })]
        }), wV && (0, YV.jsx)("div", {
          ref: gV,
          className: "GreenvilleNavBlade",
          children: (0, YV.jsx)(Df, {
            blade: wV
          })
        })]
      })
    }

    function Df(VV) {
      let {
        blade: XV,
        textRef: PV
      } = VV;
      return (0, YV.jsxs)("span", {
        ref: PV,
        className: "GreenvilleNavBladeText",
        children: [null !== XV.number && (0, YV.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: XV.number
        }), (0, YV.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [XV.street.shortName, " ", (0, YV.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: XV.street.suffix
          })]
        })]
      })
    }
    const Bf = "4rem",
      Qf = `translateY(${Bf}) scale(1.4)`,
      of = [{
        transform: Qf,
        opacity: 0
      }, {
        transform: Qf,
        opacity: 1,
        offset: .12
      }, {
        transform: Qf,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      hf = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function qf(VV) {
      var XV;
      let {
        controller: PV,
        nav: tV
      } = VV;
      (0, eV.j)(Pt, null), (0, eV.j)(ip, null);
      const {
        t: fV
      } = (0, KV.F)(), IV = (0, nV.c)(), SV = (0, pV.useRef)(null), gV = (0, pV.useRef)(null), jV = (0, pV.useRef)(null), cV = (0, pV.useRef)(null), bV = (0, pV.useRef)(null), kV = (0, pV.useRef)(null), LV = (0, MX.h)("hiddenPlayerNames"), TV = PV.getPlace(), wV = tV.getAddress(), sV = tV.isInSewers(), UV = TV && function(VV, XV, PV, tV, pV) {
        if (tV) return {
          key: "sewers",
          name: VV("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (XV.kind) {
          case "hudTown":
            return "city" !== XV.place ? {
              key: XV.place,
              name: VV(`greenvilleGame:${XV.place}`),
              eyebrow: null
            } : "tile" === PV.kind ? {
              key: `place|${nt[PV.district]}`,
              name: nt[PV.district],
              eyebrow: null
            } : "outside" === PV.kind ? {
              key: "city|outside",
              name: VV("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const PV = Ct(VV, XV.place);
            return {
              key: `place|${PV}`,
              name: PV,
              eyebrow: null
            }
          }
          case "hudHome": {
            const PV = XV.isOwner ? VV("greenvilleGame:placeYourHouse") : VV("greenvilleGame:homePlayersHouse", {
                player: (0, St.g)(XV.ownerName, pV)
              }),
              tV = `home|${XV.ownerName}|${XV.houseName}`;
            return null === XV.houseName ? {
              key: tV,
              name: PV,
              eyebrow: null
            } : {
              key: tV,
              name: XV.houseName,
              eyebrow: PV
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: VV("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(fV, TV, wV, sV, LV), CV = UV ? UV.key : null;
      if ((0, pV.useLayoutEffect)((() => {
          var VV, XV, PV, tV;
          if (null === CV) return null === (PV = cV.current) || void 0 === PV || PV.cancel(), void(null === (tV = bV.current) || void 0 === tV || tV.cancel());
          if (SV.current === CV) return;
          if (SV.current = CV, IV) return;
          const pV = (0, ZV.b)();
          null === (VV = cV.current) || void 0 === VV || VV.cancel(), cV.current = gV.current.animate(pV ? hf : of, {
            duration: pV ? 400 : 2200
          }), null === (XV = bV.current) || void 0 === XV || XV.cancel(), !pV && jV.current && (bV.current = jV.current.animate(function(VV) {
            const XV = `0 calc(${Bf} + ${(1.4-1)*VV}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: XV,
              offset: .12
            }, {
              translate: XV,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(gV.current.offsetHeight), {
            duration: 2200
          }))
        }), [CV]), (0, pV.useEffect)((() => () => {
          var VV, XV;
          null === (VV = cV.current) || void 0 === VV || VV.cancel(), null === (XV = bV.current) || void 0 === XV || XV.cancel()
        }), []), !TV) return null;
      let lV = "outside" === wV.kind || sV ? null : wV;
      return !UV || "plot" !== wV.kind && "tile" !== wV.kind ? UV && lV && (null === (XV = kV.current) || void 0 === XV ? void 0 : XV.key) === UV.key && (lV = kV.current.address) : kV.current = {
        key: UV.key,
        address: wV
      }, (0, YV.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [UV && (0, YV.jsx)(Gf, {
          title: UV,
          tagRef: gV,
          job: sV || "hudJob" !== TV.kind ? null : TV,
          home: sV || "hudHome" !== TV.kind ? null : TV,
          sewers: sV
        }), lV && (0, YV.jsx)(vf, {
          address: lV,
          large: !UV,
          rootRef: jV
        })]
      })
    }

    function Gf(VV) {
      let {
        title: XV,
        tagRef: PV,
        job: tV,
        home: pV,
        sewers: fV
      } = VV;
      return (0, YV.jsxs)("div", {
        ref: PV,
        className: LV()("GreenvillePlaceTag", {
          Sewers: fV
        }),
        role: "status",
        children: [null !== XV.eyebrow && (0, YV.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: XV.eyebrow
        }), (0, YV.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: XV.name
        }), tV && (0, YV.jsx)(Jf, {
          job: tV
        }), pV && (0, YV.jsx)(Rf, {
          home: pV
        })]
      })
    }

    function Jf(VV) {
      let {
        job: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)(), {
        level: tV,
        expInto: pV,
        expNeeded: fV
      } = XV, IV = 0 === fV;
      return (0, YV.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, YV.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, YV.jsx)(wV.e, {
            itemName: Yt[XV.job],
            amount: 0
          })
        }), (0, YV.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: PV("greenvilleGame:levelShort", {
            level: tV
          })
        }), (0, YV.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": IV ? 100 : Math.round(pV / fV * 100),
          children: (0, YV.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${IV?1:Math.min(1,pV/fV)})`
            }
          })
        }), !IV && (0, YV.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, MV.c)(pV), "/", (0, MV.c)(fV)]
        }), IV && (0, YV.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: PV("greenvilleGame:levelMax")
        }), null !== XV.status && (0, YV.jsx)(Nf, {
          status: XV.status
        })]
      })
    }

    function Nf(VV) {
      let {
        status: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)();
      switch (XV.kind) {
        case "hudTier":
          return (0, YV.jsxs)("span", {
            className: LV()("GreenvillePlaceChip", {
              Locked: XV.locked
            }),
            children: [XV.locked && (0, YV.jsx)(LX.e, {
              name: "lock"
            }), PV(`greenvilleGame:${XV.tierKey}`)]
          });
        case "hudBay":
          return (0, YV.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [PV("greenvilleGame:demolitionBayObject", {
              material: PV(`greenvilleGame:${XV.materialKey}`),
              object: PV(`greenvilleGame:${XV.objectKey}`)
            }), (0, YV.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, YV.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${XV.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, YV.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: PV("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, YV.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: PV("greenvilleGame:farmGoldenChance", {
              percent: XV.goldenPercent
            })
          })
      }
    }

    function Rf(VV) {
      let {
        home: XV
      } = VV;
      const {
        t: PV
      } = (0, KV.F)();
      return XV.pvp || XV.parkour || !XV.visitorsAllowed ? (0, YV.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [XV.pvp && (0, YV.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: PV("greenvilleGame:houseChipPvp")
        }), XV.parkour && (0, YV.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: PV("greenvilleGame:houseChipParkour")
        }), !XV.visitorsAllowed && (0, YV.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, YV.jsx)(LX.e, {
            name: "lock"
          }), PV("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const Mf = "greenvilleTutorialView",
      Af = "target",
      yf = "home",
      xf = IX.b + 1e4,
      Hf = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function mf(VV) {
      return null === VV ? "" : "jobs" === VV.kind ? VV.kind : `${VV.owner}|${VV.lineKey}|${VV.action}`
    }
    class VI {
      constructor(VV, XV, PV, tV, pV) {
        this.markers = VV, this.mZ = XV, this.send = PV, this.celebrate = tV, this.nav = pV, this.view = Hf, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = VV => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: VV
          })
        }, this.skip = VV => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: VV
          })
        }, this.sk = VV => {
          const XV = this.view.picker;
          null === XV || XV.movingIn || VV === this.getLatestHouse() || (this.tries.push(VV), this.set({
            ...this.view,
            picker: {
              ...XV,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const VV = this.view.picker;
          null === VV || VV.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, xf), this.set({
            ...this.view,
            picker: {
              ...VV,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const VV = this.view.picker;
          null !== VV && this.set({
            ...this.view,
            picker: {
              ...VV,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const VV = this.view.picker;
          null !== VV && void 0 !== VV && VV.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...VV,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new gX(((VV, XV) => {
          PV({
            tutorialAction: "try",
            tutorialHouse: VV,
            greenvilleHouseTryRequestId: XV
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Oc(VV) {
        switch (VV[0]) {
          case "tutCard": {
            const [, XV, PV, tV, pV, fV, IV, SV, gV] = VV;
            this.setCard({
              kind: "step",
              owner: XV,
              lineKey: PV,
              byDevice: tV,
              count: pV,
              goal: fV,
              action: IV,
              target: SV && {
                x: SV[0],
                y: SV[1],
                z: SV[2],
                labelKey: SV[3]
              },
              skippable: gV
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: VV[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var XV;
            const [, PV, tV, pV] = VV, fV = this.view.picker;
            null !== pV && this.tries.takeAnswer(pV), this.confirmedHouse = tV, this.set({
              ...this.view,
              picker: {
                houses: PV.map((VV => {
                  let [XV, PV, tV] = VV;
                  return {
                    schemName: XV,
                    icon: PV,
                    titleKey: tV
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (XV = null === fV || void 0 === fV ? void 0 : fV.movingIn) && void 0 !== XV && XV
              }
            });
            break
          }
          case "tutPickerClosed":
            this.dropPickerPresses(), this.set({
              ...this.view,
              picker: null
            });
            break;
          case "tutCelebrate":
            this.celebrate(VV[1], VV[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: VV[1]
            })
        }
      }
      getTarget() {
        const VV = this.view.card;
        return "step" === (null === VV || void 0 === VV ? void 0 : VV.kind) ? VV.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const VV = this.nav.getHomeGate(),
          XV = this.getTarget();
        return null === VV || XV && Math.hypot(XV.x - VV[0], XV.z - VV[1]) < 12 ? null : VV
      }
      frame(VV, XV) {
        if (this.markers.setRender(VV), !this.markers.hasMarkers()) return;
        const PV = this.getTarget();
        PV && this.markers.update(Af, PV.x, PV.y + 1, PV.z, XV);
        const tV = XV && this.getShownHome();
        tV && this.markers.update(yf, tV[0], 2, tV[1], XV)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(VV) {
        mf(VV) !== mf(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: VV
        });
        const XV = this.getTarget();
        this.nav.setGoal(XV && {
          x: XV.x,
          z: XV.z
        })
      }
      set(VV) {
        this.view = VV, this.mZ(VV)
      }
      press(VV) {
        const XV = JSON.stringify(VV);
        this.pressed.has(XV) || (this.pressed.set(XV, setTimeout((() => {
          this.pressed.delete(XV)
        }), 3e3)), this.send(VV))
      }
      forgetPresses() {
        for (const VV of this.pressed.values()) clearTimeout(VV);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var VV;
        return null !== (VV = this.tries.getPending().at(-1)) && void 0 !== VV ? VV : this.confirmedHouse
      }
    }
    const XI = "GreenvilleHousePickerTitle";

    function PI() {}

    function tI(VV) {
      let {
        controller: XV
      } = VV;
      (0, eV.j)(Mf, null);
      const PV = XV.getView().picker;
      return (0, YV.jsx)(sX.c, {
        show: null !== PV,
        forcePointerUnlock: null !== PV,
        close: PI,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== PV && (0, YV.jsx)(pI, {
          picker: PV,
          controller: XV
        })
      })
    }

    function pI(VV) {
      let {
        picker: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)();
      return (0, YV.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": XI,
        children: [(0, YV.jsx)("h2", {
          id: XI,
          className: "GreenvilleHousePickerTitle",
          children: tV("greenvilleGame:tutPickerTitle")
        }), (0, YV.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: XV.houses.map((VV => {
            let {
              schemName: pV,
              icon: fV,
              titleKey: IV
            } = VV;
            const SV = pV === XV.selected;
            return (0, YV.jsxs)("button", {
              type: "button",
              className: LV()("GreenvilleHousePickerHouse", {
                Selected: SV
              }),
              "aria-pressed": SV,
              disabled: XV.movingIn,
              "data-pad-default-focus": SV || void 0,
              onClick: () => {
                PV.sk(pV)
              },
              children: [(0, YV.jsx)("img", {
                src: `/textures/games/greenville/${fV}`,
                alt: "",
                draggable: !1
              }), (0, YV.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: tV(`greenvilleGame:${IV}`)
              })]
            }, pV)
          }))
        }), (0, YV.jsx)(TX.k, {
          className: "GreenvilleHousePickerMoveIn",
          loading: XV.movingIn,
          onClick: PV.moveIn,
          children: tV("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var fI = PV(41432);
    const II = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function SI(VV) {
      let {
        controller: XV,
        hud: PV
      } = VV;
      (0, eV.j)(Mf, null);
      const tV = XV.getView().card;
      return (0, YV.jsxs)(YV.Fragment, {
        children: ["step" === (null === tV || void 0 === tV ? void 0 : tV.kind) && (0, YV.jsx)(gI, {
          card: tV,
          controller: XV,
          hud: PV
        }), "jobs" === (null === tV || void 0 === tV ? void 0 : tV.kind) && (0, YV.jsx)(jI, {
          card: tV,
          controller: XV
        })]
      })
    }

    function gI(VV) {
      let {
        card: XV,
        controller: PV,
        hud: tV
      } = VV;
      const {
        t: pV
      } = (0, KV.F)(), {
        isTouchScreen: fV
      } = (0, OV.k)(["isTouchScreen"]);
      (0, eV.j)(Pt, null);
      const IV = tV.getPlace(),
        SV = "hudJob" === (null === IV || void 0 === IV ? void 0 : IV.kind) && "quarry" === IV.place,
        gV = pV(`greenvilleGame:${XV.lineKey}${XV.byDevice&&fV?"Touch":""}`, {
          count: (0, MV.c)(XV.count),
          goal: (0, MV.c)(XV.goal),
          target: XV.target && pV(XV.target.labelKey)
        }),
        jV = XV.goal > 0,
        ZV = "go" === XV.action && (0, YV.jsxs)(TX.k, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: PV.go,
          children: [pV("greenvilleGame:tutGo"), !fV && !SV && (0, YV.jsx)(FV.d, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, YV.jsxs)(cI, {
        heading: (0, YV.jsxs)(YV.Fragment, {
          children: [(0, YV.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: gV
          }), jV && (0, YV.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, MV.c)(Math.min(XV.count, XV.goal)), "/", (0, MV.c)(XV.goal)]
          })]
        }),
        compactAction: ZV,
        children: [jV && (0, YV.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, YV.jsx)("span", {
            style: {
              width: `${Math.min(100,100*XV.count/XV.goal)}%`
            }
          })
        }), (ZV || XV.skippable) && (0, YV.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [ZV, XV.skippable && (0, YV.jsx)(ZI, {
            owner: XV.owner,
            controller: PV
          })]
        })]
      })
    }

    function jI(VV) {
      let {
        card: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)();
      return (0, YV.jsxs)(cI, {
        heading: (0, YV.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: tV("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, YV.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: XV.places.map((VV => (0, YV.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, YV.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, YV.jsx)(wV.e, {
                itemName: Yt[II[VV]],
                amount: 0
              })
            }), (0, YV.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Ct(tV, VV)
            }), (0, YV.jsx)(TX.k, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                PV.goTo(VV)
              },
              children: tV("greenvilleGame:tutGo")
            })]
          }, VV)))
        }), (0, YV.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, YV.jsx)(ZI, {
            owner: "guide",
            controller: PV
          })
        })]
      })
    }

    function ZI(VV) {
      let {
        owner: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, KV.F)();
      return (0, YV.jsx)(TX.e, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          PV.skip(XV)
        },
        children: tV("guide" === XV ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function cI(VV) {
      let {
        heading: XV,
        compactAction: PV,
        children: tV
      } = VV;
      const fV = (0, fI.g)(),
        [IV, SV] = (0, pV.useState)(!1),
        gV = fV && !IV;
      return (0, YV.jsxs)("div", {
        className: LV()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: gV
        }),
        children: [(0, YV.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [fV && (0, YV.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": IV,
            ...(0, Sf.f)((() => {
              SV(!IV)
            }), "pointerup"),
            children: [XV, (0, YV.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: IV ? "\u25b4" : "\u25be"
            })]
          }), !fV && XV, gV && PV]
        }), !gV && tV]
      })
    }

    function bI(VV) {
      let {
        controller: XV
      } = VV;
      (0, eV.j)(Mf, null), (0, eV.j)(zp, null);
      const {
        isTouchScreen: PV
      } = (0, OV.k)(["isTouchScreen"]), {
        t: tV
      } = (0, KV.F)(), pV = XV.getTarget(), fV = XV.getShownHome();
      return null === pV && null === fV ? null : (0, YV.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== pV && (0, YV.jsx)(mt, {
          bind: XV.markers.bindMarker(Af),
          house: !0,
          label: tV(pV.labelKey),
          extra: PV && (0, YV.jsx)(LX.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, YV.jsx)(LX.e, {
            name: "flag"
          })
        }), null !== fV && (0, YV.jsx)(mt, {
          bind: XV.markers.bindMarker(yf),
          house: !0,
          label: tV("greenvilleGame:tutMarkHome"),
          children: (0, YV.jsx)(LX.e, {
            name: "house"
          })
        })]
      })
    }
    const kI = function(VV, XV, PV, tV) {
      let ZV, {
        localPlayerId: kV
      } = tV;
      const LV = new Wt((VV => {
          fV.j.mZ(rt, VV)
        })),
        TV = new bV((VV => {
          fV.j.mZ(cV, VV)
        }), LV.holdFor),
        wV = {
          onGain: () => {
            ZV.playSound(kV, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (VV, XV) => {
            ZV.playSound(kV, "pickUp", .3, 1 + .5 * VV / Math.max(1, XV - 1))
          }
        },
        nV = [],
        eV = {
          open: VV => {
            for (const XV of nV) XV !== VV && XV.onMenuClosed();
            (0, gV.G)()
          },
          close: gV.n,
          dismiss: gV.o
        },
        sV = new LP((VV => {
          fV.j.mZ(bP, VV)
        }), eV, ((VV, XV) => {
          ZV.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: VV,
            greenvilleOreSellRequestId: XV
          })
        })),
        YV = new kX((VV => {
          fV.j.mZ(cX, VV)
        }), eV, ((VV, XV) => {
          ZV.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: VV,
            greenvilleDemolitionPickRequestId: XV
          })
        })),
        UV = new uX((VV => {
          fV.j.mZ(iX, VV)
        }), eV, ((VV, XV) => {
          ZV.sendMessageToServer("greenvilleGaragePick", {
            garageCar: VV,
            greenvilleGaragePickRequestId: XV
          })
        })),
        CV = new ot((VV => {
          fV.j.mZ(Bt, VV)
        })),
        lV = new pt((VV => {
          fV.j.mZ(Pt, VV)
        }), (VV => {
          fV.j.mZ(tt, VV)
        })),
        EV = new Bp(function(VV) {
          return "profIsland" === VV ? kf : bf
        }(PV), (VV => {
          fV.j.mZ(ip, VV)
        }), (VV => {
          fV.j.mZ(zp, VV)
        }), (VV => {
          fV.j.mZ(vp, VV)
        })),
        OV = new fp((VV => {
          fV.j.mZ(tp, VV)
        }), eV, EV);
      let FV = null,
        KV = null;
      const rV = new NX((VV => {
          fV.j.mZ(GX, VV)
        }), (VV => {
          fV.j.mZ(JX, VV)
        }), eV, (VV => {
          ZV.sendMessageToServer("greenvilleLumberAction", VV)
        })),
        WV = new zP((VV => {
          fV.j.mZ(dP, VV)
        }), (VV => {
          fV.j.mZ(aP, VV)
        }), eV, (VV => {
          ZV.sendMessageToServer("greenvilleFarmAction", VV)
        })),
        dV = new Cf((VV => {
          fV.j.mZ(Yf, VV)
        }), eV, ((VV, XV, PV) => {
          ZV.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: VV,
            smugglerSlot: XV,
            greenvilleSmuggleRequestId: PV
          })
        }), (() => {
          (0, IV.e)(ZV, kV)
        }));
      nV.push(sV, YV, UV, rV, WV, dV, OV);
      let aV = null,
        iV = null,
        zV = null;
      return {
        onCreate: VV => {
          ZV = VV, EV.start(VV), FV = new Pp(CV), KV = new VI(new jV.d(Xp, "greenvilleGame:marketDistance"), (VV => {
            fV.j.mZ(Mf, VV)
          }), (XV => {
            VV.sendMessageToServer("greenvilleTutorialAction", XV)
          }), LV.celebrate, EV), aV = (0, gV.U)((0, pV.createElement)(pV.Fragment, null, (0, pV.createElement)(GV, {
            controller: TV
          }), (0, pV.createElement)(ut, {
            controller: LV
          }), (0, pV.createElement)(xt, {
            market: CV,
            markers: FV
          }), (0, pV.createElement)(bI, {
            controller: KV
          }), (0, pV.createElement)(tI, {
            controller: KV
          }), (0, pV.createElement)(Gt, {
            controller: CV
          }), (0, pV.createElement)(qf, {
            controller: lV,
            nav: EV
          }), (0, pV.createElement)(wf, {
            controller: lV
          }), (0, pV.createElement)(lt, {
            controller: lV
          }, (0, pV.createElement)(SI, {
            controller: KV,
            hud: lV
          }), (0, pV.createElement)(tX, {
            sounds: wV
          }), (0, pV.createElement)(gf, {
            controller: EV,
            onOpen: OV.open
          }), (0, pV.createElement)(Xt, {
            controller: WV
          }), (0, pV.createElement)(Nt, {
            controller: CV
          }), (0, pV.createElement)(cP, {
            controller: rV
          })), (0, pV.createElement)(ef, {
            controller: lV
          })), {
            content: (0, pV.createElement)(pV.Fragment, null, (0, pV.createElement)(eP, {
              controller: sV
            }), (0, pV.createElement)(aX, {
              controller: YV
            }), (0, pV.createElement)(BX, {
              controller: UV
            }), (0, pV.createElement)(ZP, {
              controller: rV
            }), (0, pV.createElement)(mP, {
              controller: WV
            }), (0, pV.createElement)(df, {
              controller: dV
            }), (0, pV.createElement)(ff, {
              controller: OV,
              nav: EV
            })),
            onClose: () => {
              for (const VV of nV) VV.onMenuClosed()
            }
          }), iV = (0, gV.N)(OV.open), zV = (0, SV.t)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: OV.open
          })
        },
        onClose: () => {
          aV(), iV(), zV(), EV.dispose(), LV.dispose(), TV.dispose(), sV.dropPresses(), YV.dropPresses(), UV.dropPresses(), FV.waypoints.dispose(), rV.dropPresses(), WV.dropPresses(), KV.dispose(), dV.dropPresses()
        },
        onAfterRender: (VV, XV) => {
          const PV = ZV.getPositionView(kV);
          FV.frame(XV, PV), KV.frame(XV, PV), EV.frame(XV, PV, ZV.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (VV, XV) => {
          "greenvilleBackpack" === VV ? TV.Oc(XV) : "greenvilleOreBuyer" === VV ? sV.Oc(XV) : "greenvilleLumberMill" === VV ? rV.Oc(XV) : "greenvilleDemolition" === VV ? YV.Oc(XV) : "greenvilleGarage" === VV ? UV.Oc(XV) : "greenvilleFarmBoard" === VV ? WV.Oc(XV) : "greenvilleSmuggler" === VV ? dV.Oc(XV) : "greenvilleMarket" === VV ? CV.Oc(XV) : "greenvilleHud" === VV ? lV.Oc(XV) : "greenvilleLevelUp" === VV ? LV.Oc(XV) : "greenvillePlots" === VV ? EV.Oc(XV) : "greenvilleMapMarkers" === VV ? EV.receiveMarkers(XV) : "greenvilleTutorial" === VV && KV.Oc(XV)
        }
      }
    }
  },
  42516: (VV, XV, PV) => {
    function tV(VV) {
      return document.querySelector(`.HotBar [data-inven-idx="${VV}"]`)
    }
    PV.d(XV, {
      c: () => tV
    })
  },
  42534: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      d: () => IV
    });
    var tV = PV(11060);
    const pV = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      fV = [150, 150, 150],
      IV = -2147483648;
    class SV {
      constructor(VV) {
        this.averages = VV, this.byId = new Map
      }
      get(VV) {
        var XV, PV, IV, SV, gV;
        const jV = this.byId.get(VV);
        if (void 0 !== jV) return jV;
        const ZV = null !== (XV = null === (PV = tV.j[VV]) || void 0 === PV ? void 0 : PV.name) && void 0 !== XV ? XV : "",
          cV = ZV.split("|")[0],
          bV = null !== (IV = this.averages[ZV]) && void 0 !== IV ? IV : this.averages[cV],
          kV = null !== (SV = null !== (gV = null === bV || void 0 === bV ? void 0 : bV[0]) && void 0 !== gV ? gV : pV[cV]) && void 0 !== SV ? SV : 0 === (null === bV || void 0 === bV ? void 0 : bV.length) ? null : fV;
        return this.byId.set(VV, kV), kV
      }
      getDrawnIds() {
        const VV = new Uint8Array(65536);
        for (let XV = 1; XV < 65536; XV++) void 0 !== tV.j[XV] && null !== this.get(XV) && (VV[XV] = 1);
        return VV
      }
      drawPixel(VV, XV, PV, tV, pV, fV) {
        const SV = function(VV, XV, PV) {
            const tV = VV - XV + (VV - PV);
            return Math.max(.65, Math.min(1.2, .97 + .055 * tV))
          }(tV, pV === IV ? tV : pV, fV === IV ? tV : fV),
          gV = this.get(PV);
        VV[XV] = gV[0] * SV, VV[XV + 1] = gV[1] * SV, VV[XV + 2] = gV[2] * SV, VV[XV + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);