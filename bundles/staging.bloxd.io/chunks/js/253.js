export const id = 253;
export const ids = [253];
export const modules = {
  37462: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON,
      d: () => uN,
      g: () => VN
    });
    var tN = eN(77);
    const ON = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(NN) {
        var nN;
        return null !== (nN = this.inFlight.get(NN)) && void 0 !== nN ? nN : 0
      }
      setInFlight(NN, nN) {
        this.getInFlight(NN) !== nN && (this.inFlight.set(NN, nN), this.notify())
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      getLanding(NN) {
        var nN, eN;
        return null !== (nN = null === (eN = this.landings.get(NN)) || void 0 === eN ? void 0 : eN.at(-1)) && void 0 !== nN ? nN : null
      }
      hasLanding(NN, nN) {
        var eN, tN;
        return null !== (eN = null === (tN = this.landings.get(NN)) || void 0 === tN ? void 0 : tN.includes(nN)) && void 0 !== eN && eN
      }
      addLanding(NN, nN) {
        var eN;
        const tN = null !== (eN = this.landings.get(NN)) && void 0 !== eN ? eN : [];
        return this.landings.set(NN, [...tN, nN]), this.notify(), () => {
          this.landings.set(NN, this.landings.get(NN).filter((NN => NN !== nN))), this.notify()
        }
      }
      notify() {
        for (const NN of this.listeners) NN()
      }
    };

    function VN(NN, nN) {
      const [eN, VN] = (0, tN.useState)((() => ON.getInFlight(NN)));
      return (0, tN.useLayoutEffect)((() => {
        const nN = () => {
          VN(ON.getInFlight(NN))
        };
        return nN(), ON.subscribe(nN)
      }), [NN]), Math.max(0, nN - eN)
    }

    function uN(NN, nN) {
      let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, tN.useLayoutEffect)((() => {
        if (eN) return ON.addLanding(NN, nN.current)
      }), [NN, nN, eN])
    }
  },
  43915: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON
    });
    var tN = eN(43921);
    async function ON() {
      const {
        averageColors: NN
      } = await eN.e(268).then((() => eN(37637)));
      return new tN.e(NN)
    }
  },
  43890: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN
    });
    var tN = eN(40859),
      ON = eN(1441),
      VN = eN(1485),
      uN = eN(42727),
      KN = eN(42796);
    class HN {
      constructor(NN, nN) {
        var eN;
        this.classes = NN, this.distanceKey = nN, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.SB = !1, this.ZY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.ZY), null === (eN = window.visualViewport) || void 0 === eN || eN.addEventListener("resize", this.ZY)
      }
      bindMarker(NN) {
        const nN = this.refs.get(NN);
        if (nN) return nN;
        const eN = nN => {
          var tN;
          null === (tN = this.markers.get(NN)) || void 0 === tN || tN.stopObserving(), this.markers.delete(NN), nN && !this.SB ? (this.markers.set(NN, this.mount(nN)), this.refs.set(NN, eN)) : this.refs.delete(NN)
        };
        return this.refs.set(NN, eN), eN
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(NN) {
        this.render = NN
      }
      update(NN, nN, eN, tN, ON) {
        const VN = this.markers.get(NN);
        VN && (VN.target ??= [0, 0, 0], VN.target[0] = nN, VN.target[1] = eN, VN.target[2] = tN, this.place(VN), this.mN(VN, ON && Math.hypot(nN - ON[0], eN - ON[1], tN - ON[2])))
      }
      toggleClass(NN, nN, eN) {
        var tN;
        null === (tN = this.markers.get(NN)) || void 0 === tN || tN.root.classList.toggle(nN, eN)
      }
      dispose() {
        var NN;
        this.SB = !0, window.removeEventListener("resize", this.ZY), null === (NN = window.visualViewport) || void 0 === NN || NN.removeEventListener("resize", this.ZY);
        for (const nN of this.markers.values()) nN.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(NN) {
        const {
          render: nN,
          viewport: eN
        } = this;
        if (!nN || !NN.target) return;
        const tN = (50 - nN.screenBandPct.y) / 100 * eN.height,
          ON = {
            x: NN.halfSize.width + 8,
            top: NN.halfSize.height + 8,
            bottom: NN.halfSize.height + NN.labelsBelow + tN
          },
          VN = nN.projectWorldPosToViewport(NN.target),
          HN = null !== VN && void 0 !== VN ? VN : nN.projectWorldPosToScreenPos(NN.target),
          FN = (0, KN.d)({
            x: HN.x,
            y: HN.y,
            text: VN
          }, ON, eN);
        (0, uN.e)(NN.root, Math.round(100 * FN.x) / 100, Math.round(100 * FN.y) / 100)
      }
      mN(NN, nN) {
        if (null === nN) return void(null !== NN.metres && (NN.metres = null, NN.fL.textContent = ""));
        const eN = Date.now();
        (null === NN.metres || (0, tN.b)(nN, NN.metres, NN.metresShownAt)) && (NN.metres = Math.round(nN), NN.metresShownAt = eN, NN.fL.textContent = (0, ON.x)(VN.f.get().getCurrentLanguageCode(), this.distanceKey, {
          fL: String(NN.metres)
        }))
      }
      mount(NN) {
        const nN = {
            root: NN,
            fL: NN.querySelector(`.${this.classes.fL}`),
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
          eN = NN.querySelector(`.${this.classes.labels}`),
          tN = new ResizeObserver((() => {
            nN.halfSize = {
              width: Math.max(NN.offsetWidth, eN.offsetWidth) / 2,
              height: NN.offsetHeight / 2
            }, nN.labelsBelow = eN.offsetTop + eN.offsetHeight - NN.offsetHeight, this.place(nN)
          }));
        return tN.observe(NN, {
          box: "border-box"
        }), tN.observe(eN, {
          box: "border-box"
        }), nN.stopObserving = () => {
          tN.disconnect()
        }, nN
      }
    }
  },
  43901: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => qu
    });
    const tN = ["market", "demolition", "mining", "woodcutting", "farming"];
    var ON = eN(77),
      VN = eN(27),
      uN = eN(42960),
      KN = eN(4044),
      HN = eN(4036),
      FN = eN(43890),
      fN = eN(4658);
    const rN = "greenvilleBackpackView";
    class dN {
      constructor(NN, nN) {
        this.dr = NN, this.onCentredBurst = nN, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      vr(NN) {
        if ("hide" === NN[0]) this.view = null;
        else if ("show" === NN[0]) {
          var nN, eN;
          const [, tN, ON, VN, uN] = NN;
          this.view = {
            bag: tN,
            capacity: ON,
            shardsPerItem: VN,
            pile: uN.flatMap((NN => {
              let [nN, eN] = NN;
              return Array(eN).fill(nN)
            })),
            total: uN.reduce(((NN, nN) => {
              let [, eN] = nN;
              return NN + eN
            }), 0),
            contents: uN,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (nN = null === (eN = this.view) || void 0 === eN ? void 0 : eN.unload) && void 0 !== nN ? nN : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${NN[0]} with no backpack shown`);
          if ("unload" === NN[0]) {
            const nN = this.view.total >= this.view.capacity && !(0, fN.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: NN[1],
                bursting: nN
              }
            }, nN && this.startBurst()
          } else {
            var tN, ON;
            const nN = NN[1],
              eN = this.view.contents.find((NN => {
                let [eN] = NN;
                return eN === nN
              })),
              VN = this.view.contents.filter((NN => {
                let [eN] = NN;
                return eN !== nN
              })),
              uN = null !== (tN = null === eN || void 0 === eN ? void 0 : eN[1]) && void 0 !== tN ? tN : 0,
              KN = null !== (ON = null === eN || void 0 === eN ? void 0 : eN[2]) && void 0 !== ON ? ON : 0;
            "shard" === NN[0] ? this.view = {
              ...this.view,
              contents: [...VN, [nN, uN, KN + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...VN, [nN, uN + 1, 0]],
              pile: [...this.view.pile, nN],
              arrival: {
                item: nN,
                token: ++this.arrivalToken,
                fromShards: KN > 0
              }
            }
          }
        }
        this.dr(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var NN;
          this.burstTimer = null;
          const nN = null === (NN = this.view) || void 0 === NN ? void 0 : NN.unload;
          nN && (this.view = {
            ...this.view,
            unload: {
              ...nN,
              bursting: !1
            }
          }, this.dr(this.view))
        }), 900)
      }
    }
    var LN = eN(1354),
      BN = eN.n(LN),
      jN = eN(40798),
      TN = eN(2573),
      hN = eN(4917),
      RN = eN(1791);
    const XN = eN.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const YN = eN.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var gN = eN(1521);
    const JN = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPQAAAF1CAYAAADftMc3AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAgAElEQVR42u3dCZgsV1k38Pk+c++dXqd79n1funt6uqd79qVn37e75M7dl5CEkIQsJCRAEiAJBAUUWURRfCAIRlBABP2QRUBQZBFBPhBBBZVFg5oQboCEkHuP76nu6qmuPrVX9VTVOfU8/yeQyZ1770z95j116pz3lJXt4zV0zdJAGbvYxS7nX0MXF25KnZ5BkJ9APpE+M/uq9PnZ7cT5yVr21WEXuxxyzc3NXZW+sPi2HGZiBk9nvpk6O/eOoTOzNw1fmEmxrxq72GXDK33N3DiA/aocZok8mTo9+/H02bmHIFup3UwN+2qyi137eA1fWLhFB2Rihi7M4/wjDNMfTp+be97gmblB9hVmF7tKcHXfun4I8L3DZMykXBq6OPex1JmZVw6em98cOj1Xzb767GKXmVX54vxU+vTM10qAmZyL8/8weGb27VDJb0idnE+y7wi72KXzGjo3d/vwxQUkTkkgSyR1ZvYJwP3R5MnMg4MnZjb6dycqzfr77kRDM+vdZYfYd55d7oJ8w7Y3fX7+nSTMeoCbiFkqX0+emH7b4InMc9OnMwnNkPuqG7di4Q9tRcMIZzsa/vxGpPKNG5Hw6c2eik52R7DLsVfq4sIMIP2GWsxyyM2CrICZlB/Bc/hHBk/NPJA6ObU+cGY6LPX33YqEtzej4f/gMRMTC39vKxZ632ak8q7NWDizGys7yO4UdjlgiD1/p1HI+VyzWJASQZZM+vTs1wZPZn4Xcn3i5Fwc/303Y5UPykKWz+c2o5Wvhx8Gp1b6KjrY3cMu21xT104Fhs7PP2IVZqmUCjNU64IM706gpdHWZwxgLggMzdFGNPzdzUjovfBD4oVQ0afn5squYncWu0p+JU9MzQOeb5USshrgVmGe3Eyh9YEa8yBL58pGX+grSz2hr7C7jF0luWD4ebdUdSw1ZlLMxjw714dMrcoKmekM/nykyf8edqexy1rIR+ZCqZOZ92h9ni0lZmPICyGPHB+HIXYL2gRk4liBeb2v8qmJtgBKNfoQA80ua2exT0wvAc5/MWPmuZSQ1QMvxDy1OYjW4zVEzFqBq6nKy72hHw83+znMDDS7rH1ePjXzYrNeI9kBs9QzOI95DobYaiErIVeDebY7hIYA8+CZmTfDD5fzGPRwe8WH2Z3HLlOv0aOLVbDo4r1uxSz+842dnETLEkNsPVGCvBatRJPtgSzmUxkusFecz39CPgCNIF4yeHrmPjxCiu3O+dldyS5dF6z4WoVXUv8KcXVV5jO9BbPY/dUlgYyzFKlEIy2SmInB+8Rhh9mXk6cybwHkFwdOT0TYncouZczn5u/lIMulxJj5m14YszAvLETQkf7KkmGe7QppgpwHDavoYE+4KPM/TJ+Z+xB8nntTZzOLifMrPnYHs4u7cAsgqAB/rIhZJXArMUtF0xD7xCRaH2/lMJNi+hA7JjvE1gk6G+HXIHUq83fpszO/CfMBF5IXpnvZnU3jK6nzMxsA87u6MIti5tBYC2Y54GLMma1BdDhRLYlZC3I1VXkxWqV5iK0WtPLXYfpR+OcHB89m7oEtrQtDNwx52R1f5ua12LMvMwOymZiNQi4I16tsL4vzfZohS0XVQpGuCg7y0IWFbC7qixi0ka8JbCP9Ej+rPnbNcg9T4IaqfCIzBUs4vwjDbHdiFkEeOTaG1sZaTMO8HSNnbxa7Ck20Bwsxk752OkCb9TUizaoPX7M0N7E74WFCHHZFj00cjawPIS6bw0/Ej078CPYHcwstnDrElsI8vZZEh+NVlkIWZiVWhUZbA8qYpSID2gLMxKQvLnxx+OLSb4xcWDyXvm6um4lxEmhRoutDT/cfHn0scXzyKdgfjKSquGmQRQALYhDz3GwPQKzKxXrMc7mFIrogywGHZ/9SQJbJDyB/PHTNwotHnrM8O3fNXDlT5BDQRORQxQeOjj+RODEFUGZLg1kLcPEQ+ygMsUdbBJilYg7mjXg1zGIHzcd8fj6/9j3/eXMpIeai0UIuXxg6O/umobMzZ4ZOLnQxVQ4CLUxsewQHqvgYVPGpp7lh+oUF6zGrzNRaAh0ZqFaBWRm4mqq8DAtFhpp81mGWAK0FuAWYSfl+6tTM+9PnZu+G12Yzsd1d1qXFQaCLEj88+kT82PgTyRPwPhSG6aWGzA2xZ7p1Qi4OdBbhIocZtjtyGyryeE5mzMesEjQxFxdKhVniNJSZz6fOzr4xdW729MiZad291rYilSuwPv47W9HKv1iPhh9ahzZQK11+dnySlaCLsjP2FFfFd6e5Kg7tfS2DPHJ0FK2rGmJrw0wKhoyXik60BoowS0U3ZCOgDcyqG4Us0/zxe7C0+H1wSMJd6VOzGXgvfkDpXt2MVd0r07vtH6E548MbfeEb12OhFANtJWhRIhvDKLo18kRsZ/SJgWOT8D502hTM06sD6Ei82nLIfBb7wtwQm8N8UhmzFuBy+8cNY9Ywq242Zpklwlcgn4PVba9PnZk7NXhqrp2/R9e7/TXb0cr3a9x7fmkrGvr4RrTylfD6cGu7N1DNQFsIuiibI0/FtkYf6z8y/nOYVYebXRvmhZketAMVUxgrMWc6gnuQTY5SdxfTISsA37eDEi7Mf3d6M/mZzXjVj0zpFBMNfwOG7G/fiIWft9UfSjLQVoImBap4NFfFEyeniJAnVuJoNd1UhJkUMzCvwucZb/EXYOZvQKOQVXV7UQPaimd3Awcl6G3LPLsUs7rt0483IqGPQQfWV8x3B193NBKoYqCtBF1UxYd/Ft0ceSx+dPyZxC4Ah3fjmWQDNyE11xtGCzDLvNqbhacGuBC5qiE2nsVu9hExGwWtZedafsa6xJhLdVDCyOkMWp5oL1kPt/VI6JmptsBjrEKXGvTGUFEmEg2/wKDFme0Jobm+KrTSl/2myaEu2GghM8ROw/MyXlzDR7zDzGrMYtAFsWpWXedBCXoxT+0MobVEreHeberbPoWfGMGvGZt832OgbQB6fKABkUCTUlDFIwTMhHBD7FZ/AWYpCPzHrYAsC9rKWXUT2jKr/bvNLUUN927TgnmuK/gU37+NgXYgaHEysDxzDmAvAfC13lDRjbMA/x4vElGDWQiaFDMwE0FbPategoMSRk9No6XxNsO921QPsbm2T9nVfAy0m0B3FGemNws5A00IMGQ88aYGsxJouaG6LtClmlW3uL/69OFh7vCCUnWKWY7iDTP+/Ay+eJ84vF25PX1yaty5oA+PMtCiTHdWZKtyDrTaIasqyAZbOnGgTYK83wclzMMsdqmaMXJDbH7DjOD9utI+8fTZ2demzs1fnTg71+wY0P07o0gcqkHzE2AQPKtuBmizWjqZVZ3386CEsTMwi21wiK0FMx5iT/EbZkQLZhTXvRd+T74NhzL+wdCZ2dvgf485CrQa4DSAxr9HbGv4Sfz7ww6zyyn8jT4/pwm0mZ1gzABtSjtmvUNsmMXeTtYZ7t2meogNcySjLX7JFXCKm1jkvydPD5+b/zRU8dekz8wcS51abnQMaFJoAU34YXaZ/zPB8AxBx00iaCtaOgmf6Usxq25m48cFmMU22rtNU2dVwhBbCXTRf6P9+/UvkN9Pnc7cmtzNjDoKNGy4KAhFoItHK5sjl7gqfnzqEu74Aj+1LWnpRAJt5ay6GZjHTk+jtYk2w40lVA+xoVPMVK6zqtJadcWtpTq+Z6IGjk8NnZ37FGwnfXXy1PTRoXOZBseAJoUW0BxqPGoRPJ6oHapraeukFrRZs+pGMWdgiL2TrLWs7VPR4QXwvIzbPnFAVaxVV9wnbgyzVP4J8i4Y3d2SOjU37CjQJOC0gJYaqsePTVwSDtW1tHTSAnq/D0pYWIxa3oyxoO1Tj+jwAhULaRS3jZoLWSo/g3wyeXr6V2A0dXhkd67eMaDFoQy05FA9uTt1BS+XVNPdxRTMFh6UMA5rsddhLXapMG/2V+VnsQuG0CpWxSluIbUes1QX12/BcUfvHDw78/z0mekhx4DWhtx9oIveGuyMXI4fHn984OrJJ/E3Nn1+QTPo/eyvPr2dRjuJWsO92zR1Vm0JkGeqVayK0/I1KCFmUn4Cj22fgMm2X06dm9mJn16scwxoaeAUgCZ2fBm9FD8y/hjXCOIk3viQsR3k7BA7Yrh3mxbMs7nDCyRfPalY3qr3a8H9sC0dZomGmJlvQs+234MFMDfF1tO3OAY0aYJNsNuqcOmmG0GLJhTx7wHft8vxIxOPWz2rrmqIDWux18fbTGv7pNhZFf6borZPCqClFsbompiU+T1LAlkQ3AykezH5496l9FsdDZrPZLJBEqYScieDFkY4qx4/Cr3bTJxVV5zF3k7BELvG0rZPQsx4FluuKpM2rsgtW9X82lAjOCsx92+Poo5M7OftU1HUNZ94LTWgpYC7DTRpVh1+zeNGZtVlh9gLkZI0Y+TDd1ZVe9iAmmWsakGbes6aCelbTT2NIfOhGrRSeND45nE4aOKsevzI2GNqZ9VJmTg1hVbHWg33blOLeQ0mvsbbAnnMRkEXRO1yWzNOK9HRR508xB74sRAzA60CNL9P1m2gtc6qizMDs9jbcD6Y0d5taqvyEn94AWmTigmglfaJW41ZC/J++H51TseeEWMuAN27lj7K3ywMNIWgFWbV8TCdxzw33o5m++A5FrLeF0LQWldz7zZNQ+yu7DZWyV1nJoKW2ie+H5hJ6VtNP0WCLAtaHAbal0VEG2jxfbA9+mz/9thjI5m+p4vaOsHqrHno3baKe7dFQ6pwy/Vu44fYE23ZBhPwWoa4AMZK0Fp/cFgJGTfCxLPY7VMxZBi0InJKQKvdJ+5W0HyGJ7sVXwXid8PCKr4laNCouCVS2FkVIPORWtVmBWg9IwGrMMMoCWax+5/JYrYIdAFuCkHL7RNnoCWQ94TRfKQKOmyGOORSoGf4yUgBZjnQOOL/1ghovUN7K0D3rQ//bA8yA10y0AX7w7dGuDDQCu/8ocXTbG8ld5TQKiBfhao8keusKgYqB5r038r+OgnQsuBNfNWkeoi9wA+xGWhbgLaypZMrQIuCO4pgzHjiTQ1Mqf9O1Q8C0edRrOAWvksmDrGnY78gY7Yx6L61NHWgzWrp5EbQIznQeFZdDqbw9ZkR0Fp6hpdqoUhkLf1TacgOAC0ObaD1tnRyM2j+jQJePFGAm7AARi/oov7gCttIrYYM7/9RD8xid870I1eBVoPc7aDVdntxM2jh9z+ynn5aagGMHtDEhv8a9oibjRn/vTpn489izFSAFof0Z5gC0AvwqsSNoKW2ktICWu77DgcWPpXEBxaeziiClj3BQ2PTB7lZdY1rsX/KQzYDdM/SoPNA98FNKA4PWhy3guYqd+73KcWsul1BF1TyjaEn1A7VjYBWMypQHGIfm+AWiogxGwGNf61rQE8myKCNIHca6FIdlGBX0OLwQ3V+n7jcWnW1oNVgVkLObXec6b9MwqwXNP9rqQStFrgbQFtxUIJTQMv9On6fOL9WXQm0EcjCwBD7J1KQ9YAW/1oGGi9R7CwODxqfGYzjFtBmHJTgBtDiKO0TNwo5ibc7zsUvkRDqBU36tQy0BGgcvMuHBtBaD0pwI2ilfeJGMOOvcftk9IocRK2gpX5tHjTeDy2+QRhoOkErvfsfnurW1bvNCaCl9onj5/HY9uhjambVRUPsJ6Wed/WAhtdbsr9WHrRK4DSAxr8HzaCFGZnq0dW7zZGgZX4fPKsO1fxHRbPqkMTuJOqazQ6xzQLNYTYVtARyWkCr3StOO2g54G4CTZpVh+/DY3D08C/k3hXrAZ3HbDnoLbpBk4Az0PridNB8epaTT5kFugAyA1160Nw3fzXNxeqWTm4DPQxfZ/4VIQMtgZmB3n/Qmts6MdDUg5bEbGvQQpSUgTajpZNbQUv9sKcCtBxkLaDjW8Nz0cPj98V2xj4Y2xr9fslBi0MZaD1vDdwMGl4RcaEKtBrMakGLr8TuaEf/zvhF2MXzFgD+pSh0fCwpaDngDDQ1oIUhvRt3DWi1mPWCLrruv///JrZHFwD5S+Em+FP4S/6gpKAVMsGBDuXiftDczcP/PpSC5v87R4PWAlkFaHj3/Vrdh8TPbw4M7a53/+32ZgRNbQ/CF3jUJqBJcS/oUs2q2xU0KY4ArQezBOh8gwO9oF++Urn84Frltx9crUJ87l+tRjdvtKATm71oeXsADe0M2Qi0NHC3gbZqVt1JoJWG6vsOWi9mAuiCjiV6QD+4UnWPELJc7lqrR8/Z7ETbW1E0tTNoI9B7yeAVTLhvtCTogONBm3lQgtNBEzvAmAi6dzn5tCTmWYOYRaCLWhBpAf3AXKD6/pWq971irRrhqEVdUMXXcBVvRSe2etDCRj8aXB+0DWhxsqADrgRtZC0+A62wBHQlKYPZHNCSPcXUgr5/tXINEP8bj1kqalA/tF5dkBetQxXf6ECbGxE0uTFgG9DTnUEGmhLQSvvEjYLew2wctGyTQDWgYYh9nxJktcDFmEl5cL0GPR+exXc3urNVfGOQgbYR6FEAbWbvNruClvp9tIAuhGwcdPtkRD/oexdr62CI/QG9mMV51Xo2D+nI3VDFr1nPVvGJ9cT+gFa5T5xG0GYAdwpopVl1HjQZc79+yHz0gL5/uWYDEH7PTMhS0QP8AajieEZ9dx0/i8fQVClBK+wTZ6D1IXcyaGGiK4MymPuNYdYD+s7Z8CfvWaxEL1+1HrNZyK9OhPcPtCjRzWEGWsU7fxJo/FaBgZbBrAf0LVMVn7thPIRwbpwIXbojE37sxfOVV166VFUSzOLAsN9xoHGsbOnkBtDijLcy0LKQzQAtznPHQ5dvngw9/sLZ8JP3LlVyi0msgsxjlorjQJvY0omBdi9oWcxmgyblxomKSy/IVfGXL1dZDlkqL1uuRrdPV6GLI2F0NB5CS902B22gpRMDzUBbBrqwglfgPHvrdOjxu+bCT94Hw/QH16zHTMp9MIK4LRNG1wDwXajg6xFtoDMC0DglAb3FQIv3QzPQ+w+6KM/LPYu/ZKGSw1YKzKTcNV8JI4owOpsOocOxEFrsllkpJgC9k65BV2/2oPmtATS4nXsnzUCXBLTcUcMM9D6BLk7w2Vugir9oNlvFX7ZsLWS5wGgCXRwOoWMDFWi5t6IAdKY9gG6GHwDiBTJ3rjWg87BGfWMzisZhp1keSKlAwyMA//uUYlbdrqBJlZxq0PP7BppUxSsu3TEDyOez0EqBmZR7FqvQzZNhtNNfgV66rG6N+ktXa9Dz1lvRcajiC1wVH8Z9m0sG2upZdSeALt4HzUDvK2hxbhgP/uL2TOixu+bDP7kHhupyVdwszC+Hz0WK1k0o98J7/FuW6tGp1Xa0utaHRmGNOgauBrlpoC06KMEpoOV+HQO9D6BJuXEyiO6YDaEXLVSahlgJs1bgGDMpdy9Vo+estKDDq3CUzHo/SsAadRJwy0CbdFACA20A9AwDLZubJ0Lo+VMhdPtMCMGsOsIr3KyErIRcCrNUnr9cj06vdqAVqOIjsEYdA8c4SwZ6i4EWNj2wDLSGtkNUg74JQItzy2QFN9H1wrlK9OKFcEkwkz63VtxcVmrQc9da0LGNHjS7EUeJzTQR+H6CHuFAh1wJWupRxBDoGQbaEOiiTO5V8bvnKvNV3ErMUpHDLDU/cNtqIzqz1olWYRPK6GayCPL+gdbWu83JoOUm3WRBz5gIWgYyXaAJuQF+7QsAOD+jXgrMcsC1zObfu1qLngsz6kc3etHsZhwlt4ZsBFoeuF7Qwwsx24GWAs6BNtBMXy/m9unYD3rmk8eoBH3dWEVBrofcNoOH6WGEF7+8dKXaUsh8iG2adLx/v22tEZ1d70RrG1E0tpWyEejiVXnaV4pJT97ZCXQ+CwPmglaBuWOm/2ORxUgVcS/09WNB6kCTgqv4HTN7M+qlwKwH+AOE3LMCVXytFR2DDqxz8F48uTVsG9Di7IHOrsoTAlJ6veZq0GqqMmRqou1p2ZZDGDRsm0Ti0AaaVMXx1+E2mHCDd+PcUNlqzErIH9AQropvdKG1TXgWF1Tx/QbNRwh6ZCmq6n25Ei6pobrtQauA3DvVh1aH69DpVODHukCrAe5m0Dh4cq0g02Hun3fMhhVn1M2ALFW5H9CRe1fq4Fm8DR3b6kNz2wmU3BmxDWi1C2DUnJjhONAqMA9OdqGrByvQycGAeaBJkYL3yTd60Ntu96P7doLuAi3KzQCcq+IZmFEXVXErIGsdiosj/ty3rzehs5tdaH27H43upPcPtMoFMGqOv3Eb6OnxFg4yH0tBiwG88kQAfecDh9CVLx/I50efPIC+/HA5ev/9XvRrF/zo5ox7QJNyKyDH2zhfBMBfahC2kY0rcpAlV72tQRXf4Kt4EiUPj+wP6C11oNUO1Z0Ium+qF62O1BZgLinol2wH0fc/egD9118cRE9//mABanG+Deg/8XoP+t3b/Oje7aCrQHOZ3Mstk9mh+p25lW1q14qbtbVUax91cc5O1NgStJahutNApwRD7H0DjfP377kK/f0fZvPNP7kKfe8jV6EfAPInPn1AFvjjnzyIvvT2cvS+l3vRq8/60U1T7gFNCl7ZditXxeGV2XKlJZDFmPUelHD9eNg2oLmlshtDkkfsugH09HgzEfK+gxbn6++9Cn3nz65C3/9Irop/obiKP/O3e/mn9x5Cf/4aL/rtm/3ons2gq0CTcvNUOL8+/eXL1kJWixz3b7thotI2oMdhiC13ZrbaWXyzQONZ9eGJTlNARyZ70RoMsXeTAWeAJuVbUMW/C1X8e39+AD32qULQ4vzw4wfRX7/1IHr/Ax5XghYHGkIg2E6KtO4XN/ughHu5/eJV6Fy6Eu3E9hd0Ecx9BD07046OJ+DvMNYujTmjDnR6shMdHwxymB0Nms/f/UE2+H//8wevQv/+4QPoPz96EP30b/ZAf/GRA+jdr/4ldP+xABWgiyt47p04vDLD+8VJVdxszKTgj985W4WuHa3keret9tEHenOigcMsCzqjDnQGZrF5yK4DTco/vB/++Z5f4jDjvOJ4gKtetIEmP4tnV7fxw/T9OigBd325Car42XS4oIqrAT3eUYGmJztQbD1d0G3VUtAKz95SkPGs+nYKuswO+OVBZ5RB989G0XpuiE0VaJy/ekcxaFJoA82HX+gDbZ24Kn43PIvfx7VT2p+DEnC3mTugiuMOrEcHoDljDxn0egTaPi3t9Vx/AbwXPwOr25ZhjfrIRjJ/1KvloEW/ju82I8S8MNPBQeZDBJ0hhIB5KNONdgcDRMwMtExoAy3RRx3dOZPdhPJyiWF5KQ5KwI8JN8IE2+lUCK1Ac8ZjAF3qZBR+cc6dy7Xo4moL2lrrQVNrca6KC4FbDZqfVd+cbCjATASdUQd6eqxFEjIDrTLX59ZmX08h6CLg47kqDgtfMPCH1qr37bAEOcxSuXG5Ee1C15eFdZhMWt+r4laAxrPqOzAZKMZcBDqjDDo2E0HL0B76SNzPQJsJWhzaQJPW4t8IXV/uxJNti9nXVftxUILe5o+4ip9faUWbqz1oElfx3FJQubXqakAvzHYQIYtBj050KIIemu7mIPOxFDQscNi8PRN+1a2Z0Mdvmqj4HyOgv+JA0HLIaQFd1IF1IsgtX30xPIvjybZXru3PQQl6d7Xdut6MTm12o5WtfjS8XbxxQwn0xni9LGbVoGdi3BBbiNly0EUND2bCA7dPh2+G/B6sS/66GtCnYFiyGG8C0AdcAZrPzfh10SR9oCX6qHNVHL+XfmC1yraYSXnxej26dr0d7WxF0PRWEsUFByWQQCthVgM6Nr03xDYL9G7C/6Xzw+F4mZHr1vXKIMDehp/Yvwzf1J/jb6wY9FaiBg13t7imQotBk0IbaFIVxwtf+L3iela3lbp5hDC35Kr4MlTxIajii7PtHFQzQA/DQhESZCOgT6UCbysz+zqZ9D4KgfeNPvSc4QB67lgQ3j9WoO1ENUp1NlEFWhY4BaCJfdRzVfzFuK2TzOo2Ox2UgP88141WqEKsBLorE0Mzue2O5oEOXjqT9t9QZsXFgxZnNRamHrQw/O9LG+iiYTpuzijYK46ruJ0OSsBbXDEarZhJoPun+9DGUE0eohmgTySDX9xN+WNlVl2SoKNZ0H//gavQV3NhoItDG2jSbjloSsk1hMAng75kwXrMUsE73vRAJoEenuri/rewshoFfWow8NYyqy8toEmhHbRVyJ3c5BE/ouCvAzdUx9tJl6oshYxXsV07GoSFLQFTQK8LqrIZoE8MBp44kwpcV1aKyyhoKeA0gxaGe1VGGWjiaShT2cUvd+GDEhaqTMOMt6dibBizWaClZqT1gD6ZDH7u5Gigt6xUl9mgSVEEfcLdoIkLXCgDTT4oIbz3LK4D8y1ToTxks0DLvS/WChpmsd9RVuqrFKBJwDHo97wuGxpBKwGnsa86t7oNH5SwmB2mS0F+qWCIbRZojFIOszbQfrQV9aGduK+OCtA4QtB37ZSji8N+AAevzCbwaq4wdaCLbu4JdlDCc8fwjHquiudemeGTUU4kA0TMekHzKM0AfWzABxtVPGixu5xe0Hdulxf9/ufTfnTdSAAfGs81AqARNDsooTDXjoYkIesBLUZpFPSRfh8HmQ8DrZALQ4Acqjhe7EAjaOoPSjARNAmlXtBH49khthDzPoL2OQL08URxzqT86CJUcTxUvw6eqWgDreWgBAZaHrNe0MehMq/mhtg2Au1D4vCgxyON6JpN2Nd6SwX6g9d60Wd//5BtQItzAv7c52Co/hzA/bzxEJWgi55DFUD+xg1+dOdSkArQckNmPaBxZSZBtinoSg40KduTdeiF5yrRW+4LoA+/xWMb0KScxlV8OFvFrx0JUgeaONnEbcSoQJ/5bU++3fIPPnwQffa3POhdd/u4dQFuA62EWSvonX6fLGbbgV6LSYMWZyLaiJ6zVY1++dYK9O5fhSr+yCHbgJaq4tcAbnyT4JuLNtAPnQ5AixtAnGcAACAASURBVGX5k1B+9jcH0dcfKUd/9iovetNz/egOiSruBNBqMKsFjSe/Vvs8aKmn3Hmgk+2NBVELHGdnqg7deTaM3nyPD334tw5Jgv6dew6gC6PekoEmVvFBPzo/FEDPAeR4K6nbQd+YCXKr+b76R9Bi+U+zp6H88OMH0E8+K38ayg/+H/RRz1XxB3NV3M6g1UJWC/po3MdB5iMFeSEX24MmRQ51oq0BRZpqUaK1Bp0Z9qJ7j5ej37nrIPrQrx9An/rdq9Cv3XxI1ey21aDFOSmo4vi5G28ndSNoUr7xx1ehf4Me6v/xkexBCVK4cV/1H3/mIPr/7ypHf/KgD73pWj+6a7HCNqC1YlYCvdPvLcAsBXrB6aDlgPOgB1qq0dVxLxce6Llhr2rMpQadz8BeTsPqn/PpbBXXUrGdBlocrop/EB93tFfF5U5D+fcPHUJ/+QYPeuQlXvSas4F9Aa0HsxToE/B9X+krL8JMAr3gRtBcOrIZaK9HvY01BaB3E8VxAmhxTiR86Cw34RbkNtO7FTRpFx0+0+zbf3oAfRcq+X994mAR6n/98FXoj15zFbpvu7Sg8VpsvZhJoK9O+IiQxaAXJEItaDXA7QaalPyz+DCu4hWuBS3OV96dPZkUH3f0pUeuym+6ednh0oHmd0qZBXo75pXFzINeYKD1xQmgxTkJP+G51W0wTMe7i/AqNzeCFuYvH/6lAtCmHpQgAZrHbAZovLECr8VWwoyzwEDrB300XhgngCblrGB127UjQepAGzooQQRaCNkM0HhjhRrIS93ZMNAmgibFCaCLqjieUYcqfi23ui27hJU20KoPShCAJmHWDRogqxliCzEz0CUAbTrwgdKG/7viNeq4emeb8gWpAy2JPAdaCrMe0NwQu8ejGTMDvQ+g87CFcBwAWpxTgz5uvziu3jdOVFAJmkM9UiGLWSvoqzUOsRloO4Ie0ADcJqBJOYs3oXCTbcGCKs5AK0PGK752YIi90qsfs21Bn4D90BB0IumlE7QcchuDFr/mO53ywcq2vYMSGGhyTuTWYmPMSqDnux0OWhjcaJ9a0Lkci2fjBNCknM+9MhNOttEM+uoBfx6yHGgMmQ8D7ULQpDgBtDhnclX8pkyAMtAwi93vKcJMAi3E7DLQlWgQ1mMz0OriBND5yj3i1XUaihNB47XYqwTIJNBizEZAc8tCO2wImhQG2hrk+wFa7UkoekBfXGpAh1ON6MxoLbp+srLkoPHk14oMZh40CbIR0ItOA60InIHWBdwOoJWQawF9cq4JTUc78pnrb0ObyWa0O1SPTg9Bb21Aes1IyBLQm5Fsny8l0HKY9YBedANocfDWSR50X24/NH8zHenPhkbQSsjtClrNSSgk0Ecz9WiqrwXNRNsLYBekr8lU0McT0OdLsBNKDvNyj3mgic0O3AQ6lavcUqBJmeoKoLWonyrQwugdwZQatBxyHjTuRrMzXVewP36ouwWN9bYA5FY0FWnj7o+p7mrTQB8h9PmSgszHDNCLDHRhVvu8KNIQRM3VIS4tNSHu/4+2B9FCbwAdhm8ULaBJcQJoPp9++16vODFoYQba6rjmF2aAvhqq8maU3EpXDrMZoBcZ6MLMdPlRa00FJJQHTUpXXQUabAmgyc4AWon4qQKtBJxm0LsJ+Va6cpiNgJ7vOqTYJJBK0BsRL6oLBbjUh4KoIQyVuqoCtQHyluoKSeC4iscag2i4LYjmevBPaB81oMXJru5zFuh4axb0ZFc1LHYJoOdNagedPUeqXBE0CbIR0BgzA60CNCn14QBqqAxyVbxNqorXhLl014fQYFsFmujwo+U+H2WgxXEG6NHOqvxS293cVlJuCWuuIQQZtB+2O+4tFJFDJYdZD2geMwOtE3QRcL6KQ/Vuq93DTEoLJNZcgUbaAmgeqvhOzEcRaGnkGPRDFzzo4XsOoT9/80H05ffZAzSxAyvsNNuF4NZO10PvtjPpYNFzcSlACyEz0CaCLgjAxqmvrEANMExvBeCtCsi7oIonm4NoqtOP1iI+ykAXRvh3feG2B73hlkPofa+G3tu/Zx/QxwY8iu+SrQZNwmxb0LDX1vGgSWmorNir4rVk3I1V+L8Jor6GABqFKr6Aq3g/PaBJn4v/u1+X8aJXnC9HD993CH3kzQfQl99LJ2gpzLYGjTfQC+MG0OLsVXE82RbkMEulszaIEs0BroqvwLM4TaClgPNV/E1QxR95lQd96uFDsqDf/tBBR4Ne7s3GFaBx1vqrXAVamJqQH9Vyvz6AGisD8KwdRE0ywHEVx+/FuWfxbj/Xf4oW0KTM9tZw39+VoQZ0y8kq9IYXBdEH3+SBZ/EDHOhfu8uLRiPyp6rYGTSPmYF2EGhSaiH4480AXL6Kh1AnvBfPPovjDfM+qkDP5ECTcusJdYccmgfaYypoIWbXgRZuuKABdDHwbBVvqsJVvCJXxUPE4HfmkYa9GXU9VdwNoNXGHNAe00CLIRsFzTXitzNoUtwOujgBQA7P4+FgftGLFPBsFQ+hREuuikd8rhpyGzmZ1DhoT0GMgpbCrAd0wckaTgMtBVwMGm+fPNrvDtCk4M+Jqzd+FpcDjmfcY40V3Bp1UhV3MmitwPWD9pgKWg6zVtBFR+U4HTQffOokzkBrQ34/NAaNI/6GuQG0OFwVr8wufsHBmKXei/c0wHvxlgo0jXeaRXyuAa2EnAc93F4l20e9ELTHNNDzXdmYBZp49pXbQMdb6xVB4/e+bgMtDsaN34vj9edKq9u4Kt6U3Wm2mHsv7hbQwuYX8bZa7t4QgiYlC1o+WkHzmM0ALXuYHQPtTtBS78Vx5eZ2mikg764PQhUPogw8i68TqribQe/EzAUtxGwUtOLplLSCruWGqXSBLgYuUcUJm1H4Kj7Wka3i+AQIBloetBiyUdBK1ZmBlggtoItSmZ1Nb8ztNMOR2y/eC6/M0ngraXcQbfX7GWgBaCnMekArPTcz0AqgZYG7GTQOaSspfmVWJbOVVFDF402wlbQTdidFAsQq7nbQXBPALvNAK81qM9A6QAvDQ6MFdHH4Kh4AwIVVnLTCDT+LD3ENIYLQeN7vatD5rp4mgVZ658xAmwhaHHpAkxtC1HKr27JDdblNKPjjcXgWH28PoKVeaH8bcwfogja9BkErrQazHWhY7PEoXvDhJtBKyN0Muq7o65JdvloPVby1JrvCTQ45ruI4q70+x4Em9t02ABp/3LGgxTFy+qQdQRfiDlAEmrBGPeznqngzruLV4p1lFaimwl90P9gdtGQjfZ2g+Y8z0A4BTQotoKW+Jg2QyoAPQMv3JMvYDLTsyRgaQYs/zkA7GLQycPeCxqmHyuwk0DxCs0CTPu4q0In2hqLQBFqcWgaaC94+afRkUqOghRDNAC31cT2g8ydqOAG0GuBuBl38Z6AXtJGTSY2AFg+TjYBWilbQBeddORE0MUWgqwo+t5tAq0FOE2jVJ5PmQI90qActNYGlF/RSj7mgi06idA3oXOJt9ainsboItDBH4u4DXbS6jWLQkieTAui+3H5occdZEmi510t6QOcPeTcBtOQ50Qy0W0GTQi9oHHx/SIEW5ljco7j4QwtocVU1Cnqhm4FmoNUCZ6ChSpsHmvTMawT0QjcDTQQtvpHpBE0IA20aaKkZaT2g+S2ZDLRK0KTQCLroz81Aawat9K5YK2hhswQG2gBoEnDaQBP/Lgy0bHU2E7S4+wkDbSJoUtWmETQJOAOtPNTWAlqq0SADbTFo9dsr3QuaPyBAzw86N4BWmtXWClquBbAtQR/p9zwKQXzcBFoKOW2gVf+gy4GuBtB8H3UngZZ736wHNP6cjgfNZ7HPnaCNYHMLaMkfdCLQpNgVtNICEi2ghRWfgXYYaC0A3Qya+3OqAI0z22cf0HgVmdLyTi2gxc/iRkDvxG0EeqE3jAZhiR4ObaClQDLQ9gLNr/E2A7TUTLle0It2Bk0KTaBJMKkGLdoPvR+ghbuvjIKWe4+tB/SiE0GrAc6DjrdWuw60luG420GrPZXUDNCkvdFGQCsdJq8FtHgRiqNBk4JB4y1yGDT/eYVbJ90EWg45baDVnEzKg8b7ofEppGpAS3Uu0QNaCbJW0Is0gE4ogM6fbeVS0EVrsikGLW5+gUHzDQ7ERwzzEYKW6ymmFbRazGpBLzLQlIImHudDJ+gBOE5WCTTO4X7lJoFaQGvBLAd6pdcLrY798Dm9gNfDQAtB6zn9wjWgZYAz0OaB1gpZDvQaQN6Khguy0VcBwAPwcR/8fh4GWs8JGK4EbcJGCwa6ELRezCTQ63BOmBgzKZvRENqOhv9svS/8oo1oaGa9u+wQ9aCVgNMAWlcjfQZa8f2yVtB4iL0ZqVCFWTqhL2xEKt+4EQmf3uyp6KQetFk3rtNBKwFnoI1DFoJe64MhdiRsEHNuaB4pyPc3IqH3bUTDd2/GwpkbhsoOjHVXBhloykGLQztoszDjrPcFTYFMwEzMYlfoU4a3TzLQDLRbQJsFebXPC5hDJcO81hd6cqItgEabA6+1ZD80A00vaPy1Fd4LTgBtalWO+OF5OSwZ06tyT+jSSIsfDTX7rQO9GnUvaNLpFgw0HDkLX9PKYDFocewG2kzMm5GgLGYtwNVgznRWcJD5MNAmgVYDnIHOge6zE2hzh9haMUtFCfJqbogtxGwpaO70yY7GgtAEmnxGFQNtH9BmTnz5SwaZG2J3h54cbi7GXHLQWoG7DbTuiu1C0EZPJjUG2sQhdjRYUsyZjiARsi1AKyHnQQ8AaP6sIjeBVj0spwS0lpNJ9YM2B/IaDLG3YyH4PSq5WI15rS98abwtIIvZlqCTgr3R+dMnBaCvFmU76i7QROCUgpY7mRSDxnvlRzoqC/fHS4I2cxY7kIcsFfOH2H5FzPYH3cZAE4+XpRl0/oc9GbQ4WdBmYfZws9hKmNUiN2OIzUC7ALTVwN0EGp8+acUQ22i2wYfCLDZSM8R2JWjhhgsaQZuNnIEuzEZfwFTIcsGYF7qgKrf4NWN2JWhSaARtBDgDnUufh5vFLhVmnOn2oC7IVIGWAk4TaC3IGejcEBsWRx3prxLEOsjrkRAaaw2gVKOPgdbbgkgvNreAlgJOO2i8FrsQslyMY17sruAg82GgTQCtBZ9bQRv9czoftAeeYSs0YJYHrgYznsUWYjYCGr/agipvDPRuwvuosK2uW0DL3egMtMQ7cweDXuvzoZ1Y2CDmbDa5FkJ7IQ6xYRZ7DCa+xJj1gh62ArQwK1H3gd5bk23sB4KbQYcDXlQd9CLSHnm7gtY2xNaGmZSFnhARsl7Qwwy0OaDNHMa7AXQtNDaQA80Hb5+0C2j8/LrcU4HWe3HltB7zNGGIrRf0MCGWgV6CWTt8wgFtoM2aeGOgrQc933UIzXUF0ExnMJ85eAe80FUBrXYroQ9YpWmQV3sruCF2uslnCujh/QJNCk2gzXhd5jbQ3PnQRk8mNQgaYyaBFme2MwscV3HouFlUxdVgnodRAIbMxyjoYbuBVgLudtBaF7i4GbSeU0mNguYxqwFNRJ6r4su9IdzLSxbzVHugALMR0PzHbQ9aHP7sIgw60lyLkq018M3xceFvCjeBVkJOE2jVJ5PmQVepBi2EbAQ0H/zKCQc/F2PkS91Bbg32Rl92LTY/xDYDtPDjzgQNiTXXSYLmsxHxuBJ0wQEBlIMmAY/n9kNj0PzoTRgxaBJms0AXpTNAhKwXtPjjDLQLQJMb5NMJmjtquLVWFjSf7ZhHErNloDvMAS31cQbapaCtAs5A7z9ouY9TAJrUuoc+0KRNFgy080ArhVLQysBpAG1WC2IGmoG2GWjSgej0gTbr0AAGmoG2IWgxHvpAmxoGet9BQ/N9Blo+9IEWf50YaGeAHm0JGAdN2g/tLtDFwGkDTYocaPxn5kEx0KUBjTFbBhpnJepW0H4GWgo4gOb3Q0sBY6DNBc1DZqAZaNNPyRR2LJFDNtNjH9Dz3QEOYSlAG4UsBi3GbClofPokA81A2xk0tyQ0B5oUM0GbhZkHTcLMQJcYdOHrInpBc+dDGzyZ1Ajogp1XMqCVgKsFXSrMjgGdANDHB7yuAk1+J0wvaK3A9YIu2kqpAbT6BEyHrDTUtjVoPhzopj3QWdSFcRNoKeA0glZCzoMe7dzbPqkEmtjowCLQVmF2NGhcpZVAH4l7XQt6D5jg81AMuvBk0roi0OLwoOV6itkdtNwrKgbaDaDFYaBlGxwcH3AuaLkFJO4Gzd/ENIKWQc5AOxe03PJOekCTQiNow78fA71foJWaADLQMsAZaAbaTqDVdPVkoGVx61vwwUAz0GaDVtuml4FWAVrrii73g+Y/BwNtNWitfbeVQI8ZB+17NLuKyz2glZDTA1ocBtpM0Hoa6UuBHoF/j2Mi6MKswtlWbgJtRpwPWh75Huji+4GBVn86hlbQPGYGmoE29ferD0uDFiZDMegRA+dWkUALMVsKGp8PzUAz0HYHvQD7ofGxNnysBM2jMwO0GHJJQCfbG4tCM+gaBprLZHe18ZNJDYJe6slGDJoUM0AL0RkFPSKTkoPWAtyNoPV02HQraK2nkpoFmsesFrR24AEiZDNAS31O24CWQ86DHmipzh9OB00JXQVaDXJaQGs6mVQHaCFkI6D5zHbuhQRaCp0e0FLV3hGg+W/eQHvuOFkRaGEO97sPtFldRt0AumjUJgCN98qPdakDTcJsJujCBGXRaQUtN3xnoJ0IWuef3ZWg+eYXLTWqQUthdgJouck1BtpNoFX8XRho54KWe4ftftAa9gi7FrSp+6EZ6P0ErbQohT7QaoG7HLR4DToDbX/QKRW9yBhoKeSUgSaFgbYHaA4yHwbaeJ9sWkGTgDPQpQVdgJmB9lrW+J5G0Ea+Bgy0dtBFmA2Axh8zfJzsCdgPDUF83ATabOBOBK3l65AHDWdc8X3UGWgyaCJkA6D5j5kOms9qLOw60EaRuwW01NeAAx3YAy0OA53DJ4dZB2jhxxjoElUvN4Pmw+2HlgHNJ9NrH9B4+2RpQQdMA036mIWgK9EgfANwaAIth5yBthdofj/0QleIELNBB/IxA7TUx0oCWhzaQAsPi2egsx1L9hu0sMEBGbQycPWgA6aClsu+gFZELgKNt08y0Ay0GaBJHUvUgS6OOtABOkELw2+bw6D7cvuh89sl+/fCQDPQePvk8YQ60FItiPSCzuAjZQUpBB2QDJWgU7mqLQcaZyNCAWgdB9W5FXT+ZFIMumkPtDhi0HI9xcwCzWemM8BAM9A69kNTDJrbDy0Dms8xFU0CGWi7gda5XNHxoBWQM9AMtHNB69hN5UrQ+/h3ZKAZaGtBKwCnAXQpkTPQBkGbcKY0XaAJwGkEbRVwBtoA6EYG2hTQpa3a9gRt1teBgdYJutG8TLRVGAN9atDnKtDWIncOaD1fAwZaI+hGc4M/tymgIUgcN4E2D7hzQav5OuRBwz/5lX04DDQBtMmQ+VgGeq2/ioF2Oeii/dCC42SFoMWhGbSaJoB6MTPQDPS+gJ6xEeiFniCag+WaOFaDVtvVUy9my0GLd1Ex0Ay0fSq0h4sQNClmgdbSplcP5H0BrRY4A+1+0EZOJTUO2qMatBxwNaD19N12LGgp5GLQeD/0UcB7tJ+BditorSeT6gftMQRamPzhdBKg9TbSdxVoHH6L3EBrQ77BAQ9a/A3b6Weg3QpaDjgPeri9Ch2Fz8lHGrSHGFNAi4JBGzkZw7Wg4631DDQDTWx+EW+r5e4NMWhxsqA9pQXdwUAz0Ay0JaB3Ygy040AXHOPCQDPQDLR7QBed00Qz6BIfzMdAM9CWg5ZFThPoEpy+yUAz0PsCmo/eI25cA9pk4Aw0A20L0NpPwHApaFHrIgaaQtCweutRfhWXm0DLAacFtNYfdAz0/oE2bT+0ELQwRk6ftCPowps6wIVG0HLAhfuhxfcDA20daFMbHNAMWhwaQRfsh66QBi1MhmLQZu+yMr1jiRzoRHsDVaCVkTPQdgK9nNsPLQZpFWgzt01a1oJICbQ4tIEWppaB5oL3Qxs9mdQoaIxZCrRa4GpBm91qyNKeYlpBq0HuZtDkPwe9oPWeTGoENI9ZLWgp5GpAW9E3zPagiyIA3dNYDaCLTxh0E2gl4DSBVn0yaQ403j6pFrQQslHQcuFBW9VqyHmgc4m3SYPONzyIuw900cq2cIBq0MSTSQF0X24/tLjjLAk0CbOVoK3sG8ZAuwK0OPSC5o6VhftDCrQwx+LSmO0OWrJrqNtBt1bRCFoFcgYaqrQzQcu2AXYzaD47/T402w3PLa0B1FWnDpD7QIvCQDsStBxmakCLg7+ZK31+NNYeQLFGP2qtpg808c/OQNsW9EhLIBsGWl12Ytkqnm71o+46jIU+0GqAM9ClB53HzEDrz4kEruJwYl+7H0Ub/Ki5ij7Qph4ny0DrAl2A2SBoQ6dPJurqfHBW0WWngiZlG6r4TLcPDbb4UWcdnaD1Ppow0NpAF0E2CHqiPfiGMqPXQL3n0eEmL5pu96DFHg/ainiedTJoUhVf7vWh0TYfiuAqXkkfaLUTinU50NUAml/Zx0BrxKwDdLrJ/8Op9oqTZWZcGDQECZNo8KCRdneA5lELswVVPNPlR0lYDdRZSydoEnASaHEYaAXMGkGPt/o/mWnzNpSZdZFA4yRb3AtanF04InVJUMVbqukDzf05VYDGme2zE+ggmpVZl20maH59t1mgx9sCrysz+5ICnYAbO9EUQsnWaliDWwdrsxtdC5oU/Cw+2eFDA01+1FHDQNsRNF4SyoMmxUzQwt1XRkHDEPs/JlsrjpdZcUmBJiJvCnCVOwmHzyUAq5tB4xyL7wWvK16AybbhXBVvqqQYtGg/dKlBC3deyYHWC1wMWrwv2ghoGGJ/PNPtrymz6tICWphUA/7LBlGqOQyru+Andnu9JOhUWxVa7/U+uysxo+4E0KSsR3xoCqp4Ar7JHbX0gtZzMqle0OKtlFpAi7PQHZIFLdW1RC/osbbAa8usvgyBJqUJkEMVH4TdNPhAskRTuODjo81wQ3R60Fqv9wqcPvmsk0GLcyTugxsMboRWH+qr36viNIKWAi4GjfdD8yeRKoEmNTowClocNT3FtIIebfF/f6I9dKSsFJfpoAviL/p3yXpvQdLwk3CyDSalur1oM+J9Ft6LX3Eq6Dzsfk8+q31eeL+YfRZvr6EXdPHJpHX5BgdHCMcM88AxaLmeYmaDzqbCNNATrf6PTrdWhMtKdVkL2qcImpQRrop7s1U8bryK7ydocbZjXjTXBT/IYOFLbz1e3cZAS4HGOdzvXNCjrcE3lZX6siNocVKNXq6KzwOEjT54Fk9oq+J2Ak3KikQVZ6CdCXoY/pt4nQfFa311DLREEqIMQxWf6YBVYN3eK1crVHG7g+aT79IBW0nn4BFkqDVbxRsrAwy0Q0DjybRIjQf1Vpcz0FpAizMIVXyiFfo0QxVfhyp+XFDFnQaaFO5ZHGbU47n34gy0/UAnGrwcZD4MtAHQpOBn8UwHN0y/DCiedTJocbZxFcfP4lDFI6IqzkCXGDT8u1itpwAzA20B6Hz1bshmCDahZGATynIPgIhmZ9SdCloYfiSyCavbpjuz78XxszgDbT3owSZ4RSmCvK+g4UZ/FN/sNIAmZbwVJts6s1X8mKiKOw100XlU8HdYgh9eI23+gvfiDLQ5oAdEQ2xbgRaHFtDi5Ks4TEptQRUHMFecCpqUzShU8S5cxQNFVRyDbgjD4pie4l/HQAtB+1F/nUcWs+1AKyF3K2hSxlrg3XEnnmzzXIaDAZ51Mmhx8J93AQAPQxVvqfJx/1/p1+DNGW4GPS8DGt8PkZpyyWG2o0CLQwtouSqOn8Whal1xKmg9sRPo5Z5yaMyB1yj4ASmkK2gcdBcZNL6XMGQ+rgOtB7kbQBOfxVuyz+JrUMW3oeuL20EbPZnUOOhyySzhY2a78VsAPyRoCuj+2vICzLKgq7JxBWgl4G4FLUx2jTq0dYLVbfyM+k7Uc8VtoI2cTGoMdLmmFFTxrkAeuRrQ+PsphiwLusrloKVueLeDJoWv4pu4ikeLq7jTQWs5mVQ/6HJTsgT98zIdviuwEwrmR4JE0PE6acx9CpipAq0HuBtAF+0045ozQiviXBWHm/eK20BLnUyKQeO98iMdlYVHI0mCLjczV4abs+h6csHLNfFKL7wOe6otiKI12X+vCnQVOdSCVoPCjaDF4Z/F57I7zZ7FM+quA803v5AAXXTs8IC5mBe6yp/FGyd4dD0KUQRdxUDrCi2gxcGbUKYF+8WPxIuruJtBH4ubB3qq7dBlMTpDoKsY6H1B7mTQpEy0Cqu451kGWnFS7MpIMxmdHtCRXBjofQLuNtBFbxKaPLBfHO8088ASVg9evnqFgc5mHg+xa6XRaQUdYaD3H7nbQZOW5o62eGC/OLRA6vHAJhRzq7hTQE+0lV9WQqcFdISBtkdSgtACumjtPVTxKb6KR4xVcbuDxkPs4SaMzoPMAB2RCANtA9Ck0ACalAnoTjoH+8VXe7yXr9ZQxe0MeqYDD7E9HGYzQEecBnqoMRAZavBeDyub3ga9u75KI2izgTsFtHgV3wi0z5mG3mZ4Rj33LO4o0BOt5Zd5yGaAlqvOtgUtviaayzzpFt9qqtH/Cri5PwI3zH/RBpqPXmxOBU3KJFTx+Y7sjPrxuOeyHUHjIfZQYzkSY9YLWu652XGgSVeq3h9LN3ifB3273j7Y4PsajaC14HMTaFIVH+2wD2jxENsoaLlZbdeALj4ovsw3UO9dh6VyDw3UeT8KN9V/0wZaDqSbQXNptQfo8dbyK91VhyQxawUt985ZK+j+Gs97ypx8Jev9/ckG743J+vKH4VXR12gEnU9DLi4FnYQzzZLNcNwRwE6qOLTQbNB4iJ1qPIQwZjNAy60G0wH6mVjtoReWue2K1ZT54/XeTajir4Iq/nG48f6HOtCkuAF00d/Xj5JNFQC8ClKXmNmqAQAABQJJREFU3YBhEeiZ9vJnI9V7mI2ClsOsA/TXY3WesTJarkSdPz5U770JZtPfAc/iX6cStAxwx4ImBar4YK6Kk44e7m/Jgh5uD8MadekZdSHosZbsEFscvaCVMGsBDW18Hymj/Zqqrg4km7xbsI3wValGz1/AzfkYdaAFcRVoQhVPNIXgbPFqropj0AONFfnludx+cTyjznV94VosX+ZB4yH2YEMxZL2g1UBWDbq6/GloGPiCMnaRr3SzLzHU6L051eB5J9w8/8BAuwS0aH39AHwepU01cB9wxx3115VLYtYKWgtmJdCwh/qr8QbvMFOrZeFLZ7gCFr1sQwX/lVS95xNwAz/OQDsftNrgP6ccZi2gtWKWA91f63kn02nWe/EmXzJd73/+YIPnXXCDfYN20HpR0wJaD2RJ0DWHfgYNEm5lCq1cj94eCsFE206y0fOawXrPJwHjj2gD7dbDEoyCNoJZDDpW4/kKHH0zyMTtwzXc6E0l6/y3QhX//XSD75s0glYC7nbQvQYxC0FHa73vYKpsdE00ByuHWwKH042e18JN+Sl4Ln+CNtBOPCxBD2hhJ07DoGvKfxKv9d7EBDlhwq3Bm4ZNKLfBId2PQL5FI2g9wO0MWtxa11h19nwJr51gUhx6jTYFqtLNgaNQxX8Vbty/TNZ5f0wbaLsdlqAFNKnxvV7M0Mb3bUyEG2fU4T3jUIPvdkD+7mSd759oBG3WbjKrQMudL6XjmflSrNZ7A7vzaRmmNwaq082eYxBcxT+drPNcog10KQ9LUAKtdGictudlzxfjDQej7C6n/Bpp8Y7ATPoLoIq/h6viFIJWA9xs0GpOgVQ9xK4tfyu7k9lVJrEJpTbR4Ll6oMHzumS97zPJes+TtIEmATcLtOpTINVhfiJa472O3bXsKtO2X9wzmmzw3QH//ENY/PLPtIHWe1CCGLTqUyBVgI7Wej4XrTnUw+5OdpUZ3y/uqx9s8u9CJX89VK+/Aug/GaQQtRJwIWhNx7oqgI7Vlr+F3YXssnbCrdkzlqr3vRBWt/0R5Nu0A+dXtykNm7WAhtdbj/fX+C6yu41dpQde7W1INvpPAu43wM392cFGz0/pq9rmgY7Ulv91oq68g91Z7LLNlW7yjA/W++6Cm/29AP07DLQ60NEaz5vZ3cMu21+pFm8jLF89lYYqDjvO/gb2jf+Mgd5LpNbz3/C8fI7dKexy7DXS6JlMN/ruTjV53w9V/F8pBv2ZeKOnhd0R7HLVlWz2NMHmk9PQ1umNUMU/B3nK7aChEcEb2XeeXWX07Bf3TA3U+14Er81wFf83t4Duq/b8MFrtOcW+w+yi+sJD04FGzxl4TfQbgOjzsNDlaaeB7qk+9KkovBlg3012sYtwJRrKMwN1vpfAEtYPQBX/dzuDjtQe+nX2HWMXu8q07DQrbx2s9Z2FTSi/CdtKvwCHF/58v0FDR5H/hF5fu+y7wy52lZnx2sw/A6eg3AMTbX8Cr8y+W0rQsFDkE3gjDPsusItdljWEKG+DfeLnuSre5P0iQH/GCtBw9Myvsq82u9i1H8ib/bNwvvi9uIrDs/j3DIGuKf8BnAd9lH1V2cUum1yD9eXtsAnlQqre+1uA9m/hn79QAxqaEHwsAn3f2FeQXeyy9/V/kk3+eaji90EV/xBMuH1fDDpad+jV7MvELnY59BqpO9QJm1Auwl7xD8Ua/KxpH7vYxS7nXv8L41KhtQ+H9vYAAAAASUVORK5CYII=",
          front: null
        },
        basket: {
          className: "Basket",
          back: XN,
          front: YN
        }
      },
      iN = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      wN = (0, ON.forwardRef)((function(NN, nN) {
        let {
          bag: eN,
          contents: tN,
          pile: ON,
          capacity: VN,
          full: uN,
          children: KN
        } = NN;
        const HN = JN[eN];
        return (0, gN.jsxs)("div", {
          ref: nN,
          className: BN()("GreenvilleBackpackBag", HN.className, {
            Full: uN
          }),
          children: [KN, (0, gN.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: HN.back,
            alt: "",
            draggable: !1
          }), "rucksack" === eN && (0, gN.jsx)(bN, {
            contents: tN,
            capacity: VN
          }), "basket" === eN && (0, gN.jsx)(GN, {
            pile: ON
          }), null !== HN.front && (0, gN.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: HN.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function ZN() {
      for (const {
          back: NN,
          front: nN
        }
        of Object.values(JN))
        for (const eN of null === nN ? [NN] : [NN, nN]) {
          const NN = new Image;
          NN.src = eN, NN.decode().catch((NN => {
            console.error("[greenville] bag art failed to load", eN, NN)
          }))
        }
    }

    function bN(NN) {
      let {
        contents: nN,
        capacity: eN
      } = NN;
      const tN = [...nN].sort(((NN, nN) => {
        let [eN] = NN, [tN] = nN;
        return eN.localeCompare(tN)
      }));
      let ON = 0;
      return (0, gN.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: tN.map((NN => {
          let [nN, tN] = NN;
          const VN = Math.min(1 - ON, tN / eN),
            uN = (0, gN.jsx)(sN, {
              item: nN,
              below: ON,
              share: VN
            }, nN);
          return ON += VN, uN
        }))
      })
    }

    function GN(NN) {
      let {
        pile: nN
      } = NN;
      return (0, gN.jsx)(gN.Fragment, {
        children: nN.map(((NN, nN) => {
          const [eN, tN, ON] = iN[nN];
          return (0, gN.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${eN}%`,
              top: `${tN}%`,
              rotate: `${ON}deg`
            },
            children: (0, gN.jsx)(TN.e, {
              itemName: NN,
              amount: 0
            })
          }, nN)
        }))
      })
    }
    const sN = (0, ON.memo)((function(NN) {
      let {
        item: nN,
        below: eN,
        share: tN
      } = NN;
      return (0, gN.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${eN})`,
          height: `calc(var(--rise) * ${tN} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((NN, eN) => (0, gN.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, gN.jsx)(TN.e, {
            itemName: nN,
            amount: 0
          })
        }, eN)))
      })
    }));
    var cN = eN(99),
      oN = eN(21),
      yN = eN(2392),
      CN = eN(1441);
    const MN = [{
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

    function DN(NN, nN) {
      const eN = NN.getBoundingClientRect(),
        tN = nN.left + nN.width / 2 - (eN.left + eN.width / 2);
      return NN.animate([{
        transform: `translate(${tN}px, ${nN.bottom-eN.bottom}px) scale(${nN.width/eN.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function pN(NN) {
      let {
        view: nN,
        bursting: eN,
        leaving: tN,
        bagRef: VN,
        cornerBag: uN,
        leftFrom: KN
      } = NN;
      const {
        t: HN
      } = (0, CN.D)(), {
        isTouchScreen: FN
      } = (0, oN.s)(["isTouchScreen"]), rN = (0, ON.useRef)(null), dN = (0, ON.useRef)(eN).current;
      return (0, ON.useLayoutEffect)((() => {
        const NN = rN.current,
          nN = dN || (0, fN.b)() ? null : DN(NN, uN.current.getBoundingClientRect());
        return () => {
          KN.current = NN.getBoundingClientRect(), null === nN || void 0 === nN || nN.cancel()
        }
      }), [dN, uN, KN]), (0, ON.useLayoutEffect)((() => {
        if (!eN || (0, fN.b)()) return;
        const NN = VN.current.animate(MN, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          NN.cancel()
        }
      }), [eN, VN]), (0, cN.createPortal)((0, gN.jsxs)("div", {
        className: BN()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === nN.bag,
          Bursting: eN,
          Leaving: tN
        }),
        role: "status",
        children: [(0, gN.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: HN("basket" === nN.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, gN.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, gN.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, gN.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, gN.jsx)("div", {
            ref: rN,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, gN.jsx)(wN, {
              ref: VN,
              bag: nN.bag,
              contents: nN.contents,
              pile: nN.pile,
              capacity: nN.capacity,
              full: !eN
            })
          })]
        }), (0, gN.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === nN.bag && HN("greenvilleGame:basketReturnClerk"), "rucksack" === nN.bag && FN && HN("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === nN.bag && !FN && (0, gN.jsxs)(gN.Fragment, {
            children: [(0, gN.jsx)(yN.b, {
              noaAction: "SpecialAction2"
            }), HN("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var vN = eN(2428),
      IN = eN(43903);
    const SN = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let kN = 1;

    function UN(NN) {
      let {
        x: nN,
        y: eN
      } = NN;
      return {
        x: Math.min(Math.max(nN, 32), window.innerWidth - 32),
        y: Math.min(Math.max(eN, 32), window.innerHeight - 32)
      }
    }

    function QN(NN) {
      let {
        unload: nN,
        from: eN
      } = NN;
      const tN = (0, hN.e)(),
        [VN, uN] = (0, ON.useState)([]),
        [KN, HN] = (0, ON.useState)([]),
        FN = (0, ON.useRef)(null),
        rN = (0, ON.useRef)(null === nN || void 0 === nN ? void 0 : nN.token);
      (0, ON.useLayoutEffect)((() => {
        if (null !== nN && nN.token !== rN.current && (rN.current = nN.token, !tN && !(0, fN.b)())) {
          const NN = function(NN, nN) {
            const eN = Math.max(1, Math.min(4, Math.floor(14 / NN.items.length))),
              tN = [];
            for (const [VN, uN] of NN.items) {
              const NN = Math.min(uN, eN);
              for (let nN = 0; nN < NN; nN++) tN.push({
                item: VN,
                gain: nN === NN - 1 ? uN : null
              })
            }
            const ON = {
              x: nN.left + nN.width / 2,
              y: nN.top + .55 * nN.height
            };
            return tN.map(((NN, eN) => {
              let {
                item: VN,
                gain: uN
              } = NN;
              const KN = (240 * (eN + .5) / tN.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                HN = nN.height * (.6 + .35 * Math.random());
              return {
                id: kN++,
                item: VN,
                order: eN,
                from: ON,
                burstTo: UN({
                  x: ON.x + Math.cos(KN) * HN,
                  y: ON.y + Math.sin(KN) * HN
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: uN
              }
            }))
          }(nN, eN.current.getBoundingClientRect());
          uN((nN => [...nN, ...NN]))
        }
      }), [nN]), (0, ON.useEffect)((() => () => {
        var NN;
        null === (NN = FN.current) || void 0 === NN || NN.cancel()
      }), []);
      const dN = (0, ON.useCallback)(((NN, nN) => {
          var eN;
          null !== nN && void 0 !== nN && nN.slot && (null === (eN = FN.current) || void 0 === eN || eN.cancel(), FN.current = nN.element.animate(SN, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== nN && null !== NN.gain) {
            const eN = nN.element.getBoundingClientRect(),
              tN = {
                id: NN.id,
                item: NN.item,
                count: NN.gain,
                at: {
                  x: eN.left + eN.width / 2,
                  y: eN.top
                }
              };
            HN((NN => [...NN, tN]))
          }
          uN((nN => nN.filter((nN => nN.id !== NN.id))))
        }), []),
        LN = (0, ON.useCallback)((NN => {
          HN((nN => nN.filter((nN => nN.id !== NN))))
        }), []);
      return (0, cN.createPortal)((0, gN.jsxs)(gN.Fragment, {
        children: [VN.map((NN => (0, gN.jsx)(xN, {
          flight: NN,
          onLanded: dN
        }, NN.id))), KN.map((NN => (0, gN.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: NN.at.x,
            top: NN.at.y
          },
          onAnimationEnd: () => {
            LN(NN.id)
          },
          children: ["+", NN.count, (0, gN.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, gN.jsx)(TN.e, {
              itemName: NN.item,
              amount: 0
            })
          })]
        }, NN.id)))]
      }), document.body)
    }

    function lN(NN, nN, eN) {
      let {
        x: tN,
        y: ON
      } = NN;
      return `translate(${tN}px, ${ON}px) scale(${nN}) rotate(${eN}deg)`
    }

    function xN(NN) {
      let {
        flight: nN,
        onLanded: eN
      } = NN;
      const tN = (0, ON.useRef)(null);
      return (0, ON.useEffect)((() => {
        const {
          from: NN,
          burstTo: ON,
          spinDeg: VN,
          order: uN
        } = nN, KN = tN.current, HN = KN.animate([{
          transform: lN(NN, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: lN(ON, 1.3, VN),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * uN,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let FN = null;
        return HN.onfinish = () => {
          const NN = function(NN) {
            const nN = vN.gameBridge.latest("hotbar").items.findIndex((nN => (null === nN || void 0 === nN ? void 0 : nN.name) === NN)),
              eN = -1 === nN ? null : (0, IN.e)(nN);
            if (null !== eN) return {
              element: eN,
              slot: !0
            };
            const tN = document.querySelector(".HotBar");
            return null === tN ? null : {
              element: tN,
              slot: !1
            }
          }(nN.item);
          if (null === NN) return void eN(nN, null);
          const tN = NN.element.getBoundingClientRect();
          FN = KN.animate([{
            transform: lN(ON, 1.3, VN),
            easing: "ease-out"
          }, {
            transform: lN({
              x: ON.x,
              y: ON.y - 24
            }, 1.4, 1.1 * VN),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: lN({
              x: tN.left + tN.width / 2,
              y: tN.top + tN.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * uN,
            fill: "both"
          }), FN.onfinish = () => {
            eN(nN, NN)
          }
        }, () => {
          HN.onfinish = null, HN.cancel(), null !== FN && (FN.onfinish = null, FN.cancel())
        }
      }), [nN, eN]), (0, gN.jsx)("div", {
        ref: tN,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, gN.jsx)(TN.e, {
          itemName: nN.item,
          amount: 0
        })
      })
    }
    const aN = 1800,
      PN = [{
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
      EN = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let mN = 1;

    function WN(NN) {
      let {
        controller: nN
      } = NN;
      (0, RN.f)(rN, null), (0, ON.useEffect)(ZN, []);
      const eN = nN.getView();
      return null === eN ? null : (0, gN.jsx)(jN.g, {
        placement: "bottomLeft",
        children: (0, gN.jsx)(zN, {
          view: eN
        })
      })
    }

    function zN(NN) {
      let {
        view: nN
      } = NN;
      const eN = (0, hN.e)(),
        [tN, VN] = (0, ON.useState)([]),
        uN = (0, ON.useRef)(null),
        KN = (0, ON.useRef)(null),
        HN = (0, ON.useRef)(null),
        FN = (0, ON.useRef)(null),
        rN = (0, ON.useRef)([]),
        dN = (0, ON.useRef)({
          arrival: nN.arrival,
          showToken: nN.showToken
        }),
        {
          arrival: LN,
          showToken: jN,
          unload: RN
        } = nN,
        XN = null !== RN && RN.bursting;
      (0, ON.useLayoutEffect)((() => {
        var NN;
        if (jN !== dN.current.showToken) VN([]);
        else if (null !== LN && LN.token !== (null === (NN = dN.current.arrival) || void 0 === NN ? void 0 : NN.token) && !(0, fN.b)()) {
          const NN = {
            id: mN++,
            item: LN.item,
            fromShards: LN.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          VN((nN => nN.length < 6 ? [...nN, NN] : nN))
        }
        dN.current = {
          arrival: LN,
          showToken: jN
        }
      }), [LN, jN]), (0, ON.useEffect)((() => () => {
        for (const NN of rN.current) NN.cancel()
      }), []);
      const YN = (0, ON.useCallback)((() => {
          for (const NN of rN.current) NN.cancel();
          rN.current = [uN.current.animate(PN, {
            duration: 300,
            easing: "ease-out"
          }), FN.current.animate(EN, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        JN = (0, ON.useCallback)((NN => {
          VN((nN => nN.filter((nN => nN.id !== NN)))), YN()
        }), [YN]),
        iN = nN.total - tN.length,
        ZN = iN >= nN.capacity,
        bN = function(NN) {
          const [nN, eN] = (0, ON.useState)(null);
          return (0, ON.useLayoutEffect)((() => {
            if (!NN) return void eN(null);
            eN("shown");
            const nN = window.setTimeout((() => {
                eN("leaving")
              }), aN),
              tN = window.setTimeout((() => {
                eN(null)
              }), 2050);
            return () => {
              window.clearTimeout(nN), window.clearTimeout(tN)
            }
          }), [NN]), nN
        }("basket" === nN.bag && ZN),
        GN = !eN && ("basket" === nN.bag ? null !== bN : ZN || XN);
      (0, ON.useLayoutEffect)((() => {
        const NN = HN.current;
        if (GN || null === NN) return;
        if (HN.current = null, (0, fN.b)()) return;
        const nN = DN(uN.current, NN);
        return () => {
          nN.cancel()
        }
      }), [GN]);
      const sN = nN.contents.map((NN => {
          let [eN, ON, VN] = NN;
          const uN = tN.filter((NN => NN.item === eN)),
            KN = uN.some((NN => NN.fromShards));
          return [eN, ON - uN.length, KN ? nN.shardsPerItem : VN]
        })),
        cN = sN.filter((NN => {
          let [, nN, eN] = NN;
          return nN > 0 || eN > 0
        })).reverse().slice(0, 4);
      return (0, gN.jsxs)("div", {
        className: BN()("GreenvilleBackpack", {
          Basket: "basket" === nN.bag,
          Away: GN
        }),
        children: [(0, gN.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, gN.jsx)("span", {
            ref: FN,
            className: BN()("GreenvilleBackpackTotal", {
              Full: ZN
            }),
            children: iN
          }), (0, gN.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", nN.capacity]
          })]
        }), (0, gN.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, gN.jsx)(wN, {
            ref: uN,
            bag: nN.bag,
            contents: sN,
            pile: nN.pile.slice(0, nN.pile.length - tN.length),
            capacity: nN.capacity,
            full: ZN,
            children: tN.map((NN => (0, gN.jsx)(AN, {
              drop: NN,
              onLanded: JN
            }, NN.id)))
          }), GN && (0, gN.jsx)(pN, {
            view: nN,
            bursting: XN,
            leaving: "leaving" === bN,
            bagRef: KN,
            cornerBag: uN,
            leftFrom: HN
          }), (0, gN.jsx)(QN, {
            unload: RN,
            from: GN ? KN : uN
          }), (0, gN.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: cN.length > 0 && (0, gN.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: cN.map((NN => {
                let [eN, tN, ON] = NN;
                return (0, gN.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, gN.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, gN.jsx)(TN.e, {
                      itemName: eN,
                      amount: 0
                    })
                  }), tN > 0 && (0, gN.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", tN]
                  }), ON > 0 && (0, gN.jsx)(qN, {
                    shards: ON,
                    shardsPerItem: nN.shardsPerItem
                  })]
                }, eN)
              }))
            })
          })]
        })]
      })
    }

    function qN(NN) {
      let {
        shards: nN,
        shardsPerItem: eN
      } = NN;
      return (0, gN.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: eN
        }, ((NN, eN) => (0, gN.jsx)("span", {
          className: BN()("GreenvilleBackpackShard", {
            Filled: eN < nN
          })
        }, eN)))
      })
    }

    function AN(NN) {
      let {
        drop: nN,
        onLanded: eN
      } = NN;
      const tN = (0, ON.useRef)(null);
      return (0, ON.useLayoutEffect)((() => {
        const {
          driftEm: NN,
          spinDeg: ON
        } = nN, VN = tN.current.animate([{
          transform: `translate(${NN}em, -3.2em) rotate(${ON}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*NN}em, -2.4em) rotate(${.7*ON}deg) scale(1.1)`,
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
        return VN.onfinish = () => {
          eN(nN.id)
        }, () => {
          VN.onfinish = null, VN.cancel()
        }
      }), [nN, eN]), (0, gN.jsx)("div", {
        ref: tN,
        className: "GreenvilleBackpackFalling",
        children: (0, gN.jsx)(TN.e, {
          itemName: nN.item,
          amount: 0
        })
      })
    }
    var Nn = eN(37474),
      nn = eN(4004),
      en = eN(37462);
    const tn = "gold",
      On = "Gold Coin";

    function Vn() {
      var NN, nN;
      return null !== (NN = null === (nN = (0, nn.k)("currencyAmounts")) || void 0 === nN ? void 0 : nN[tn].amount) && void 0 !== NN ? NN : 0
    }
    const un = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Kn = [{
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
    let Hn = 1;

    function Fn(NN) {
      var nN;
      let {
        sounds: eN
      } = NN;
      const tN = null === (nN = (0, nn.k)("currencyAmounts")) || void 0 === nN ? void 0 : nN[tn];
      return !tN || tN.hidden ? null : (0, gN.jsx)(fn, {
        gold: tN.amount,
        sounds: eN
      })
    }

    function fn(NN) {
      let {
        gold: nN,
        sounds: eN
      } = NN;
      const tN = (0, hN.e)(),
        [VN, uN] = (0, ON.useState)([]),
        KN = (0, ON.useRef)(null),
        HN = (0, ON.useRef)(null),
        FN = (0, ON.useRef)(null),
        rN = (0, ON.useRef)(null),
        dN = (0, ON.useRef)(nN);
      (0, ON.useLayoutEffect)((() => {
        const NN = nN - dN.current;
        if (dN.current = nN, !(NN <= 0) && (eN.onGain(), !tN && !(0, fN.b)())) {
          const nN = function(NN) {
            const nN = Math.max(1, Math.min(8, Math.floor(NN))),
              eN = Math.floor(NN / nN),
              tN = [];
            for (let ON = 0; ON < nN; ON++) {
              const VN = -Math.PI / 2 + (1 === nN ? 0 : 2.4 * (ON / (nN - 1) - .5)) + .3 * (Math.random() - .5),
                uN = 40 + 35 * Math.random();
              tN.push({
                id: Hn++,
                burst: {
                  x: Math.cos(VN) * uN,
                  y: Math.sin(VN) * uN
                },
                gold: ON === nN - 1 ? NN - eN * (nN - 1) : eN,
                delayMs: 45 * ON,
                step: ON,
                steps: nN
              })
            }
            return tN
          }(NN);
          uN((NN => [...NN, ...nN.slice(0, Math.max(0, 24 - NN.length))]))
        }
      }), [nN]), (0, ON.useEffect)((() => () => {
        var NN;
        null === (NN = FN.current) || void 0 === NN || NN.cancel()
      }), []), (0, ON.useLayoutEffect)((() => () => {
        en.b.setInFlight(tn, 0)
      }), []);
      const LN = (0, ON.useCallback)(((NN, nN) => {
          rN.current = nN, eN.onCoinLanded(NN.step, NN.steps), uN((nN => nN.filter((nN => {
            let {
              id: eN
            } = nN;
            return eN !== NN.id
          }))))
        }), [eN]),
        BN = VN.length,
        jN = (0, ON.useRef)(BN);
      (0, ON.useEffect)((() => {
        var NN, nN;
        BN < jN.current && (null === (NN = FN.current) || void 0 === NN || NN.cancel(), FN.current = (null !== (nN = rN.current) && void 0 !== nN ? nN : KN.current).animate(0 === BN ? Kn : un, {
          duration: 0 === BN ? 380 : 160,
          easing: "ease-out"
        }));
        jN.current = BN
      }), [BN]);
      const RN = VN.reduce(((NN, nN) => NN + nN.gold), 0);
      return (0, ON.useLayoutEffect)((() => {
        en.b.setInFlight(tn, RN)
      }), [RN]), (0, gN.jsxs)(gN.Fragment, {
        children: [(0, gN.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, gN.jsxs)("div", {
            ref: KN,
            className: "GreenvilleGoldPurseBody",
            children: [(0, gN.jsx)("span", {
              ref: HN,
              className: "GreenvilleGoldPurseIcon",
              children: (0, gN.jsx)(TN.e, {
                itemName: On,
                amount: 0
              })
            }), (0, gN.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Nn.e)(Math.max(0, nN - RN))
            })]
          })
        }), (0, cN.createPortal)(VN.map((NN => (0, gN.jsx)(rn, {
          coin: NN,
          target: HN,
          onLanded: LN
        }, NN.id))), document.body)]
      })
    }

    function rn(NN) {
      let {
        coin: nN,
        target: eN,
        onLanded: tN
      } = NN;
      const VN = (0, ON.useRef)(null),
        [uN] = (0, ON.useState)((() => en.b.getLanding(tn))),
        [KN, HN] = (0, ON.useState)(null !== uN);
      return (0, ON.useEffect)((() => {
        const NN = (null !== uN && void 0 !== uN ? uN : eN.current).getBoundingClientRect(),
          {
            burst: ON
          } = nN,
          KN = window.innerWidth / 2,
          FN = window.innerHeight / 2,
          fN = NN.left + NN.width / 2,
          rN = NN.top + NN.height / 2,
          dN = VN.current.animate([{
            transform: `translate(${KN}px, ${FN}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${KN+.7*ON.x}px, ${FN+.7*ON.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${KN+ON.x}px, ${FN+ON.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${KN+ON.x}px, ${FN+ON.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${fN}px, ${rN}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: nN.delayMs,
            fill: "both"
          });
        let LN = dN;
        LN.onfinish = () => {
          tN(nN, uN)
        };
        const BN = en.b.subscribe((() => {
          var NN;
          if (null === uN || LN !== dN || en.b.hasLanding(tn, uN)) return;
          const ON = eN.current.getBoundingClientRect();
          dN.commitStyles(), LN = VN.current.animate([{
            transform: `translate(${ON.left+ON.width/2}px, ${ON.top+ON.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + nN.delayMs - Number(null !== (NN = dN.currentTime) && void 0 !== NN ? NN : 0)),
            easing: "ease-in",
            fill: "both"
          }), LN.onfinish = () => {
            tN(nN, null)
          }, dN.onfinish = null, dN.cancel(), HN(!1)
        }));
        return () => {
          BN(), LN.onfinish = null, LN.cancel()
        }
      }), [nN, eN, uN, tN]), (0, gN.jsx)("div", {
        ref: VN,
        className: BN()("GreenvilleGoldCoin", {
          IntoMenu: KN
        }),
        children: (0, gN.jsx)(TN.e, {
          itemName: On,
          amount: 0
        })
      })
    }
    var dn = eN(42712);
    class Ln {
      constructor(NN) {
        this.onTimedOut = NN, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dn.c;
        this.timer ??= setTimeout(this.onTimeout, NN)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Bn {
      constructor(NN, nN) {
        this.send = NN, this.onAnswersTimedOut = nN, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const NN = performance.now();
          for (; this.unanswered.length > 0 && NN - this.unanswered[0].sentAtMs >= dn.c;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new Ln(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((NN => {
          let {
            request: nN
          } = NN;
          return nN
        }))
      }
      yr() {
        return 0 === this.unanswered.length
      }
      push(NN) {
        const nN = this.nextId++;
        this.unanswered.push({
          request: NN,
          id: nN,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(NN, nN)
      }
      takeAnswer(NN) {
        const nN = this.unanswered.findIndex((nN => nN.id === NN));
        if (-1 === nN) return null;
        const {
          request: eN
        } = this.unanswered[nN];
        return this.unanswered.splice(0, nN + 1), this.waitForOldest(), eN
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + dn.c - performance.now()))
      }
    }
    class jn {
      constructor(NN, nN, eN) {
        this.confirmed = NN, this.send = nN, this.onAnswersTimedOut = eN, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new Ln(this.onAnswerTimeout)
      }
      confirm(NN) {
        this.confirmed = NN
      }
      getLastPending() {
        var NN, nN;
        return null !== (NN = this.held) && void 0 !== NN ? NN : null === (nN = this.sent) || void 0 === nN ? void 0 : nN.oL
      }
      getLatest() {
        var NN;
        return null !== (NN = this.getLastPending()) && void 0 !== NN ? NN : this.confirmed
      }
      yr() {
        return void 0 === this.sent
      }
      push(NN) {
        void 0 === this.sent ? this.sendPick(NN) : this.held = NN
      }
      takeAnswer(NN, nN) {
        var eN;
        this.confirmed = nN, NN === (null === (eN = this.sent) || void 0 === eN ? void 0 : eN.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(NN) {
        this.sent = {
          oL: NN,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(NN, this.sent.id)
      }
      sendHeld() {
        const NN = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== NN && NN !== this.confirmed && (this.sendPick(NN), !0)
      }
    }
    class Tn {
      constructor(NN, nN, eN) {
        this.closed = NN, this.dr = nN, this.menu = eN, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = NN
      }
      getView() {
        return this.view
      }
      show(NN) {
        this.set(NN), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(NN) {
        this.view = NN, this.dr(NN)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const hn = "greenvilleDepotView",
      Rn = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Xn extends Tn {
      constructor(NN, nN, eN) {
        super(Rn, NN, nN), this.picks = void 0, this.select = NN => {
          this.set({
            ...this.getView(),
            selected: NN
          })
        }, this.oL = NN => {
          const nN = this.getView();
          NN !== nN.picked && (this.picks.push(NN), this.set({
            ...nN,
            picked: NN,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const NN = this.getView();
          NN.open && this.set({
            ...NN,
            picked: this.picks.getLatest()
          })
        }, this.picks = new jn(0, eN, this.onAnswersTimedOut)
      }
      vr(NN) {
        if ("openDepot" === NN[0]) {
          const nN = NN[4];
          null !== nN && this.picks.takeAnswer(nN, NN[2]);
          const eN = this.getView();
          if (null !== nN && !eN.open) return;
          this.picks.confirm(NN[2]);
          const tN = this.picks.getLatest(),
            ON = !eN.open;
          this.show({
            open: !0,
            explosives: NN[1],
            picked: tN,
            selected: ON ? tN : eN.selected,
            level: NN[3],
            line: ON ? "demolitionDepotIntro" : eN.line
          })
        } else "closeDepot" !== NN[0] && "hide" !== NN[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var Yn = eN(1709),
      gn = eN(1797),
      Jn = eN(37438),
      wn = eN(5750),
      Zn = eN(2386),
      bn = eN(6488);

    function Gn(NN) {
      var nN;
      let {
        item: eN,
        className: tN
      } = NN;
      return (0, gN.jsx)(Zn.b, {
        className: tN,
        text: null !== (nN = (0, Jn.displayNameOf)((0, wn.d)(eN))) && void 0 !== nN ? nN : eN
      })
    }

    function sn(NN) {
      let {
        item: nN
      } = NN;
      return (0, gN.jsx)(TN.e, {
        itemName: nN,
        amount: 0
      })
    }

    function cn(NN) {
      let {
        open: nN,
        onDismiss: eN,
        title: tN,
        className: ON,
        headerExtra: VN,
        tabs: uN,
        status: KN,
        children: HN
      } = NN;
      const FN = `${ON}Title`;
      return (0, gN.jsx)(bn.c, {
        show: nN,
        close: eN,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, gN.jsxs)("section", {
          className: BN()("GreenvilleBoard", ON),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": FN,
          children: [(0, gN.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, gN.jsx)("h2", {
              id: FN,
              className: "VisuallyHidden",
              children: tN
            }), VN, (0, gN.jsx)(gn.i, {
              onClick: eN
            })]
          }), uN, (0, gN.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: HN
          }), KN && (0, gN.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, gN.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: KN.speaker
            }), KN.line]
          })]
        })
      })
    }

    function yn(NN) {
      let {
        tabs: nN,
        selected: eN,
        onSelect: tN
      } = NN;
      return (0, gN.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: nN.map((NN => {
          const nN = NN.id === eN;
          return (0, gN.jsxs)("button", {
            type: "button",
            className: BN()("GreenvilleBoardTab", {
              Selected: nN
            }),
            "aria-pressed": nN,
            "data-pad-tab": !0,
            "data-pad-selected": nN ? "true" : void 0,
            onClick: () => {
              tN(NN.id)
            },
            children: [NN.label, NN.badge]
          }, NN.id)
        }))
      })
    }

    function Cn(NN) {
      let {
        className: nN,
        roomy: eN = !1,
        children: tN
      } = NN;
      return (0, gN.jsx)("div", {
        className: BN()("GreenvilleBoardTiles", nN, {
          Roomy: eN
        }),
        style: eN ? {
          "--tile-columns": (VN = ON.Children.count(tN), VN <= 3 ? VN : Math.min(4, Math.ceil(VN / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: tN
      });
      var VN
    }

    function Mn(NN) {
      let {
        icon: nN,
        name: eN,
        selected: tN,
        locked: ON = !1,
        className: VN,
        onSelect: uN,
        children: KN
      } = NN;
      return (0, gN.jsxs)("button", {
        type: "button",
        className: BN()("GreenvilleBoardTile", VN, {
          Selected: tN,
          Locked: ON
        }),
        "aria-pressed": tN,
        "data-pad-default-focus": tN || void 0,
        onClick: uN,
        children: [(0, gN.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: nN
        }), (0, gN.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: eN
        }), KN]
      })
    }

    function Dn(NN) {
      let {
        icon: nN,
        name: eN,
        badges: tN,
        children: ON
      } = NN;
      return (0, gN.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, gN.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, gN.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, gN.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: nN
            })
          }), (0, gN.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, gN.jsx)("h3", {
              children: eN
            }), tN && (0, gN.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: tN
            })]
          })]
        }), ON]
      })
    }

    function pn(NN) {
      let {
        level: nN
      } = NN;
      const {
        t: eN
      } = (0, CN.D)();
      return (0, gN.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, gN.jsx)(Yn.d, {
          name: "lock"
        }), eN("greenvilleGame:boardLevelBadge", {
          level: nN
        })]
      })
    }

    function vn() {
      const {
        t: NN
      } = (0, CN.D)();
      return (0, gN.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: NN("greenvilleGame:demolitionDepotPicked")
      })
    }

    function In(NN) {
      let {
        line: nN,
        picked: eN,
        level: tN
      } = NN;
      const ON = nN[3];
      return (0, gN.jsxs)(gN.Fragment, {
        children: [eN && (0, gN.jsx)(vn, {}), ON > tN && (0, gN.jsx)(pn, {
          level: ON
        })]
      })
    }

    function Sn(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)(), ON = nN.selected, VN = nN.explosives[ON], [uN, KN, HN, FN, fN] = VN, rN = ON === nN.picked, dN = FN > nN.level;
      return (0, gN.jsxs)(Dn, {
        icon: (0, gN.jsx)(sn, {
          item: uN
        }),
        name: tN(`greenvilleGame:${KN}`),
        badges: dN && (0, gN.jsx)(pn, {
          level: FN
        }),
        children: [(0, gN.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: tN(`greenvilleGame:${HN}`)
        }), (0, gN.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: tN("greenvilleGame:demolitionDepotMaxLive", {
            count: fN
          })
        }), (0, gN.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [rN && (0, gN.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: tN("greenvilleGame:demolitionDepotPicked")
          }), !rN && (0, gN.jsx)(gn.f, {
            disabled: dN,
            onClick: () => {
              eN.oL(ON)
            },
            children: tN("greenvilleGame:demolitionDepotLoad")
          }), dN && (0, gN.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: tN("greenvilleGame:demolitionDepotLocked", {
              level: FN
            })
          })]
        })]
      })
    }

    function kn(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, RN.f)(hn, nN.getView()),
        {
          t: tN
        } = (0, CN.D)();
      return 0 === eN.explosives.length ? null : (0, gN.jsxs)(cn, {
        open: eN.open,
        onDismiss: nN.dismiss,
        title: tN("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, gN.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: tN("greenvilleGame:demolitionDepotLevel", {
            level: eN.level
          })
        }),
        status: {
          speaker: tN("greenvilleGame:demolitionGrubnikName"),
          line: tN(`greenvilleGame:${eN.line}`)
        },
        children: [(0, gN.jsx)(Cn, {
          roomy: !0,
          children: eN.explosives.map(((NN, ON) => {
            const [VN, uN, KN, HN, FN] = NN;
            return (0, gN.jsxs)(Mn, {
              icon: (0, gN.jsx)(sn, {
                item: VN
              }),
              name: tN(`greenvilleGame:${uN}`),
              selected: ON === eN.selected,
              locked: HN > eN.level,
              className: BN()("GreenvilleDepotCrate", {
                Picked: ON === eN.picked
              }),
              onSelect: () => {
                nN.select(ON)
              },
              children: [(0, gN.jsx)(In, {
                line: NN,
                picked: ON === eN.picked,
                level: eN.level
              }), (0, gN.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: tN("greenvilleGame:demolitionDepotMaxLive", {
                  count: FN
                })
              }), (0, gN.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: tN(`greenvilleGame:${KN}`)
              })]
            }, VN)
          }))
        }), (0, gN.jsx)(Sn, {
          view: eN,
          controller: nN
        })]
      })
    }
    const Un = "greenvilleGarageView",
      Qn = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class xn extends Tn {
      constructor(NN, nN, eN) {
        super(Qn, NN, nN), this.picks = void 0, this.select = NN => {
          this.set({
            ...this.getView(),
            selected: NN
          })
        }, this.oL = NN => {
          NN !== this.picks.getLastPending() && (this.picks.push(NN), this.set({
            ...this.getView(),
            out: NN,
            awaiting: !this.picks.yr(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const NN = this.getView();
          NN.open && this.set({
            ...NN,
            out: this.picks.getLatest(),
            awaiting: !this.picks.yr()
          })
        }, this.picks = new jn(null, eN, this.onAnswersTimedOut)
      }
      vr(NN) {
        if ("open" === NN[0]) {
          var nN;
          const eN = NN[3];
          null !== eN && this.picks.takeAnswer(eN, NN[2]);
          const tN = this.getView();
          if (null !== eN && !tN.open) return;
          this.picks.confirm(NN[2]);
          const ON = NN[1],
            VN = this.picks.getLatest(),
            uN = !tN.open;
          this.show({
            open: !0,
            cars: ON,
            out: VN,
            awaiting: !this.picks.yr(),
            selected: uN ? null !== (nN = null !== VN && void 0 !== VN ? VN : ON[0]) && void 0 !== nN ? nN : null : tN.selected,
            line: uN ? "dealershipGarageIntro" : tN.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function an() {
      const {
        t: NN
      } = (0, CN.D)();
      return (0, gN.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: NN("greenvilleGame:dealershipGarageOut")
      })
    }

    function Pn(NN) {
      let {
        car: nN,
        out: eN,
        awaiting: tN,
        controller: ON
      } = NN;
      const {
        t: VN
      } = (0, CN.D)();
      return (0, gN.jsx)(Dn, {
        icon: (0, gN.jsx)(sn, {
          item: nN
        }),
        name: (0, gN.jsx)(Gn, {
          item: nN
        }),
        children: (0, gN.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [eN && (0, gN.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: VN("greenvilleGame:dealershipGarageOut")
          }), (0, gN.jsx)(gn.f, {
            disabled: eN && tN,
            onClick: () => {
              ON.oL(nN)
            },
            children: VN(eN ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function En(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, RN.f)(Un, nN.getView()),
        {
          t: tN
        } = (0, CN.D)(),
        ON = 0 === eN.cars.length;
      return (0, gN.jsxs)(cn, {
        open: eN.open,
        onDismiss: nN.dismiss,
        title: tN("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: tN("greenvilleGame:dealershipDelName"),
          line: tN(ON ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${eN.line}`)
        },
        children: [!ON && (0, gN.jsx)(Cn, {
          roomy: !0,
          children: eN.cars.map((NN => {
            const tN = NN === eN.out;
            return (0, gN.jsx)(Mn, {
              icon: (0, gN.jsx)(sn, {
                item: NN
              }),
              name: (0, gN.jsx)(Gn, {
                item: NN
              }),
              selected: NN === eN.selected,
              className: BN()("GreenvilleGarageBay", {
                Out: tN
              }),
              onSelect: () => {
                nN.select(NN)
              },
              children: tN && (0, gN.jsx)(an, {})
            }, NN)
          }))
        }), null !== eN.selected && (0, gN.jsx)(Pn, {
          car: eN.selected,
          out: eN.selected === eN.out,
          awaiting: eN.awaiting,
          controller: nN
        })]
      })
    }
    const mn = {
        kind: "intro"
      },
      Wn = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: mn
      };

    function zn(NN) {
      let [nN, eN, tN, ON, VN, uN] = NN;
      return {
        slot: nN,
        titleKey: eN,
        items: tN,
        exp: ON,
        gold: VN,
        dF: uN,
        ready: tN.every((NN => {
          let [, nN, eN] = NN;
          return eN >= nN
        }))
      }
    }

    function qn(NN, nN) {
      return "sell" === nN.action ? function(NN, nN) {
        const eN = NN.sellLines.map((NN => {
          const [eN, , tN] = NN;
          return null !== nN && nN !== eN ? NN : [eN, 0, tN]
        }));
        return {
          ...NN,
          sellLines: eN
        }
      }(NN, nN.item) : "accept" === nN.action ? function(NN, nN) {
        var eN;
        const tN = NN.orders[nN];
        return {
          ...NN,
          tracked: null !== (eN = NN.tracked) && void 0 !== eN ? eN : nN,
          orders: NN.orders.map((NN => NN === tN ? {
            ...NN,
            dF: !0
          } : NN)),
          sellLines: NN.sellLines.map((NN => {
            const [nN, eN, ON] = NN, VN = tN.items.find((NN => {
              let [eN] = NN;
              return eN === nN
            }));
            return void 0 === VN ? NN : [nN, Math.max(0, eN - VN[1]), ON]
          }))
        }
      }(NN, nN.slot) : "track" === nN.action ? {
        ...NN,
        tracked: nN.slot
      } : {
        ...NN,
        delivering: [...NN.delivering, nN.slot]
      }
    }
    const An = "greenvilleLumberMillView",
      Ne = "greenvilleLumberTrackerView";
    class ne extends Tn {
      constructor(NN, nN, eN, tN) {
        super(Wn, NN, eN), this.publishTracker = nN, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = mn, this.selectTab = NN => {
          this.tab = NN, this.set({
            ...this.getView(),
            tab: NN
          })
        }, this.selectOrder = NN => {
          this.selectedSlot = NN, this.set({
            ...this.getView(),
            selectedSlot: NN
          })
        }, this.selectWood = NN => {
          this.selectedWood = NN, this.set({
            ...this.getView(),
            selectedWood: NN
          })
        }, this.accept = NN => {
          this.findOrder(NN).dF || this.queue({
            action: "accept",
            slot: NN
          })
        }, this.track = NN => {
          this.getView().tracked !== NN && this.findOrder(NN).dF && this.queue({
            action: "track",
            slot: NN
          })
        }, this.deliver = NN => {
          const nN = this.findOrder(NN);
          nN.dF && nN.ready && !this.getView().delivering.includes(NN) && this.queue({
            action: "deliver",
            slot: NN
          })
        }, this.sell = NN => {
          this.getView().sellLines.some((nN => {
            let [eN, tN] = nN;
            return tN > 0 && (null === NN || NN === eN)
          })) && this.queue({
            action: "sell",
            item: NN
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Bn(((NN, nN) => {
          tN(function(NN, nN) {
            return "sell" === NN.action ? {
              lumberAction: "sell",
              lumberSellItem: NN.item,
              greenvilleLumberRequestId: nN
            } : {
              lumberAction: NN.action,
              lumberSlot: NN.slot,
              greenvilleLumberRequestId: nN
            }
          }(NN, nN))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      vr(NN) {
        if ("open" === NN[0]) {
          const eN = NN[5],
            tN = null === eN ? null : this.commands.takeAnswer(eN),
            ON = !this.getView().open;
          if (null !== eN && ON) return;
          if (ON) this.onReopened(NN);
          else if (null !== tN) {
            var nN;
            this.line = null !== (nN = function(NN, nN, eN) {
              if ("deliver" === NN.action) {
                const [, tN] = nN[1][NN.slot];
                return eN[1][NN.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: tN
                }
              }
              if ("sell" !== NN.action) return null;
              let tN = 0;
              return nN[3].forEach(((nN, ON) => {
                let [VN, uN] = nN;
                null !== NN.item && NN.item !== VN || (tN += Math.max(0, uN - eN[3][ON][1]))
              })), tN > 0 ? {
                kind: "bought",
                count: tN
              } : null
            }(tN, this.board, NN)) && void 0 !== nN ? nN : this.line
          }
          this.board = NN, this.show(this.getBoardView())
        } else "close" === NN[0] ? this.close() : (this.tracker = null === NN[1] ? null : zn(NN[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(NN) {
        return this.getView().orders.find((nN => nN.slot === NN))
      }
      onReopened(NN) {
        let [, nN, , eN] = NN;
        const tN = nN.map(zn).find((NN => NN.dF && NN.ready)),
          ON = eN.findIndex((NN => {
            let [, nN] = NN;
            return nN > 0
          }));
        void 0 === tN && -1 !== ON || (this.tab = "orders"), void 0 !== tN && (this.selectedSlot = tN.slot), -1 === ON || this.selectedWood < eN.length && eN[this.selectedWood][1] > 0 || (this.selectedWood = ON), this.line = mn
      }
      getBoardView() {
        const [, NN, nN, eN, tN] = this.board;
        let ON = {
          open: !0,
          orders: NN.map(zn),
          tracked: nN,
          sellLines: eN,
          level: tN,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const VN of this.commands.getPending()) ON = qn(ON, VN);
        return ON
      }
      queue(NN) {
        this.commands.push(NN), this.set(this.getBoardView())
      }
    }
    var ee = eN(1676),
      te = eN(2502);

    function Oe(NN) {
      let {
        amount: nN,
        fullAmount: eN = nN,
        item: tN = On,
        held: ON,
        inTile: VN = !1,
        iconRef: uN
      } = NN;
      return (0, gN.jsx)(ee.g, {
        delayShow: 200,
        hoverOnly: VN,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, gN.jsx)(Ve, {
          item: tN,
          amount: nN,
          held: ON
        }),
        children: (0, gN.jsxs)("span", {
          className: BN()("GreenvilleBoardChip", {
            Short: void 0 !== ON && ON < nN
          }),
          children: [(0, gN.jsx)("span", {
            ref: uN,
            className: "GreenvilleBoardChipIcon",
            children: (0, gN.jsx)(sn, {
              item: tN
            })
          }), eN > nN && (0, gN.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: eN.toLocaleString()
          }), nN.toLocaleString()]
        })
      })
    }

    function Ve(NN) {
      let {
        item: nN,
        amount: eN,
        held: tN
      } = NN;
      const {
        t: ON
      } = (0, CN.D)(), VN = (0, te.g)("itemInfo", (NN => NN[nN]));
      return (0, gN.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, gN.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, gN.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, gN.jsx)(sn, {
              item: nN
            })
          }), (0, gN.jsx)(Gn, {
            item: nN,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === VN || void 0 === VN ? void 0 : VN.description) && (0, gN.jsx)(Zn.b, {
          text: VN.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== tN && (0, gN.jsxs)("div", {
          className: BN()("GreenvilleChipTooltipHeld", {
            Short: tN < eN
          }),
          children: [(0, gN.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: ON("greenvilleGame:boardYouHave")
          }), (0, gN.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, gN.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: tN.toLocaleString()
            }), ` / ${eN.toLocaleString()}`]
          }), (0, gN.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, gN.jsx)("span", {
              style: {
                width: (eN > 0 ? 100 * Math.min(1, tN / eN) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function ue(NN) {
      let {
        children: nN
      } = NN;
      const eN = (0, ON.useRef)(null);
      (0, en.d)(tn, eN);
      const tN = (0, en.g)(tn, Vn());
      return (0, gN.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [nN, (0, gN.jsx)(Oe, {
          amount: tN,
          iconRef: eN
        })]
      })
    }

    function Ke(NN, nN, eN) {
      const tN = (0, ON.useRef)({
          slot: NN,
          dF: nN
        }),
        VN = (0, ON.useRef)(-1 / 0);
      return (0, ON.useLayoutEffect)((() => {
        tN.current.slot === NN && tN.current.dF && !nN && (VN.current = performance.now()), tN.current = {
          slot: NN,
          dF: nN
        }
      }), [NN, nN]), () => {
        performance.now() - VN.current >= 500 && eN(NN)
      }
    }
    const He = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Fe(NN, nN) {
      return NN.dF ? NN.ready ? "Ready" : NN.slot === nN ? "Tracking" : "Accepted" : "New"
    }

    function fe(NN) {
      let {
        state: nN
      } = NN;
      const {
        t: eN
      } = (0, CN.D)();
      return (0, gN.jsx)("span", {
        className: BN()("GreenvilleBoardBadge GreenvilleLumberState", nN, {
          Muted: "Accepted" === nN
        }),
        children: eN(`greenvilleGame:${He[nN]}`)
      })
    }

    function re(NN) {
      let {
        order: nN
      } = NN;
      return (0, gN.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: nN.items.map((NN => {
          let [nN, eN, tN] = NN;
          const ON = tN >= eN;
          return (0, gN.jsxs)("span", {
            className: BN()("GreenvilleLumberNeed", {
              Met: ON
            }),
            children: [(0, gN.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, gN.jsx)(sn, {
                item: nN
              })
            }), (0, gN.jsx)(Gn, {
              item: nN,
              className: "GreenvilleLumberNeedName"
            }), (0, gN.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(tN, eN).toLocaleString(), "/", eN.toLocaleString()]
            }), (0, gN.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: ON && "\u2713"
            })]
          }, nN)
        }))
      })
    }

    function de(NN) {
      let {
        order: nN,
        inTile: eN = !1
      } = NN;
      const {
        t: tN
      } = (0, CN.D)();
      return (0, gN.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, gN.jsx)(Oe, {
          amount: nN.gold,
          inTile: eN
        }), (0, gN.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: tN("greenvilleGame:boardExpGain", {
            exp: nN.exp
          })
        })]
      })
    }

    function Le(NN) {
      let {
        view: nN,
        order: eN,
        controller: tN
      } = NN;
      const {
        t: ON
      } = (0, CN.D)(), {
        slot: VN,
        items: uN,
        dF: KN,
        ready: HN
      } = eN, FN = Ke(VN, KN, tN.accept), fN = uN.reduce(((NN, nN) => {
        let [, eN, tN] = nN;
        return NN + Math.max(0, eN - tN)
      }), 0);
      return (0, gN.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!KN && (0, gN.jsx)(gn.f, {
          onClick: FN,
          children: ON("greenvilleGame:lumberBoardAccept")
        }), KN && (0, gN.jsx)(gn.m, {
          disabled: !HN,
          loading: nN.delivering.includes(VN),
          onClick: () => {
            tN.deliver(VN)
          },
          children: ON("greenvilleGame:lumberBoardDeliver")
        }), KN && !HN && (0, gN.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: ON("greenvilleGame:lumberBoardDeliverMissing", {
            count: fN
          })
        }), KN && VN !== nN.tracked && (0, gN.jsx)(gn.bb, {
          onClick: () => {
            tN.track(VN)
          },
          children: ON("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function Be(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)(), ON = nN.orders[nN.selectedSlot], VN = Fe(ON, nN.tracked), uN = ON.dF && ON.slot === nN.tracked;
      return (0, gN.jsxs)(Dn, {
        icon: (0, gN.jsx)(sn, {
          item: ON.items[0][0]
        }),
        name: tN(`greenvilleGame:${ON.titleKey}`),
        badges: (0, gN.jsxs)(gN.Fragment, {
          children: [(0, gN.jsx)(fe, {
            state: VN
          }), uN && "Ready" === VN && (0, gN.jsx)(fe, {
            state: "Tracking"
          })]
        }),
        children: [(0, gN.jsx)(re, {
          order: ON
        }), (0, gN.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: tN("greenvilleGame:lumberBoardReward")
            }), (0, gN.jsx)("dd", {
              children: (0, gN.jsx)(de, {
                order: ON
              })
            })]
          })
        }), (0, gN.jsx)(Le, {
          view: nN,
          order: ON,
          controller: eN
        })]
      })
    }

    function je(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)();
      return (0, gN.jsxs)(gN.Fragment, {
        children: [(0, gN.jsx)(Cn, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: nN.orders.map((NN => {
            const ON = Fe(NN, nN.tracked);
            return (0, gN.jsxs)(Mn, {
              icon: (0, gN.jsx)(sn, {
                item: NN.items[0][0]
              }),
              name: tN(`greenvilleGame:${NN.titleKey}`),
              selected: NN.slot === nN.selectedSlot,
              className: BN()("GreenvilleLumberTicket", ON),
              onSelect: () => {
                eN.selectOrder(NN.slot)
              },
              children: [(0, gN.jsx)(fe, {
                state: ON
              }), (0, gN.jsx)(re, {
                order: NN
              }), (0, gN.jsx)(de, {
                order: NN,
                inTile: !0
              })]
            }, NN.slot)
          }))
        }), (0, gN.jsx)(Be, {
          view: nN,
          controller: eN
        })]
      })
    }

    function Te(NN) {
      let {
        item: nN
      } = NN;
      return (0, gN.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, gN.jsx)(sn, {
          item: nN
        })
      })
    }

    function he(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)(), [ON, VN, uN] = nN.sellLines[nN.selectedWood], KN = function(NN, nN) {
        let eN = 0,
          tN = 0;
        for (const ON of NN.orders)
          if (ON.dF)
            for (const [NN, VN, uN] of ON.items) NN === nN && (eN += VN, tN = uN);
        return Math.min(eN, tN)
      }(nN, ON), HN = nN.sellLines.some((NN => {
        let [, nN] = NN;
        return nN > 0
      }));
      return (0, gN.jsxs)(Dn, {
        icon: (0, gN.jsx)(Te, {
          item: ON
        }),
        name: (0, gN.jsx)(Gn, {
          item: ON
        }),
        badges: VN > 0 && (0, gN.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: tN("greenvilleGame:lumberBoardSellHeld", {
            count: VN
          })
        }),
        children: [(0, gN.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: tN("greenvilleGame:boardYouHave")
            }), (0, gN.jsx)("dd", {
              children: (KN + VN).toLocaleString()
            })]
          }), (0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: tN("greenvilleGame:lumberBoardSellKept")
            }), (0, gN.jsx)("dd", {
              children: KN.toLocaleString()
            })]
          }), (0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: tN("greenvilleGame:lumberBoardSellSpare")
            }), (0, gN.jsx)("dd", {
              className: BN()("GreenvilleLumberSpare", {
                None: 0 === VN
              }),
              children: VN.toLocaleString()
            })]
          }), (0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: tN("greenvilleGame:lumberBoardSellEach")
            }), (0, gN.jsx)("dd", {
              children: (0, gN.jsx)(Oe, {
                amount: uN
              })
            })]
          })]
        }), (0, gN.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, gN.jsxs)(gn.m, {
            disabled: 0 === VN,
            onClick: () => {
              eN.sell(ON)
            },
            children: [VN > 0 && tN("greenvilleGame:lumberBoardSell", {
              count: VN
            }), 0 === VN && tN(KN > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, gN.jsx)(gn.f, {
            disabled: !HN,
            onClick: () => {
              eN.sell(null)
            },
            children: tN("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Re(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)();
      return (0, gN.jsxs)(gN.Fragment, {
        children: [(0, gN.jsx)(Cn, {
          className: "GreenvilleLumberWoodPile",
          children: nN.sellLines.map(((NN, ON) => {
            let [VN, uN, KN] = NN;
            return (0, gN.jsxs)(Mn, {
              icon: (0, gN.jsx)(Te, {
                item: VN
              }),
              name: (0, gN.jsx)(Gn, {
                item: VN
              }),
              selected: ON === nN.selectedWood,
              className: BN()("GreenvilleLumberWood", {
                Spare: uN > 0
              }),
              onSelect: () => {
                eN.selectWood(ON)
              },
              children: [uN > 0 && (0, gN.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: tN("greenvilleGame:lumberBoardSellHeld", {
                  count: uN
                })
              }), (0, gN.jsx)(Oe, {
                amount: KN,
                inTile: !0
              })]
            }, VN)
          }))
        }), (0, gN.jsx)(he, {
          view: nN,
          controller: eN
        })]
      })
    }

    function Xe(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, RN.f)(An, nN.getView()),
        {
          t: tN
        } = (0, CN.D)(),
        ON = function(NN) {
          const {
            t: nN
          } = (0, CN.D)();
          return "delivered" === NN.kind ? nN("greenvilleGame:lumberTimbertoothThanks", {
            order: nN(`greenvilleGame:${NN.titleKey}`)
          }) : "bought" === NN.kind ? nN("greenvilleGame:lumberTimbertoothBought", {
            count: NN.count
          }) : nN("greenvilleGame:lumberBoardIntro")
        }(eN.line);
      if (0 === eN.orders.length) return null;
      const VN = eN.orders.filter((NN => NN.dF && NN.ready)).length,
        uN = eN.sellLines.reduce(((NN, nN) => {
          let [, eN] = nN;
          return NN + eN
        }), 0);
      return (0, gN.jsxs)(cn, {
        open: eN.open,
        onDismiss: nN.dismiss,
        title: tN("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, gN.jsx)(ue, {
          children: (0, gN.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: tN("greenvilleGame:lumberBoardLevel", {
              level: eN.level
            })
          })
        }),
        tabs: (0, gN.jsx)(yn, {
          tabs: [{
            id: "orders",
            label: tN("greenvilleGame:lumberBoardOrders"),
            badge: VN > 0 && (0, gN.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: tN("greenvilleGame:lumberBoardReadyCount", {
                count: VN
              })
            })
          }, {
            id: "sell",
            label: tN("greenvilleGame:lumberBoardSellHeading"),
            badge: uN > 0 && (0, gN.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: tN("greenvilleGame:lumberBoardSellHeld", {
                count: uN
              })
            })
          }],
          selected: eN.tab,
          onSelect: nN.selectTab
        }),
        status: {
          speaker: tN("greenvilleGame:lumberTimbertoothName"),
          line: ON
        },
        children: ["orders" === eN.tab && (0, gN.jsx)(je, {
          view: eN,
          controller: nN
        }), "sell" === eN.tab && (0, gN.jsx)(Re, {
          view: eN,
          controller: nN
        })]
      })
    }

    function Ye(NN) {
      let {
        controller: nN
      } = NN;
      (0, RN.f)(Ne, null);
      const {
        t: eN
      } = (0, CN.D)(), tN = nN.getTracker();
      return null === tN ? null : (0, gN.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, gN.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eN(`greenvilleGame:${tN.titleKey}`)
        }), (0, gN.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: tN.items.map((NN => {
            let [nN, eN, tN] = NN;
            return (0, gN.jsxs)("li", {
              className: BN()("GreenvilleTrackerRow", {
                Done: tN >= eN
              }),
              children: [(0, gN.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, gN.jsx)(TN.e, {
                  itemName: nN,
                  amount: 0
                })
              }), (0, gN.jsx)(Gn, {
                item: nN,
                className: "GreenvilleTrackerLabel"
              }), (0, gN.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(tN, eN), "/", eN]
              })]
            }, nN)
          }))
        }), tN.ready && (0, gN.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: eN("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const ge = "greenvilleOreBuyerView",
      Je = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class ie extends Tn {
      constructor(NN, nN, eN) {
        super(Je, NN, nN), this.sales = void 0, this.serverLines = [], this.select = NN => {
          this.set({
            ...this.getView(),
            selected: NN
          })
        }, this.sell = NN => {
          this.getView().lines.some((nN => {
            let [eN, , , tN] = nN;
            return tN > 0 && (null === NN || NN === eN)
          })) && (this.sales.push(NN), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const NN = this.getView();
          NN.open && this.set({
            ...NN,
            lines: this.getLines()
          })
        }, this.sales = new Bn(eN, this.onAnswersTimedOut)
      }
      vr(NN) {
        if ("close" !== NN[0]) {
          const [, nN, eN] = NN, tN = "open" === NN[0] ? NN[3] : null;
          null !== tN && this.sales.takeAnswer(tN);
          const ON = this.getView();
          if ((null !== tN || "refresh" === NN[0]) && !ON.open) return;
          this.serverLines = nN;
          const VN = nN.findIndex((NN => NN[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: ON.open ? ON.selected : Math.max(0, VN),
            level: eN
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const NN = this.sales.getPending();
        return this.serverLines.map((nN => {
          const [eN, tN, ON, , VN] = nN;
          return NN.some((NN => null === NN || NN === eN)) ? [eN, tN, ON, 0, VN] : nN
        }))
      }
    }

    function we(NN) {
      let {
        line: nN,
        level: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)(), [, , ON, VN, uN] = nN;
      return (0, gN.jsxs)(gN.Fragment, {
        children: [VN > 0 && (0, gN.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: tN("greenvilleGame:oreBuyerHeld", {
            count: VN
          })
        }), ON > eN && (0, gN.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, gN.jsx)(Yn.d, {
            name: "lock"
          }), tN("greenvilleGame:boardLevelBadge", {
            level: ON
          })]
        }), ON <= eN && uN && (0, gN.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: tN("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Ze(NN) {
      let {
        line: nN
      } = NN;
      return (0, gN.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, gN.jsx)(sn, {
          item: nN[0]
        })
      })
    }

    function be(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)(), ON = nN.lines[nN.selected], [VN, uN, KN, HN, FN] = ON, fN = KN > nN.level, rN = nN.lines.some((NN => NN[3] > 0));
      return (0, gN.jsxs)(Dn, {
        icon: (0, gN.jsx)(Ze, {
          line: ON
        }),
        name: (0, gN.jsx)(Gn, {
          item: VN
        }),
        badges: (0, gN.jsx)(we, {
          line: ON,
          level: nN.level
        }),
        children: [(0, gN.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: tN("greenvilleGame:boardYouHave")
            }), (0, gN.jsx)("dd", {
              className: BN()("GreenvilleOreHeld", {
                None: 0 === HN
              }),
              children: HN.toLocaleString()
            })]
          }), (0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: tN("greenvilleGame:oreBuyerPriceEach")
            }), (0, gN.jsx)("dd", {
              children: (0, gN.jsx)(Oe, {
                amount: uN
              })
            })]
          })]
        }), FN && (0, gN.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: tN("greenvilleGame:oreBuyerLegendary")
        }), fN && (0, gN.jsxs)(gN.Fragment, {
          children: [(0, gN.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: tN("greenvilleGame:oreBuyerLocked", {
              level: KN
            })
          }), (0, gN.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: tN("greenvilleGame:oreBuyerTip")
          })]
        }), (0, gN.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, gN.jsxs)(gn.m, {
            disabled: 0 === HN,
            onClick: () => {
              eN.sell(VN)
            },
            children: [HN > 0 && tN("greenvilleGame:oreBuyerSell", {
              count: HN
            }), 0 === HN && tN("greenvilleGame:oreBuyerSellNone")]
          }), (0, gN.jsx)(gn.f, {
            disabled: !rN,
            onClick: () => {
              eN.sell(null)
            },
            children: tN("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Ge(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, RN.f)(ge, nN.getView()),
        {
          t: tN
        } = (0, CN.D)();
      return 0 === eN.lines.length ? null : (0, gN.jsxs)(cn, {
        open: eN.open,
        onDismiss: nN.dismiss,
        title: tN("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, gN.jsx)(ue, {
          children: (0, gN.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: tN("greenvilleGame:oreBuyerLevel", {
              level: eN.level
            })
          })
        }),
        status: {
          speaker: tN("greenvilleGame:oreBuyerName"),
          line: tN("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, gN.jsx)(Cn, {
          roomy: !0,
          children: eN.lines.map(((NN, tN) => {
            const [ON, VN, uN, KN, HN] = NN;
            return (0, gN.jsxs)(Mn, {
              icon: (0, gN.jsx)(Ze, {
                line: NN
              }),
              name: (0, gN.jsx)(Gn, {
                item: ON
              }),
              selected: tN === eN.selected,
              locked: uN > eN.level && 0 === KN,
              className: BN()("GreenvilleOreTile", {
                Legendary: HN
              }),
              onSelect: () => {
                nN.select(tN)
              },
              children: [(0, gN.jsx)(we, {
                line: NN,
                level: eN.level
              }), (0, gN.jsx)(Oe, {
                amount: VN,
                inTile: !0
              })]
            }, ON)
          }))
        }), (0, gN.jsx)(be, {
          view: eN,
          controller: nN
        })]
      })
    }
    const se = {
      kind: "greet"
    };

    function ce(NN) {
      return NN.every((NN => {
        let [, , nN, eN] = NN;
        return eN >= nN
      }))
    }

    function oe(NN) {
      let [nN, eN, tN, ON, VN, uN] = NN;
      return {
        slot: nN,
        nameKey: eN,
        needs: tN,
        exp: ON,
        gold: VN,
        dF: uN,
        ready: ce(tN)
      }
    }

    function ye(NN, nN) {
      let [, , eN, tN] = NN;
      return nN ? eN : eN - tN
    }

    function Ce(NN, nN) {
      let [eN, tN] = NN;
      return eN === nN.item && null !== tN === nN.golden
    }

    function Me(NN, nN) {
      return (nN.golden ? NN.goldenLines : NN.sellLines).find((NN => Ce(NN, nN)))
    }

    function De(NN, nN) {
      return "sell" === nN.action ? Ie(function(NN, nN, eN) {
        const tN = NN => {
          if (null !== nN && !Ce(NN, nN)) return NN;
          const [tN, ON, VN, uN, KN] = NN;
          return [tN, ON, VN - ye(NN, eN), eN ? 0 : uN, KN]
        };
        return {
          ...NN,
          sellLines: NN.sellLines.map(tN),
          goldenLines: pe(NN.goldenLines.map(tN))
        }
      }(NN, nN.kind, nN.all)) : "accept" === nN.action ? function(NN, nN) {
        var eN;
        const {
          needs: tN
        } = NN.orders[nN], ON = NN => {
          const [nN, eN, ON, VN, uN] = NN, KN = ve(tN, NN);
          return KN ? [nN, eN, ON, Math.min(ON, VN + KN[2]), uN] : NN
        };
        return {
          ...NN,
          tracked: null !== (eN = NN.tracked) && void 0 !== eN ? eN : nN,
          orders: NN.orders.map((NN => NN.slot === nN ? {
            ...NN,
            dF: !0
          } : NN)),
          sellLines: NN.sellLines.map(ON),
          goldenLines: NN.goldenLines.map(ON)
        }
      }(NN, nN.slot) : "track" === nN.action ? {
        ...NN,
        tracked: nN.slot
      } : Ie(function(NN, nN) {
        const {
          needs: eN
        } = NN.orders[nN], tN = NN => {
          const [nN, tN, ON, VN, uN] = NN, KN = ve(eN, NN);
          return KN ? [nN, tN, ON - KN[2], VN - KN[2], uN] : NN
        };
        return {
          ...NN,
          sellLines: NN.sellLines.map(tN),
          goldenLines: pe(NN.goldenLines.map(tN)),
          delivering: [...NN.delivering, nN]
        }
      }(NN, nN.slot))
    }

    function pe(NN) {
      return NN.filter((NN => {
        let [, , nN] = NN;
        return nN > 0
      }))
    }

    function ve(NN, nN) {
      let [eN, tN] = nN;
      return NN.find((NN => {
        let [nN, ON] = NN;
        return nN === eN && ON === tN
      }))
    }

    function Ie(NN) {
      const nN = (nN, eN) => {
          const tN = (null === eN ? NN.sellLines : NN.goldenLines).find((NN => {
            let [eN] = NN;
            return eN === nN
          }));
          return tN ? tN[2] : 0
        },
        eN = NN.orders.map((eN => {
          if (NN.delivering.includes(eN.slot)) return eN;
          const tN = eN.needs.map((NN => {
            let [eN, tN, ON] = NN;
            return [eN, tN, ON, nN(eN, tN)]
          }));
          return {
            ...eN,
            needs: tN,
            ready: ce(tN)
          }
        }));
      return {
        ...NN,
        orders: eN
      }
    }

    function Se(NN) {
      let [, , , nN, eN] = NN;
      return [...nN, ...eN].reduce(((NN, nN) => {
        let [, , eN] = nN;
        return NN + eN
      }), 0)
    }
    const ke = "greenvilleFarmBoardView",
      Ue = "greenvilleFarmTrackerView",
      Qe = {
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
        line: se
      };
    class le extends Tn {
      constructor(NN, nN, eN, tN) {
        super(Qe, NN, eN), this.publishTracker = nN, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = se, this.selectTab = NN => {
          this.tab = NN, this.set(this.getBoardView())
        }, this.selectOrder = NN => {
          this.selectedOrder = NN, this.set(this.getBoardView())
        }, this.selectProduce = NN => {
          this.selectedProduce = NN, this.set(this.getBoardView())
        }, this.accept = NN => {
          this.getView().orders[NN].dF || this.queue({
            action: "accept",
            slot: NN
          })
        }, this.track = NN => {
          const nN = this.getView();
          nN.tracked !== NN && nN.orders[NN].dF && this.queue({
            action: "track",
            slot: NN
          })
        }, this.deliver = NN => {
          const nN = this.getView(),
            eN = nN.orders[NN];
          eN.dF && eN.ready && !nN.delivering.includes(NN) && this.queue({
            action: "deliver",
            slot: NN
          })
        }, this.sell = (NN, nN) => {
          this.queueSale({
            item: NN,
            golden: nN
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Bn(((NN, nN) => {
          tN(function(NN, nN) {
            return "sell" !== NN.action ? {
              farmAction: NN.action,
              farmSlot: NN.slot,
              greenvilleFarmRequestId: nN
            } : NN.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: nN
            } : null === NN.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: nN
            } : {
              farmAction: NN.kind.golden ? "sellGolden" : "sell",
              farmSellItem: NN.kind.item,
              greenvilleFarmRequestId: nN
            }
          }(NN, nN))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      vr(NN) {
        if ("open" === NN[0]) {
          const eN = NN[7],
            tN = null === eN ? null : this.commands.takeAnswer(eN),
            ON = !this.getView().open;
          if (null !== eN && ON) return;
          const VN = this.board;
          if (this.board = NN, ON) this.onReopened();
          else if (null !== tN) {
            var nN;
            this.line = null !== (nN = function(NN, nN, eN) {
              const tN = eN[6] - nN[6];
              if (tN <= 0) return null;
              if ("deliver" === NN.action) return {
                kind: "delivered",
                nameKey: nN[1][NN.slot][1],
                gold: tN
              };
              const ON = Se(nN) - Se(eN);
              return "sell" === NN.action && ON > 0 ? {
                kind: "sold",
                count: ON,
                gold: tN
              } : null
            }(tN, VN, NN)) && void 0 !== nN ? nN : this.line
          }
          this.show(this.settleView())
        } else "close" === NN[0] ? this.close() : (this.tracker = null === NN[1] ? null : oe(NN[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = se;
        const NN = this.toView(this.board).orders.find((NN => NN.dF && NN.ready));
        NN && (this.tab = "orders", this.selectedOrder = NN.slot)
      }
      queueSale(NN, nN) {
        const {
          sellLines: eN,
          goldenLines: tN
        } = this.getView();
        [...eN, ...tN].some((eN => ye(eN, nN) > 0 && (null === NN || Ce(eN, NN)))) && this.queue({
          action: "sell",
          kind: NN,
          all: nN
        })
      }
      toView(NN) {
        let [, nN, eN, tN, ON, VN] = NN;
        return {
          open: !0,
          orders: nN.map(oe),
          tracked: eN,
          sellLines: tN,
          goldenLines: ON,
          level: VN,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let NN = this.toView(this.board);
        for (const nN of this.commands.getPending()) NN = De(NN, nN);
        return {
          ...NN,
          selectedProduce: this.pickProduce(NN)
        }
      }
      settleView() {
        const NN = this.getBoardView();
        return this.commands.yr() && (this.selectedProduce = NN.selectedProduce), NN
      }
      pickProduce(NN) {
        var nN, eN;
        const tN = this.selectedProduce;
        if (tN && Me(NN, tN)) return tN;
        if (tN) return {
          item: tN.item,
          golden: !1
        };
        const [ON, VN] = null !== (nN = null !== (eN = NN.goldenLines[0]) && void 0 !== eN ? eN : NN.sellLines.find((NN => {
          let [, , nN] = NN;
          return nN > 0
        }))) && void 0 !== nN ? nN : NN.sellLines[0];
        return {
          item: ON,
          golden: null !== VN
        }
      }
      queue(NN) {
        this.commands.push(NN), this.set(this.getBoardView())
      }
    }
    var xe = eN(1817);

    function ae() {
      const NN = (0, ON.useRef)(null);
      return (0, xe.c)(NN), (0, gN.jsx)("span", {
        ref: NN,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function Pe(NN) {
      let {
        item: nN,
        golden: eN
      } = NN;
      return (0, gN.jsx)("span", {
        className: BN()("GreenvilleFarmProduce", {
          Golden: eN
        }),
        children: (0, gN.jsx)(sn, {
          item: nN
        })
      })
    }

    function Ee(NN) {
      let {
        item: nN,
        goldenNameKey: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)();
      return null !== eN ? (0, gN.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: tN(eN)
      }) : (0, gN.jsx)(Gn, {
        item: nN
      })
    }
    const me = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function We(NN, nN) {
      return NN.dF ? NN.ready ? "Ready" : nN ? "Tracking" : "Accepted" : "New"
    }

    function ze(NN) {
      return NN.needs.some((NN => {
        let [, nN] = NN;
        return null !== nN
      }))
    }

    function qe(NN) {
      let {
        order: nN
      } = NN;
      const [eN, tN] = nN.needs[0];
      return (0, gN.jsx)(Pe, {
        item: eN,
        golden: null !== tN
      })
    }

    function Ae(NN) {
      let {
        state: nN
      } = NN;
      const {
        t: eN
      } = (0, CN.D)();
      return (0, gN.jsx)("span", {
        className: BN()("GreenvilleBoardBadge GreenvilleFarmState", nN),
        children: eN(me[nN])
      })
    }

    function Nt(NN) {
      let {
        needs: nN
      } = NN;
      return (0, gN.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: nN.map((NN => {
          let [nN, eN, tN, ON] = NN;
          const VN = ON >= tN;
          return (0, gN.jsxs)("span", {
            className: BN()("GreenvilleFarmNeed", {
              Met: VN,
              Golden: null !== eN
            }),
            children: [(0, gN.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, gN.jsx)(Pe, {
                item: nN,
                golden: null !== eN
              })
            }), (0, gN.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, gN.jsx)(Ee, {
                item: nN,
                goldenNameKey: eN
              })
            }), (0, gN.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [VN && "\u2713 ", Math.min(ON, tN), "/", tN]
            })]
          }, `${nN}|${eN}`)
        }))
      })
    }

    function nt(NN) {
      let {
        order: nN,
        inTile: eN = !1
      } = NN;
      const {
        t: tN
      } = (0, CN.D)();
      return (0, gN.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, gN.jsx)(Oe, {
          amount: nN.gold,
          inTile: eN
        }), (0, gN.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: tN("greenvilleGame:boardExpGain", {
            exp: nN.exp
          })
        })]
      })
    }

    function et(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)(), ON = nN.orders[nN.selectedOrder], {
        slot: VN,
        nameKey: uN,
        needs: KN,
        dF: HN,
        ready: FN
      } = ON, fN = VN === nN.tracked, rN = Ke(VN, HN, eN.accept), dN = KN.reduce(((NN, nN) => {
        let [, , eN, tN] = nN;
        return NN + Math.max(0, eN - tN)
      }), 0);
      return (0, gN.jsxs)(Dn, {
        icon: (0, gN.jsx)(qe, {
          order: ON
        }),
        name: tN(uN),
        badges: (0, gN.jsxs)(gN.Fragment, {
          children: [(0, gN.jsx)(Ae, {
            state: We(ON, fN)
          }), ze(ON) && (0, gN.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: tN("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, gN.jsx)(Nt, {
          needs: KN
        }), (0, gN.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: tN("greenvilleGame:farmBoardReward")
            }), (0, gN.jsx)("dd", {
              children: (0, gN.jsx)(nt, {
                order: ON
              })
            })]
          })
        }), (0, gN.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!HN && (0, gN.jsx)(gn.f, {
            onClick: rN,
            children: tN("greenvilleGame:farmOrderAccept")
          }), HN && fN && (0, gN.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, gN.jsx)(Yn.d, {
              name: "crosshairs"
            }), tN("greenvilleGame:farmOrderTracking")]
          }), HN && !fN && (0, gN.jsx)(gn.bb, {
            onClick: () => {
              eN.track(VN)
            },
            children: tN("greenvilleGame:farmOrderTrack")
          }), HN && (0, gN.jsx)(gn.m, {
            disabled: !FN,
            loading: nN.delivering.includes(VN),
            onClick: () => {
              eN.deliver(VN)
            },
            children: tN("greenvilleGame:farmOrderDeliver")
          }), HN && !FN && (0, gN.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: tN("greenvilleGame:farmBoardMissing", {
              count: dN
            })
          })]
        })]
      })
    }

    function tt(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)();
      return (0, gN.jsxs)(gN.Fragment, {
        children: [(0, gN.jsx)(Cn, {
          roomy: !0,
          children: nN.orders.map((NN => (0, gN.jsxs)(Mn, {
            icon: (0, gN.jsx)(qe, {
              order: NN
            }),
            name: tN(NN.nameKey),
            selected: NN.slot === nN.selectedOrder,
            className: BN()("GreenvilleFarmBasket", {
              WantsGolden: ze(NN)
            }),
            onSelect: () => {
              eN.selectOrder(NN.slot)
            },
            children: [(0, gN.jsx)(Ae, {
              state: We(NN, NN.slot === nN.tracked)
            }), (0, gN.jsx)(Nt, {
              needs: NN.needs
            }), (0, gN.jsx)(nt, {
              order: NN,
              inTile: !0
            })]
          }, NN.slot)))
        }), (0, gN.jsx)(et, {
          view: nN,
          controller: eN
        })]
      })
    }

    function Ot(NN) {
      let {
        line: nN,
        selected: eN,
        onSelect: tN
      } = NN;
      const [ON, VN, uN, , KN] = nN, HN = null !== VN;
      return (0, gN.jsxs)(Mn, {
        icon: (0, gN.jsx)(Pe, {
          item: ON,
          golden: HN
        }),
        name: (0, gN.jsx)(Ee, {
          item: ON,
          goldenNameKey: VN
        }),
        selected: eN,
        className: BN()("GreenvilleFarmCrate", {
          Golden: HN,
          Empty: 0 === uN
        }),
        onSelect: tN,
        children: [HN && (0, gN.jsx)(ae, {}), uN > 0 && (0, gN.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", uN]
        }), (0, gN.jsx)(Oe, {
          amount: KN,
          inTile: !0
        })]
      })
    }

    function Vt(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)(), ON = [...nN.sellLines, ...nN.goldenLines], VN = ON.some((NN => ye(NN, !1) > 0)), uN = ON.some((NN => ye(NN, !0) > 0));
      return (0, gN.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, gN.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: tN("greenvilleGame:farmBoardPrices")
        }), (0, gN.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, gN.jsx)(gn.f, {
            disabled: !VN,
            onClick: eN.sellSpare,
            children: tN("greenvilleGame:farmStallSellSurplus")
          }), (0, gN.jsx)(gn.T, {
            disabled: !uN,
            onClick: eN.sellAll,
            children: tN("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function ut(NN) {
      let {
        line: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)(), [ON, VN, uN, KN, HN] = nN, FN = null !== VN, fN = ye(nN, !1);
      return (0, gN.jsxs)(Dn, {
        icon: (0, gN.jsx)(Pe, {
          item: ON,
          golden: FN
        }),
        name: (0, gN.jsx)(Ee, {
          item: ON,
          goldenNameKey: VN
        }),
        badges: FN && (0, gN.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: tN("greenvilleGame:farmBoardGolden")
        }),
        children: [FN && (0, gN.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: tN("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, gN.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: tN("greenvilleGame:boardYouHave")
            }), (0, gN.jsx)("dd", {
              children: uN
            })]
          }), KN > 0 && (0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: tN("greenvilleGame:farmBoardKept")
            }), (0, gN.jsx)("dd", {
              children: KN
            })]
          }), (0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: tN("greenvilleGame:farmBoardSpare")
            }), (0, gN.jsx)("dd", {
              children: fN
            })]
          }), (0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: tN("greenvilleGame:farmBoardPriceEach")
            }), (0, gN.jsx)("dd", {
              children: (0, gN.jsx)(Oe, {
                amount: HN
              })
            })]
          })]
        }), (0, gN.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [fN > 0 && (0, gN.jsx)(gn.m, {
            onClick: () => {
              eN.sell(ON, FN)
            },
            children: tN("greenvilleGame:farmBoardSell", {
              count: fN
            })
          }), 0 === uN && (0, gN.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: tN("greenvilleGame:farmStallNothing")
          }), uN > 0 && 0 === fN && (0, gN.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: tN("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function Kt(NN) {
      let {
        view: nN,
        produce: eN,
        controller: tN
      } = NN;
      const {
        t: ON
      } = (0, CN.D)(), VN = NN => {
        const [nN, ON] = NN;
        return (0, gN.jsx)(Ot, {
          line: NN,
          selected: Ce(NN, eN),
          onSelect: () => {
            tN.selectProduce({
              item: nN,
              golden: null !== ON
            })
          }
        }, `${nN}|${null!==ON}`)
      };
      return (0, gN.jsxs)(gN.Fragment, {
        children: [(0, gN.jsxs)(Cn, {
          children: [(0, gN.jsx)(Vt, {
            view: nN,
            controller: tN
          }), nN.goldenLines.length > 0 && (0, gN.jsxs)(gN.Fragment, {
            children: [(0, gN.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: ON("greenvilleGame:farmBoardGoldenCrops")
            }), nN.goldenLines.map(VN), (0, gN.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), nN.sellLines.map(VN)]
        }), (0, gN.jsx)(ut, {
          line: Me(nN, eN),
          controller: tN
        })]
      })
    }

    function Ht(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, RN.f)(ke, nN.getView()),
        {
          t: tN
        } = (0, CN.D)(),
        ON = function(NN) {
          const {
            t: nN
          } = (0, CN.D)();
          return "delivered" === NN.kind ? nN("greenvilleGame:tillieDelivered", {
            order: nN(NN.nameKey),
            gold: NN.gold
          }) : "sold" === NN.kind ? nN("greenvilleGame:tillieSold", {
            count: NN.count,
            gold: NN.gold
          }) : nN("greenvilleGame:tillieGreet")
        }(eN.line),
        VN = eN.selectedProduce;
      if (null === VN) return null;
      const uN = function(NN) {
        return NN.orders.filter((NN => NN.dF && NN.ready)).length
      }(eN);
      return (0, gN.jsxs)(cn, {
        open: eN.open,
        onDismiss: nN.dismiss,
        title: tN("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, gN.jsx)(ue, {
          children: (0, gN.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: tN("greenvilleGame:farmBoardLevel", {
              level: eN.level
            })
          })
        }),
        tabs: (0, gN.jsx)(yn, {
          tabs: [{
            id: "orders",
            label: tN("greenvilleGame:farmBoardOrdersTab"),
            badge: uN > 0 && (0, gN.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: tN("greenvilleGame:farmBoardReadyCount", {
                count: uN
              })
            })
          }, {
            id: "stall",
            label: tN("greenvilleGame:farmBoardStallTab")
          }],
          selected: eN.tab,
          onSelect: nN.selectTab
        }),
        status: {
          speaker: tN("greenvilleGame:farmTillieName"),
          line: ON
        },
        children: ["orders" === eN.tab && (0, gN.jsx)(tt, {
          view: eN,
          controller: nN
        }), "stall" === eN.tab && (0, gN.jsx)(Kt, {
          view: eN,
          produce: VN,
          controller: nN
        })]
      })
    }
    var Ft = eN(42715);

    function ft(NN) {
      let {
        controller: nN
      } = NN;
      (0, RN.f)(Ue, null);
      const {
        t: eN
      } = (0, CN.D)(), tN = nN.getTracker();
      return null === tN ? null : (0, gN.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, gN.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eN(tN.nameKey)
        }), (0, gN.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: tN.needs.map((NN => {
            let [nN, tN, ON, VN] = NN;
            return (0, gN.jsxs)("li", {
              className: BN()("GreenvilleTrackerRow", {
                Done: VN >= ON,
                Golden: null !== tN
              }),
              children: [(0, gN.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, gN.jsx)(TN.e, {
                  itemName: nN,
                  amount: 0
                })
              }), (0, gN.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === tN ? (0, Ft.e)(eN, nN) : eN(tN)
              }), (0, gN.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(VN, ON), "/", ON]
              })]
            }, `${nN}|${tN}`)
          }))
        }), tN.ready && (0, gN.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: eN("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const rt = "greenvillePlaceView",
      dt = "greenvilleMoodView";
    class Lt {
      constructor(NN, nN) {
        this.publishPlace = NN, this.publishMood = nN, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      vr(NN) {
        const nN = performance.now();
        switch (NN[0]) {
          case "hudMood": {
            const [, eN, tN, ON, VN, uN, KN] = NN;
            return this.mood = {
              energy: eN,
              earningsPercent: tN,
              breakEvenEnergy: ON,
              restedEndsAt: VN > 0 ? nN + VN : 0,
              adBoosted: uN,
              luckPercent: KN
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [nN, eN, tN] = NN;
            this.place = {
              kind: nN,
              place: eN,
              levels: tN
            };
            break
          }
          case "hudJob": {
            const [nN, eN, tN, ON, VN, uN, KN, HN, FN] = NN;
            this.place = {
              kind: nN,
              place: eN,
              job: tN,
              level: ON,
              expInto: VN,
              expNeeded: uN,
              status: null === KN ? null : Bt(KN),
              next: null === HN ? null : {
                item: HN[0],
                nameKey: HN[1],
                level: HN[2]
              },
              stats: FN.map((NN => {
                let [nN, eN, tN, ON] = NN;
                return {
                  stat: nN,
                  value: eN,
                  max: tN,
                  boosted: ON
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [eN, tN, ON, VN, uN, KN, HN, FN, fN] = NN;
            this.place = {
              kind: eN,
              houseName: tN,
              ownerName: ON,
              isOwner: VN,
              visitorsAllowed: uN,
              pvp: KN,
              parkour: HN,
              runStartedAt: FN < 0 ? null : this.getRunStart(nN - FN),
              bestTimes: fN.map((NN => {
                let [nN, eN] = NN;
                return {
                  playerName: nN,
                  seconds: eN
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [nN, eN, tN] = NN;
            this.place = {
              kind: nN,
              eliminations: eN,
              wins: tN
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(NN) {
        var nN;
        const eN = "hudHome" === (null === (nN = this.place) || void 0 === nN ? void 0 : nN.kind) ? this.place.runStartedAt : null;
        return null !== eN && Math.abs(eN - NN) < 500 ? eN : NN
      }
    }

    function Bt(NN) {
      switch (NN[0]) {
        case "hudTier":
          return {
            kind: NN[0], tierKey: NN[1], locked: NN[2]
          };
        case "hudBay":
          return {
            kind: NN[0], materialKey: NN[1], objectKey: NN[2], percent: NN[3]
          };
        case "hudBayEmpty":
          return {
            kind: NN[0]
          };
        case "hudFarmTier":
          return {
            kind: NN[0], goldenPercent: NN[1]
          }
      }
    }
    var jt = eN(5874),
      Tt = eN(1368),
      ht = eN(1229),
      Rt = eN(40279),
      Xt = eN(1492),
      Yt = eN(888);
    const gt = JSON.parse('{"c":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"e":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Jt = Yt.d.Gr,
      it = 1e3 * Jt,
      wt = Jt,
      Zt = wt + 2 * Jt,
      bt = 4 * Zt + wt;

    function Gt(NN, nN, eN) {
      return nN >= NN.x0 && nN <= NN.x1 && eN >= NN.z0 && eN <= NN.z1
    }
    const st = gt.e,
      ct = Object.fromEntries(Object.entries(gt.c).map((NN => {
        let [nN, {
          name: eN
        }] = NN;
        return [nN, eN]
      })));

    function ot(NN, nN) {
      return [it + wt + NN * Zt, it + wt + nN * Zt]
    }

    function yt() {
      const NN = [];
      st.forEach(((nN, eN) => {
        nN.forEach(((nN, tN) => {
          if ("residential" !== nN.kind) return;
          const [ON, VN] = ot(tN, eN);
          for (const [eN, uN, KN] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) NN.push({
            chunk: [ON / Jt + eN, 0, VN / Jt + uN],
            facing: KN,
            neighbourhood: nN.name
          })
        }))
      }));
      const nN = it + bt / 2,
        eN = NN => {
          let {
            chunk: eN
          } = NN;
          return Math.hypot(eN[0] * Jt + Jt / 2 - nN, eN[2] * Jt + Jt / 2 - nN)
        };
      return NN.sort(((NN, nN) => eN(NN) - eN(nN)))
    }
    const Ct = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      Mt = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Dt(NN, nN) {
      switch (nN) {
        case "quarry":
          return ct.quarry;
        case "demolitionYard":
          return ct.industry;
        case "marketStreet":
          return ct.market;
        case "farm":
          return ct.farm;
        case "lumberMill":
          return ct.lumberMill;
        case "supermarket":
          return NN("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return NN(`greenvilleGame:${nN}`)
      }
    }

    function pt(NN) {
      let {
        controller: nN,
        children: eN
      } = NN;
      (0, RN.f)(rt, null);
      const [tN, VN] = (0, ON.useState)(null), [uN, KN] = (0, ON.useState)(null);
      (0, jt.l)(uN, ".RightElements"),
      function(NN) {
        const nN = (0, Rt.g)(jN.q),
          eN = (0, ht.n)(Tt.k);
        (0, ON.useLayoutEffect)((() => {
          if (!NN || null === nN || !eN) return;
          const tN = new ResizeObserver((() => {
            NN.style.setProperty("--greenville-top-bar-below", `${Math.ceil(nN-NN.getBoundingClientRect().top)}px`)
          }));
          return tN.observe(NN, {
            box: "border-box"
          }), () => {
            tN.disconnect(), NN.style.removeProperty("--greenville-top-bar-below")
          }
        }), [NN, nN, eN])
      }(tN);
      const HN = nN.getPlace(),
        FN = "hudTown" === (null === HN || void 0 === HN ? void 0 : HN.kind) ? HN : null;
      return (0, gN.jsx)(jN.g, {
        placement: "topRight",
        children: (0, gN.jsx)("div", {
          ref: VN,
          className: "GreenvilleHudColumn",
          children: (0, gN.jsxs)("div", {
            ref: KN,
            className: "GreenvilleHudColumnStack",
            children: [eN, FN && (0, gN.jsx)(It, {
              levels: FN.levels
            }), "hudJob" === (null === HN || void 0 === HN ? void 0 : HN.kind) && (0, gN.jsx)(St, {
              job: HN
            }), "hudHome" === (null === HN || void 0 === HN ? void 0 : HN.kind) && HN.bestTimes.length > 0 && (0, gN.jsx)(kt, {
              home: HN
            }), "hudSpleef" === (null === HN || void 0 === HN ? void 0 : HN.kind) && (0, gN.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, gN.jsx)(vt, {
                rows: [
                  ["greenvilleGame:spleefEliminations", HN.eliminations],
                  ["greenvilleGame:spleefWins", HN.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function vt(NN) {
      let {
        rows: nN
      } = NN;
      const {
        t: eN
      } = (0, CN.D)();
      return (0, gN.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: nN.map((NN => {
          let [nN, tN] = NN;
          return (0, gN.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, gN.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: eN(nN)
            }), (0, gN.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Nn.e)(tN)
            })]
          }, nN)
        }))
      })
    }

    function It(NN) {
      let {
        levels: nN
      } = NN;
      const {
        t: eN
      } = (0, CN.D)();
      return (0, gN.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, gN.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eN("greenvilleGame:jobs")
        }), (0, gN.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: tN.map(((NN, tN) => {
            const ON = nN[tN],
              VN = eN(`greenvilleGame:${NN}`);
            return (0, gN.jsxs)("li", {
              className: BN()("GreenvilleJobsStripJob", {
                Max: ON >= 50
              }),
              "aria-label": eN("greenvilleGame:jobLevel", {
                job: VN,
                level: ON
              }),
              children: [(0, gN.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, gN.jsx)(TN.e, {
                  itemName: Ct[NN],
                  amount: 0
                })
              }), (0, gN.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: VN
              }), (0, gN.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: eN("greenvilleGame:levelShort", {
                  level: ON
                })
              })]
            }, NN)
          }))
        })]
      })
    }

    function St(NN) {
      let {
        job: {
          stats: nN,
          next: eN
        }
      } = NN;
      const {
        t: tN
      } = (0, CN.D)();
      return (0, gN.jsxs)(gN.Fragment, {
        children: [nN.length > 0 && (0, gN.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, gN.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: nN.map((NN => {
              let {
                stat: nN,
                value: eN,
                max: ON,
                boosted: VN
              } = NN;
              return (0, gN.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, gN.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: tN(Mt[nN])
                }), (0, gN.jsxs)("span", {
                  className: BN()("GreenvilleTrackerValue", {
                    Boosted: VN
                  }),
                  children: [(0, Nn.e)(eN), null !== ON && `/${(0,Nn.e)(ON)}`]
                })]
              }, nN)
            }))
          })
        }), null !== eN && (0, gN.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, gN.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: tN("greenvilleGame:nextUnlock")
          }), (0, gN.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, gN.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, gN.jsx)(TN.e, {
                itemName: eN.item,
                amount: 0
              })
            }), (0, gN.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, gN.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: tN(eN.nameKey)
              }), (0, gN.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: tN("greenvilleGame:unlockAtLevel", {
                  level: eN.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function kt(NN) {
      let {
        home: nN
      } = NN;
      const {
        t: eN,
        selectedLanguage: tN
      } = (0, CN.D)(), ON = (0, te.k)("hiddenPlayerNames");
      return (0, gN.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, gN.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, gN.jsx)(Yn.d, {
            name: "trophy"
          }), eN("greenvilleGame:parkourBestTimes")]
        }), (0, gN.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: nN.bestTimes.slice(0, 3).map(((NN, nN) => {
            let {
              playerName: VN,
              seconds: uN
            } = NN;
            return (0, gN.jsxs)("li", {
              className: BN()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === nN
              }),
              children: [(0, gN.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: nN + 1
              }), (0, gN.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Xt.f)(VN, ON)
              }), (0, gN.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: eN("greenvilleGame:parkourTime", {
                  seconds: uN.toLocaleString(tN.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${nN}|${VN}`)
          }))
        })]
      })
    }
    const Ut = "greenvilleLevelUpsView";
    class Qt {
      constructor(NN) {
        this.publishReveals = NN, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = NN => {
          var nN, eN;
          this.dispose(), this.heldAfterToken = null !== (nN = null === (eN = this.reveals[0]) || void 0 === eN ? void 0 : eN.token) && void 0 !== nN ? nN : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), NN)
        }, this.celebrate = (NN, nN) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: NN,
            gold: nN,
            token: ++this.token
          }])
        }, this.revealed = NN => {
          this.setReveals(this.reveals.filter((nN => nN.token !== NN)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((NN => NN.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      vr(NN) {
        const [nN, eN, tN] = NN;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: nN,
          level: eN,
          unlocks: tN.map((NN => {
            let [nN, eN, tN] = NN;
            return {
              item: nN,
              nameKey: eN,
              level: tN
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(NN) {
        this.reveals = NN, this.publishReveals(this.getReveals())
      }
    }
    const lt = [{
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
      xt = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Pt = Array.from({
        length: 16
      }, ((NN, nN) => ({
        "--angle": 360 * nN / 16 + nN % 3 * 7 + "deg",
        "--distance": 5 + nN % 4 * 1.2 + "rem",
        "--delay": nN % 5 * 30 + "ms"
      })));

    function Et(NN) {
      let {
        controller: nN
      } = NN;
      (0, RN.f)(Ut, null);
      const eN = nN.getReveals();
      return 0 === eN.length ? null : (0, cN.createPortal)((0, gN.jsx)(mt, {
        reveal: eN[0],
        onDone: nN.revealed
      }, eN[0].token), document.body)
    }

    function mt(NN) {
      let {
        reveal: nN,
        onDone: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)(), VN = (0, ON.useRef)(null), uN = "levelUp" === nN.kind ? nN.unlocks : [], KN = 0 === uN.length ? 2600 : 4200;
      return (0, ON.useLayoutEffect)((() => {
        const NN = document.querySelector(".GreenvilleTopBar");
        NN && VN.current.style.setProperty("--top-bar-bottom", `${NN.getBoundingClientRect().bottom}px`)
      }), []), (0, ON.useEffect)((() => {
        const NN = VN.current.animate(lt, {
          duration: KN,
          fill: "both"
        });
        return NN.onfinish = () => {
          eN(nN.token)
        }, () => {
          NN.onfinish = null, NN.cancel()
        }
      }), [nN, KN, eN]), (0, gN.jsxs)("div", {
        ref: VN,
        className: BN()("GreenvilleLevelUpReveal", {
          Plain: 0 === uN.length
        }),
        style: {
          "--reveal-ms": `${KN}ms`,
          "--unlock-count": uN.length
        },
        role: "status",
        children: [uN.length > 0 && (0, gN.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, gN.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, gN.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, gN.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, gN.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Pt.map(((NN, nN) => (0, gN.jsx)("span", {
                style: NN
              }, nN)))
            }), (0, gN.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: uN.map((NN => (0, gN.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, gN.jsx)(TN.e, {
                  itemName: NN.item,
                  amount: 0
                })
              }, `${NN.level}|${NN.nameKey}`)))
            })]
          })
        }), (0, gN.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === nN.kind && (0, gN.jsx)(Wt, {
            levelUp: nN
          }), "celebration" === nN.kind && (0, gN.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: tN(xt[nN.celebration], {
              gold: (0, Nn.e)(nN.gold)
            })
          })]
        })]
      })
    }

    function Wt(NN) {
      let {
        levelUp: {
          job: nN,
          level: eN,
          unlocks: tN
        }
      } = NN;
      const {
        t: ON
      } = (0, CN.D)(), VN = ON(`greenvilleGame:${nN}`);
      return (0, gN.jsxs)(gN.Fragment, {
        children: [tN.length > 0 && (0, gN.jsxs)(gN.Fragment, {
          children: [(0, gN.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: ON("greenvilleGame:levelUpUnlockHeading", {
              job: VN,
              level: 1 === tN.length ? tN[0].level : eN
            })
          }), (0, gN.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: tN.map((NN => (0, gN.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: ON(NN.nameKey)
            }, `${NN.level}|${NN.nameKey}`)))
          })]
        }), 0 === tN.length && (0, gN.jsxs)(gN.Fragment, {
          children: [(0, gN.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: ON("greenvilleGame:levelUpHeading")
          }), (0, gN.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: ON("greenvilleGame:jobLevel", {
              job: VN,
              level: eN
            })
          })]
        })]
      })
    }
    const zt = "greenvilleMarketView";

    function qt(NN) {
      return NN.map((NN => {
        let [nN, eN, tN, ON, VN, uN] = NN;
        return {
          key: `${nN}|${eN}|${tN}|${ON}|${VN}`,
          icon: nN,
          target: [eN, tN, ON],
          item: VN,
          label: uN
        }
      }))
    }

    function At(NN, nN) {
      return nN > 0 ? NN + nN : 0
    }
    class NO {
      constructor(NN) {
        this.dr = NN, this.view = null
      }
      getView() {
        return this.view
      }
      vr(NN) {
        const nN = performance.now();
        switch (NN[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [eN, tN, ON, VN, uN, KN] = NN;
            this.view = {
              job: {
                kind: eN,
                goods: tN,
                shelves: VN,
                speedyEndsAt: At(nN, uN),
                onTimeEndsAt: At(nN, KN)
              },
              waypoints: qt(ON)
            };
            break
          }
          case "marketStock": {
            const [eN, tN, ON, VN, uN] = NN;
            this.view = {
              job: {
                kind: eN,
                goods: tN,
                shelves: [],
                speedyEndsAt: At(nN, VN),
                onTimeEndsAt: At(nN, uN)
              },
              waypoints: qt(ON)
            };
            break
          }
          case "marketDeliver": {
            const [eN, tN, ON, VN, uN, KN] = NN;
            this.view = {
              job: {
                kind: eN,
                parcelsLeft: tN,
                delivered: ON,
                gold: VN,
                endsAt: nN + KN
              },
              waypoints: qt(uN)
            };
            break
          }
        }
        this.dr(this.view)
      }
    }
    var nO = eN(40824);
    const eO = [{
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

    function tO(NN) {
      var nN;
      let {
        controller: eN
      } = NN;
      (0, RN.f)(zt, null);
      const tN = null === (nN = eN.getView()) || void 0 === nN ? void 0 : nN.job;
      return "marketDeliver" !== (null === tN || void 0 === tN ? void 0 : tN.kind) ? null : (0, gN.jsx)(jN.g, {
        placement: "topCentre",
        children: (0, gN.jsx)(OO, {
          endsAt: tN.endsAt,
          delivered: tN.delivered
        })
      })
    }

    function OO(NN) {
      let {
        endsAt: nN,
        delivered: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)(), VN = (0, nO.l)(nN), uN = (0, ON.useRef)(null), KN = (0, ON.useRef)(null), HN = (0, ON.useRef)({
        endsAt: nN,
        delivered: eN
      }), [FN, rN] = (0, ON.useState)(null);
      return (0, ON.useLayoutEffect)((() => {
        const NN = eN > HN.current.delivered ? Math.round((nN - HN.current.endsAt) / 1e3) : 0;
        var tN;
        (HN.current = {
          endsAt: nN,
          delivered: eN
        }, NN <= 0) || (rN((nN => {
          var eN;
          return {
            seconds: NN,
            token: (null !== (eN = null === nN || void 0 === nN ? void 0 : nN.token) && void 0 !== eN ? eN : 0) + 1
          }
        })), (0, fN.b)() || (null === (tN = KN.current) || void 0 === tN || tN.cancel(), KN.current = uN.current.animate(eO, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [nN, eN]), (0, ON.useEffect)((() => () => {
        var NN;
        null === (NN = KN.current) || void 0 === NN || NN.cancel()
      }), []), (0, gN.jsxs)("div", {
        className: BN()("GreenvilleMarketCountdown Market", {
          Urgent: VN < 10
        }),
        role: "timer",
        children: [(0, gN.jsx)("div", {
          ref: uN,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, nO.e)(VN)
        }), null !== FN && (0, gN.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            rN(null)
          },
          children: tN("greenvilleGame:marketCountdownAdded", {
            seconds: FN.seconds
          })
        }, FN.token)]
      })
    }

    function VO(NN) {
      var nN;
      let {
        controller: eN
      } = NN;
      (0, RN.f)(zt, null);
      const tN = null === (nN = eN.getView()) || void 0 === nN ? void 0 : nN.job;
      return tN ? (0, gN.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === tN.kind && (0, gN.jsx)(HO, {
          shift: tN
        }), "marketDeliver" !== tN.kind && (0, gN.jsx)(uO, {
          task: tN
        })]
      }) : null
    }

    function uO(NN) {
      let {
        task: nN
      } = NN;
      const {
        t: eN
      } = (0, CN.D)(), tN = "marketPick" === nN.kind && nN.goods.every((NN => {
        let [, nN] = NN;
        return 0 === nN
      }));
      return (0, gN.jsxs)(gN.Fragment, {
        children: [(0, gN.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eN("marketPick" === nN.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, gN.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: nN.goods.map((NN => {
            let [nN, tN, ON] = NN;
            return (0, gN.jsxs)("li", {
              className: BN()("GreenvilleTrackerRow", {
                Done: 0 === tN
              }),
              children: [(0, gN.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, gN.jsx)(TN.e, {
                  itemName: nN,
                  amount: 0
                })
              }), (0, gN.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Ft.e)(eN, nN)
              }), (0, gN.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [ON - tN, "/", ON]
              })]
            }, nN)
          }))
        }), tN && (0, gN.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: eN("greenvilleGame:marketPanelReturn")
        }), (0, gN.jsx)(KO, {
          speedyEndsAt: nN.speedyEndsAt,
          onTimeEndsAt: nN.onTimeEndsAt
        })]
      })
    }

    function KO(NN) {
      let {
        speedyEndsAt: nN,
        onTimeEndsAt: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)(), ON = (0, nO.l)(nN), VN = (0, nO.l)(eN);
      return ON > 0 ? (0, gN.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: tN("greenvilleGame:marketPanelSpeedy", {
          seconds: ON
        })
      }) : VN > 0 ? (0, gN.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: tN("greenvilleGame:marketPanelOnTime", {
          seconds: VN
        })
      }) : null
    }

    function HO(NN) {
      let {
        shift: nN
      } = NN;
      const {
        t: eN
      } = (0, CN.D)();
      return (0, gN.jsxs)(gN.Fragment, {
        children: [(0, gN.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eN("greenvilleGame:marketPanelDeliveries")
        }), (0, gN.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, gN.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, gN.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: eN("greenvilleGame:marketPanelParcels")
            }), (0, gN.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: nN.parcelsLeft
            })]
          }), (0, gN.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, gN.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: eN("greenvilleGame:marketPanelDelivered")
            }), (0, gN.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: nN.delivered
            })]
          }), (0, gN.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, gN.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: eN("greenvilleGame:marketPanelEarned")
            }), (0, gN.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, gN.jsx)(TN.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, gN.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Nn.e)(nN.gold)
            })]
          })]
        }), 0 === nN.parcelsLeft && (0, gN.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: eN("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var FO = eN(42750);
    const fO = [1, .8, .2],
      rO = .02,
      dO = [];
    class LO {
      constructor(NN, nN) {
        this.api = NN, this.market = nN, this.shelves = dO, this.goods = new Map
      }
      frame() {
        var NN;
        const nN = null === (NN = this.market.getView()) || void 0 === NN ? void 0 : NN.job,
          eN = "marketPick" === (null === nN || void 0 === nN ? void 0 : nN.kind) ? nN.shelves : dO;
        if (eN !== this.shelves) {
          this.shelves = eN;
          for (const [NN, nN] of this.goods) {
            eN.some((nN => {
              let [eN] = nN;
              return eN === NN
            })) || (this.disposeMeshes(nN), this.goods.delete(NN))
          }
          for (const [NN, nN] of eN) this.goods.has(NN) || this.goods.set(NN, [this.buildMesh(nN, !1), this.buildMesh(nN, !0)])
        }
      }
      dispose() {
        for (const NN of this.goods.values()) this.disposeMeshes(NN);
        this.goods.clear(), this.shelves = dO
      }
      buildMesh(NN, nN) {
        const eN = [NN[0], NN[1], NN[2]],
          tN = [],
          ON = [];
        for (let VN = 0; VN < NN.length; VN += 6) {
          const uN = [NN[VN] - eN[0] - rO, NN[VN + 1] - eN[1] - rO, NN[VN + 2] - eN[2] - rO],
            KN = [NN[VN + 3] - eN[0] + rO, NN[VN + 4] - eN[1] + rO, NN[VN + 5] - eN[2] + rO],
            HN = [KN[0] - uN[0], KN[1] - uN[1], KN[2] - uN[2]],
            FN = [(uN[0] + KN[0]) / 2, (uN[1] + KN[1]) / 2, (uN[2] + KN[2]) / 2];
          nN ? (0, FO.e)(tN, ON, FN, HN, .06) : (0, FO.m)(tN, ON, FN, HN)
        }
        return this.api.createGameMesh({
          positions: tN,
          indices: ON
        }, {
          rgb: fO,
          alpha: nN ? .85 : .14
        }, eN)
      }
      disposeMeshes(NN) {
        for (const nN of NN) this.api.disposeGameMesh(nN)
      }
    }
    const BO = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      jO = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function TO(NN) {
      let {
        market: nN,
        markers: eN
      } = NN;
      (0, RN.f)(zt, null);
      const tN = nN.getView();
      if (null === tN || void 0 === tN || !tN.waypoints.length) return null;
      const {
        job: ON,
        waypoints: VN
      } = tN, uN = "marketDeliver" === ON.kind ? [] : ON.goods;
      return (0, gN.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: VN.map((NN => {
          var nN, tN;
          return (0, gN.jsx)(hO, {
            waypoint: NN,
            left: null !== (nN = null === (tN = uN.find((nN => {
              let [eN] = nN;
              return eN === NN.item
            }))) || void 0 === tN ? void 0 : tN[1]) && void 0 !== nN ? nN : null,
            bind: eN.waypoints.bindMarker(NN.key)
          }, NN.key)
        }))
      })
    }

    function hO(NN) {
      let {
        waypoint: {
          icon: nN,
          item: eN,
          label: tN
        },
        left: ON,
        bind: VN
      } = NN;
      return (0, gN.jsxs)(RO, {
        bind: VN,
        look: jO[nN],
        label: tN,
        children: [null !== eN && (0, gN.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, gN.jsx)(TN.e, {
            itemName: eN,
            amount: 0
          })
        }), null !== ON && (0, gN.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", ON]
        }), null === eN && (0, gN.jsx)(Yn.d, {
          name: BO[nN]
        })]
      })
    }

    function RO(NN) {
      let {
        bind: nN,
        look: eN,
        label: tN,
        extra: ON,
        children: VN
      } = NN;
      return (0, gN.jsxs)("div", {
        ref: nN,
        className: BN()("GreenvilleMarketWaypoint", {
          House: "house" === eN,
          Shelf: "shelf" === eN
        }),
        children: ["house" === eN && (0, gN.jsx)(XO, {}), (0, gN.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: VN
        }), ON, (0, gN.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== tN && (0, gN.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: tN
          }), (0, gN.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function XO() {
      const NN = (0, ON.useRef)(null);
      return (0, xe.c)(NN), (0, gN.jsx)("span", {
        ref: NN,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const YO = {
      labels: "GreenvilleMarketWaypointLabels",
      fL: "GreenvilleMarketWaypointDistance"
    };
    class gO {
      constructor(NN) {
        this.market = NN, this.waypoints = new FN.d(YO, "greenvilleGame:marketDistance")
      }
      frame(NN, nN) {
        this.waypoints.setRender(NN);
        const eN = this.market.getView();
        if (eN && this.waypoints.hasMarkers())
          for (const {
              key: tN,
              icon: ON,
              target: VN
            }
            of eN.waypoints) {
            const [NN, uN, KN] = VN;
            if (this.waypoints.update(tN, NN, uN + 1, KN, nN), "marketShelf" === ON && "marketPick" === eN.job.kind) {
              const eN = null !== nN && Math.hypot(NN - nN[0], KN - nN[2]) < 6;
              this.waypoints.toggleClass(tN, "Near", eN)
            }
          }
      }
    }
    const JO = "greenvilleMapView",
      iO = {
        open: !1
      };
    class wO extends Tn {
      constructor(NN, nN, eN) {
        super(iO, NN, nN), this.nav = eN, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(NN) {
        super.set(NN), this.nav.setFullMapOpen(NN.open)
      }
    }
    var ZO = eN(42948),
      bO = eN(42934);
    const GO = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function sO(NN, nN) {
      return nN.map(((nN, eN) => {
        const tN = nN.lastIndexOf(" "),
          ON = nN.slice(tN + 1);
        let VN = GO[ON];
        return void 0 === VN && (console.warn(`Greenville street "${nN}" has no suffix abbreviation`), VN = ON), {
          axis: NN,
          line: eN,
          name: nN,
          shortName: nN.slice(0, tN),
          suffix: VN
        }
      }))
    }
    const cO = {
        eastWest: sO("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: sO("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      oO = {
        kind: "outside"
      };

    function yO(NN, nN, eN) {
      return 100 * (NN + 1) + nN + (eN ? 1 : 0)
    }

    function CO(NN, nN, eN, tN) {
      return {
        x0: it + NN,
        z0: it + nN,
        x1: it + NN + eN - 1,
        z1: it + nN + tN - 1
      }
    }
    let MO = null;

    function DO(NN, nN, eN, tN) {
      if (tN && "outside" !== tN.kind) {
        const {
          box: eN
        } = tN;
        if (!Gt(eN, NN, nN) && Gt({
            x0: eN.x0 - 2,
            z0: eN.z0 - 2,
            x1: eN.x1 + 2,
            z1: eN.z1 + 2
          }, NN, nN)) return tN
      }
      return function(NN, nN, eN) {
        const {
          eastWest: tN,
          northSouth: ON
        } = cO;
        switch (NN.kind) {
          case "outside":
            return oO;
          case "street": {
            const nN = NN.segment * Zt + wt,
              eN = NN.line * Zt;
            return {
              kind: "street",
              box: "eastWest" === NN.axis ? CO(nN, eN, Zt - wt, wt) : CO(eN, nN, wt, Zt - wt),
              street: cO[NN.axis][NN.line],
              block: 100 * (NN.segment + 1)
            }
          }
          case "junction": {
            const VN = CO(NN.column * Zt, NN.row * Zt, wt, wt),
              uN = [tN[NN.row], ON[NN.column]],
              KN = "street" === (null === eN || void 0 === eN ? void 0 : eN.kind) ? eN.street : "junction" === (null === eN || void 0 === eN ? void 0 : eN.kind) ? eN.along : null,
              HN = KN && uN.includes(KN) ? KN : Math.abs(Math.sin(nN)) > Math.abs(Math.cos(nN)) ? uN[0] : uN[1];
            return {
              kind: "junction",
              box: VN,
              along: HN,
              cross: HN === uN[0] ? uN[1] : uN[0]
            }
          }
          case "plot": {
            const nN = NN.column * Zt + wt + NN.dx * wt,
              eN = NN.row * Zt + wt + NN.dz * wt,
              ON = 0 === NN.dz;
            return {
              kind: "plot",
              box: CO(nN, eN, wt, wt),
              plotId: (VN = (it + nN) / wt, uN = (it + eN) / wt, MO || (MO = new Map(yt().map(((NN, nN) => {
                let {
                  chunk: eN
                } = NN;
                return [`${eN[0]},${eN[2]}`, nN + 1]
              })))), MO.get(`${VN},${uN}`)),
              number: yO(NN.column, 0 === NN.dx ? 30 : 70, ON),
              street: tN[ON ? NN.row : NN.row + 1],
              neighbourhood: NN.neighbourhood
            }
          }
          case "tile": {
            const {
              column: nN,
              row: eN,
              district: ON
            } = NN;
            return {
              kind: "tile",
              box: CO(nN * Zt + wt, eN * Zt + wt, Zt - wt, Zt - wt),
              district: ON,
              number: yO(nN, 50, !0),
              street: tN[eN]
            }
          }
        }
        var VN, uN
      }(function(NN, nN) {
        const eN = NN - it,
          tN = nN - it;
        if (eN < 0 || tN < 0 || eN >= bt || tN >= bt) return {
          kind: "outside"
        };
        const ON = Math.floor(eN / Zt),
          VN = Math.floor(tN / Zt),
          uN = eN - ON * Zt - wt,
          KN = tN - VN * Zt - wt;
        if (uN < 0 && KN < 0) return {
          kind: "junction",
          column: ON,
          row: VN
        };
        if (KN < 0) return {
          kind: "street",
          axis: "eastWest",
          line: VN,
          segment: ON
        };
        if (uN < 0) return {
          kind: "street",
          axis: "northSouth",
          line: ON,
          segment: VN
        };
        const HN = st[VN][ON];
        return "residential" === HN.kind ? {
          kind: "plot",
          column: ON,
          row: VN,
          dx: Math.floor(uN / wt),
          dz: Math.floor(KN / wt),
          neighbourhood: HN.name
        } : {
          kind: "tile",
          column: ON,
          row: VN,
          district: HN.district
        }
      }(NN, nN), eN, tN)
    }

    function pO(NN) {
      switch (NN.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${NN.along.name}|${NN.cross.name}`;
        case "plot":
        case "tile":
          return `${NN.kind}|${NN.number}|${NN.street.name}`;
        case "street":
          return `street|${NN.block}|${NN.street.name}`
      }
    }
    const vO = Yt.d.Gr,
      IO = {
        origin: it,
        size: bt,
        Ln: -2 * vO,
        Bn: 4 * vO
      },
      SO = new Set(["quarry", "industry"]);
    const kO = {
        origin: 1562 * vO,
        size: 13 * vO,
        Ln: 0,
        Bn: 5 * vO
      },
      UO = eN.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var QO = eN(42837),
      lO = eN(42940),
      xO = eN(43921),
      aO = eN(43915),
      PO = eN(906);
    const EO = Yt.d.Gr;
    class mO {
      constructor(NN, nN, eN) {
        this.api = NN, this.map = nN, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(EO, EO), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.SB = !1, this.ids = new Uint16Array(EO * EO), this.tops = new Int32Array(EO * EO), this.edgeIds = new Uint16Array(EO), this.edgeTops = new Int32Array(EO), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = NN => {
          this.cancelIdle = null;
          let nN = !1;
          const eN = performance.now();
          let tN = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const ON of this.order) {
              if (!this.readVersions(ON)) continue;
              const VN = !NN.didTimeout && NN.timeRemaining() < 2;
              if (!tN && (VN || performance.now() - eN > 6)) {
                nN = !0;
                break
              }
              tN = !1, this.versions.set(this.current, ON * this.layers), this.paint(ON % this.columns, Math.floor(ON / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(nN ? 0 : 500)
        };
        const {
          origin: tN,
          size: ON,
          Ln: VN,
          Bn: uN
        } = nN.area;
        this.columns = ON / EO, this.lowestLayer = VN / EO, this.layers = (uN - VN) / EO, this.plots = new Set(eN.map((NN => {
          let {
            chunkX: nN,
            chunkZ: eN
          } = NN;
          return eN * this.columns + nN
        }))), this.heights = new Int32Array(ON * ON).fill(xO.h), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = ON, this.canvas.height = ON, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== eN.length ? (this.focusOn(tN + ON / 2, tN + ON / 2), Promise.all([(0, aO.d)(), this.drawBakedMap()]).then((NN => {
          let [nN] = NN;
          this.colours = {
            lookup: nN,
            drawn: nN.getDrawnIds()
          }
        }), (NN => {
          console.error("Greenville map: block colours failed to load", NN)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(NN) {
        this.host = NN, null === NN || void 0 === NN || NN.replaceChildren(this.canvas)
      }
      focusOn(NN, nN) {
        const {
          columns: eN
        } = this, {
          origin: tN
        } = this.map.area, ON = Math.min(eN - 1, Math.max(0, Math.floor((NN - tN) / EO))), VN = Math.min(eN - 1, Math.max(0, Math.floor((nN - tN) / EO)));
        ON === this.focus.column && VN === this.focus.row || (this.focus = {
          column: ON,
          row: VN
        }, this.order = [...this.plots].sort(((NN, nN) => Math.hypot(NN % eN - ON, Math.floor(NN / eN) - VN) - Math.hypot(nN % eN - ON, Math.floor(nN / eN) - VN))))
      }
      forget(NN, nN) {
        const eN = nN * this.columns + NN;
        this.stale[eN] = 1, this.versions.fill(NaN, eN * this.layers, (eN + 1) * this.layers)
      }
      dispose() {
        var NN, nN;
        null !== this.timer && clearTimeout(this.timer), null === (NN = this.cancelIdle) || void 0 === NN || NN.call(this), this.host = null, this.SB = !0, null === (nN = this.baked) || void 0 === nN || nN.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const NN = await fetch(this.map.imageUrl);
          if (!NN.ok) throw new Error(`HTTP ${NN.status}`);
          const nN = await createImageBitmap(await NN.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.SB) return void nN.close();
          this.baked = nN, this.context.drawImage(nN, 0, 0)
        } catch (NN) {
          console.error("Greenville map: the baked map failed to load", NN)
        }
      }
      schedule(NN) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, PO.b)(this.pass, {
            timeoutMs: 1e3
          })
        }), NN)
      }
      readVersions(NN) {
        const {
          origin: nN
        } = this.map.area, eN = nN / EO + NN % this.columns, tN = nN / EO + Math.floor(NN / this.columns);
        let ON = !1;
        for (let uN = 0; uN < this.layers; uN++) {
          var VN;
          const nN = null !== (VN = this.api.getChunkVersion(eN, this.lowestLayer + uN, tN)) && void 0 !== VN ? VN : 0;
          this.current[uN] = nN, ON ||= nN !== this.versions[NN * this.layers + uN]
        }
        return ON
      }
      repaintIfPainted(NN, nN) {
        const eN = nN * this.columns + NN;
        NN < this.columns && nN < this.columns && 1 === this.painted[eN] && this.versions.fill(NaN, eN * this.layers, (eN + 1) * this.layers)
      }
      storeHeights(NN, nN) {
        const {
          size: eN
        } = this.map.area;
        let tN = !1,
          ON = !1;
        for (let VN = 0; VN < this.ids.length; VN++) {
          const uN = VN % EO,
            KN = Math.floor(VN / EO),
            HN = (nN * EO + KN) * eN + NN * EO + uN,
            FN = 0 === this.ids[VN] ? xO.h : this.tops[VN];
          this.heights[HN] !== FN && (tN ||= uN === EO - 1, ON ||= KN === EO - 1, this.heights[HN] = FN)
        }
        tN && this.repaintIfPainted(NN + 1, nN), ON && this.repaintIfPainted(NN, nN + 1)
      }
      readEdgeHeights(NN, nN, eN, tN, ON) {
        const {
          origin: VN,
          size: uN,
          Ln: KN,
          Bn: HN
        } = this.map.area;
        this.api.readColumnTops(NN, nN, eN, tN, KN, HN, ON, this.edgeIds, this.edgeTops);
        const FN = eN - NN;
        for (let fN = 0; fN < EO; fN++) {
          const eN = (nN - VN + Math.floor(fN / FN)) * uN + NN - VN + fN % FN;
          this.heights[eN] = 0 === this.edgeIds[fN] ? xO.h : this.edgeTops[fN]
        }
      }
      paint(NN, nN, eN, tN) {
        const {
          origin: ON,
          size: VN,
          Ln: uN,
          Bn: KN
        } = this.map.area, HN = nN * this.columns + NN, FN = 1 === this.stale[HN];
        this.stale[HN] = 0;
        const fN = ON + NN * EO,
          rN = ON + nN * EO,
          dN = VN - (NN + 1) * EO,
          {
            ids: LN,
            tops: BN,
            heights: jN
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(FN && (this.context.clearRect(dN, nN * EO, EO, EO), this.baked && this.context.drawImage(this.baked, dN, nN * EO, EO, EO, dN, nN * EO, EO, EO), LN.fill(0), this.storeHeights(NN, nN)));
        this.painted[HN] = 1, this.api.readColumnTops(fN, rN, fN + EO, rN + EO, uN, KN, tN, LN, BN), this.storeHeights(NN, nN), this.plots.has(HN - 1) || this.readEdgeHeights(fN - 1, rN, fN, rN + EO, tN), this.plots.has(HN - this.columns) || this.readEdgeHeights(fN, rN - 1, fN + EO, rN, tN);
        const TN = this.image.data;
        for (let hN = 0; hN < EO; hN++)
          for (let tN = 0; tN < EO; tN++) {
            const ON = 4 * (hN * EO + EO - 1 - tN),
              uN = LN[hN * EO + tN];
            if (0 === uN) {
              TN[ON + 3] = 0;
              continue
            }
            const KN = NN * EO + tN,
              HN = nN * EO + hN;
            eN.drawPixel(TN, ON, uN, BN[hN * EO + tN], jN[(HN - 1) * VN + KN], jN[HN * VN + KN - 1])
          }
        this.context.putImageData(this.image, dN, nN * EO)
      }
    }
    const WO = 5 * Math.PI / 180,
      zO = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class qO {
      constructor(NN) {
        this.onTerrainHost = NN, this.terrainHost = null, this.ar = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...zO
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = NN => {
          this.terrainHost = NN, this.onTerrainHost()
        }, this.mountWorld = NN => {
          var nN;
          this.ar = NN, this.written = {
            ...zO
          }, null === (nN = this.worldResize) || void 0 === nN || nN.disconnect(), this.worldResize = null, NN && (this.worldResize = new ResizeObserver((NN => {
            let [nN] = NN;
            this.worldPx = {
              width: nN.contentRect.width,
              height: nN.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(NN))
        }, this.mountArrow = NN => {
          var nN;
          this.arrowTrack = NN, this.arrow = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.querySelector(".GreenvilleNavArrow")) && void 0 !== nN ? nN : null, this.written = {
            ...zO
          }
        }, this.mountGoal = NN => {
          this.goalTrack = NN, NN && (NN.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(NN) {
        this.goal = NN, this.goalTrack && (this.goalTrack.hidden = null === NN), this.written.left = NaN
      }
      write(NN, nN, eN, tN, ON, VN, uN) {
        const {
          ar: KN,
          arrowTrack: HN,
          arrow: FN,
          written: fN
        } = this;
        if (!KN || !HN || !FN) return;
        const rN = Math.abs(Math.atan2(Math.sin(eN - fN.heading), Math.cos(eN - fN.heading))),
          dN = VN !== fN.scale,
          {
            width: LN,
            height: BN
          } = this.worldPx,
          jN = dN || !(Math.hypot((tN - fN.left) * LN, (ON - fN.top) * BN) < 1),
          TN = dN || !(Math.hypot(NN - fN.u, nN - fN.v) * Math.min(LN, BN) * VN < 1);
        jN && (this.written.left = tN, this.written.top = ON, KN.style.transform = `translate(${100*tN}%, ${100*ON}%) scale(${VN})`, this.writeGoal(tN, ON, VN)), TN && (this.written.u = NN, this.written.v = nN, HN.style.transform = `translate(${100*NN}%, ${100*nN}%)`), (dN || rN >= WO) && (FN.style.transform = `translate(-50%, -50%) scale(${1/VN}) rotate(${180+180*eN/Math.PI}deg)`, this.written.heading = eN), dN && (KN.style.setProperty("--greenville-map-unzoom", String(1 / VN)), KN.style.setProperty("--greenville-map-fade", String(uN)), this.written.scale = VN)
      }
      writeGoal(NN, nN, eN) {
        const {
          goal: tN,
          goalTrack: ON
        } = this;
        if (!tN || !ON) return;
        const VN = NN + tN[0] * eN - .5,
          uN = nN + tN[1] * eN - .5,
          KN = Math.min(1, .4 / Math.max(Math.abs(VN), Math.abs(uN)));
        ON.style.transform = `translate(${100*(.5+VN*KN)}%, ${100*(.5+uN*KN)}%)`
      }
    }
    const AO = "greenvilleNavAddress",
      NV = "greenvilleNavPlots",
      nV = "greenvilleNavMarkers",
      eV = {
        kind: "outside"
      };
    class tV {
      constructor(NN, nN, eN, tN) {
        this.map = NN, this.publishAddress = nN, this.publishPlots = eN, this.publishMarkers = tN, this.address = eV, this.addressKey = pO(eV), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = lO.i, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new qO(this.placeTerrain), this.fullMap = new qO(this.placeTerrain);
        const {
          origin: ON,
          size: VN
        } = NN.area;
        this.logLocalScale = Math.log(VN / 80), this.plots = {
          plots: (NN.city ? yt() : []).map(((NN, nN) => {
            let {
              chunk: eN,
              facing: tN
            } = NN;
            return {
              plotId: nN + 1,
              chunkX: eN[0] - ON / Yt.d.Gr,
              chunkZ: eN[2] - ON / Yt.d.Gr,
              facing: tN,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(NN) {
        this.terrain = new mO(NN, this.map, this.plots.plots)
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
      setGoal(NN) {
        const {
          origin: nN,
          size: eN
        } = this.map.area;
        this.minimap.setGoal(NN && [(nN + eN - NN.x) / eN, (NN.z - nN) / eN])
      }
      vr(NN) {
        const nN = [...this.plots.plots];
        for (const [VN, uN, KN] of "plotsAll" === NN[0] ? NN[1] : [NN[1]]) {
          const NN = nN[VN - 1];
          var eN;
          if (NN.state === uN && NN.mine === KN || (nN[VN - 1] = {
              ...NN,
              state: uN,
              mine: KN
            }), NN.state !== uN) null === (eN = this.terrain) || void 0 === eN || eN.forget(NN.chunkX, NN.chunkZ)
        }
        this.plots = {
          plots: nN,
          animate: "plotsOne" === NN[0]
        };
        const tN = nN.find((NN => NN.mine)),
          ON = this.map.area.origin / Yt.d.Gr;
        this.homeGate = tN ? function(NN, nN, eN) {
          const tN = NN[0] * Jt,
            ON = NN[2] * Jt,
            VN = Jt / 2 + .5;
          return "north" === nN ? [tN + VN, ON - eN] : [tN + Jt - VN, ON + Jt + eN]
        }([tN.chunkX + ON, 0, tN.chunkZ + ON], tN.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(NN) {
        this.markers = NN.map((NN => {
          const [nN, eN] = [this.toMapUnits(NN[2]), this.toMapUnits(NN[3])];
          return "mapPlace" === NN[0] ? {
            kind: "place",
            place: NN[1],
            x: nN,
            z: eN
          } : {
            kind: "npc",
            face: null === NN[1] ? "npc" : `npc_${NN[1]}`,
            x: nN,
            z: eN
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(NN) {
        NN !== this.fullMapOpen && (this.fullMapOpen = NN, this.fullMapZoom = lO.i, this.placeTerrain())
      }
      setFullMapZoom(NN) {
        this.fullMapZoom = NN
      }
      frame(NN, nN, eN) {
        if (!nN) return;
        const tN = Math.floor(nN[0]),
          ON = Math.floor(nN[1]),
          VN = Math.floor(nN[2]),
          {
            origin: uN,
            size: KN
          } = this.map.area;
        if (tN !== this.block.x || ON !== this.block.y || VN !== this.block.z) {
          tN === this.block.x && VN === this.block.z || (this.terrain.focusOn(tN, VN), this.address = DO(tN, VN, NN.cameraHeading, this.address)), this.block = {
            x: tN,
            y: ON,
            z: VN
          };
          const nN = this.map.city && (HN = this.address, FN = ON, fN = this.inSewers, !(FN >= (fN ? -1 : -3)) && ("street" === HN.kind || "junction" === HN.kind || "tile" === HN.kind && !SO.has(HN.district))),
            eN = pO(this.address);
          eN === this.addressKey && nN === this.inSewers || (this.addressKey = eN, this.inSewers = nN, this.publishAddress(this.address))
        }
        var HN, FN, fN;
        const rN = performance.now(),
          dN = function(NN, nN, eN, tN) {
            return !NN || tN || "tile" === nN.kind && "quarry" === nN.district ? 1 : eN || "plot" !== nN.kind && "tile" !== nN.kind ? 0 : 1
          }(this.map.city, this.address, eN, this.inSewers);
        if (this.zoom !== dN) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const NN = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(rN - this.lastFrameMs) / 150);
          this.zoom += (dN - this.zoom) * (Number.isNaN(NN) ? 1 : NN), Math.abs(dN - this.zoom) < .002 && (this.zoom = dN)
        }
        this.lastFrameMs = rN;
        const LN = (uN + KN - nN[0]) / KN,
          BN = (nN[2] - uN) / KN,
          jN = NN.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: NN,
            x: nN,
            y: eN
          } = this.fullMapZoom;
          this.fullMap.write(LN, BN, jN, nN, eN, NN, 0)
        } else if (this.isMapShown()) {
          const NN = Math.exp(this.zoom * this.logLocalScale),
            nN = LN + (.5 - LN) * this.zoom - LN * NN,
            eN = BN + (.5 - BN) * this.zoom - BN * NN;
          this.minimap.write(LN, BN, jN, nN, eN, NN, this.zoom)
        }
      }
      toMapUnits(NN) {
        return (NN - this.map.area.origin) / Yt.d.Gr
      }
    }
    const OV = bt / Yt.d.Gr,
      VV = `matrix(-1 0 0 1 ${OV} 0)`,
      uV = .08,
      KV = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      HV = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      FV = {
        quarry: Ct.mining,
        industry: Ct.demolition,
        market: Ct.market,
        lumberMill: Ct.woodcutting,
        farm: Ct.farming,
        dealership: "Light Blue Car"
      },
      fV = {
        drillBay: Ct.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Ct.demolition,
        farmField: Ct.farming,
        woods: Ct.woodcutting
      },
      rV = st.flatMap(((NN, nN) => NN.map(((NN, eN) => ({
        tile: NN,
        x: 1 + 3 * eN,
        z: 1 + 3 * nN
      }))))),
      dV = rV.flatMap((NN => {
        let {
          tile: nN,
          x: eN,
          z: tN
        } = NN;
        return "residential" === nN.kind ? [] : [{
          tile: nN,
          x: eN,
          z: tN
        }]
      })),
      LV = rV.flatMap((NN => {
        let {
          tile: nN,
          x: eN,
          z: tN
        } = NN;
        return "residential" === nN.kind ? [{
          name: nN.name,
          x: eN,
          z: tN
        }] : []
      })),
      BV = [...cO.eastWest, ...cO.northSouth],
      jV = {
        "--greenville-sewers-fog": 32 / (2 * bt) * 100 + "%"
      },
      TV = {
        "--greenville-map-tile": 2 / OV * 100 + "cqw"
      };

    function hV(NN, nN) {
      return {
        left: (OV - NN) / OV * 100 + "%",
        top: nN / OV * 100 + "%"
      }
    }

    function RV(NN) {
      let {
        axis: nN,
        line: eN
      } = NN;
      const tN = .3,
        ON = 3 * eN + tN,
        VN = OV - .6;
      return "eastWest" === nN ? {
        x: tN,
        y: ON,
        width: VN,
        height: .4
      } : {
        x: ON,
        y: tN,
        width: .4,
        height: VN
      }
    }

    function XV(NN) {
      let {
        controller: nN,
        full: eN = !1
      } = NN;
      const tN = eN ? nN.fullMap : nN.minimap;
      (0, RN.f)(NV, null), (0, RN.f)(AO, null);
      const ON = nN.isInSewers(),
        {
          plots: VN,
          animate: uN
        } = nN.getPlots(),
        {
          city: KN
        } = nN.map;
      return (0, gN.jsxs)("div", {
        className: BN()("GreenvilleNavMap", {
          Full: eN,
          Sewers: ON
        }),
        style: eN ? TV : void 0,
        children: [(0, gN.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: tN.mountWorld,
          children: (0, gN.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [KN && (0, gN.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${OV} ${OV}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, gN.jsxs)("g", {
                transform: VV,
                children: [(0, gN.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: OV,
                  height: OV
                }), BV.map((NN => (0, gN.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...RV(NN)
                }, NN.name))), dV.map((NN => {
                  let {
                    tile: nN,
                    x: eN,
                    z: tN
                  } = NN;
                  return (0, gN.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": nN.district,
                    x: eN,
                    y: tN,
                    width: 2,
                    height: 2
                  }, nN.district)
                })), VN.map((NN => (0, gN.jsx)(JV, {
                  plot: NN,
                  animate: uN
                }, NN.plotId)))]
              })
            }), (0, gN.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: tN.mountTerrain
            }), KN && (0, gN.jsxs)(gN.Fragment, {
              children: [(0, gN.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${OV} ${OV}`,
                preserveAspectRatio: "none",
                children: (0, gN.jsx)("g", {
                  transform: VV,
                  children: VN.map((NN => (0, gN.jsx)("rect", {
                    className: BN()("GreenvilleNavLot", {
                      Vacant: "vacant" === NN.state,
                      Loading: "loading" === NN.state,
                      Mine: NN.mine
                    }),
                    x: NN.chunkX + uV,
                    y: NN.chunkZ + uV,
                    width: .84,
                    height: .84
                  }, NN.plotId)))
                })
              }), ON && (0, gN.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: UO,
                alt: "",
                draggable: !1
              }), dV.map((NN => {
                let {
                  tile: nN,
                  x: eN,
                  z: tN
                } = NN;
                const ON = FV[nN.district];
                return ON && (0, gN.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: hV(eN + 1, tN + 1),
                  children: (0, gN.jsx)(TN.e, {
                    itemName: ON,
                    amount: 0
                  })
                }, nN.district)
              })), eN && (0, gN.jsx)(YV, {}), (0, gN.jsx)(gV, {
                controller: nN
              })]
            }), (0, gN.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: tN.mountArrow,
              children: [ON && (0, gN.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: jV
              }), (0, gN.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, gN.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, gN.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), VN.map((NN => NN.mine && (0, gN.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: hV(NN.chunkX + .5, NN.chunkZ + ("north" === NN.facing ? 0 : 1)),
              children: (0, gN.jsx)(Yn.d, {
                name: "house"
              })
            }, NN.plotId)))]
          })
        }), !eN && (0, gN.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: nN.minimap.mountGoal,
          children: (0, gN.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, gN.jsx)(Yn.d, {
              name: "flag"
            })
          })
        })]
      })
    }

    function YV() {
      return (0, gN.jsxs)(gN.Fragment, {
        children: [dV.map((NN => {
          let {
            tile: nN,
            x: eN,
            z: tN
          } = NN;
          return (0, gN.jsx)("span", {
            className: BN()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: nN.district in FV
            }),
            style: hV(eN + 1, tN + 1),
            children: ct[nN.district]
          }, nN.district)
        })), LV.map((NN => {
          let {
            name: nN,
            x: eN,
            z: tN
          } = NN;
          return (0, gN.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: hV(eN + 1, tN + 1),
            children: nN
          }, nN)
        }))]
      })
    }

    function gV(NN) {
      let {
        controller: nN
      } = NN;
      return (0, RN.f)(nV, null), (0, gN.jsx)(gN.Fragment, {
        children: nN.getMarkers().map(((NN, nN) => (0, gN.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: hV(NN.x, NN.z),
          children: ["npc" === NN.kind && (0, gN.jsx)(QO.d, {
            icon: NN.face
          }), "place" === NN.kind && (0, gN.jsx)(TN.e, {
            itemName: fV[NN.place],
            amount: 0
          })]
        }, nN)))
      })
    }
    const JV = (0, ON.memo)((function(NN) {
      let {
        plot: nN,
        animate: eN
      } = NN;
      const tN = (0, ON.useRef)(null),
        VN = (0, ON.useRef)(nN.state),
        uN = (0, ON.useRef)(null);
      return (0, ON.useLayoutEffect)((() => {
        var NN;
        const ON = VN.current;
        VN.current = nN.state, ON !== nN.state && (null === (NN = uN.current) || void 0 === NN || NN.cancel(), eN && !(0, fN.b)() && ("built" === nN.state ? uN.current = tN.current.animate(KV, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === nN.state && (uN.current = tN.current.animate(HV, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [nN.state]), (0, ON.useEffect)((() => () => {
        var NN;
        null === (NN = uN.current) || void 0 === NN || NN.cancel()
      }), []), (0, gN.jsxs)(gN.Fragment, {
        children: [(0, gN.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: nN.chunkX + uV,
          y: nN.chunkZ + uV,
          width: .84,
          height: .84
        }), (0, gN.jsx)("rect", {
          ref: tN,
          className: BN()("GreenvilleNavPlotRoof", {
            Loading: "loading" === nN.state,
            Built: "built" === nN.state,
            Mine: nN.mine
          }),
          x: nN.chunkX + uV,
          y: nN.chunkZ + uV,
          width: .84,
          height: .84
        })]
      })
    }));

    function iV(NN) {
      let {
        controller: nN,
        nav: eN
      } = NN;
      const tN = (0, RN.f)(JO, nN.getView()),
        {
          t: VN
        } = (0, CN.D)(),
        uN = (0, ON.useRef)(null);
      return (0, gN.jsx)(cn, {
        open: tN.open,
        onDismiss: nN.dismiss,
        title: VN("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, gN.jsxs)("div", {
          ref: uN,
          className: "GreenvilleMapFrame",
          children: [(0, gN.jsx)(XV, {
            controller: eN,
            full: !0
          }), (0, gN.jsx)(wV, {
            frame: uN,
            nav: eN
          })]
        })
      })
    }

    function wV(NN) {
      let {
        frame: nN,
        nav: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)(), VN = (0, bO.c)(nN, !0, "", 1);
      return (0, ON.useEffect)((() => {
        eN.setFullMapZoom(VN.view)
      }), [eN, VN.view]), (0, gN.jsx)(ZO.d, {
        zoom: VN,
        zoomInLabel: tN("greenvilleGame:mapZoomIn"),
        zoomOutLabel: tN("greenvilleGame:mapZoomOut")
      })
    }
    var ZV = eN(1837);

    function bV(NN) {
      let {
        controller: nN,
        onOpen: eN
      } = NN;
      const [tN, VN] = (0, ON.useState)((() => nN.isMapShown()));
      (0, RN.e)(AO, (() => {
        VN(nN.isMapShown())
      }));
      const uN = (0, hN.e)(),
        {
          isTouchScreen: KN
        } = (0, oN.s)(["isTouchScreen"]),
        {
          t: HN
        } = (0, CN.D)(),
        [FN, fN] = (0, ON.useState)(null);
      return function(NN) {
        (0, ON.useLayoutEffect)((() => {
          if (!NN) return;
          const nN = NN.closest(".GreenvilleHudColumnStack"),
            eN = new ResizeObserver((() => {
              NN.offsetWidth > 0 && nN.style.setProperty("--greenville-map-width", `${NN.offsetWidth}px`)
            }));
          return eN.observe(NN), () => {
            eN.disconnect()
          }
        }), [NN])
      }(FN), (0, gN.jsx)("div", {
        className: BN()("GreenvilleNavRoom", {
          Hidden: uN || !tN
        }),
        children: (0, gN.jsxs)("button", {
          ref: fN,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": HN("greenvilleGame:map"),
          ...(0, ZV.e)(eN, "pointerup"),
          onMouseDown: NN => {
            NN.preventDefault()
          },
          children: [(0, gN.jsx)(XV, {
            controller: nN
          }), (0, gN.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [KN && (0, gN.jsx)(Yn.d, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !KN && (0, gN.jsx)(yN.b, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const GV = eN.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      sV = eN.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      cV = {
        area: IO,
        imageUrl: GV,
        city: !0
      },
      oV = {
        area: kO,
        imageUrl: sV,
        city: !1
      };

    function yV(NN) {
      return NN >= 75 ? "face-smile" : NN >= 50 ? "face-diagonal-mouth" : NN >= 25 ? "face-worried" : "face-dizzy"
    }

    function CV(NN) {
      const nN = Math.round(NN);
      return `${nN>0?"+":""}${nN}%`
    }

    function MV(NN) {
      let {
        controller: nN
      } = NN;
      (0, RN.f)(dt, null);
      const eN = nN.getMood();
      return eN ? (0, gN.jsx)(jN.g, {
        placement: "statBars",
        children: (0, gN.jsx)(DV, {
          mood: eN
        })
      }) : null
    }

    function DV(NN) {
      let {
        mood: nN
      } = NN;
      const {
        t: eN
      } = (0, CN.D)(), tN = function(NN) {
        const [, nN] = (0, ON.useState)(0);
        return (0, ON.useEffect)((() => {
          const eN = NN - performance.now();
          if (eN <= 0) return;
          const tN = window.setTimeout((() => {
            nN((NN => NN + 1))
          }), eN);
          return () => {
            window.clearTimeout(tN)
          }
        }), [NN]), NN > performance.now()
      }(nN.restedEndsAt), {
        energy: VN,
        breakEvenEnergy: uN,
        luckPercent: KN
      } = nN, HN = null !== KN && void 0 !== KN ? KN : nN.earningsPercent;
      return (0, gN.jsxs)("div", {
        className: BN()("GreenvilleMoodChip", {
          Exhausted: VN < 25,
          Rested: tN,
          Tired: !tN && VN < uN && VN >= 25,
          Drained: !tN && VN < 25
        }),
        role: "img",
        "aria-label": eN("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(VN)
        }),
        children: [(0, gN.jsx)(Yn.d, {
          name: yV(VN),
          className: "GreenvilleMoodChipFace"
        }), tN && (0, gN.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: eN("greenvilleGame:moodRestedGlyph")
        }), (0, gN.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${uN}%`
          },
          children: [(0, gN.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, gN.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,VN))/100})`
              }
            })
          }), (0, gN.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === KN && (0, gN.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, gN.jsx)(TN.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, gN.jsxs)("span", {
          className: BN()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(HN) > 0,
            Negative: Math.round(HN) < 0
          }),
          children: [null !== KN && (0, gN.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: eN("greenvilleGame:luck")
          }), CV(HN)]
        }), nN.adBoosted && (0, gN.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, gN.jsx)(Yn.d, {
            name: "bolt"
          })
        })]
      })
    }

    function pV(NN) {
      let {
        controller: nN
      } = NN;
      (0, RN.f)(rt, null);
      const eN = nN.getPlace();
      return "hudHome" !== (null === eN || void 0 === eN ? void 0 : eN.kind) || null === eN.runStartedAt ? null : (0, gN.jsx)(jN.g, {
        placement: "topCentre",
        children: (0, gN.jsx)(vV, {
          startedAt: eN.runStartedAt
        })
      })
    }

    function vV(NN) {
      let {
        startedAt: nN
      } = NN;
      const eN = Math.max(0, Math.floor(-(0, nO.h)(nN)));
      return (0, gN.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, gN.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(eN / 60), ":", String(eN % 60).padStart(2, "0")]
        })
      })
    }
    const IV = "greenvilleSmugglerView",
      SV = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class kV extends Tn {
      constructor(NN, nN, eN, tN) {
        super(SV, NN, nN), this.onBought = tN, this.purchases = void 0, this.day = 0, this.select = NN => {
          this.set({
            ...this.getView(),
            selected: NN
          })
        }, this.buy = NN => {
          const nN = this.getView();
          nN.open && this.purchases.yr() && !nN.soldOutSlots.includes(NN) && this.purchases.push([this.day, NN])
        }, this.purchases = new Bn(((NN, nN) => {
          let [tN, ON] = NN;
          eN(tN, ON, nN)
        }), (() => {}))
      }
      vr(NN) {
        if ("close" === NN[0]) return void this.close();
        const [nN, eN, tN, ON, VN, uN] = NN;
        null !== uN && this.purchases.takeAnswer(uN[0]);
        const KN = this.getView();
        if ("update" === nN && !KN.open) return;
        this.day = eN;
        const HN = tN.findIndex(((NN, nN) => !VN.includes(nN)));
        let FN = "update" === nN ? KN : SV;
        if (null !== uN) {
          const [, NN, nN] = uN;
          FN = {
            statusKey: null === NN ? nN : "greenvilleGame:smugglerBought",
            boughtSlot: NN
          }
        }
        const fN = {
          open: !0,
          deals: tN,
          soldOutSlots: VN,
          selected: KN.open ? KN.selected : Math.max(0, HN),
          rotatesAtMs: Date.now() + ON,
          statusKey: FN.statusKey,
          boughtSlot: FN.boughtSlot
        };
        "open" === nN ? this.show(fN) : this.set(fN), null !== uN && null !== uN[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var UV = eN(42952);
    const QV = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function lV(NN) {
      let {
        deal: nN
      } = NN;
      const {
        t: eN
      } = (0, CN.D)(), [tN, ON] = nN;
      return (0, gN.jsxs)(gN.Fragment, {
        children: [(0, gN.jsx)(Gn, {
          item: tN
        }), ON > 1 && ` ${eN("greenvilleGame:smugglerAmount",{amount:ON})}`]
      })
    }

    function xV(NN, nN) {
      return NN.boughtSlot === nN ? "bought" : NN.soldOutSlots.includes(nN) ? "soldOut" : "forSale"
    }

    function aV(NN) {
      let [, , nN, eN] = NN;
      return nN < eN
    }

    function PV(NN) {
      let {
        state: nN,
        deal: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)();
      return (0, gN.jsxs)(gN.Fragment, {
        children: ["bought" === nN && (0, gN.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: tN("greenvilleGame:smugglerJustBought")
        }), "soldOut" === nN && (0, gN.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: tN("greenvilleGame:smugglerSoldOut")
        }), "forSale" === nN && aV(eN) && (0, gN.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, gN.jsx)(Yn.d, {
            name: "cloud-fog"
          }), tN("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const EV = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function mV(NN) {
      let {
        view: nN,
        gold: eN,
        controller: tN
      } = NN;
      const {
        t: ON
      } = (0, CN.D)(), VN = nN.selected, uN = nN.deals[VN], [KN, , HN, FN] = uN, fN = xV(nN, VN), rN = HN > eN;
      return (0, gN.jsxs)(Dn, {
        icon: (0, gN.jsx)(sn, {
          item: KN
        }),
        name: (0, gN.jsx)(lV, {
          deal: uN
        }),
        badges: (0, gN.jsx)(PV, {
          state: fN,
          deal: uN
        }),
        children: [(0, gN.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, gN.jsxs)("div", {
            children: [(0, gN.jsx)("dt", {
              children: ON("greenvilleGame:smugglerPrice")
            }), (0, gN.jsx)("dd", {
              children: (0, gN.jsx)(Oe, {
                amount: HN,
                fullAmount: "forSale" === fN ? FN : HN,
                held: "forSale" === fN ? eN : void 0
              })
            })]
          })
        }), (0, gN.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === fN && rN && (0, gN.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: ON("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, gN.jsx)(gn.m, {
            disabled: "forSale" !== fN || rN,
            onClick: () => {
              tN.buy(VN)
            },
            children: ON(EV[fN])
          })]
        })]
      })
    }

    function WV(NN) {
      var nN;
      let {
        controller: eN
      } = NN;
      const tN = (0, RN.f)(IV, eN.getView()),
        ON = Vn(),
        {
          t: VN
        } = (0, CN.D)(),
        uN = (0, UV.d)(QV, tN.rotatesAtMs, tN.open);
      return 0 === tN.deals.length ? null : (0, gN.jsxs)(cn, {
        open: tN.open,
        onDismiss: eN.dismiss,
        title: VN("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, gN.jsx)(ue, {
          children: (0, gN.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: uN
          })
        }),
        status: {
          speaker: VN("greenvilleGame:smugglerName"),
          line: VN(null !== (nN = tN.statusKey) && void 0 !== nN ? nN : "greenvilleGame:smugglerIntro")
        },
        children: [(0, gN.jsx)(Cn, {
          roomy: !0,
          children: tN.deals.map(((NN, nN) => {
            const [VN, , uN] = NN, KN = xV(tN, nN);
            return (0, gN.jsxs)(Mn, {
              icon: (0, gN.jsx)(sn, {
                item: VN
              }),
              name: (0, gN.jsx)(lV, {
                deal: NN
              }),
              selected: nN === tN.selected,
              locked: "soldOut" === KN,
              className: BN()("GreenvilleSmugglerPocket", {
                Bought: "bought" === KN
              }),
              onSelect: () => {
                eN.select(nN)
              },
              children: [(0, gN.jsx)(PV, {
                state: KN,
                deal: NN
              }), (0, gN.jsx)(Oe, {
                amount: uN,
                held: "forSale" === KN ? ON : void 0,
                inTile: !0
              })]
            }, nN)
          }))
        }), (0, gN.jsx)(mV, {
          view: tN,
          gold: ON,
          controller: eN
        })]
      })
    }
    var zV = eN(37602);
    const qV = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      AV = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Nu(NN) {
      return NN ? `${NN.number}|${NN.street.name}` : ""
    }

    function nu(NN) {
      let {
        address: nN,
        large: eN,
        rootRef: tN
      } = NN;
      const VN = function(NN) {
          switch (NN.kind) {
            case "junction":
              return [{
                street: NN.along,
                number: null
              }, {
                street: NN.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: NN.street,
                number: NN.number
              }, null];
            case "street":
              return [{
                street: NN.street,
                number: NN.block
              }, null]
          }
        }(nN),
        uN = eN && "plot" === nN.kind ? nN.neighbourhood : null,
        KN = (0, ON.useRef)(null),
        HN = (0, ON.useRef)(null),
        FN = (0, ON.useRef)(VN),
        rN = (0, ON.useRef)({
          large: eN,
          top: 0,
          height: 0
        }),
        dN = (0, ON.useRef)([]),
        LN = (0, ON.useRef)(null);
      (0, ON.useLayoutEffect)((() => {
        const NN = FN.current;
        if (FN.current = VN, (0, fN.b)()) return;
        const nN = [];
        if (Nu(NN[0]) !== Nu(VN[0]) && nN.push(KN.current.animate(qV, {
            duration: 180,
            easing: "ease-out"
          })), VN[1] && !NN[1] && nN.push(HN.current.animate(AV, {
            duration: 220,
            easing: "ease-out"
          })), nN.length > 0) {
          for (const NN of dN.current) NN.cancel();
          dN.current = nN
        }
      }), [Nu(VN[0]), Nu(VN[1])]), (0, ON.useLayoutEffect)((() => {
        var NN;
        const nN = tN.current,
          ON = rN.current;
        rN.current = {
          large: eN,
          top: nN.offsetTop,
          height: nN.offsetHeight
        }, ON.large === eN || 0 === ON.height || 0 === nN.offsetHeight || (0, fN.b)() || (null === (NN = LN.current) || void 0 === NN || NN.cancel(), LN.current = nN.animate([{
          transform: `translateY(${ON.top-nN.offsetTop}px) scale(${ON.height/nN.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [eN, uN, Nu(VN[0]), Nu(VN[1])]), (0, ON.useEffect)((() => {
        const NN = tN.current,
          nN = new ResizeObserver((() => {
            rN.current = {
              ...rN.current,
              top: NN.offsetTop,
              height: NN.offsetHeight
            }
          }));
        return nN.observe(NN.parentElement), () => {
          var NN;
          nN.disconnect();
          for (const nN of dN.current) nN.cancel();
          null === (NN = LN.current) || void 0 === NN || NN.cancel()
        }
      }), [tN]);
      const [jN, TN] = VN;
      return (0, gN.jsxs)("div", {
        ref: tN,
        className: BN()("GreenvilleNavSign", {
          Large: eN
        }),
        children: [(0, gN.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== uN && (0, gN.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: uN
          }), (0, gN.jsx)(eu, {
            blade: jN,
            textRef: KN
          })]
        }), TN && (0, gN.jsx)("div", {
          ref: HN,
          className: "GreenvilleNavBlade",
          children: (0, gN.jsx)(eu, {
            blade: TN
          })
        })]
      })
    }

    function eu(NN) {
      let {
        blade: nN,
        textRef: eN
      } = NN;
      return (0, gN.jsxs)("span", {
        ref: eN,
        className: "GreenvilleNavBladeText",
        children: [null !== nN.number && (0, gN.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: nN.number
        }), (0, gN.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [nN.street.shortName, " ", (0, gN.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: nN.street.suffix
          })]
        })]
      })
    }
    const tu = "4rem",
      Ou = `translateY(${tu}) scale(1.4)`,
      Vu = [{
        transform: Ou,
        opacity: 0
      }, {
        transform: Ou,
        opacity: 1,
        offset: .12
      }, {
        transform: Ou,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      uu = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Ku(NN) {
      var nN;
      let {
        controller: eN,
        nav: tN
      } = NN;
      (0, RN.f)(rt, null), (0, RN.f)(AO, null);
      const {
        t: VN
      } = (0, CN.D)(), uN = (0, hN.e)(), KN = (0, ON.useRef)(null), HN = (0, ON.useRef)(null), FN = (0, ON.useRef)(null), rN = (0, ON.useRef)(null), dN = (0, ON.useRef)(null), LN = (0, ON.useRef)(null), BN = (0, te.k)("hiddenPlayerNames"), [TN, XN] = (0, ON.useState)(null), {
        top: YN,
        bottom: JN,
        belowToasts: iN
      } = (0, zV.s)(TN, TN, !1, !0), wN = eN.getPlace(), ZN = tN.getAddress(), bN = tN.isInSewers(), GN = wN && function(NN, nN, eN, tN, ON) {
        if (tN) return {
          key: "sewers",
          name: NN("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (nN.kind) {
          case "hudTown":
            return "city" !== nN.place ? {
              key: nN.place,
              name: NN(`greenvilleGame:${nN.place}`),
              eyebrow: null
            } : "tile" === eN.kind ? {
              key: `place|${ct[eN.district]}`,
              name: ct[eN.district],
              eyebrow: null
            } : "outside" === eN.kind ? {
              key: "city|outside",
              name: NN("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const eN = Dt(NN, nN.place);
            return {
              key: `place|${eN}`,
              name: eN,
              eyebrow: null
            }
          }
          case "hudHome": {
            const eN = nN.isOwner ? NN("greenvilleGame:placeYourHouse") : NN("greenvilleGame:homePlayersHouse", {
                player: (0, Xt.f)(nN.ownerName, ON)
              }),
              tN = `home|${nN.ownerName}|${nN.houseName}`;
            return null === nN.houseName ? {
              key: tN,
              name: eN,
              eyebrow: null
            } : {
              key: tN,
              name: nN.houseName,
              eyebrow: eN
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: NN("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(VN, wN, ZN, bN, BN), sN = GN ? GN.key : null;
      (0, ON.useLayoutEffect)((() => {
        var NN, nN, eN, tN;
        if (null === sN) return null === (eN = rN.current) || void 0 === eN || eN.cancel(), void(null === (tN = dN.current) || void 0 === tN || tN.cancel());
        if (KN.current === sN) return;
        if (KN.current = sN, uN) return;
        const ON = (0, fN.b)();
        null === (NN = rN.current) || void 0 === NN || NN.cancel(), rN.current = HN.current.animate(ON ? uu : Vu, {
          duration: ON ? 400 : 2200
        }), null === (nN = dN.current) || void 0 === nN || nN.cancel(), !ON && FN.current && (dN.current = FN.current.animate(function(NN) {
          const nN = `0 calc(${tu} + ${(1.4-1)*NN}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: nN,
            offset: .12
          }, {
            translate: nN,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(HN.current.offsetHeight), {
          duration: 2200
        }))
      }), [sN]), (0, ON.useLayoutEffect)((() => () => {
        var NN, nN;
        null === (NN = rN.current) || void 0 === NN || NN.cancel(), null === (nN = dN.current) || void 0 === nN || nN.cancel(), jN.q.set(null)
      }), []);
      const cN = TN && JN;
      if ((0, ON.useLayoutEffect)((() => {
          jN.q.set(cN)
        }), [cN]), !wN) return null;
      let oN = "outside" === ZN.kind || bN ? null : ZN;
      return !GN || "plot" !== ZN.kind && "tile" !== ZN.kind ? GN && oN && (null === (nN = LN.current) || void 0 === nN ? void 0 : nN.key) === GN.key && (oN = LN.current.address) : LN.current = {
        key: GN.key,
        address: ZN
      }, (0, gN.jsxs)("div", {
        ref: XN,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === YN ? void 0 : `${YN}px`,
          "--greenville-toasts-clearance": null === iN ? void 0 : `${iN}px`
        },
        children: [GN && (0, gN.jsx)(Hu, {
          title: GN,
          tagRef: HN,
          job: bN || "hudJob" !== wN.kind ? null : wN,
          home: bN || "hudHome" !== wN.kind ? null : wN,
          sewers: bN
        }), oN && (0, gN.jsx)(nu, {
          address: oN,
          large: !GN,
          rootRef: FN
        })]
      })
    }

    function Hu(NN) {
      let {
        title: nN,
        tagRef: eN,
        job: tN,
        home: ON,
        sewers: VN
      } = NN;
      return (0, gN.jsxs)("div", {
        ref: eN,
        className: BN()("GreenvillePlaceTag", {
          Sewers: VN
        }),
        role: "status",
        children: [null !== nN.eyebrow && (0, gN.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: nN.eyebrow
        }), (0, gN.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: nN.name
        }), tN && (0, gN.jsx)(Fu, {
          job: tN
        }), ON && (0, gN.jsx)(ru, {
          home: ON
        })]
      })
    }

    function Fu(NN) {
      let {
        job: nN
      } = NN;
      const {
        t: eN
      } = (0, CN.D)(), {
        level: tN,
        expInto: ON,
        expNeeded: VN
      } = nN, uN = 0 === VN;
      return (0, gN.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, gN.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, gN.jsx)(TN.e, {
            itemName: Ct[nN.job],
            amount: 0
          })
        }), (0, gN.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: eN("greenvilleGame:levelShort", {
            level: tN
          })
        }), (0, gN.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": uN ? 100 : Math.round(ON / VN * 100),
          children: (0, gN.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${uN?1:Math.min(1,ON/VN)})`
            }
          })
        }), !uN && (0, gN.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Nn.e)(ON), "/", (0, Nn.e)(VN)]
        }), uN && (0, gN.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: eN("greenvilleGame:levelMax")
        }), null !== nN.status && (0, gN.jsx)(fu, {
          status: nN.status
        })]
      })
    }

    function fu(NN) {
      let {
        status: nN
      } = NN;
      const {
        t: eN
      } = (0, CN.D)();
      switch (nN.kind) {
        case "hudTier":
          return (0, gN.jsxs)("span", {
            className: BN()("GreenvillePlaceChip", {
              Locked: nN.locked
            }),
            children: [nN.locked && (0, gN.jsx)(Yn.d, {
              name: "lock"
            }), eN(`greenvilleGame:${nN.tierKey}`)]
          });
        case "hudBay":
          return (0, gN.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [eN("greenvilleGame:demolitionBayObject", {
              material: eN(`greenvilleGame:${nN.materialKey}`),
              object: eN(`greenvilleGame:${nN.objectKey}`)
            }), (0, gN.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, gN.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${nN.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, gN.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: eN("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, gN.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: eN("greenvilleGame:farmGoldenChance", {
              percent: nN.goldenPercent
            })
          })
      }
    }

    function ru(NN) {
      let {
        home: nN
      } = NN;
      const {
        t: eN
      } = (0, CN.D)();
      return nN.pvp || nN.parkour || !nN.visitorsAllowed ? (0, gN.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [nN.pvp && (0, gN.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: eN("greenvilleGame:houseChipPvp")
        }), nN.parkour && (0, gN.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: eN("greenvilleGame:houseChipParkour")
        }), !nN.visitorsAllowed && (0, gN.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, gN.jsx)(Yn.d, {
            name: "lock"
          }), eN("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const du = "greenvilleTutorialView",
      Lu = "target",
      Bu = "home",
      ju = dn.c + 1e4,
      Tu = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function hu(NN) {
      return null === NN ? "" : "jobs" === NN.kind ? NN.kind : `${NN.owner}|${NN.lineKey}|${NN.action}`
    }
    class Ru {
      constructor(NN, nN, eN, tN, ON) {
        this.markers = NN, this.dr = nN, this.send = eN, this.celebrate = tN, this.nav = ON, this.view = Tu, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = NN => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: NN
          })
        }, this.skip = NN => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: NN
          })
        }, this.oL = NN => {
          const nN = this.view.picker;
          null === nN || nN.movingIn || NN === this.getLatestHouse() || (this.tries.push(NN), this.set({
            ...this.view,
            picker: {
              ...nN,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const NN = this.view.picker;
          null === NN || NN.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, ju), this.set({
            ...this.view,
            picker: {
              ...NN,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const NN = this.view.picker;
          null !== NN && this.set({
            ...this.view,
            picker: {
              ...NN,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const NN = this.view.picker;
          null !== NN && void 0 !== NN && NN.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...NN,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new Bn(((NN, nN) => {
          eN({
            tutorialAction: "try",
            tutorialHouse: NN,
            greenvilleHouseTryRequestId: nN
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      vr(NN) {
        switch (NN[0]) {
          case "tutCard": {
            const [, nN, eN, tN, ON, VN, uN, KN, HN] = NN;
            this.setCard({
              kind: "step",
              owner: nN,
              lineKey: eN,
              byDevice: tN,
              count: ON,
              goal: VN,
              action: uN,
              target: KN && {
                x: KN[0],
                y: KN[1],
                z: KN[2],
                labelKey: KN[3]
              },
              skippable: HN
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: NN[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var nN;
            const [, eN, tN, ON] = NN, VN = this.view.picker;
            null !== ON && this.tries.takeAnswer(ON), this.confirmedHouse = tN, this.set({
              ...this.view,
              picker: {
                houses: eN.map((NN => {
                  let [nN, eN, tN] = NN;
                  return {
                    schemName: nN,
                    icon: eN,
                    titleKey: tN
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (nN = null === VN || void 0 === VN ? void 0 : VN.movingIn) && void 0 !== nN && nN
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
            this.celebrate(NN[1], NN[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: NN[1]
            })
        }
      }
      getTarget() {
        const NN = this.view.card;
        return "step" === (null === NN || void 0 === NN ? void 0 : NN.kind) ? NN.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const NN = this.nav.getHomeGate(),
          nN = this.getTarget();
        return null === NN || nN && Math.hypot(nN.x - NN[0], nN.z - NN[1]) < 12 ? null : NN
      }
      frame(NN, nN) {
        if (this.markers.setRender(NN), !this.markers.hasMarkers()) return;
        const eN = this.getTarget();
        eN && this.markers.update(Lu, eN.x, eN.y + 1, eN.z, nN);
        const tN = nN && this.getShownHome();
        tN && this.markers.update(Bu, tN[0], 2, tN[1], nN)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(NN) {
        hu(NN) !== hu(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: NN
        });
        const nN = this.getTarget();
        this.nav.setGoal(nN && {
          x: nN.x,
          z: nN.z
        })
      }
      set(NN) {
        this.view = NN, this.dr(NN)
      }
      press(NN) {
        const nN = JSON.stringify(NN);
        this.pressed.has(nN) || (this.pressed.set(nN, setTimeout((() => {
          this.pressed.delete(nN)
        }), 3e3)), this.send(NN))
      }
      forgetPresses() {
        for (const NN of this.pressed.values()) clearTimeout(NN);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var NN;
        return null !== (NN = this.tries.getPending().at(-1)) && void 0 !== NN ? NN : this.confirmedHouse
      }
    }
    const Xu = "GreenvilleHousePickerTitle";

    function Yu() {}

    function gu(NN) {
      let {
        controller: nN
      } = NN;
      (0, RN.f)(du, null);
      const eN = nN.getView().picker;
      return (0, gN.jsx)(bn.c, {
        show: null !== eN,
        forcePointerUnlock: null !== eN,
        close: Yu,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== eN && (0, gN.jsx)(Ju, {
          picker: eN,
          controller: nN
        })
      })
    }

    function Ju(NN) {
      let {
        picker: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, CN.D)();
      return (0, gN.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Xu,
        children: [(0, gN.jsx)("h2", {
          id: Xu,
          className: "GreenvilleHousePickerTitle",
          children: tN("greenvilleGame:tutPickerTitle")
        }), (0, gN.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: nN.houses.map((NN => {
            let {
              schemName: ON,
              icon: VN,
              titleKey: uN
            } = NN;
            const KN = ON === nN.selected;
            return (0, gN.jsxs)("button", {
              type: "button",
              className: BN()("GreenvilleHousePickerHouse", {
                Selected: KN
              }),
              "aria-pressed": KN,
              disabled: nN.movingIn,
              "data-pad-default-focus": KN || void 0,
              onClick: () => {
                eN.oL(ON)
              },
              children: [(0, gN.jsx)("img", {
                src: `/textures/games/greenville/${VN}`,
                alt: "",
                draggable: !1
              }), (0, gN.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: tN(`greenvilleGame:${uN}`)
              })]
            }, ON)
          }))
        }), (0, gN.jsx)(gn.m, {
          className: "GreenvilleHousePickerMoveIn",
          loading: nN.movingIn,
          onClick: eN.moveIn,
          children: tN("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var iu = eN(42724),
      wu = eN(2004),
      Zu = eN(2814),
      bu = eN(6135);

    function Gu(NN, nN, eN, tN, VN) {
      const uN = VN ? null : tN,
        {
          isTouchScreen: KN
        } = (0, oN.s)(["isTouchScreen"]),
        HN = (0, hN.e)(),
        FN = (0, ON.useRef)(1 / 0),
        fN = nN => () => {
          performance.now() >= FN.current && !(0, wu.s)() && null === NN.getView().picker && nN()
        },
        rN = !KN && !HN && (null !== eN || null !== uN),
        dN = (0, bu.e)("hudCard", rN ? {
          yes: eN && fN(eN),
          no: uN && fN(uN)
        } : null);
      return (0, ON.useLayoutEffect)((() => {
        FN.current = dN ? performance.now() + Zu.t : 1 / 0
      }), [dN, nN]), dN
    }

    function su(NN) {
      let {
        keyCode: nN
      } = NN;
      return (0, gN.jsx)(yN.b, {
        className: "GreenvilleTutorialCardKey",
        keyCode: nN,
        padHidesKey: !0
      })
    }
    const cu = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      ou = new Rt.e;

    function yu() {
      const [NN, nN] = (0, ON.useState)(null);
      return (0, ON.useLayoutEffect)((() => NN ? ou.claim(NN) : void 0), [NN]), (0, gN.jsx)("div", {
        ref: nN,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function Cu(NN) {
      let {
        controller: nN
      } = NN;
      (0, RN.f)(du, null);
      const eN = (0, ht.n)(Tt.k),
        tN = (0, jN.u)("topCentre"),
        VN = (0, Rt.g)(ou),
        uN = eN ? VN : tN,
        [KN] = (0, ON.useState)((() => {
          const NN = document.createElement("div");
          return NN.style.display = "contents", NN
        }));
      (0, ON.useLayoutEffect)((() => {
        if (uN) return uN.append(KN), () => {
          KN.remove()
        }
      }), [uN, KN]);
      const HN = nN.getView().card;
      return uN && (0, cN.createPortal)((0, gN.jsxs)(gN.Fragment, {
        children: ["step" === (null === HN || void 0 === HN ? void 0 : HN.kind) && (0, gN.jsx)(Mu, {
          card: HN,
          controller: nN,
          wide: !eN
        }), "jobs" === (null === HN || void 0 === HN ? void 0 : HN.kind) && (0, gN.jsx)(Du, {
          card: HN,
          controller: nN,
          wide: !eN
        })]
      }), KN)
    }

    function Mu(NN) {
      let {
        card: nN,
        controller: eN,
        wide: tN
      } = NN;
      const {
        t: ON
      } = (0, CN.D)(), {
        isTouchScreen: VN
      } = (0, oN.s)(["isTouchScreen"]), uN = ON(`greenvilleGame:${nN.lineKey}${nN.byDevice&&VN?"Touch":""}`, {
        count: (0, Nn.e)(nN.count),
        goal: (0, Nn.e)(nN.goal),
        target: nN.target && ON(nN.target.labelKey)
      }), KN = nN.goal > 0, HN = nN.skippable ? () => {
        eN.skip(nN.owner)
      } : null, FN = vu(), fN = Gu(eN, hu(nN), "go" === nN.action ? eN.go : null, HN, FN.compact), rN = "go" === nN.action && (0, gN.jsxs)(gn.m, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: eN.go,
        children: [ON("greenvilleGame:tutGo"), fN && (0, gN.jsx)(su, {
          keyCode: "KeyY"
        })]
      });
      return (0, gN.jsx)(Iu, {
        wide: tN,
        fold: FN,
        heading: (0, gN.jsxs)(gN.Fragment, {
          children: [(0, gN.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: uN
          }), KN && (0, gN.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Nn.e)(Math.min(nN.count, nN.goal)), "/", (0, Nn.e)(nN.goal)]
          })]
        }),
        compactAction: rN,
        body: KN && (0, gN.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, gN.jsx)("span", {
            style: {
              width: `${Math.min(100,100*nN.count/nN.goal)}%`
            }
          })
        }),
        actions: (rN || HN) && (0, gN.jsxs)(gN.Fragment, {
          children: [rN, HN && (0, gN.jsx)(pu, {
            owner: nN.owner,
            skip: HN,
            showKey: fN
          })]
        })
      })
    }

    function Du(NN) {
      let {
        card: nN,
        controller: eN,
        wide: tN
      } = NN;
      const {
        t: ON
      } = (0, CN.D)(), VN = () => {
        eN.skip("guide")
      }, uN = vu(), KN = Gu(eN, hu(nN), null, VN, uN.compact);
      return (0, gN.jsx)(Iu, {
        wide: tN,
        fold: uN,
        jobs: !0,
        heading: (0, gN.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: ON("greenvilleGame:tutJobsTitle")
        }),
        body: (0, gN.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: nN.places.map((NN => (0, gN.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, gN.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, gN.jsx)(TN.e, {
                itemName: Ct[cu[NN]],
                amount: 0
              })
            }), (0, gN.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Dt(ON, NN)
            }), (0, gN.jsx)(gn.m, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                eN.goTo(NN)
              },
              children: ON("greenvilleGame:tutGo")
            })]
          }, NN)))
        }),
        actions: (0, gN.jsx)(pu, {
          owner: "guide",
          skip: VN,
          showKey: KN
        })
      })
    }

    function pu(NN) {
      let {
        owner: nN,
        skip: eN,
        showKey: tN
      } = NN;
      const {
        t: ON
      } = (0, CN.D)();
      return (0, gN.jsxs)(gn.h, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: eN,
        children: [ON("guide" === nN ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), tN && (0, gN.jsx)(su, {
          keyCode: "KeyX"
        })]
      })
    }

    function vu() {
      const NN = (0, iu.e)(),
        [nN, eN] = (0, ON.useState)(!1);
      return {
        phone: NN,
        expanded: nN,
        setExpanded: eN,
        compact: NN && !nN
      }
    }

    function Iu(NN) {
      let {
        wide: nN,
        fold: {
          phone: eN,
          expanded: tN,
          setExpanded: ON,
          compact: VN
        },
        jobs: uN = !1,
        heading: KN,
        compactAction: HN,
        body: FN,
        actions: fN
      } = NN;
      return (0, gN.jsxs)("div", {
        className: BN()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: nN,
          Jobs: uN,
          Compact: VN
        }),
        children: [(0, gN.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, gN.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [eN && (0, gN.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": tN,
              ...(0, ZV.e)((() => {
                ON(!tN)
              }), "pointerup"),
              children: [KN, (0, gN.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: tN ? "\u25b4" : "\u25be"
              })]
            }), !eN && KN, VN && HN]
          }), !VN && FN]
        }), !VN && fN && (0, gN.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: fN
        })]
      })
    }

    function Su(NN) {
      let {
        controller: nN
      } = NN;
      (0, RN.f)(du, null), (0, RN.f)(NV, null);
      const {
        isTouchScreen: eN
      } = (0, oN.s)(["isTouchScreen"]), {
        t: tN
      } = (0, CN.D)(), ON = nN.getTarget(), VN = nN.getShownHome();
      return null === ON && null === VN ? null : (0, gN.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== ON && (0, gN.jsx)(RO, {
          bind: nN.markers.bindMarker(Lu),
          look: "house",
          label: tN(ON.labelKey),
          extra: eN && (0, gN.jsx)(Yn.d, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, gN.jsx)(Yn.d, {
            name: "flag"
          })
        }), null !== VN && (0, gN.jsx)(RO, {
          bind: nN.markers.bindMarker(Bu),
          look: "house",
          label: tN("greenvilleGame:tutMarkHome"),
          children: (0, gN.jsx)(Yn.d, {
            name: "house"
          })
        })]
      })
    }
    var ku = eN(43934),
      Uu = eN(43942);
    class Qu {
      constructor(NN, nN, eN) {
        this.api = NN, this.localPlayerId = nN, this.muffle = eN, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), NN.preloadSounds(["thunderRain"])
      }
      strike(NN, nN, eN) {
        const tN = this.api.getCameraPosition(),
          ON = Math.hypot(tN[0] - NN, tN[2] - nN);
        if (ON > 160) return;
        if ("underground" !== this.muffle()) {
          var VN;
          const NN = .55 * (1 - .6 * ON / 160) * (eN ? .35 : 1);
          null === (VN = this.flashAnimation) || void 0 === VN || VN.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: NN,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const uN = setTimeout((() => {
          this.thunders.delete(uN), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - ON / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), ON / 60 * 1e3);
        this.thunders.add(uN)
      }
      dispose() {
        var NN;
        null === (NN = this.flashAnimation) || void 0 === NN || NN.cancel(), this.flash.remove();
        for (const nN of this.thunders) clearTimeout(nN);
        this.thunders.clear()
      }
    }
    const lu = {
        rain: {
          style: Uu.e,
          rate: .6
        },
        storm: {
          style: Uu.e,
          rate: 1
        },
        snow: {
          style: {
            ...Uu.g,
            desktop: {
              capacity: 1200,
              perS: 110
            },
            prefill: !1,
            roofThickness: 1
          },
          rate: 1
        }
      },
      xu = "greenvilleWeatherView";
    class au {
      constructor(NN, nN, eN) {
        this.api = NN, this.localPlayerId = nN, this.name = eN, this.sound = null, NN.preloadSounds([eN])
      }
      set(NN, nN) {
        0 === NN ? this.stop() : this.sound ? this.sound.setRelativeVolume(NN).setMuffle(nN) : this.sound = this.api.playSound(this.localPlayerId, this.name, NN, 1, void 0, !0).setMuffle(nN)
      }
      stop() {
        var NN;
        null === (NN = this.sound) || void 0 === NN || NN.stop(), this.sound = null
      }
    }
    class Pu {
      constructor(NN, nN, eN) {
        this.api = NN, this.localPlayerId = nN, this.publishWeather = eN, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new Qu(NN, nN, (() => this.muffle())), this.rain = new au(NN, nN, "rainLoop"), this.roofPatter = new au(NN, nN, "rainOnRoofLoop"), NN.prepareSoundMuffle("underground")
      }
      vr(NN) {
        if ("weather" === NN[0]) this.weather = NN[1], this.publishWeather(this.weather);
        else if ("lightning" === NN[0]) {
          var nN, eN;
          this.lightning.strike(NN[1], NN[2], null !== (nN = null === (eN = this.precipitation) || void 0 === eN ? void 0 : eN.isRoofed()) && void 0 !== nN && nN)
        } else this.inCabin = NN[1]
      }
      getWeather() {
        return this.weather
      }
      frame(NN, nN) {
        this.inSewers = nN;
        const eN = performance.now(),
          tN = 0 === this.lastMs ? 0 : Math.min(eN - this.lastMs, 250);
        if (this.lastMs = eN, this.shown !== this.weather && 0 === this.strength) {
          var ON, VN;
          this.shown = this.weather;
          const NN = null === (ON = lu[this.shown]) || void 0 === ON ? void 0 : ON.style;
          var uN;
          if (NN && NN !== (null === (VN = this.precipitation) || void 0 === VN ? void 0 : VN.style)) null === (uN = this.precipitation) || void 0 === uN || uN.dispose(), this.precipitation = new ku.e(this.api, NN)
        }
        const KN = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = KN > this.strength ? Math.min(KN, this.strength + tN / 2e4) : Math.max(KN, this.strength - tN / 2e4);
        const HN = lu[this.shown];
        HN && this.precipitation.onAfterRender(NN, this.strength * HN.rate);
        const FN = (null === HN || void 0 === HN ? void 0 : HN.style) === Uu.e ? this.strength * HN.rate : 0;
        this.rain.set(.35 * FN, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * FN : 0, null)
      }
      dispose() {
        var NN;
        null === (NN = this.precipitation) || void 0 === NN || NN.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Eu = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      mu = {
        clear: Eu,
        rain: {
          ...Eu,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Eu,
          deliveryGold: 1.5
        },
        snow: {
          ...Eu,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Eu,
          smugglerPrice: .75
        }
      },
      Wu = {
        rain: {
          modifier: "Rain",
          icon: "cloud-rain",
          nameKey: "greenvilleGame:weatherRain",
          perkKey: "greenvilleGame:weatherPerkRain",
          perk: "farmGold"
        },
        storm: {
          modifier: "Storm",
          icon: "cloud-bolt",
          nameKey: "greenvilleGame:weatherStorm",
          perkKey: "greenvilleGame:weatherPerkStorm",
          perk: "deliveryGold"
        },
        snow: {
          modifier: "Snow",
          icon: "cloud-snow",
          nameKey: "greenvilleGame:weatherSnow",
          perkKey: "greenvilleGame:weatherPerkSnow",
          perk: "oreGold"
        },
        fog: {
          modifier: "Fog",
          icon: "cloud-fog",
          nameKey: "greenvilleGame:weatherFog",
          perkKey: "greenvilleGame:weatherPerkFog",
          perk: "smugglerPrice"
        }
      };

    function zu(NN) {
      let {
        controller: nN
      } = NN;
      (0, RN.f)(xu, null);
      const {
        t: eN
      } = (0, CN.D)(), tN = nN ? nN.getWeather() : "clear";
      if ("clear" === tN) return null;
      const {
        modifier: ON,
        icon: VN,
        nameKey: uN,
        perkKey: KN,
        perk: HN
      } = Wu[tN], FN = eN(KN, {
        percent: Math.round(100 * Math.abs(mu[tN][HN] - 1))
      });
      return (0, gN.jsx)(jN.g, {
        placement: "statBars",
        children: (0, gN.jsxs)("div", {
          className: BN()("GreenvilleWeatherChip", ON),
          role: "img",
          "aria-label": `${eN(uN)}: ${FN}`,
          children: [(0, gN.jsx)(Yn.d, {
            name: VN,
            className: "GreenvilleWeatherChipIcon"
          }), (0, gN.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: FN
          })]
        })
      })
    }
    const qu = function(NN, nN, eN, tN) {
      let fN, {
        localPlayerId: LN
      } = tN;
      const BN = new Qt((NN => {
          VN.k.dr(Ut, NN)
        })),
        jN = new dN((NN => {
          VN.k.dr(rN, NN)
        }), BN.holdFor),
        TN = {
          onGain: () => {
            fN.playSound(LN, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (NN, nN) => {
            fN.playSound(LN, "pickUp", .3, 1 + .5 * NN / Math.max(1, nN - 1))
          }
        },
        hN = [],
        RN = {
          open: NN => {
            for (const nN of hN) nN !== NN && nN.onMenuClosed();
            (0, HN.D)()
          },
          close: HN.k,
          dismiss: HN.n
        },
        XN = new ie((NN => {
          VN.k.dr(ge, NN)
        }), RN, ((NN, nN) => {
          fN.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: NN,
            greenvilleOreSellRequestId: nN
          })
        })),
        YN = new Xn((NN => {
          VN.k.dr(hn, NN)
        }), RN, ((NN, nN) => {
          fN.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: NN,
            greenvilleDemolitionPickRequestId: nN
          })
        })),
        gN = new xn((NN => {
          VN.k.dr(Un, NN)
        }), RN, ((NN, nN) => {
          fN.sendMessageToServer("greenvilleGaragePick", {
            garageCar: NN,
            greenvilleGaragePickRequestId: nN
          })
        })),
        JN = new NO((NN => {
          VN.k.dr(zt, NN)
        })),
        iN = new Lt((NN => {
          VN.k.dr(rt, NN)
        }), (NN => {
          VN.k.dr(dt, NN)
        })),
        wN = new tV(function(NN) {
          return "profIsland" === NN ? oV : cV
        }(eN), (NN => {
          VN.k.dr(AO, NN)
        }), (NN => {
          VN.k.dr(NV, NN)
        }), (NN => {
          VN.k.dr(nV, NN)
        })),
        ZN = new wO((NN => {
          VN.k.dr(JO, NN)
        }), RN, wN);
      let bN = null,
        GN = null,
        sN = null,
        cN = null;
      const oN = new ne((NN => {
          VN.k.dr(An, NN)
        }), (NN => {
          VN.k.dr(Ne, NN)
        }), RN, (NN => {
          fN.sendMessageToServer("greenvilleLumberAction", NN)
        })),
        yN = new le((NN => {
          VN.k.dr(ke, NN)
        }), (NN => {
          VN.k.dr(Ue, NN)
        }), RN, (NN => {
          fN.sendMessageToServer("greenvilleFarmAction", NN)
        })),
        CN = new kV((NN => {
          VN.k.dr(IV, NN)
        }), RN, ((NN, nN, eN) => {
          fN.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: NN,
            smugglerSlot: nN,
            greenvilleSmuggleRequestId: eN
          })
        }), (() => {
          (0, uN.c)(fN, LN)
        }));
      hN.push(XN, YN, gN, oN, yN, CN, ZN);
      let MN = null,
        DN = null,
        pN = null;
      return {
        onCreate: NN => {
          fN = NN, wN.start(NN), bN = new gO(JN), GN = new LO(NN, JN), cN = eN ? null : new Pu(NN, LN, (NN => {
            VN.k.dr(xu, NN)
          })), sN = new Ru(new FN.d(YO, "greenvilleGame:marketDistance"), (NN => {
            VN.k.dr(du, NN)
          }), (nN => {
            NN.sendMessageToServer("greenvilleTutorialAction", nN)
          }), BN.celebrate, wN), MN = (0, HN.R)((0, ON.createElement)(ON.Fragment, null, (0, ON.createElement)(Ku, {
            controller: iN,
            nav: wN
          }), (0, ON.createElement)(WN, {
            controller: jN
          }), (0, ON.createElement)(Et, {
            controller: BN
          }), (0, ON.createElement)(TO, {
            market: JN,
            markers: bN
          }), (0, ON.createElement)(Su, {
            controller: sN
          }), (0, ON.createElement)(gu, {
            controller: sN
          }), (0, ON.createElement)(tO, {
            controller: JN
          }), (0, ON.createElement)(Cu, {
            controller: sN
          }), (0, ON.createElement)(MV, {
            controller: iN
          }), (0, ON.createElement)(zu, {
            controller: cN
          }), (0, ON.createElement)(pt, {
            controller: iN
          }, (0, ON.createElement)(yu), (0, ON.createElement)(bV, {
            controller: wN,
            onOpen: ZN.open
          }), (0, ON.createElement)(Fn, {
            sounds: TN
          }), (0, ON.createElement)(ft, {
            controller: yN
          }), (0, ON.createElement)(VO, {
            controller: JN
          }), (0, ON.createElement)(Ye, {
            controller: oN
          })), (0, ON.createElement)(pV, {
            controller: iN
          })), {
            content: (0, ON.createElement)(ON.Fragment, null, (0, ON.createElement)(Ge, {
              controller: XN
            }), (0, ON.createElement)(kn, {
              controller: YN
            }), (0, ON.createElement)(En, {
              controller: gN
            }), (0, ON.createElement)(Xe, {
              controller: oN
            }), (0, ON.createElement)(Ht, {
              controller: yN
            }), (0, ON.createElement)(WV, {
              controller: CN
            }), (0, ON.createElement)(iV, {
              controller: ZN,
              nav: wN
            })),
            onClose: () => {
              for (const NN of hN) NN.onMenuClosed()
            }
          }), DN = (0, HN.L)(ZN.open), pN = (0, KN.B)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: ZN.open
          })
        },
        onClose: () => {
          var NN;
          MN(), DN(), pN(), wN.dispose(), BN.dispose(), jN.dispose(), XN.dropPresses(), YN.dropPresses(), gN.dropPresses(), bN.waypoints.dispose(), GN.dispose(), oN.dropPresses(), yN.dropPresses(), sN.dispose(), CN.dropPresses(), null === (NN = cN) || void 0 === NN || NN.dispose()
        },
        onAfterRender: (NN, nN) => {
          var eN;
          const tN = fN.getPositionView(LN);
          bN.frame(nN, tN), GN.frame(), sN.frame(nN, tN), wN.frame(nN, tN, fN.isLocalPlayerInVehicle()), null === (eN = cN) || void 0 === eN || eN.frame(nN.cameraPosition, wN.isInSewers())
        },
        onReceivedMessageFromServer: (NN, nN) => {
          "greenvilleBackpack" === NN ? jN.vr(nN) : "greenvilleOreBuyer" === NN ? XN.vr(nN) : "greenvilleLumberMill" === NN ? oN.vr(nN) : "greenvilleDemolition" === NN ? YN.vr(nN) : "greenvilleGarage" === NN ? gN.vr(nN) : "greenvilleFarmBoard" === NN ? yN.vr(nN) : "greenvilleSmuggler" === NN ? CN.vr(nN) : "greenvilleMarket" === NN ? JN.vr(nN) : "greenvilleHud" === NN ? iN.vr(nN) : "greenvilleLevelUp" === NN ? BN.vr(nN) : "greenvillePlots" === NN ? wN.vr(nN) : "greenvilleMapMarkers" === NN ? wN.receiveMarkers(nN) : "greenvilleTutorial" === NN ? sN.vr(nN) : "greenvilleWeather" === NN && cN.vr(nN)
        }
      }
    }
  },
  43934: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(125);
    class ON {
      constructor(NN, nN) {
        this.api = NN, this.style = nN, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, tN.isMobile)() ? nN.touch : nN.desktop;
        const {
          half: eN,
          low: ON,
          high: VN
        } = nN.box;
        this.boxHalfExtents = [eN, (VN - ON) / 2, eN]
      }
      onAfterRender(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eN = performance.now(),
          tN = 0 === this.lastMs ? 0 : Math.min(eN - this.lastMs, 250) / 1e3;
        this.lastMs = eN;
        const {
          half: ON,
          low: VN,
          high: uN
        } = this.style.box, KN = Math.hypot(NN[0] - this.last[0], NN[1] - this.last[1], NN[2] - this.last[2]) > ON;
        if (this.last[0] = NN[0], this.last[1] = NN[1], this.last[2] = NN[2], KN && this.dispose(), (KN || eN >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = eN + 250, this.roofed = this.hasRoof(NN)), !this.api.particlesEnabled()) return void this.dispose();
        const HN = this.tier.perS * nN;
        if (this.roofed || HN <= 0) return void(this.budget = 0);
        const FN = this.at;
        let fN;
        FN[0] = NN[0], FN[1] = NN[1] + (VN + uN) / 2, FN[2] = NN[2], this.system ? (this.budget = Math.min(this.budget + HN * tN, HN / 4), fN = Math.floor(this.budget), this.budget -= fN) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: FN,
          half: this.boxHalfExtents
        }), fN = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), fN > 0 && (this.system.moveTo(FN, this.boxHalfExtents), this.system.emit(fN))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var NN;
        null === (NN = this.system) || void 0 === NN || NN.dispose(), this.system = null
      }
      hasRoof(NN) {
        let [nN, eN, tN] = NN;
        const ON = Math.floor(nN),
          VN = Math.floor(tN);
        let uN = 0;
        for (let KN = Math.floor(eN) + 1; KN <= Math.floor(eN) + this.style.box.high; KN++)
          if (uN = this.api.isSolidToPlayerBlockId(this.api.getBlockId(ON, KN, VN)) ? uN + 1 : 0, uN >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43903: (NN, nN, eN) => {
    function tN(NN) {
      return document.querySelector(`.HotBar [data-inven-idx="${NN}"]`)
    }
    eN.d(nN, {
      e: () => tN
    })
  },
  43942: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => rN,
      g: () => HN
    });
    var tN = eN(3723),
      ON = eN(42787);

    function VN(NN, nN, eN, tN) {
      let [ON, VN, uN] = NN;
      return [{
        timeFraction: 0,
        minColor: [ON, VN, uN, 0]
      }, {
        timeFraction: eN,
        minColor: [ON, VN, uN, nN]
      }, {
        timeFraction: tN,
        minColor: [ON, VN, uN, nN]
      }, {
        timeFraction: 1,
        minColor: [ON, VN, uN, 0]
      }]
    }
    const uN = [8, 12],
      KN = .3,
      HN = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: uN[0] / ON.e,
          maxLifeTime: uN[1] / ON.e,
          minEmitPower: 1.1 * ON.e * .8,
          maxEmitPower: 1.1 * ON.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [KN, -1, KN],
          colorGradients: VN([245, 250, 255], .9, .12, .85),
          blendMode: tN.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      FN = [.9, 1.2],
      fN = [.04, .1],
      rN = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: FN[0] / ON.e,
          maxLifeTime: FN[1] / ON.e,
          minEmitPower: 14 * ON.e * .9,
          maxEmitPower: 14 * ON.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [fN[0], -1, fN[0]],
          dir2: [fN[1], -1, fN[1]],
          colorGradients: VN([190, 210, 235], .6, .08, .9),
          blendMode: tN.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  43921: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      h: () => uN
    });
    var tN = eN(12141);
    const ON = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      VN = [150, 150, 150],
      uN = -2147483648;
    class KN {
      constructor(NN) {
        this.averages = NN, this.byId = new Map
      }
      get(NN) {
        var nN, eN, uN, KN, HN;
        const FN = this.byId.get(NN);
        if (void 0 !== FN) return FN;
        const fN = null !== (nN = null === (eN = tN.j[NN]) || void 0 === eN ? void 0 : eN.name) && void 0 !== nN ? nN : "",
          rN = fN.split("|")[0],
          dN = null !== (uN = this.averages[fN]) && void 0 !== uN ? uN : this.averages[rN],
          LN = null !== (KN = null !== (HN = null === dN || void 0 === dN ? void 0 : dN[0]) && void 0 !== HN ? HN : ON[rN]) && void 0 !== KN ? KN : 0 === (null === dN || void 0 === dN ? void 0 : dN.length) ? null : VN;
        return this.byId.set(NN, LN), LN
      }
      getDrawnIds() {
        const NN = new Uint8Array(65536);
        for (let nN = 1; nN < 65536; nN++) void 0 !== tN.j[nN] && null !== this.get(nN) && (NN[nN] = 1);
        return NN
      }
      drawPixel(NN, nN, eN, tN, ON, VN) {
        const KN = function(NN, nN, eN) {
            const tN = NN - nN + (NN - eN);
            return Math.max(.65, Math.min(1.2, .97 + .055 * tN))
          }(tN, ON === uN ? tN : ON, VN === uN ? tN : VN),
          HN = this.get(eN);
        NN[nN] = HN[0] * KN, NN[nN + 1] = HN[1] * KN, NN[nN + 2] = HN[2] * KN, NN[nN + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);