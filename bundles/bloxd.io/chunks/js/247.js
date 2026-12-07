export const id = 247;
export const ids = [247];
export const modules = {
  36974: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      f: () => bx,
      h: () => Ux
    });
    var Zx = gx(74);
    const Px = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(xx) {
        var px;
        return null !== (px = this.inFlight.get(xx)) && void 0 !== px ? px : 0
      }
      setInFlight(xx, px) {
        this.getInFlight(xx) !== px && (this.inFlight.set(xx, px), this.notify())
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      getLanding(xx) {
        var px, gx;
        return null !== (px = null === (gx = this.landings.get(xx)) || void 0 === gx ? void 0 : gx.at(-1)) && void 0 !== px ? px : null
      }
      hasLanding(xx, px) {
        var gx, Zx;
        return null !== (gx = null === (Zx = this.landings.get(xx)) || void 0 === Zx ? void 0 : Zx.includes(px)) && void 0 !== gx && gx
      }
      addLanding(xx, px) {
        var gx;
        const Zx = null !== (gx = this.landings.get(xx)) && void 0 !== gx ? gx : [];
        return this.landings.set(xx, [...Zx, px]), this.notify(), () => {
          this.landings.set(xx, this.landings.get(xx).filter((xx => xx !== px))), this.notify()
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    };

    function Ux(xx, px) {
      const [gx, Ux] = (0, Zx.useState)((() => Px.getInFlight(xx)));
      return (0, Zx.useLayoutEffect)((() => {
        const px = () => {
          Ux(Px.getInFlight(xx))
        };
        return px(), Px.subscribe(px)
      }), [xx]), Math.max(0, px - gx)
    }

    function bx(xx, px) {
      let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Zx.useLayoutEffect)((() => {
        if (gx) return Px.addLanding(xx, px.current)
      }), [xx, px, gx])
    }
  },
  43321: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px
    });
    var Zx = gx(43326);
    async function Px() {
      const {
        averageColors: xx
      } = await gx.e(262).then((() => gx(37166)));
      return new Zx.c(xx)
    }
  },
  43290: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx
    });
    var Zx = gx(40249),
      Px = gx(1429),
      Ux = gx(1480),
      bx = gx(42150),
      Fx = gx(42211);
    class fx {
      constructor(xx, px) {
        var gx;
        this.classes = xx, this.distanceKey = px, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.DN = !1, this.wq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.wq), null === (gx = window.visualViewport) || void 0 === gx || gx.addEventListener("resize", this.wq)
      }
      bindMarker(xx) {
        const px = this.refs.get(xx);
        if (px) return px;
        const gx = px => {
          var Zx;
          null === (Zx = this.markers.get(xx)) || void 0 === Zx || Zx.stopObserving(), this.markers.delete(xx), px && !this.DN ? (this.markers.set(xx, this.mount(px)), this.refs.set(xx, gx)) : this.refs.delete(xx)
        };
        return this.refs.set(xx, gx), gx
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(xx) {
        this.render = xx
      }
      update(xx, px, gx, Zx, Px) {
        const Ux = this.markers.get(xx);
        Ux && (Ux.target ??= [0, 0, 0], Ux.target[0] = px, Ux.target[1] = gx, Ux.target[2] = Zx, this.place(Ux), this.Pp(Ux, Px && Math.hypot(px - Px[0], gx - Px[1], Zx - Px[2])))
      }
      toggleClass(xx, px, gx) {
        var Zx;
        null === (Zx = this.markers.get(xx)) || void 0 === Zx || Zx.root.classList.toggle(px, gx)
      }
      dispose() {
        var xx;
        this.DN = !0, window.removeEventListener("resize", this.wq), null === (xx = window.visualViewport) || void 0 === xx || xx.removeEventListener("resize", this.wq);
        for (const px of this.markers.values()) px.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(xx) {
        const {
          render: px,
          viewport: gx
        } = this;
        if (!px || !xx.target) return;
        const Zx = (50 - px.screenBandPct.y) / 100 * gx.height,
          Px = {
            x: xx.halfSize.width + 8,
            top: xx.halfSize.height + 8,
            bottom: xx.halfSize.height + xx.labelsBelow + Zx
          },
          Ux = px.projectWorldPosToViewport(xx.target),
          fx = null !== Ux && void 0 !== Ux ? Ux : px.projectWorldPosToScreenPos(xx.target),
          zx = (0, Fx.c)({
            x: fx.x,
            y: fx.y,
            text: Ux
          }, Px, gx);
        (0, bx.c)(xx.root, Math.round(100 * zx.x) / 100, Math.round(100 * zx.y) / 100)
      }
      Pp(xx, px) {
        if (null === px) return void(null !== xx.metres && (xx.metres = null, xx.distance.textContent = ""));
        const gx = Date.now();
        (null === xx.metres || (0, Zx.d)(px, xx.metres, xx.metresShownAt)) && (xx.metres = Math.round(px), xx.metresShownAt = gx, xx.distance.textContent = (0, Px.z)(Ux.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(xx.metres)
        }))
      }
      mount(xx) {
        const px = {
            root: xx,
            distance: xx.querySelector(`.${this.classes.distance}`),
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
          gx = xx.querySelector(`.${this.classes.labels}`),
          Zx = new ResizeObserver((() => {
            px.halfSize = {
              width: Math.max(xx.offsetWidth, gx.offsetWidth) / 2,
              height: xx.offsetHeight / 2
            }, px.labelsBelow = gx.offsetTop + gx.offsetHeight - xx.offsetHeight, this.place(px)
          }));
        return Zx.observe(xx, {
          box: "border-box"
        }), Zx.observe(gx, {
          box: "border-box"
        }), px.stopObserving = () => {
          Zx.disconnect()
        }, px
      }
    }
  },
  43301: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => mb
    });
    const Zx = ["market", "demolition", "mining", "woodcutting", "farming"];
    var Px = gx(74),
      Ux = gx(32),
      bx = gx(42369),
      Fx = gx(3911),
      fx = gx(3903),
      zx = gx(43290),
      kx = gx(4473);
    const sx = "greenvilleBackpackView";
    class ax {
      constructor(xx, px) {
        this.Ak = xx, this.onCentredBurst = px, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Ls(xx) {
        if ("hide" === xx[0]) this.view = null;
        else if ("show" === xx[0]) {
          var px, gx;
          const [, Zx, Px, Ux, bx] = xx;
          this.view = {
            bag: Zx,
            capacity: Px,
            shardsPerItem: Ux,
            pile: bx.flatMap((xx => {
              let [px, gx] = xx;
              return Array(gx).fill(px)
            })),
            total: bx.reduce(((xx, px) => {
              let [, gx] = px;
              return xx + gx
            }), 0),
            contents: bx,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (px = null === (gx = this.view) || void 0 === gx ? void 0 : gx.unload) && void 0 !== px ? px : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${xx[0]} with no backpack shown`);
          if ("unload" === xx[0]) {
            const px = this.view.total >= this.view.capacity && !(0, kx.e)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: xx[1],
                bursting: px
              }
            }, px && this.startBurst()
          } else {
            var Zx, Px;
            const px = xx[1],
              gx = this.view.contents.find((xx => {
                let [gx] = xx;
                return gx === px
              })),
              Ux = this.view.contents.filter((xx => {
                let [gx] = xx;
                return gx !== px
              })),
              bx = null !== (Zx = null === gx || void 0 === gx ? void 0 : gx[1]) && void 0 !== Zx ? Zx : 0,
              Fx = null !== (Px = null === gx || void 0 === gx ? void 0 : gx[2]) && void 0 !== Px ? Px : 0;
            "shard" === xx[0] ? this.view = {
              ...this.view,
              contents: [...Ux, [px, bx, Fx + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Ux, [px, bx + 1, 0]],
              pile: [...this.view.pile, px],
              arrival: {
                item: px,
                token: ++this.arrivalToken,
                fromShards: Fx > 0
              }
            }
          }
        }
        this.Ak(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var xx;
          this.burstTimer = null;
          const px = null === (xx = this.view) || void 0 === xx ? void 0 : xx.unload;
          px && (this.view = {
            ...this.view,
            unload: {
              ...px,
              bursting: !1
            }
          }, this.Ak(this.view))
        }), 900)
      }
    }
    var wx = gx(1352),
      Nx = gx.n(wx),
      lx = gx(40193),
      Ix = gx(2556),
      cx = gx(4667),
      vx = gx(1764);
    const dx = gx.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const Yx = gx.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var qx = gx(1526);
    const hx = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPQAAAF1CAYAAADftMc3AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAgAElEQVR42u3dCZgsV1k38Pk+c++dXqd79n1funt6uqd79qVn37e75M7dl5CEkIQsJCRAEiAJBAUUWURRfCAIRlBABP2QRUBQZBFBPhBBBZVFg5oQboCEkHuP76nu6qmuPrVX9VTVOfU8/yeQyZ1770z95j116pz3lJXt4zV0zdJAGbvYxS7nX0MXF25KnZ5BkJ9APpE+M/uq9PnZ7cT5yVr21WEXuxxyzc3NXZW+sPi2HGZiBk9nvpk6O/eOoTOzNw1fmEmxrxq72GXDK33N3DiA/aocZok8mTo9+/H02bmHIFup3UwN+2qyi137eA1fWLhFB2Rihi7M4/wjDNMfTp+be97gmblB9hVmF7tKcHXfun4I8L3DZMykXBq6OPex1JmZVw6em98cOj1Xzb767GKXmVX54vxU+vTM10qAmZyL8/8weGb27VDJb0idnE+y7wi72KXzGjo3d/vwxQUkTkkgSyR1ZvYJwP3R5MnMg4MnZjb6dycqzfr77kRDM+vdZYfYd55d7oJ8w7Y3fX7+nSTMeoCbiFkqX0+emH7b4InMc9OnMwnNkPuqG7di4Q9tRcMIZzsa/vxGpPKNG5Hw6c2eik52R7DLsVfq4sIMIP2GWsxyyM2CrICZlB/Bc/hHBk/NPJA6ObU+cGY6LPX33YqEtzej4f/gMRMTC39vKxZ632ak8q7NWDizGys7yO4UdjlgiD1/p1HI+VyzWJASQZZM+vTs1wZPZn4Xcn3i5Fwc/303Y5UPykKWz+c2o5Wvhx8Gp1b6KjrY3cMu21xT104Fhs7PP2IVZqmUCjNU64IM706gpdHWZwxgLggMzdFGNPzdzUjovfBD4oVQ0afn5squYncWu0p+JU9MzQOeb5USshrgVmGe3Eyh9YEa8yBL58pGX+grSz2hr7C7jF0luWD4ebdUdSw1ZlLMxjw714dMrcoKmekM/nykyf8edqexy1rIR+ZCqZOZ92h9ni0lZmPICyGPHB+HIXYL2gRk4liBeb2v8qmJtgBKNfoQA80ua2exT0wvAc5/MWPmuZSQ1QMvxDy1OYjW4zVEzFqBq6nKy72hHw83+znMDDS7rH1ePjXzYrNeI9kBs9QzOI95DobYaiErIVeDebY7hIYA8+CZmTfDD5fzGPRwe8WH2Z3HLlOv0aOLVbDo4r1uxSz+842dnETLEkNsPVGCvBatRJPtgSzmUxkusFecz39CPgCNIF4yeHrmPjxCiu3O+dldyS5dF6z4WoVXUv8KcXVV5jO9BbPY/dUlgYyzFKlEIy2SmInB+8Rhh9mXk6cybwHkFwdOT0TYncouZczn5u/lIMulxJj5m14YszAvLETQkf7KkmGe7QppgpwHDavoYE+4KPM/TJ+Z+xB8nntTZzOLifMrPnYHs4u7cAsgqAB/rIhZJXArMUtF0xD7xCRaH2/lMJNi+hA7JjvE1gk6G+HXIHUq83fpszO/CfMBF5IXpnvZnU3jK6nzMxsA87u6MIti5tBYC2Y54GLMma1BdDhRLYlZC3I1VXkxWqV5iK0WtPLXYfpR+OcHB89m7oEtrQtDNwx52R1f5ua12LMvMwOymZiNQi4I16tsL4vzfZohS0XVQpGuCg7y0IWFbC7qixi0ka8JbCP9Ej+rPnbNcg9T4IaqfCIzBUs4vwjDbHdiFkEeOTaG1sZaTMO8HSNnbxa7Ck20Bwsxk752OkCb9TUizaoPX7M0N7E74WFCHHZFj00cjawPIS6bw0/Ej078CPYHcwstnDrElsI8vZZEh+NVlkIWZiVWhUZbA8qYpSID2gLMxKQvLnxx+OLSb4xcWDyXvm6um4lxEmhRoutDT/cfHn0scXzyKdgfjKSquGmQRQALYhDz3GwPQKzKxXrMc7mFIrogywGHZ/9SQJbJDyB/PHTNwotHnrM8O3fNXDlT5BDQRORQxQeOjj+RODEFUGZLg1kLcPEQ+ygMsUdbBJilYg7mjXg1zGIHzcd8fj6/9j3/eXMpIeai0UIuXxg6O/umobMzZ4ZOLnQxVQ4CLUxsewQHqvgYVPGpp7lh+oUF6zGrzNRaAh0ZqFaBWRm4mqq8DAtFhpp81mGWAK0FuAWYSfl+6tTM+9PnZu+G12Yzsd1d1qXFQaCLEj88+kT82PgTyRPwPhSG6aWGzA2xZ7p1Qi4OdBbhIocZtjtyGyryeE5mzMesEjQxFxdKhVniNJSZz6fOzr4xdW729MiZad291rYilSuwPv47W9HKv1iPhh9ahzZQK11+dnySlaCLsjP2FFfFd6e5Kg7tfS2DPHJ0FK2rGmJrw0wKhoyXik60BoowS0U3ZCOgDcyqG4Us0/zxe7C0+H1wSMJd6VOzGXgvfkDpXt2MVd0r07vtH6E548MbfeEb12OhFANtJWhRIhvDKLo18kRsZ/SJgWOT8D502hTM06sD6Ei82nLIfBb7wtwQm8N8UhmzFuBy+8cNY9Ywq242Zpklwlcgn4PVba9PnZk7NXhqrp2/R9e7/TXb0cr3a9x7fmkrGvr4RrTylfD6cGu7N1DNQFsIuiibI0/FtkYf6z8y/nOYVYebXRvmhZketAMVUxgrMWc6gnuQTY5SdxfTISsA37eDEi7Mf3d6M/mZzXjVj0zpFBMNfwOG7G/fiIWft9UfSjLQVoImBap4NFfFEyeniJAnVuJoNd1UhJkUMzCvwucZb/EXYOZvQKOQVXV7UQPaimd3Awcl6G3LPLsUs7rt0483IqGPQQfWV8x3B193NBKoYqCtBF1UxYd/Ft0ceSx+dPyZxC4Ah3fjmWQDNyE11xtGCzDLvNqbhacGuBC5qiE2nsVu9hExGwWtZedafsa6xJhLdVDCyOkMWp5oL1kPt/VI6JmptsBjrEKXGvTGUFEmEg2/wKDFme0Jobm+KrTSl/2myaEu2GghM8ROw/MyXlzDR7zDzGrMYtAFsWpWXedBCXoxT+0MobVEreHeberbPoWfGMGvGZt832OgbQB6fKABkUCTUlDFIwTMhHBD7FZ/AWYpCPzHrYAsC9rKWXUT2jKr/bvNLUUN927TgnmuK/gU37+NgXYgaHEysDxzDmAvAfC13lDRjbMA/x4vElGDWQiaFDMwE0FbPategoMSRk9No6XxNsO921QPsbm2T9nVfAy0m0B3FGemNws5A00IMGQ88aYGsxJouaG6LtClmlW3uL/69OFh7vCCUnWKWY7iDTP+/Ay+eJ84vF25PX1yaty5oA+PMtCiTHdWZKtyDrTaIasqyAZbOnGgTYK83wclzMMsdqmaMXJDbH7DjOD9utI+8fTZ2demzs1fnTg71+wY0P07o0gcqkHzE2AQPKtuBmizWjqZVZ3386CEsTMwi21wiK0FMx5iT/EbZkQLZhTXvRd+T74NhzL+wdCZ2dvgf485CrQa4DSAxr9HbGv4Sfz7ww6zyyn8jT4/pwm0mZ1gzABtSjtmvUNsmMXeTtYZ7t2meogNcySjLX7JFXCKm1jkvydPD5+b/zRU8dekz8wcS51abnQMaFJoAU34YXaZ/zPB8AxBx00iaCtaOgmf6Usxq25m48cFmMU22rtNU2dVwhBbCXTRf6P9+/UvkN9Pnc7cmtzNjDoKNGy4KAhFoItHK5sjl7gqfnzqEu74Aj+1LWnpRAJt5ay6GZjHTk+jtYk2w40lVA+xoVPMVK6zqtJadcWtpTq+Z6IGjk8NnZ37FGwnfXXy1PTRoXOZBseAJoUW0BxqPGoRPJ6oHapraeukFrRZs+pGMWdgiL2TrLWs7VPR4QXwvIzbPnFAVaxVV9wnbgyzVP4J8i4Y3d2SOjU37CjQJOC0gJYaqsePTVwSDtW1tHTSAnq/D0pYWIxa3oyxoO1Tj+jwAhULaRS3jZoLWSo/g3wyeXr6V2A0dXhkd67eMaDFoQy05FA9uTt1BS+XVNPdxRTMFh6UMA5rsddhLXapMG/2V+VnsQuG0CpWxSluIbUes1QX12/BcUfvHDw78/z0mekhx4DWhtx9oIveGuyMXI4fHn984OrJJ/E3Nn1+QTPo/eyvPr2dRjuJWsO92zR1Vm0JkGeqVayK0/I1KCFmUn4Cj22fgMm2X06dm9mJn16scwxoaeAUgCZ2fBm9FD8y/hjXCOIk3viQsR3k7BA7Yrh3mxbMs7nDCyRfPalY3qr3a8H9sC0dZomGmJlvQs+234MFMDfF1tO3OAY0aYJNsNuqcOmmG0GLJhTx7wHft8vxIxOPWz2rrmqIDWux18fbTGv7pNhZFf6borZPCqClFsbompiU+T1LAlkQ3AykezH5496l9FsdDZrPZLJBEqYScieDFkY4qx4/Cr3bTJxVV5zF3k7BELvG0rZPQsx4FluuKpM2rsgtW9X82lAjOCsx92+Poo5M7OftU1HUNZ94LTWgpYC7DTRpVh1+zeNGZtVlh9gLkZI0Y+TDd1ZVe9iAmmWsakGbes6aCelbTT2NIfOhGrRSeND45nE4aOKsevzI2GNqZ9VJmTg1hVbHWg33blOLeQ0mvsbbAnnMRkEXRO1yWzNOK9HRR508xB74sRAzA60CNL9P1m2gtc6qizMDs9jbcD6Y0d5taqvyEn94AWmTigmglfaJW41ZC/J++H51TseeEWMuAN27lj7K3ywMNIWgFWbV8TCdxzw33o5m++A5FrLeF0LQWldz7zZNQ+yu7DZWyV1nJoKW2ie+H5hJ6VtNP0WCLAtaHAbal0VEG2jxfbA9+mz/9thjI5m+p4vaOsHqrHno3baKe7dFQ6pwy/Vu44fYE23ZBhPwWoa4AMZK0Fp/cFgJGTfCxLPY7VMxZBi0InJKQKvdJ+5W0HyGJ7sVXwXid8PCKr4laNCouCVS2FkVIPORWtVmBWg9IwGrMMMoCWax+5/JYrYIdAFuCkHL7RNnoCWQ94TRfKQKOmyGOORSoGf4yUgBZjnQOOL/1ghovUN7K0D3rQ//bA8yA10y0AX7w7dGuDDQCu/8ocXTbG8ld5TQKiBfhao8keusKgYqB5r038r+OgnQsuBNfNWkeoi9wA+xGWhbgLaypZMrQIuCO4pgzHjiTQ1Mqf9O1Q8C0edRrOAWvksmDrGnY78gY7Yx6L61NHWgzWrp5EbQIznQeFZdDqbw9ZkR0Fp6hpdqoUhkLf1TacgOAC0ObaD1tnRyM2j+jQJePFGAm7AARi/oov7gCttIrYYM7/9RD8xid870I1eBVoPc7aDVdntxM2jh9z+ynn5aagGMHtDEhv8a9oibjRn/vTpn489izFSAFof0Z5gC0AvwqsSNoKW2ktICWu77DgcWPpXEBxaeziiClj3BQ2PTB7lZdY1rsX/KQzYDdM/SoPNA98FNKA4PWhy3guYqd+73KcWsul1BF1TyjaEn1A7VjYBWMypQHGIfm+AWiogxGwGNf61rQE8myKCNIHca6FIdlGBX0OLwQ3V+n7jcWnW1oNVgVkLObXec6b9MwqwXNP9rqQStFrgbQFtxUIJTQMv9On6fOL9WXQm0EcjCwBD7J1KQ9YAW/1oGGi9R7CwODxqfGYzjFtBmHJTgBtDiKO0TNwo5ibc7zsUvkRDqBU36tQy0BGgcvMuHBtBaD0pwI2ilfeJGMOOvcftk9IocRK2gpX5tHjTeDy2+QRhoOkErvfsfnurW1bvNCaCl9onj5/HY9uhjambVRUPsJ6Wed/WAhtdbsr9WHrRK4DSAxr8HzaCFGZnq0dW7zZGgZX4fPKsO1fxHRbPqkMTuJOqazQ6xzQLNYTYVtARyWkCr3StOO2g54G4CTZpVh+/DY3D08C/k3hXrAZ3HbDnoLbpBk4Az0PridNB8epaTT5kFugAyA1160Nw3fzXNxeqWTm4DPQxfZ/4VIQMtgZmB3n/Qmts6MdDUg5bEbGvQQpSUgTajpZNbQUv9sKcCtBxkLaDjW8Nz0cPj98V2xj4Y2xr9fslBi0MZaD1vDdwMGl4RcaEKtBrMakGLr8TuaEf/zvhF2MXzFgD+pSh0fCwpaDngDDQ1oIUhvRt3DWi1mPWCLrruv///JrZHFwD5S+Em+FP4S/6gpKAVMsGBDuXiftDczcP/PpSC5v87R4PWAlkFaHj3/Vrdh8TPbw4M7a53/+32ZgRNbQ/CF3jUJqBJcS/oUs2q2xU0KY4ArQezBOh8gwO9oF++Urn84Frltx9crUJ87l+tRjdvtKATm71oeXsADe0M2Qi0NHC3gbZqVt1JoJWG6vsOWi9mAuiCjiV6QD+4UnWPELJc7lqrR8/Z7ETbW1E0tTNoI9B7yeAVTLhvtCTogONBm3lQgtNBEzvAmAi6dzn5tCTmWYOYRaCLWhBpAf3AXKD6/pWq971irRrhqEVdUMXXcBVvRSe2etDCRj8aXB+0DWhxsqADrgRtZC0+A62wBHQlKYPZHNCSPcXUgr5/tXINEP8bj1kqalA/tF5dkBetQxXf6ECbGxE0uTFgG9DTnUEGmhLQSvvEjYLew2wctGyTQDWgYYh9nxJktcDFmEl5cL0GPR+exXc3urNVfGOQgbYR6FEAbWbvNruClvp9tIAuhGwcdPtkRD/oexdr62CI/QG9mMV51Xo2D+nI3VDFr1nPVvGJ9cT+gFa5T5xG0GYAdwpopVl1HjQZc79+yHz0gL5/uWYDEH7PTMhS0QP8AajieEZ9dx0/i8fQVClBK+wTZ6D1IXcyaGGiK4MymPuNYdYD+s7Z8CfvWaxEL1+1HrNZyK9OhPcPtCjRzWEGWsU7fxJo/FaBgZbBrAf0LVMVn7thPIRwbpwIXbojE37sxfOVV166VFUSzOLAsN9xoHGsbOnkBtDijLcy0LKQzQAtznPHQ5dvngw9/sLZ8JP3LlVyi0msgsxjlorjQJvY0omBdi9oWcxmgyblxomKSy/IVfGXL1dZDlkqL1uuRrdPV6GLI2F0NB5CS902B22gpRMDzUBbBrqwglfgPHvrdOjxu+bCT94Hw/QH16zHTMp9MIK4LRNG1wDwXajg6xFtoDMC0DglAb3FQIv3QzPQ+w+6KM/LPYu/ZKGSw1YKzKTcNV8JI4owOpsOocOxEFrsllkpJgC9k65BV2/2oPmtATS4nXsnzUCXBLTcUcMM9D6BLk7w2Vugir9oNlvFX7ZsLWS5wGgCXRwOoWMDFWi5t6IAdKY9gG6GHwDiBTJ3rjWg87BGfWMzisZhp1keSKlAwyMA//uUYlbdrqBJlZxq0PP7BppUxSsu3TEDyOez0EqBmZR7FqvQzZNhtNNfgV66rG6N+ktXa9Dz1lvRcajiC1wVH8Z9m0sG2upZdSeALt4HzUDvK2hxbhgP/uL2TOixu+bDP7kHhupyVdwszC+Hz0WK1k0o98J7/FuW6tGp1Xa0utaHRmGNOgauBrlpoC06KMEpoOV+HQO9D6BJuXEyiO6YDaEXLVSahlgJs1bgGDMpdy9Vo+estKDDq3CUzHo/SsAadRJwy0CbdFACA20A9AwDLZubJ0Lo+VMhdPtMCMGsOsIr3KyErIRcCrNUnr9cj06vdqAVqOIjsEYdA8c4SwZ6i4EWNj2wDLSGtkNUg74JQItzy2QFN9H1wrlK9OKFcEkwkz63VtxcVmrQc9da0LGNHjS7EUeJzTQR+H6CHuFAh1wJWupRxBDoGQbaEOiiTO5V8bvnKvNV3ErMUpHDLDU/cNtqIzqz1olWYRPK6GayCPL+gdbWu83JoOUm3WRBz5gIWgYyXaAJuQF+7QsAOD+jXgrMcsC1zObfu1qLngsz6kc3etHsZhwlt4ZsBFoeuF7Qwwsx24GWAs6BNtBMXy/m9unYD3rmk8eoBH3dWEVBrofcNoOH6WGEF7+8dKXaUsh8iG2adLx/v22tEZ1d70RrG1E0tpWyEejiVXnaV4pJT97ZCXQ+CwPmglaBuWOm/2ORxUgVcS/09WNB6kCTgqv4HTN7M+qlwKwH+AOE3LMCVXytFR2DDqxz8F48uTVsG9Di7IHOrsoTAlJ6veZq0GqqMmRqou1p2ZZDGDRsm0Ti0AaaVMXx1+E2mHCDd+PcUNlqzErIH9AQropvdKG1TXgWF1Tx/QbNRwh6ZCmq6n25Ei6pobrtQauA3DvVh1aH69DpVODHukCrAe5m0Dh4cq0g02Hun3fMhhVn1M2ALFW5H9CRe1fq4Fm8DR3b6kNz2wmU3BmxDWi1C2DUnJjhONAqMA9OdqGrByvQycGAeaBJkYL3yTd60Ntu96P7doLuAi3KzQCcq+IZmFEXVXErIGsdiosj/ty3rzehs5tdaH27H43upPcPtMoFMGqOv3Eb6OnxFg4yH0tBiwG88kQAfecDh9CVLx/I50efPIC+/HA5ev/9XvRrF/zo5ox7QJNyKyDH2zhfBMBfahC2kY0rcpAlV72tQRXf4Kt4EiUPj+wP6C11oNUO1Z0Ium+qF62O1BZgLinol2wH0fc/egD9118cRE9//mABanG+Deg/8XoP+t3b/Oje7aCrQHOZ3Mstk9mh+p25lW1q14qbtbVUax91cc5O1NgStJahutNApwRD7H0DjfP377kK/f0fZvPNP7kKfe8jV6EfAPInPn1AFvjjnzyIvvT2cvS+l3vRq8/60U1T7gFNCl7ZditXxeGV2XKlJZDFmPUelHD9eNg2oLmlshtDkkfsugH09HgzEfK+gxbn6++9Cn3nz65C3/9Irop/obiKP/O3e/mn9x5Cf/4aL/rtm/3ons2gq0CTcvNUOL8+/eXL1kJWixz3b7thotI2oMdhiC13ZrbaWXyzQONZ9eGJTlNARyZ70RoMsXeTAWeAJuVbUMW/C1X8e39+AD32qULQ4vzw4wfRX7/1IHr/Ax5XghYHGkIg2E6KtO4XN/ughHu5/eJV6Fy6Eu3E9hd0Ecx9BD07046OJ+DvMNYujTmjDnR6shMdHwxymB0Nms/f/UE2+H//8wevQv/+4QPoPz96EP30b/ZAf/GRA+jdr/4ldP+xABWgiyt47p04vDLD+8VJVdxszKTgj985W4WuHa3keret9tEHenOigcMsCzqjDnQGZrF5yK4DTco/vB/++Z5f4jDjvOJ4gKtetIEmP4tnV7fxw/T9OigBd325Car42XS4oIqrAT3eUYGmJztQbD1d0G3VUtAKz95SkPGs+nYKuswO+OVBZ5RB989G0XpuiE0VaJy/ekcxaFJoA82HX+gDbZ24Kn43PIvfx7VT2p+DEnC3mTugiuMOrEcHoDljDxn0egTaPi3t9Vx/AbwXPwOr25ZhjfrIRjJ/1KvloEW/ju82I8S8MNPBQeZDBJ0hhIB5KNONdgcDRMwMtExoAy3RRx3dOZPdhPJyiWF5KQ5KwI8JN8IE2+lUCK1Ac8ZjAF3qZBR+cc6dy7Xo4moL2lrrQVNrca6KC4FbDZqfVd+cbCjATASdUQd6eqxFEjIDrTLX59ZmX08h6CLg47kqDgtfMPCH1qr37bAEOcxSuXG5Ee1C15eFdZhMWt+r4laAxrPqOzAZKMZcBDqjDDo2E0HL0B76SNzPQJsJWhzaQJPW4t8IXV/uxJNti9nXVftxUILe5o+4ip9faUWbqz1oElfx3FJQubXqakAvzHYQIYtBj050KIIemu7mIPOxFDQscNi8PRN+1a2Z0Mdvmqj4HyOgv+JA0HLIaQFd1IF1IsgtX30xPIvjybZXru3PQQl6d7Xdut6MTm12o5WtfjS8XbxxQwn0xni9LGbVoGdi3BBbiNly0EUND2bCA7dPh2+G/B6sS/66GtCnYFiyGG8C0AdcAZrPzfh10SR9oCX6qHNVHL+XfmC1yraYSXnxej26dr0d7WxF0PRWEsUFByWQQCthVgM6Nr03xDYL9G7C/6Xzw+F4mZHr1vXKIMDehp/Yvwzf1J/jb6wY9FaiBg13t7imQotBk0IbaFIVxwtf+L3iela3lbp5hDC35Kr4MlTxIajii7PtHFQzQA/DQhESZCOgT6UCbysz+zqZ9D4KgfeNPvSc4QB67lgQ3j9WoO1ENUp1NlEFWhY4BaCJfdRzVfzFuK2TzOo2Ox2UgP88141WqEKsBLorE0Mzue2O5oEOXjqT9t9QZsXFgxZnNRamHrQw/O9LG+iiYTpuzijYK46ruJ0OSsBbXDEarZhJoPun+9DGUE0eohmgTySDX9xN+WNlVl2SoKNZ0H//gavQV3NhoItDG2jSbjloSsk1hMAng75kwXrMUsE73vRAJoEenuri/rewshoFfWow8NYyqy8toEmhHbRVyJ3c5BE/ouCvAzdUx9tJl6oshYxXsV07GoSFLQFTQK8LqrIZoE8MBp44kwpcV1aKyyhoKeA0gxaGe1VGGWjiaShT2cUvd+GDEhaqTMOMt6dibBizWaClZqT1gD6ZDH7u5Gigt6xUl9mgSVEEfcLdoIkLXCgDTT4oIbz3LK4D8y1ToTxks0DLvS/WChpmsd9RVuqrFKBJwDHo97wuGxpBKwGnsa86t7oNH5SwmB2mS0F+qWCIbRZojFIOszbQfrQV9aGduK+OCtA4QtB37ZSji8N+AAevzCbwaq4wdaCLbu4JdlDCc8fwjHquiudemeGTUU4kA0TMekHzKM0AfWzABxtVPGixu5xe0Hdulxf9/ufTfnTdSAAfGs81AqARNDsooTDXjoYkIesBLUZpFPSRfh8HmQ8DrZALQ4Acqjhe7EAjaOoPSjARNAmlXtBH49khthDzPoL2OQL08URxzqT86CJUcTxUvw6eqWgDreWgBAZaHrNe0MehMq/mhtg2Au1D4vCgxyON6JpN2Nd6SwX6g9d60Wd//5BtQItzAv7c52Co/hzA/bzxEJWgi55DFUD+xg1+dOdSkArQckNmPaBxZSZBtinoSg40KduTdeiF5yrRW+4LoA+/xWMb0KScxlV8OFvFrx0JUgeaONnEbcSoQJ/5bU++3fIPPnwQffa3POhdd/u4dQFuA62EWSvonX6fLGbbgV6LSYMWZyLaiJ6zVY1++dYK9O5fhSr+yCHbgJaq4tcAbnyT4JuLNtAPnQ5AixtAnGcAACAASURBVGX5k1B+9jcH0dcfKUd/9iovetNz/egOiSruBNBqMKsFjSe/Vvs8aKmn3Hmgk+2NBVELHGdnqg7deTaM3nyPD334tw5Jgv6dew6gC6PekoEmVvFBPzo/FEDPAeR4K6nbQd+YCXKr+b76R9Bi+U+zp6H88OMH0E8+K38ayg/+H/RRz1XxB3NV3M6g1UJWC/po3MdB5iMFeSEX24MmRQ51oq0BRZpqUaK1Bp0Z9qJ7j5ej37nrIPrQrx9An/rdq9Cv3XxI1ey21aDFOSmo4vi5G28ndSNoUr7xx1ehf4Me6v/xkexBCVK4cV/1H3/mIPr/7ypHf/KgD73pWj+6a7HCNqC1YlYCvdPvLcAsBXrB6aDlgPOgB1qq0dVxLxce6Llhr2rMpQadz8BeTsPqn/PpbBXXUrGdBlocrop/EB93tFfF5U5D+fcPHUJ/+QYPeuQlXvSas4F9Aa0HsxToE/B9X+krL8JMAr3gRtBcOrIZaK9HvY01BaB3E8VxAmhxTiR86Cw34RbkNtO7FTRpFx0+0+zbf3oAfRcq+X994mAR6n/98FXoj15zFbpvu7Sg8VpsvZhJoK9O+IiQxaAXJEItaDXA7QaalPyz+DCu4hWuBS3OV96dPZkUH3f0pUeuym+6ednh0oHmd0qZBXo75pXFzINeYKD1xQmgxTkJP+G51W0wTMe7i/AqNzeCFuYvH/6lAtCmHpQgAZrHbAZovLECr8VWwoyzwEDrB300XhgngCblrGB127UjQepAGzooQQRaCNkM0HhjhRrIS93ZMNAmgibFCaCLqjieUYcqfi23ui27hJU20KoPShCAJmHWDRogqxliCzEz0CUAbTrwgdKG/7viNeq4emeb8gWpAy2JPAdaCrMe0NwQu8ejGTMDvQ+g87CFcBwAWpxTgz5uvziu3jdOVFAJmkM9UiGLWSvoqzUOsRloO4Ie0ADcJqBJOYs3oXCTbcGCKs5AK0PGK752YIi90qsfs21Bn4D90BB0IumlE7QcchuDFr/mO53ywcq2vYMSGGhyTuTWYmPMSqDnux0OWhjcaJ9a0Lkci2fjBNCknM+9MhNOttEM+uoBfx6yHGgMmQ8D7ULQpDgBtDhnclX8pkyAMtAwi93vKcJMAi3E7DLQlWgQ1mMz0OriBND5yj3i1XUaihNB47XYqwTIJNBizEZAc8tCO2wImhQG2hrk+wFa7UkoekBfXGpAh1ON6MxoLbp+srLkoPHk14oMZh40CbIR0ItOA60InIHWBdwOoJWQawF9cq4JTUc78pnrb0ObyWa0O1SPTg9Bb21Aes1IyBLQm5Fsny8l0HKY9YBedANocfDWSR50X24/NH8zHenPhkbQSsjtClrNSSgk0Ecz9WiqrwXNRNsLYBekr8lU0McT0OdLsBNKDvNyj3mgic0O3AQ6lavcUqBJmeoKoLWonyrQwugdwZQatBxyHjTuRrMzXVewP36ouwWN9bYA5FY0FWnj7o+p7mrTQB8h9PmSgszHDNCLDHRhVvu8KNIQRM3VIS4tNSHu/4+2B9FCbwAdhm8ULaBJcQJoPp9++16vODFoYQba6rjmF2aAvhqq8maU3EpXDrMZoBcZ6MLMdPlRa00FJJQHTUpXXQUabAmgyc4AWon4qQKtBJxm0LsJ+Va6cpiNgJ7vOqTYJJBK0BsRL6oLBbjUh4KoIQyVuqoCtQHyluoKSeC4iscag2i4LYjmevBPaB81oMXJru5zFuh4axb0ZFc1LHYJoOdNagedPUeqXBE0CbIR0BgzA60CNCn14QBqqAxyVbxNqorXhLl014fQYFsFmujwo+U+H2WgxXEG6NHOqvxS293cVlJuCWuuIQQZtB+2O+4tFJFDJYdZD2geMwOtE3QRcL6KQ/Vuq93DTEoLJNZcgUbaAmgeqvhOzEcRaGnkGPRDFzzo4XsOoT9/80H05ffZAzSxAyvsNNuF4NZO10PvtjPpYNFzcSlACyEz0CaCLgjAxqmvrEANMExvBeCtCsi7oIonm4NoqtOP1iI+ykAXRvh3feG2B73hlkPofa+G3tu/Zx/QxwY8iu+SrQZNwmxb0LDX1vGgSWmorNir4rVk3I1V+L8Jor6GABqFKr6Aq3g/PaBJn4v/u1+X8aJXnC9HD993CH3kzQfQl99LJ2gpzLYGjTfQC+MG0OLsVXE82RbkMEulszaIEs0BroqvwLM4TaClgPNV/E1QxR95lQd96uFDsqDf/tBBR4Ne7s3GFaBx1vqrXAVamJqQH9Vyvz6AGisD8KwdRE0ywHEVx+/FuWfxbj/Xf4oW0KTM9tZw39+VoQZ0y8kq9IYXBdEH3+SBZ/EDHOhfu8uLRiPyp6rYGTSPmYF2EGhSaiH4480AXL6Kh1AnvBfPPovjDfM+qkDP5ECTcusJdYccmgfaYypoIWbXgRZuuKABdDHwbBVvqsJVvCJXxUPE4HfmkYa9GXU9VdwNoNXGHNAe00CLIRsFzTXitzNoUtwOujgBQA7P4+FgftGLFPBsFQ+hREuuikd8rhpyGzmZ1DhoT0GMgpbCrAd0wckaTgMtBVwMGm+fPNrvDtCk4M+Jqzd+FpcDjmfcY40V3Bp1UhV3MmitwPWD9pgKWg6zVtBFR+U4HTQffOokzkBrQ34/NAaNI/6GuQG0OFwVr8wufsHBmKXei/c0wHvxlgo0jXeaRXyuAa2EnAc93F4l20e9ELTHNNDzXdmYBZp49pXbQMdb6xVB4/e+bgMtDsaN34vj9edKq9u4Kt6U3Wm2mHsv7hbQwuYX8bZa7t4QgiYlC1o+WkHzmM0ALXuYHQPtTtBS78Vx5eZ2mikg764PQhUPogw8i68TqribQe/EzAUtxGwUtOLplLSCruWGqXSBLgYuUcUJm1H4Kj7Wka3i+AQIBloetBiyUdBK1ZmBlggtoItSmZ1Nb8ztNMOR2y/eC6/M0ngraXcQbfX7GWgBaCnMekArPTcz0AqgZYG7GTQOaSspfmVWJbOVVFDF402wlbQTdidFAsQq7nbQXBPALvNAK81qM9A6QAvDQ6MFdHH4Kh4AwIVVnLTCDT+LD3ENIYLQeN7vatD5rp4mgVZ658xAmwhaHHpAkxtC1HKr27JDdblNKPjjcXgWH28PoKVeaH8bcwfogja9BkErrQazHWhY7PEoXvDhJtBKyN0Muq7o65JdvloPVby1JrvCTQ45ruI4q70+x4Em9t02ABp/3LGgxTFy+qQdQRfiDlAEmrBGPeznqngzruLV4p1lFaimwl90P9gdtGQjfZ2g+Y8z0A4BTQotoKW+Jg2QyoAPQMv3JMvYDLTsyRgaQYs/zkA7GLQycPeCxqmHyuwk0DxCs0CTPu4q0In2hqLQBFqcWgaaC94+afRkUqOghRDNAC31cT2g8ydqOAG0GuBuBl38Z6AXtJGTSY2AFg+TjYBWilbQBeddORE0MUWgqwo+t5tAq0FOE2jVJ5PmQI90qActNYGlF/RSj7mgi06idA3oXOJt9ainsboItDBH4u4DXbS6jWLQkieTAui+3H5occdZEmi510t6QOcPeTcBtOQ50Qy0W0GTQi9oHHx/SIEW5ljco7j4QwtocVU1Cnqhm4FmoNUCZ6ChSpsHmvTMawT0QjcDTQQtvpHpBE0IA20aaKkZaT2g+S2ZDLRK0KTQCLroz81Aawat9K5YK2hhswQG2gBoEnDaQBP/Lgy0bHU2E7S4+wkDbSJoUtWmETQJOAOtPNTWAlqq0SADbTFo9dsr3QuaPyBAzw86N4BWmtXWClquBbAtQR/p9zwKQXzcBFoKOW2gVf+gy4GuBtB8H3UngZZ736wHNP6cjgfNZ7HPnaCNYHMLaMkfdCLQpNgVtNICEi2ghRWfgXYYaC0A3Qya+3OqAI0z22cf0HgVmdLyTi2gxc/iRkDvxG0EeqE3jAZhiR4ObaClQDLQ9gLNr/E2A7TUTLle0It2Bk0KTaBJMKkGLdoPvR+ghbuvjIKWe4+tB/SiE0GrAc6DjrdWuw60luG420GrPZXUDNCkvdFGQCsdJq8FtHgRiqNBk4JB4y1yGDT/eYVbJ90EWg45baDVnEzKg8b7ofEppGpAS3Uu0QNaCbJW0Is0gE4ogM6fbeVS0EVrsikGLW5+gUHzDQ7ERwzzEYKW6ymmFbRazGpBLzLQlIImHudDJ+gBOE5WCTTO4X7lJoFaQGvBLAd6pdcLrY798Dm9gNfDQAtB6zn9wjWgZYAz0OaB1gpZDvQaQN6Khguy0VcBwAPwcR/8fh4GWs8JGK4EbcJGCwa6ELRezCTQ63BOmBgzKZvRENqOhv9svS/8oo1oaGa9u+wQ9aCVgNMAWlcjfQZa8f2yVtB4iL0ZqVCFWTqhL2xEKt+4EQmf3uyp6KQetFk3rtNBKwFnoI1DFoJe64MhdiRsEHNuaB4pyPc3IqH3bUTDd2/GwpkbhsoOjHVXBhloykGLQztoszDjrPcFTYFMwEzMYlfoU4a3TzLQDLRbQJsFebXPC5hDJcO81hd6cqItgEabA6+1ZD80A00vaPy1Fd4LTgBtalWO+OF5OSwZ06tyT+jSSIsfDTX7rQO9GnUvaNLpFgw0HDkLX9PKYDFocewG2kzMm5GgLGYtwNVgznRWcJD5MNAmgVYDnIHOge6zE2hzh9haMUtFCfJqbogtxGwpaO70yY7GgtAEmnxGFQNtH9BmTnz5SwaZG2J3h54cbi7GXHLQWoG7DbTuiu1C0EZPJjUG2sQhdjRYUsyZjiARsi1AKyHnQQ8AaP6sIjeBVj0spwS0lpNJ9YM2B/IaDLG3YyH4PSq5WI15rS98abwtIIvZlqCTgr3R+dMnBaCvFmU76i7QROCUgpY7mRSDxnvlRzoqC/fHS4I2cxY7kIcsFfOH2H5FzPYH3cZAE4+XpRl0/oc9GbQ4WdBmYfZws9hKmNUiN2OIzUC7ALTVwN0EGp8+acUQ22i2wYfCLDZSM8R2JWjhhgsaQZuNnIEuzEZfwFTIcsGYF7qgKrf4NWN2JWhSaARtBDgDnUufh5vFLhVmnOn2oC7IVIGWAk4TaC3IGejcEBsWRx3prxLEOsjrkRAaaw2gVKOPgdbbgkgvNreAlgJOO2i8FrsQslyMY17sruAg82GgTQCtBZ9bQRv9czoftAeeYSs0YJYHrgYznsUWYjYCGr/agipvDPRuwvuosK2uW0DL3egMtMQ7cweDXuvzoZ1Y2CDmbDa5FkJ7IQ6xYRZ7DCa+xJj1gh62ArQwK1H3gd5bk23sB4KbQYcDXlQd9CLSHnm7gtY2xNaGmZSFnhARsl7Qwwy0OaDNHMa7AXQtNDaQA80Hb5+0C2j8/LrcU4HWe3HltB7zNGGIrRf0MCGWgV6CWTt8wgFtoM2aeGOgrQc933UIzXUF0ExnMJ85eAe80FUBrXYroQ9YpWmQV3sruCF2uslnCujh/QJNCk2gzXhd5jbQ3PnQRk8mNQgaYyaBFme2MwscV3HouFlUxdVgnodRAIbMxyjoYbuBVgLudtBaF7i4GbSeU0mNguYxqwFNRJ6r4su9IdzLSxbzVHugALMR0PzHbQ9aHP7sIgw60lyLkq018M3xceFvCjeBVkJOE2jVJ5PmQVepBi2EbAQ0H/zKCQc/F2PkS91Bbg32Rl92LTY/xDYDtPDjzgQNiTXXSYLmsxHxuBJ0wQEBlIMmAY/n9kNj0PzoTRgxaBJms0AXpTNAhKwXtPjjDLQLQJMb5NMJmjtquLVWFjSf7ZhHErNloDvMAS31cQbapaCtAs5A7z9ouY9TAJrUuoc+0KRNFgy080ArhVLQysBpAG1WC2IGmoG2GWjSgej0gTbr0AAGmoG2IWgxHvpAmxoGet9BQ/N9Blo+9IEWf50YaGeAHm0JGAdN2g/tLtDFwGkDTYocaPxn5kEx0KUBjTFbBhpnJepW0H4GWgo4gOb3Q0sBY6DNBc1DZqAZaNNPyRR2LJFDNtNjH9Dz3QEOYSlAG4UsBi3GbClofPokA81A2xk0tyQ0B5oUM0GbhZkHTcLMQJcYdOHrInpBc+dDGzyZ1Ajogp1XMqCVgKsFXSrMjgGdANDHB7yuAk1+J0wvaK3A9YIu2kqpAbT6BEyHrDTUtjVoPhzopj3QWdSFcRNoKeA0glZCzoMe7dzbPqkEmtjowCLQVmF2NGhcpZVAH4l7XQt6D5jg81AMuvBk0roi0OLwoOV6itkdtNwrKgbaDaDFYaBlGxwcH3AuaLkFJO4Gzd/ENIKWQc5AOxe03PJOekCTQiNow78fA71foJWaADLQMsAZaAbaTqDVdPVkoGVx61vwwUAz0GaDVtuml4FWAVrrii73g+Y/BwNtNWitfbeVQI8ZB+17NLuKyz2glZDTA1ocBtpM0Hoa6UuBHoF/j2Mi6MKswtlWbgJtRpwPWh75Huji+4GBVn86hlbQPGYGmoE29ferD0uDFiZDMegRA+dWkUALMVsKGp8PzUAz0HYHvQD7ofGxNnysBM2jMwO0GHJJQCfbG4tCM+gaBprLZHe18ZNJDYJe6slGDJoUM0AL0RkFPSKTkoPWAtyNoPV02HQraK2nkpoFmsesFrR24AEiZDNAS31O24CWQ86DHmipzh9OB00JXQVaDXJaQGs6mVQHaCFkI6D5zHbuhQRaCp0e0FLV3hGg+W/eQHvuOFkRaGEO97sPtFldRt0AumjUJgCN98qPdakDTcJsJujCBGXRaQUtN3xnoJ0IWuef3ZWg+eYXLTWqQUthdgJouck1BtpNoFX8XRho54KWe4ftftAa9gi7FrSp+6EZ6P0ErbQohT7QaoG7HLR4DToDbX/QKRW9yBhoKeSUgSaFgbYHaA4yHwbaeJ9sWkGTgDPQpQVdgJmB9lrW+J5G0Ea+Bgy0dtBFmA2Axh8zfJzsCdgPDUF83ATabOBOBK3l65AHDWdc8X3UGWgyaCJkA6D5j5kOms9qLOw60EaRuwW01NeAAx3YAy0OA53DJ4dZB2jhxxjoElUvN4Pmw+2HlgHNJ9NrH9B4+2RpQQdMA036mIWgK9EgfANwaAIth5yBthdofj/0QleIELNBB/IxA7TUx0oCWhzaQAsPi2egsx1L9hu0sMEBGbQycPWgA6aClsu+gFZELgKNt08y0Ay0GaBJHUvUgS6OOtABOkELw2+bw6D7cvuh89sl+/fCQDPQePvk8YQ60FItiPSCzuAjZQUpBB2QDJWgU7mqLQcaZyNCAWgdB9W5FXT+ZFIMumkPtDhi0HI9xcwCzWemM8BAM9A69kNTDJrbDy0Dms8xFU0CGWi7gda5XNHxoBWQM9AMtHNB69hN5UrQ+/h3ZKAZaGtBKwCnAXQpkTPQBkGbcKY0XaAJwGkEbRVwBtoA6EYG2hTQpa3a9gRt1teBgdYJutG8TLRVGAN9atDnKtDWIncOaD1fAwZaI+hGc4M/tymgIUgcN4E2D7hzQav5OuRBwz/5lX04DDQBtMmQ+VgGeq2/ioF2Oeii/dCC42SFoMWhGbSaJoB6MTPQDPS+gJ6xEeiFniCag+WaOFaDVtvVUy9my0GLd1Ex0Ay0fSq0h4sQNClmgdbSplcP5H0BrRY4A+1+0EZOJTUO2qMatBxwNaD19N12LGgp5GLQeD/0UcB7tJ+BditorSeT6gftMQRamPzhdBKg9TbSdxVoHH6L3EBrQ77BAQ9a/A3b6Weg3QpaDjgPeri9Ch2Fz8lHGrSHGFNAi4JBGzkZw7Wg4631DDQDTWx+EW+r5e4NMWhxsqA9pQXdwUAz0Ay0JaB3Ygy040AXHOPCQDPQDLR7QBed00Qz6BIfzMdAM9CWg5ZFThPoEpy+yUAz0PsCmo/eI25cA9pk4Aw0A20L0NpPwHApaFHrIgaaQtCweutRfhWXm0DLAacFtNYfdAz0/oE2bT+0ELQwRk6ftCPowps6wIVG0HLAhfuhxfcDA20daFMbHNAMWhwaQRfsh66QBi1MhmLQZu+yMr1jiRzoRHsDVaCVkTPQdgK9nNsPLQZpFWgzt01a1oJICbQ4tIEWppaB5oL3Qxs9mdQoaIxZCrRa4GpBm91qyNKeYlpBq0HuZtDkPwe9oPWeTGoENI9ZLWgp5GpAW9E3zPagiyIA3dNYDaCLTxh0E2gl4DSBVn0yaQ403j6pFrQQslHQcuFBW9VqyHmgc4m3SYPONzyIuw900cq2cIBq0MSTSQF0X24/tLjjLAk0CbOVoK3sG8ZAuwK0OPSC5o6VhftDCrQwx+LSmO0OWrJrqNtBt1bRCFoFcgYaqrQzQcu2AXYzaD47/T402w3PLa0B1FWnDpD7QIvCQDsStBxmakCLg7+ZK31+NNYeQLFGP2qtpg808c/OQNsW9EhLIBsGWl12Ytkqnm71o+46jIU+0GqAM9ClB53HzEDrz4kEruJwYl+7H0Ub/Ki5ij7Qph4ny0DrAl2A2SBoQ6dPJurqfHBW0WWngiZlG6r4TLcPDbb4UWcdnaD1Ppow0NpAF0E2CHqiPfiGMqPXQL3n0eEmL5pu96DFHg/ainiedTJoUhVf7vWh0TYfiuAqXkkfaLUTinU50NUAml/Zx0BrxKwDdLrJ/8Op9oqTZWZcGDQECZNo8KCRdneA5lELswVVPNPlR0lYDdRZSydoEnASaHEYaAXMGkGPt/o/mWnzNpSZdZFA4yRb3AtanF04InVJUMVbqukDzf05VYDGme2zE+ggmpVZl20maH59t1mgx9sCrysz+5ICnYAbO9EUQsnWaliDWwdrsxtdC5oU/Cw+2eFDA01+1FHDQNsRNF4SyoMmxUzQwt1XRkHDEPs/JlsrjpdZcUmBJiJvCnCVOwmHzyUAq5tB4xyL7wWvK16AybbhXBVvqqQYtGg/dKlBC3deyYHWC1wMWrwv2ghoGGJ/PNPtrymz6tICWphUA/7LBlGqOQyru+Andnu9JOhUWxVa7/U+uysxo+4E0KSsR3xoCqp4Ar7JHbX0gtZzMqle0OKtlFpAi7PQHZIFLdW1RC/osbbAa8usvgyBJqUJkEMVH4TdNPhAskRTuODjo81wQ3R60Fqv9wqcPvmsk0GLcyTugxsMboRWH+qr36viNIKWAi4GjfdD8yeRKoEmNTowClocNT3FtIIebfF/f6I9dKSsFJfpoAviL/p3yXpvQdLwk3CyDSalur1oM+J9Ft6LX3Eq6Dzsfk8+q31eeL+YfRZvr6EXdPHJpHX5BgdHCMcM88AxaLmeYmaDzqbCNNATrf6PTrdWhMtKdVkL2qcImpQRrop7s1U8bryK7ydocbZjXjTXBT/IYOFLbz1e3cZAS4HGOdzvXNCjrcE3lZX6siNocVKNXq6KzwOEjT54Fk9oq+J2Ak3KikQVZ6CdCXoY/pt4nQfFa311DLREEqIMQxWf6YBVYN3eK1crVHG7g+aT79IBW0nn4BFkqDVbxRsrAwy0Q0DjybRIjQf1Vpcz0FpAizMIVXyiFfo0QxVfhyp+XFDFnQaaFO5ZHGbU47n34gy0/UAnGrwcZD4MtAHQpOBn8UwHN0y/DCiedTJocbZxFcfP4lDFI6IqzkCXGDT8u1itpwAzA20B6Hz1bshmCDahZGATynIPgIhmZ9SdCloYfiSyCavbpjuz78XxszgDbT3owSZ4RSmCvK+g4UZ/FN/sNIAmZbwVJts6s1X8mKiKOw100XlU8HdYgh9eI23+gvfiDLQ5oAdEQ2xbgRaHFtDi5Ks4TEptQRUHMFecCpqUzShU8S5cxQNFVRyDbgjD4pie4l/HQAtB+1F/nUcWs+1AKyF3K2hSxlrg3XEnnmzzXIaDAZ51Mmhx8J93AQAPQxVvqfJx/1/p1+DNGW4GPS8DGt8PkZpyyWG2o0CLQwtouSqOn8Whal1xKmg9sRPo5Z5yaMyB1yj4ASmkK2gcdBcZNL6XMGQ+rgOtB7kbQBOfxVuyz+JrUMW3oeuL20EbPZnUOOhyySzhY2a78VsAPyRoCuj+2vICzLKgq7JxBWgl4G4FLUx2jTq0dYLVbfyM+k7Uc8VtoI2cTGoMdLmmFFTxrkAeuRrQ+PsphiwLusrloKVueLeDJoWv4pu4ikeLq7jTQWs5mVQ/6HJTsgT98zIdviuwEwrmR4JE0PE6acx9CpipAq0HuBtAF+0045ozQiviXBWHm/eK20BLnUyKQeO98iMdlYVHI0mCLjczV4abs+h6csHLNfFKL7wOe6otiKI12X+vCnQVOdSCVoPCjaDF4Z/F57I7zZ7FM+quA803v5AAXXTs8IC5mBe6yp/FGyd4dD0KUQRdxUDrCi2gxcGbUKYF+8WPxIuruJtBH4ubB3qq7dBlMTpDoKsY6H1B7mTQpEy0Cqu451kGWnFS7MpIMxmdHtCRXBjofQLuNtBFbxKaPLBfHO8088ASVg9evnqFgc5mHg+xa6XRaQUdYaD3H7nbQZOW5o62eGC/OLRA6vHAJhRzq7hTQE+0lV9WQqcFdISBtkdSgtACumjtPVTxKb6KR4xVcbuDxkPs4SaMzoPMAB2RCANtA9Ck0ACalAnoTjoH+8VXe7yXr9ZQxe0MeqYDD7E9HGYzQEecBnqoMRAZavBeDyub3ga9u75KI2izgTsFtHgV3wi0z5mG3mZ4Rj33LO4o0BOt5Zd5yGaAlqvOtgUtviaayzzpFt9qqtH/Cri5PwI3zH/RBpqPXmxOBU3KJFTx+Y7sjPrxuOeyHUHjIfZQYzkSY9YLWu652XGgSVeq3h9LN3ifB3273j7Y4PsajaC14HMTaFIVH+2wD2jxENsoaLlZbdeALj4ovsw3UO9dh6VyDw3UeT8KN9V/0wZaDqSbQXNptQfo8dbyK91VhyQxawUt985ZK+j+Gs97ypx8Jev9/ckG743J+vKH4VXR12gEnU9DLi4FnYQzzZLNcNwRwE6qOLTQbNB4iJ1qPIQwZjNAy60G0wH6mVjtoReWue2K1ZT54/XeTajir4Iq/nG48f6HOtCkuAF00d/Xj5JNFQC8ClKXmNmqAQAABQJJREFU3YBhEeiZ9vJnI9V7mI2ClsOsA/TXY3WesTJarkSdPz5U770JZtPfAc/iX6cStAxwx4ImBar4YK6Kk44e7m/Jgh5uD8MadekZdSHosZbsEFscvaCVMGsBDW18Hymj/Zqqrg4km7xbsI3wValGz1/AzfkYdaAFcRVoQhVPNIXgbPFqropj0AONFfnludx+cTyjznV94VosX+ZB4yH2YEMxZL2g1UBWDbq6/GloGPiCMnaRr3SzLzHU6L051eB5J9w8/8BAuwS0aH39AHwepU01cB9wxx3115VLYtYKWgtmJdCwh/qr8QbvMFOrZeFLZ7gCFr1sQwX/lVS95xNwAz/OQDsftNrgP6ccZi2gtWKWA91f63kn02nWe/EmXzJd73/+YIPnXXCDfYN20HpR0wJaD2RJ0DWHfgYNEm5lCq1cj94eCsFE206y0fOawXrPJwHjj2gD7dbDEoyCNoJZDDpW4/kKHH0zyMTtwzXc6E0l6/y3QhX//XSD75s0glYC7nbQvQYxC0FHa73vYKpsdE00ByuHWwKH042e18JN+Sl4Ln+CNtBOPCxBD2hhJ07DoGvKfxKv9d7EBDlhwq3Bm4ZNKLfBId2PQL5FI2g9wO0MWtxa11h19nwJr51gUhx6jTYFqtLNgaNQxX8Vbty/TNZ5f0wbaLsdlqAFNKnxvV7M0Mb3bUyEG2fU4T3jUIPvdkD+7mSd759oBG3WbjKrQMudL6XjmflSrNZ7A7vzaRmmNwaq082eYxBcxT+drPNcog10KQ9LUAKtdGictudlzxfjDQej7C6n/Bpp8Y7ATPoLoIq/h6viFIJWA9xs0GpOgVQ9xK4tfyu7k9lVJrEJpTbR4Ll6oMHzumS97zPJes+TtIEmATcLtOpTINVhfiJa472O3bXsKtO2X9wzmmzw3QH//ENY/PLPtIHWe1CCGLTqUyBVgI7Wej4XrTnUw+5OdpUZ3y/uqx9s8u9CJX89VK+/Aug/GaQQtRJwIWhNx7oqgI7Vlr+F3YXssnbCrdkzlqr3vRBWt/0R5Nu0A+dXtykNm7WAhtdbj/fX+C6yu41dpQde7W1INvpPAu43wM392cFGz0/pq9rmgY7Ulv91oq68g91Z7LLNlW7yjA/W++6Cm/29AP07DLQ60NEaz5vZ3cMu21+pFm8jLF89lYYqDjvO/gb2jf+Mgd5LpNbz3/C8fI7dKexy7DXS6JlMN/ruTjV53w9V/F8pBv2ZeKOnhd0R7HLVlWz2NMHmk9PQ1umNUMU/B3nK7aChEcEb2XeeXWX07Bf3TA3U+14Er81wFf83t4Duq/b8MFrtOcW+w+yi+sJD04FGzxl4TfQbgOjzsNDlaaeB7qk+9KkovBlg3012sYtwJRrKMwN1vpfAEtYPQBX/dzuDjtQe+nX2HWMXu8q07DQrbx2s9Z2FTSi/CdtKvwCHF/58v0FDR5H/hF5fu+y7wy52lZnx2sw/A6eg3AMTbX8Cr8y+W0rQsFDkE3gjDPsusItdljWEKG+DfeLnuSre5P0iQH/GCtBw9Myvsq82u9i1H8ib/bNwvvi9uIrDs/j3DIGuKf8BnAd9lH1V2cUum1yD9eXtsAnlQqre+1uA9m/hn79QAxqaEHwsAn3f2FeQXeyy9/V/kk3+eaji90EV/xBMuH1fDDpad+jV7MvELnY59BqpO9QJm1Auwl7xD8Ua/KxpH7vYxS7nXv8L41KhtQ+H9vYAAAAASUVORK5CYII=",
          front: null
        },
        basket: {
          className: "Basket",
          back: dx,
          front: Yx
        }
      },
      nx = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      ox = (0, Px.forwardRef)((function(xx, px) {
        let {
          bag: gx,
          contents: Zx,
          pile: Px,
          capacity: Ux,
          full: bx,
          children: Fx
        } = xx;
        const fx = hx[gx];
        return (0, qx.jsxs)("div", {
          ref: px,
          className: Nx()("GreenvilleBackpackBag", fx.className, {
            Full: bx
          }),
          children: [Fx, (0, qx.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: fx.back,
            alt: "",
            draggable: !1
          }), "rucksack" === gx && (0, qx.jsx)(Tx, {
            contents: Zx,
            capacity: Ux
          }), "basket" === gx && (0, qx.jsx)(Cx, {
            pile: Px
          }), null !== fx.front && (0, qx.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: fx.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function Lx() {
      for (const {
          back: xx,
          front: px
        }
        of Object.values(hx))
        for (const gx of null === px ? [xx] : [xx, px]) {
          const xx = new Image;
          xx.src = gx, xx.decode().catch((xx => {
            console.error("[greenville] bag art failed to load", gx, xx)
          }))
        }
    }

    function Tx(xx) {
      let {
        contents: px,
        capacity: gx
      } = xx;
      const Zx = [...px].sort(((xx, px) => {
        let [gx] = xx, [Zx] = px;
        return gx.localeCompare(Zx)
      }));
      let Px = 0;
      return (0, qx.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: Zx.map((xx => {
          let [px, Zx] = xx;
          const Ux = Math.min(1 - Px, Zx / gx),
            bx = (0, qx.jsx)(Hx, {
              item: px,
              below: Px,
              share: Ux
            }, px);
          return Px += Ux, bx
        }))
      })
    }

    function Cx(xx) {
      let {
        pile: px
      } = xx;
      return (0, qx.jsx)(qx.Fragment, {
        children: px.map(((xx, px) => {
          const [gx, Zx, Px] = nx[px];
          return (0, qx.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${gx}%`,
              top: `${Zx}%`,
              rotate: `${Px}deg`
            },
            children: (0, qx.jsx)(Ix.d, {
              itemName: xx,
              amount: 0
            })
          }, px)
        }))
      })
    }
    const Hx = (0, Px.memo)((function(xx) {
      let {
        item: px,
        below: gx,
        share: Zx
      } = xx;
      return (0, qx.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${gx})`,
          height: `calc(var(--rise) * ${Zx} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((xx, gx) => (0, qx.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, qx.jsx)(Ix.d, {
            itemName: px,
            amount: 0
          })
        }, gx)))
      })
    }));
    var Bx = gx(92),
      ex = gx(24),
      Xx = gx(2363),
      yx = gx(1429);
    const Dx = [{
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

    function Jx(xx, px) {
      const gx = xx.getBoundingClientRect(),
        Zx = px.left + px.width / 2 - (gx.left + gx.width / 2);
      return xx.animate([{
        transform: `translate(${Zx}px, ${px.bottom-gx.bottom}px) scale(${px.width/gx.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Qx(xx) {
      let {
        view: px,
        bursting: gx,
        leaving: Zx,
        bagRef: Ux,
        cornerBag: bx,
        leftFrom: Fx
      } = xx;
      const {
        t: fx
      } = (0, yx.D)(), {
        isTouchScreen: zx
      } = (0, ex.p)(["isTouchScreen"]), sx = (0, Px.useRef)(null), ax = (0, Px.useRef)(gx).current;
      return (0, Px.useLayoutEffect)((() => {
        const xx = sx.current,
          px = ax || (0, kx.e)() ? null : Jx(xx, bx.current.getBoundingClientRect());
        return () => {
          Fx.current = xx.getBoundingClientRect(), null === px || void 0 === px || px.cancel()
        }
      }), [ax, bx, Fx]), (0, Px.useLayoutEffect)((() => {
        if (!gx || (0, kx.e)()) return;
        const xx = Ux.current.animate(Dx, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          xx.cancel()
        }
      }), [gx, Ux]), (0, Bx.createPortal)((0, qx.jsxs)("div", {
        className: Nx()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === px.bag,
          Bursting: gx,
          Leaving: Zx
        }),
        role: "status",
        children: [(0, qx.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: fx("basket" === px.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, qx.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, qx.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, qx.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, qx.jsx)("div", {
            ref: sx,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, qx.jsx)(ox, {
              ref: Ux,
              bag: px.bag,
              contents: px.contents,
              pile: px.pile,
              capacity: px.capacity,
              full: !gx
            })
          })]
        }), (0, qx.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === px.bag && fx("greenvilleGame:basketReturnClerk"), "rucksack" === px.bag && zx && fx("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === px.bag && !zx && (0, qx.jsxs)(qx.Fragment, {
            children: [(0, qx.jsx)(Xx.c, {
              noaAction: "SpecialAction2"
            }), fx("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var Kx = gx(2406),
      Wx = gx(43310);
    const tx = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let Ox = 1;

    function Vx(xx) {
      let {
        x: px,
        y: gx
      } = xx;
      return {
        x: Math.min(Math.max(px, 32), window.innerWidth - 32),
        y: Math.min(Math.max(gx, 32), window.innerHeight - 32)
      }
    }

    function Mx(xx) {
      let {
        unload: px,
        from: gx
      } = xx;
      const Zx = (0, cx.c)(),
        [Ux, bx] = (0, Px.useState)([]),
        [Fx, fx] = (0, Px.useState)([]),
        zx = (0, Px.useRef)(null),
        sx = (0, Px.useRef)(null === px || void 0 === px ? void 0 : px.token);
      (0, Px.useLayoutEffect)((() => {
        if (null !== px && px.token !== sx.current && (sx.current = px.token, !Zx && !(0, kx.e)())) {
          const xx = function(xx, px) {
            const gx = Math.max(1, Math.min(4, Math.floor(14 / xx.items.length))),
              Zx = [];
            for (const [Ux, bx] of xx.items) {
              const xx = Math.min(bx, gx);
              for (let px = 0; px < xx; px++) Zx.push({
                item: Ux,
                gain: px === xx - 1 ? bx : null
              })
            }
            const Px = {
              x: px.left + px.width / 2,
              y: px.top + .55 * px.height
            };
            return Zx.map(((xx, gx) => {
              let {
                item: Ux,
                gain: bx
              } = xx;
              const Fx = (240 * (gx + .5) / Zx.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                fx = px.height * (.6 + .35 * Math.random());
              return {
                id: Ox++,
                item: Ux,
                order: gx,
                from: Px,
                burstTo: Vx({
                  x: Px.x + Math.cos(Fx) * fx,
                  y: Px.y + Math.sin(Fx) * fx
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: bx
              }
            }))
          }(px, gx.current.getBoundingClientRect());
          bx((px => [...px, ...xx]))
        }
      }), [px]), (0, Px.useEffect)((() => () => {
        var xx;
        null === (xx = zx.current) || void 0 === xx || xx.cancel()
      }), []);
      const ax = (0, Px.useCallback)(((xx, px) => {
          var gx;
          null !== px && void 0 !== px && px.slot && (null === (gx = zx.current) || void 0 === gx || gx.cancel(), zx.current = px.element.animate(tx, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== px && null !== xx.gain) {
            const gx = px.element.getBoundingClientRect(),
              Zx = {
                id: xx.id,
                item: xx.item,
                count: xx.gain,
                at: {
                  x: gx.left + gx.width / 2,
                  y: gx.top
                }
              };
            fx((xx => [...xx, Zx]))
          }
          bx((px => px.filter((px => px.id !== xx.id))))
        }), []),
        wx = (0, Px.useCallback)((xx => {
          fx((px => px.filter((px => px.id !== xx))))
        }), []);
      return (0, Bx.createPortal)((0, qx.jsxs)(qx.Fragment, {
        children: [Ux.map((xx => (0, qx.jsx)(Sx, {
          flight: xx,
          onLanded: ax
        }, xx.id))), Fx.map((xx => (0, qx.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: xx.at.x,
            top: xx.at.y
          },
          onAnimationEnd: () => {
            wx(xx.id)
          },
          children: ["+", xx.count, (0, qx.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, qx.jsx)(Ix.d, {
              itemName: xx.item,
              amount: 0
            })
          })]
        }, xx.id)))]
      }), document.body)
    }

    function Gx(xx, px, gx) {
      let {
        x: Zx,
        y: Px
      } = xx;
      return `translate(${Zx}px, ${Px}px) scale(${px}) rotate(${gx}deg)`
    }

    function Sx(xx) {
      let {
        flight: px,
        onLanded: gx
      } = xx;
      const Zx = (0, Px.useRef)(null);
      return (0, Px.useEffect)((() => {
        const {
          from: xx,
          burstTo: Px,
          spinDeg: Ux,
          order: bx
        } = px, Fx = Zx.current, fx = Fx.animate([{
          transform: Gx(xx, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: Gx(Px, 1.3, Ux),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * bx,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let zx = null;
        return fx.onfinish = () => {
          const xx = function(xx) {
            const px = Kx.gameBridge.latest("hotbar").items.findIndex((px => (null === px || void 0 === px ? void 0 : px.name) === xx)),
              gx = -1 === px ? null : (0, Wx.c)(px);
            if (null !== gx) return {
              element: gx,
              slot: !0
            };
            const Zx = document.querySelector(".HotBar");
            return null === Zx ? null : {
              element: Zx,
              slot: !1
            }
          }(px.item);
          if (null === xx) return void gx(px, null);
          const Zx = xx.element.getBoundingClientRect();
          zx = Fx.animate([{
            transform: Gx(Px, 1.3, Ux),
            easing: "ease-out"
          }, {
            transform: Gx({
              x: Px.x,
              y: Px.y - 24
            }, 1.4, 1.1 * Ux),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: Gx({
              x: Zx.left + Zx.width / 2,
              y: Zx.top + Zx.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * bx,
            fill: "both"
          }), zx.onfinish = () => {
            gx(px, xx)
          }
        }, () => {
          fx.onfinish = null, fx.cancel(), null !== zx && (zx.onfinish = null, zx.cancel())
        }
      }), [px, gx]), (0, qx.jsx)("div", {
        ref: Zx,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, qx.jsx)(Ix.d, {
          itemName: px.item,
          amount: 0
        })
      })
    }
    const ux = 1800,
      ix = [{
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
      rx = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let mx = 1;

    function Ex(xx) {
      let {
        controller: px
      } = xx;
      (0, vx.h)(sx, null), (0, Px.useEffect)(Lx, []);
      const gx = px.getView();
      return null === gx ? null : (0, qx.jsx)(lx.g, {
        placement: "bottomLeft",
        children: (0, qx.jsx)(jx, {
          view: gx
        })
      })
    }

    function jx(xx) {
      let {
        view: px
      } = xx;
      const gx = (0, cx.c)(),
        [Zx, Ux] = (0, Px.useState)([]),
        bx = (0, Px.useRef)(null),
        Fx = (0, Px.useRef)(null),
        fx = (0, Px.useRef)(null),
        zx = (0, Px.useRef)(null),
        sx = (0, Px.useRef)([]),
        ax = (0, Px.useRef)({
          arrival: px.arrival,
          showToken: px.showToken
        }),
        {
          arrival: wx,
          showToken: lx,
          unload: vx
        } = px,
        dx = null !== vx && vx.bursting;
      (0, Px.useLayoutEffect)((() => {
        var xx;
        if (lx !== ax.current.showToken) Ux([]);
        else if (null !== wx && wx.token !== (null === (xx = ax.current.arrival) || void 0 === xx ? void 0 : xx.token) && !(0, kx.e)()) {
          const xx = {
            id: mx++,
            item: wx.item,
            fromShards: wx.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Ux((px => px.length < 6 ? [...px, xx] : px))
        }
        ax.current = {
          arrival: wx,
          showToken: lx
        }
      }), [wx, lx]), (0, Px.useEffect)((() => () => {
        for (const xx of sx.current) xx.cancel()
      }), []);
      const Yx = (0, Px.useCallback)((() => {
          for (const xx of sx.current) xx.cancel();
          sx.current = [bx.current.animate(ix, {
            duration: 300,
            easing: "ease-out"
          }), zx.current.animate(rx, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        hx = (0, Px.useCallback)((xx => {
          Ux((px => px.filter((px => px.id !== xx)))), Yx()
        }), [Yx]),
        nx = px.total - Zx.length,
        Lx = nx >= px.capacity,
        Tx = function(xx) {
          const [px, gx] = (0, Px.useState)(null);
          return (0, Px.useLayoutEffect)((() => {
            if (!xx) return void gx(null);
            gx("shown");
            const px = window.setTimeout((() => {
                gx("leaving")
              }), ux),
              Zx = window.setTimeout((() => {
                gx(null)
              }), 2050);
            return () => {
              window.clearTimeout(px), window.clearTimeout(Zx)
            }
          }), [xx]), px
        }("basket" === px.bag && Lx),
        Cx = !gx && ("basket" === px.bag ? null !== Tx : Lx || dx);
      (0, Px.useLayoutEffect)((() => {
        const xx = fx.current;
        if (Cx || null === xx) return;
        if (fx.current = null, (0, kx.e)()) return;
        const px = Jx(bx.current, xx);
        return () => {
          px.cancel()
        }
      }), [Cx]);
      const Hx = px.contents.map((xx => {
          let [gx, Px, Ux] = xx;
          const bx = Zx.filter((xx => xx.item === gx)),
            Fx = bx.some((xx => xx.fromShards));
          return [gx, Px - bx.length, Fx ? px.shardsPerItem : Ux]
        })),
        Bx = Hx.filter((xx => {
          let [, px, gx] = xx;
          return px > 0 || gx > 0
        })).reverse().slice(0, 4);
      return (0, qx.jsxs)("div", {
        className: Nx()("GreenvilleBackpack", {
          Basket: "basket" === px.bag,
          Away: Cx
        }),
        children: [(0, qx.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, qx.jsx)("span", {
            ref: zx,
            className: Nx()("GreenvilleBackpackTotal", {
              Full: Lx
            }),
            children: nx
          }), (0, qx.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", px.capacity]
          })]
        }), (0, qx.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, qx.jsx)(ox, {
            ref: bx,
            bag: px.bag,
            contents: Hx,
            pile: px.pile.slice(0, px.pile.length - Zx.length),
            capacity: px.capacity,
            full: Lx,
            children: Zx.map((xx => (0, qx.jsx)(Ax, {
              drop: xx,
              onLanded: hx
            }, xx.id)))
          }), Cx && (0, qx.jsx)(Qx, {
            view: px,
            bursting: dx,
            leaving: "leaving" === Tx,
            bagRef: Fx,
            cornerBag: bx,
            leftFrom: fx
          }), (0, qx.jsx)(Mx, {
            unload: vx,
            from: Cx ? Fx : bx
          }), (0, qx.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: Bx.length > 0 && (0, qx.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: Bx.map((xx => {
                let [gx, Zx, Px] = xx;
                return (0, qx.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, qx.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, qx.jsx)(Ix.d, {
                      itemName: gx,
                      amount: 0
                    })
                  }), Zx > 0 && (0, qx.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", Zx]
                  }), Px > 0 && (0, qx.jsx)(Rx, {
                    shards: Px,
                    shardsPerItem: px.shardsPerItem
                  })]
                }, gx)
              }))
            })
          })]
        })]
      })
    }

    function Rx(xx) {
      let {
        shards: px,
        shardsPerItem: gx
      } = xx;
      return (0, qx.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: gx
        }, ((xx, gx) => (0, qx.jsx)("span", {
          className: Nx()("GreenvilleBackpackShard", {
            Filled: gx < px
          })
        }, gx)))
      })
    }

    function Ax(xx) {
      let {
        drop: px,
        onLanded: gx
      } = xx;
      const Zx = (0, Px.useRef)(null);
      return (0, Px.useLayoutEffect)((() => {
        const {
          driftEm: xx,
          spinDeg: Px
        } = px, Ux = Zx.current.animate([{
          transform: `translate(${xx}em, -3.2em) rotate(${Px}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*xx}em, -2.4em) rotate(${.7*Px}deg) scale(1.1)`,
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
        return Ux.onfinish = () => {
          gx(px.id)
        }, () => {
          Ux.onfinish = null, Ux.cancel()
        }
      }), [px, gx]), (0, qx.jsx)("div", {
        ref: Zx,
        className: "GreenvilleBackpackFalling",
        children: (0, qx.jsx)(Ix.d, {
          itemName: px.item,
          amount: 0
        })
      })
    }
    var xp = gx(36989),
      pp = gx(3876),
      gp = gx(36974);
    const Zp = "gold",
      Pp = "Gold Coin";

    function Up() {
      var xx, px;
      return null !== (xx = null === (px = (0, pp.p)("currencyAmounts")) || void 0 === px ? void 0 : px[Zp].amount) && void 0 !== xx ? xx : 0
    }
    const bp = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Fp = [{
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
    let fp = 1;

    function zp(xx) {
      var px;
      let {
        sounds: gx
      } = xx;
      const Zx = null === (px = (0, pp.p)("currencyAmounts")) || void 0 === px ? void 0 : px[Zp];
      return !Zx || Zx.hidden ? null : (0, qx.jsx)(kp, {
        gold: Zx.amount,
        sounds: gx
      })
    }

    function kp(xx) {
      let {
        gold: px,
        sounds: gx
      } = xx;
      const Zx = (0, cx.c)(),
        [Ux, bx] = (0, Px.useState)([]),
        Fx = (0, Px.useRef)(null),
        fx = (0, Px.useRef)(null),
        zx = (0, Px.useRef)(null),
        sx = (0, Px.useRef)(null),
        ax = (0, Px.useRef)(px);
      (0, Px.useLayoutEffect)((() => {
        const xx = px - ax.current;
        if (ax.current = px, !(xx <= 0) && (gx.onGain(), !Zx && !(0, kx.e)())) {
          const px = function(xx) {
            const px = Math.max(1, Math.min(8, Math.floor(xx))),
              gx = Math.floor(xx / px),
              Zx = [];
            for (let Px = 0; Px < px; Px++) {
              const Ux = -Math.PI / 2 + (1 === px ? 0 : 2.4 * (Px / (px - 1) - .5)) + .3 * (Math.random() - .5),
                bx = 40 + 35 * Math.random();
              Zx.push({
                id: fp++,
                burst: {
                  x: Math.cos(Ux) * bx,
                  y: Math.sin(Ux) * bx
                },
                gold: Px === px - 1 ? xx - gx * (px - 1) : gx,
                delayMs: 45 * Px,
                step: Px,
                steps: px
              })
            }
            return Zx
          }(xx);
          bx((xx => [...xx, ...px.slice(0, Math.max(0, 24 - xx.length))]))
        }
      }), [px]), (0, Px.useEffect)((() => () => {
        var xx;
        null === (xx = zx.current) || void 0 === xx || xx.cancel()
      }), []), (0, Px.useLayoutEffect)((() => () => {
        gp.b.setInFlight(Zp, 0)
      }), []);
      const wx = (0, Px.useCallback)(((xx, px) => {
          sx.current = px, gx.onCoinLanded(xx.step, xx.steps), bx((px => px.filter((px => {
            let {
              id: gx
            } = px;
            return gx !== xx.id
          }))))
        }), [gx]),
        Nx = Ux.length,
        lx = (0, Px.useRef)(Nx);
      (0, Px.useEffect)((() => {
        var xx, px;
        Nx < lx.current && (null === (xx = zx.current) || void 0 === xx || xx.cancel(), zx.current = (null !== (px = sx.current) && void 0 !== px ? px : Fx.current).animate(0 === Nx ? Fp : bp, {
          duration: 0 === Nx ? 380 : 160,
          easing: "ease-out"
        }));
        lx.current = Nx
      }), [Nx]);
      const vx = Ux.reduce(((xx, px) => xx + px.gold), 0);
      return (0, Px.useLayoutEffect)((() => {
        gp.b.setInFlight(Zp, vx)
      }), [vx]), (0, qx.jsxs)(qx.Fragment, {
        children: [(0, qx.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, qx.jsxs)("div", {
            ref: Fx,
            className: "GreenvilleGoldPurseBody",
            children: [(0, qx.jsx)("span", {
              ref: fx,
              className: "GreenvilleGoldPurseIcon",
              children: (0, qx.jsx)(Ix.d, {
                itemName: Pp,
                amount: 0
              })
            }), (0, qx.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, xp.e)(Math.max(0, px - vx))
            })]
          })
        }), (0, Bx.createPortal)(Ux.map((xx => (0, qx.jsx)(sp, {
          coin: xx,
          target: fx,
          onLanded: wx
        }, xx.id))), document.body)]
      })
    }

    function sp(xx) {
      let {
        coin: px,
        target: gx,
        onLanded: Zx
      } = xx;
      const Ux = (0, Px.useRef)(null),
        [bx] = (0, Px.useState)((() => gp.b.getLanding(Zp))),
        [Fx, fx] = (0, Px.useState)(null !== bx);
      return (0, Px.useEffect)((() => {
        const xx = (null !== bx && void 0 !== bx ? bx : gx.current).getBoundingClientRect(),
          {
            burst: Px
          } = px,
          Fx = window.innerWidth / 2,
          zx = window.innerHeight / 2,
          kx = xx.left + xx.width / 2,
          sx = xx.top + xx.height / 2,
          ax = Ux.current.animate([{
            transform: `translate(${Fx}px, ${zx}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Fx+.7*Px.x}px, ${zx+.7*Px.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Fx+Px.x}px, ${zx+Px.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Fx+Px.x}px, ${zx+Px.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${kx}px, ${sx}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: px.delayMs,
            fill: "both"
          });
        let wx = ax;
        wx.onfinish = () => {
          Zx(px, bx)
        };
        const Nx = gp.b.subscribe((() => {
          var xx;
          if (null === bx || wx !== ax || gp.b.hasLanding(Zp, bx)) return;
          const Px = gx.current.getBoundingClientRect();
          ax.commitStyles(), wx = Ux.current.animate([{
            transform: `translate(${Px.left+Px.width/2}px, ${Px.top+Px.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + px.delayMs - Number(null !== (xx = ax.currentTime) && void 0 !== xx ? xx : 0)),
            easing: "ease-in",
            fill: "both"
          }), wx.onfinish = () => {
            Zx(px, null)
          }, ax.onfinish = null, ax.cancel(), fx(!1)
        }));
        return () => {
          Nx(), wx.onfinish = null, wx.cancel()
        }
      }), [px, gx, bx, Zx]), (0, qx.jsx)("div", {
        ref: Ux,
        className: Nx()("GreenvilleGoldCoin", {
          IntoMenu: Fx
        }),
        children: (0, qx.jsx)(Ix.d, {
          itemName: Pp,
          amount: 0
        })
      })
    }
    var ap = gx(42135);
    class wp {
      constructor(xx) {
        this.onTimedOut = xx, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ap.b;
        this.timer ??= setTimeout(this.onTimeout, xx)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Np {
      constructor(xx, px) {
        this.send = xx, this.onAnswersTimedOut = px, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const xx = performance.now();
          for (; this.unanswered.length > 0 && xx - this.unanswered[0].sentAtMs >= ap.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new wp(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((xx => {
          let {
            request: px
          } = xx;
          return px
        }))
      }
      ds() {
        return 0 === this.unanswered.length
      }
      push(xx) {
        const px = this.nextId++;
        this.unanswered.push({
          request: xx,
          id: px,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(xx, px)
      }
      takeAnswer(xx) {
        const px = this.unanswered.findIndex((px => px.id === xx));
        if (-1 === px) return null;
        const {
          request: gx
        } = this.unanswered[px];
        return this.unanswered.splice(0, px + 1), this.waitForOldest(), gx
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + ap.b - performance.now()))
      }
    }
    class lp {
      constructor(xx, px, gx) {
        this.confirmed = xx, this.send = px, this.onAnswersTimedOut = gx, this.sent = void 0, this.vk = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new wp(this.onAnswerTimeout)
      }
      confirm(xx) {
        this.confirmed = xx
      }
      getLastPending() {
        var xx, px;
        return null !== (xx = this.vk) && void 0 !== xx ? xx : null === (px = this.sent) || void 0 === px ? void 0 : px.Cw
      }
      getLatest() {
        var xx;
        return null !== (xx = this.getLastPending()) && void 0 !== xx ? xx : this.confirmed
      }
      ds() {
        return void 0 === this.sent
      }
      push(xx) {
        void 0 === this.sent ? this.sendPick(xx) : this.vk = xx
      }
      takeAnswer(xx, px) {
        var gx;
        this.confirmed = px, xx === (null === (gx = this.sent) || void 0 === gx ? void 0 : gx.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.vk = void 0, this.answerTimer.stop()
      }
      sendPick(xx) {
        this.sent = {
          Cw: xx,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(xx, this.sent.id)
      }
      sendHeld() {
        const xx = this.vk;
        return this.sent = void 0, this.vk = void 0, void 0 !== xx && xx !== this.confirmed && (this.sendPick(xx), !0)
      }
    }
    class Ip {
      constructor(xx, px, gx) {
        this.closed = xx, this.Ak = px, this.menu = gx, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = xx
      }
      getView() {
        return this.view
      }
      show(xx) {
        this.set(xx), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(xx) {
        this.view = xx, this.Ak(xx)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const cp = "greenvilleDepotView",
      vp = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class dp extends Ip {
      constructor(xx, px, gx) {
        super(vp, xx, px), this.picks = void 0, this.select = xx => {
          this.set({
            ...this.getView(),
            selected: xx
          })
        }, this.Cw = xx => {
          const px = this.getView();
          xx !== px.picked && (this.picks.push(xx), this.set({
            ...px,
            picked: xx,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const xx = this.getView();
          xx.open && this.set({
            ...xx,
            picked: this.picks.getLatest()
          })
        }, this.picks = new lp(0, gx, this.onAnswersTimedOut)
      }
      Ls(xx) {
        if ("openDepot" === xx[0]) {
          const px = xx[4];
          null !== px && this.picks.takeAnswer(px, xx[2]);
          const gx = this.getView();
          if (null !== px && !gx.open) return;
          this.picks.confirm(xx[2]);
          const Zx = this.picks.getLatest(),
            Px = !gx.open;
          this.show({
            open: !0,
            explosives: xx[1],
            picked: Zx,
            selected: Px ? Zx : gx.selected,
            level: xx[3],
            line: Px ? "demolitionDepotIntro" : gx.line
          })
        } else "closeDepot" !== xx[0] && "hide" !== xx[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var Yp = gx(1693),
      qp = gx(1770),
      hp = gx(36951),
      np = gx(5328),
      op = gx(2357),
      Lp = gx(6090);

    function Tp(xx) {
      var px;
      let {
        item: gx,
        className: Zx
      } = xx;
      return (0, qx.jsx)(op.e, {
        className: Zx,
        text: null !== (px = (0, hp.displayNameOf)((0, np.d)(gx))) && void 0 !== px ? px : gx
      })
    }

    function Cp(xx) {
      let {
        item: px
      } = xx;
      return (0, qx.jsx)(Ix.d, {
        itemName: px,
        amount: 0
      })
    }

    function Hp(xx) {
      let {
        open: px,
        onDismiss: gx,
        title: Zx,
        className: Px,
        headerExtra: Ux,
        tabs: bx,
        status: Fx,
        children: fx
      } = xx;
      const zx = `${Px}Title`;
      return (0, qx.jsx)(Lp.b, {
        show: px,
        close: gx,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, qx.jsxs)("section", {
          className: Nx()("GreenvilleBoard", Px),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": zx,
          children: [(0, qx.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, qx.jsx)("h2", {
              id: zx,
              className: "VisuallyHidden",
              children: Zx
            }), Ux, (0, qx.jsx)(qp.m, {
              onClick: gx
            })]
          }), bx, (0, qx.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: fx
          }), Fx && (0, qx.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, qx.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Fx.speaker
            }), Fx.line]
          })]
        })
      })
    }

    function Bp(xx) {
      let {
        tabs: px,
        selected: gx,
        onSelect: Zx
      } = xx;
      return (0, qx.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: px.map((xx => {
          const px = xx.id === gx;
          return (0, qx.jsxs)("button", {
            type: "button",
            className: Nx()("GreenvilleBoardTab", {
              Selected: px
            }),
            "aria-pressed": px,
            "data-pad-tab": !0,
            "data-pad-selected": px ? "true" : void 0,
            onClick: () => {
              Zx(xx.id)
            },
            children: [xx.label, xx.badge]
          }, xx.id)
        }))
      })
    }

    function ep(xx) {
      let {
        className: px,
        roomy: gx = !1,
        children: Zx
      } = xx;
      return (0, qx.jsx)("div", {
        className: Nx()("GreenvilleBoardTiles", px, {
          Roomy: gx
        }),
        style: gx ? {
          "--tile-columns": (Ux = Px.Children.count(Zx), Ux <= 3 ? Ux : Math.min(4, Math.ceil(Ux / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: Zx
      });
      var Ux
    }

    function Xp(xx) {
      let {
        icon: px,
        name: gx,
        selected: Zx,
        locked: Px = !1,
        className: Ux,
        onSelect: bx,
        children: Fx
      } = xx;
      return (0, qx.jsxs)("button", {
        type: "button",
        className: Nx()("GreenvilleBoardTile", Ux, {
          Selected: Zx,
          Locked: Px
        }),
        "aria-pressed": Zx,
        "data-pad-default-focus": Zx || void 0,
        onClick: bx,
        children: [(0, qx.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: px
        }), (0, qx.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: gx
        }), Fx]
      })
    }

    function yp(xx) {
      let {
        icon: px,
        name: gx,
        badges: Zx,
        children: Px
      } = xx;
      return (0, qx.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, qx.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, qx.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, qx.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: px
            })
          }), (0, qx.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, qx.jsx)("h3", {
              children: gx
            }), Zx && (0, qx.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: Zx
            })]
          })]
        }), Px]
      })
    }

    function Dp(xx) {
      let {
        level: px
      } = xx;
      const {
        t: gx
      } = (0, yx.D)();
      return (0, qx.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, qx.jsx)(Yp.b, {
          name: "lock"
        }), gx("greenvilleGame:boardLevelBadge", {
          level: px
        })]
      })
    }

    function Jp() {
      const {
        t: xx
      } = (0, yx.D)();
      return (0, qx.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: xx("greenvilleGame:demolitionDepotPicked")
      })
    }

    function Qp(xx) {
      let {
        line: px,
        picked: gx,
        level: Zx
      } = xx;
      const Px = px[3];
      return (0, qx.jsxs)(qx.Fragment, {
        children: [gx && (0, qx.jsx)(Jp, {}), Px > Zx && (0, qx.jsx)(Dp, {
          level: Px
        })]
      })
    }

    function Kp(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)(), Px = px.selected, Ux = px.explosives[Px], [bx, Fx, fx, zx, kx] = Ux, sx = Px === px.picked, ax = zx > px.level;
      return (0, qx.jsxs)(yp, {
        icon: (0, qx.jsx)(Cp, {
          item: bx
        }),
        name: Zx(`greenvilleGame:${Fx}`),
        badges: ax && (0, qx.jsx)(Dp, {
          level: zx
        }),
        children: [(0, qx.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Zx(`greenvilleGame:${fx}`)
        }), (0, qx.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: Zx("greenvilleGame:demolitionDepotMaxLive", {
            count: kx
          })
        }), (0, qx.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [sx && (0, qx.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: Zx("greenvilleGame:demolitionDepotPicked")
          }), !sx && (0, qx.jsx)(qp.g, {
            disabled: ax,
            onClick: () => {
              gx.Cw(Px)
            },
            children: Zx("greenvilleGame:demolitionDepotLoad")
          }), ax && (0, qx.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Zx("greenvilleGame:demolitionDepotLocked", {
              level: zx
            })
          })]
        })]
      })
    }

    function Wp(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, vx.h)(cp, px.getView()),
        {
          t: Zx
        } = (0, yx.D)();
      return 0 === gx.explosives.length ? null : (0, qx.jsxs)(Hp, {
        open: gx.open,
        onDismiss: px.dismiss,
        title: Zx("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, qx.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: Zx("greenvilleGame:demolitionDepotLevel", {
            level: gx.level
          })
        }),
        status: {
          speaker: Zx("greenvilleGame:demolitionGrubnikName"),
          line: Zx(`greenvilleGame:${gx.line}`)
        },
        children: [(0, qx.jsx)(ep, {
          roomy: !0,
          children: gx.explosives.map(((xx, Px) => {
            const [Ux, bx, Fx, fx, zx] = xx;
            return (0, qx.jsxs)(Xp, {
              icon: (0, qx.jsx)(Cp, {
                item: Ux
              }),
              name: Zx(`greenvilleGame:${bx}`),
              selected: Px === gx.selected,
              locked: fx > gx.level,
              className: Nx()("GreenvilleDepotCrate", {
                Picked: Px === gx.picked
              }),
              onSelect: () => {
                px.select(Px)
              },
              children: [(0, qx.jsx)(Qp, {
                line: xx,
                picked: Px === gx.picked,
                level: gx.level
              }), (0, qx.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: Zx("greenvilleGame:demolitionDepotMaxLive", {
                  count: zx
                })
              }), (0, qx.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: Zx(`greenvilleGame:${Fx}`)
              })]
            }, Ux)
          }))
        }), (0, qx.jsx)(Kp, {
          view: gx,
          controller: px
        })]
      })
    }
    const tp = "greenvilleGarageView",
      Op = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class Vp extends Ip {
      constructor(xx, px, gx) {
        super(Op, xx, px), this.picks = void 0, this.select = xx => {
          this.set({
            ...this.getView(),
            selected: xx
          })
        }, this.Cw = xx => {
          xx !== this.picks.getLastPending() && (this.picks.push(xx), this.set({
            ...this.getView(),
            out: xx,
            awaiting: !this.picks.ds(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const xx = this.getView();
          xx.open && this.set({
            ...xx,
            out: this.picks.getLatest(),
            awaiting: !this.picks.ds()
          })
        }, this.picks = new lp(null, gx, this.onAnswersTimedOut)
      }
      Ls(xx) {
        if ("open" === xx[0]) {
          var px;
          const gx = xx[3];
          null !== gx && this.picks.takeAnswer(gx, xx[2]);
          const Zx = this.getView();
          if (null !== gx && !Zx.open) return;
          this.picks.confirm(xx[2]);
          const Px = xx[1],
            Ux = this.picks.getLatest(),
            bx = !Zx.open;
          this.show({
            open: !0,
            cars: Px,
            out: Ux,
            awaiting: !this.picks.ds(),
            selected: bx ? null !== (px = null !== Ux && void 0 !== Ux ? Ux : Px[0]) && void 0 !== px ? px : null : Zx.selected,
            line: bx ? "dealershipGarageIntro" : Zx.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function Mp() {
      const {
        t: xx
      } = (0, yx.D)();
      return (0, qx.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: xx("greenvilleGame:dealershipGarageOut")
      })
    }

    function Gp(xx) {
      let {
        car: px,
        out: gx,
        awaiting: Zx,
        controller: Px
      } = xx;
      const {
        t: Ux
      } = (0, yx.D)();
      return (0, qx.jsx)(yp, {
        icon: (0, qx.jsx)(Cp, {
          item: px
        }),
        name: (0, qx.jsx)(Tp, {
          item: px
        }),
        children: (0, qx.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [gx && (0, qx.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Ux("greenvilleGame:dealershipGarageOut")
          }), (0, qx.jsx)(qp.g, {
            disabled: gx && Zx,
            onClick: () => {
              Px.Cw(px)
            },
            children: Ux(gx ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function Sp(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, vx.h)(tp, px.getView()),
        {
          t: Zx
        } = (0, yx.D)(),
        Px = 0 === gx.cars.length;
      return (0, qx.jsxs)(Hp, {
        open: gx.open,
        onDismiss: px.dismiss,
        title: Zx("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: Zx("greenvilleGame:dealershipDelName"),
          line: Zx(Px ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${gx.line}`)
        },
        children: [!Px && (0, qx.jsx)(ep, {
          roomy: !0,
          children: gx.cars.map((xx => {
            const Zx = xx === gx.out;
            return (0, qx.jsx)(Xp, {
              icon: (0, qx.jsx)(Cp, {
                item: xx
              }),
              name: (0, qx.jsx)(Tp, {
                item: xx
              }),
              selected: xx === gx.selected,
              className: Nx()("GreenvilleGarageBay", {
                Out: Zx
              }),
              onSelect: () => {
                px.select(xx)
              },
              children: Zx && (0, qx.jsx)(Mp, {})
            }, xx)
          }))
        }), null !== gx.selected && (0, qx.jsx)(Gp, {
          car: gx.selected,
          out: gx.selected === gx.out,
          awaiting: gx.awaiting,
          controller: px
        })]
      })
    }
    const ip = {
        kind: "intro"
      },
      rp = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: ip
      };

    function mp(xx) {
      let [px, gx, Zx, Px, Ux, bx] = xx;
      return {
        slot: px,
        titleKey: gx,
        items: Zx,
        exp: Px,
        gold: Ux,
        Ik: bx,
        ready: Zx.every((xx => {
          let [, px, gx] = xx;
          return gx >= px
        }))
      }
    }

    function Ep(xx, px) {
      return "sell" === px.action ? function(xx, px) {
        const gx = xx.sellLines.map((xx => {
          const [gx, , Zx] = xx;
          return null !== px && px !== gx ? xx : [gx, 0, Zx]
        }));
        return {
          ...xx,
          sellLines: gx
        }
      }(xx, px.item) : "accept" === px.action ? function(xx, px) {
        var gx;
        const Zx = xx.orders[px];
        return {
          ...xx,
          tracked: null !== (gx = xx.tracked) && void 0 !== gx ? gx : px,
          orders: xx.orders.map((xx => xx === Zx ? {
            ...xx,
            Ik: !0
          } : xx)),
          sellLines: xx.sellLines.map((xx => {
            const [px, gx, Px] = xx, Ux = Zx.items.find((xx => {
              let [gx] = xx;
              return gx === px
            }));
            return void 0 === Ux ? xx : [px, Math.max(0, gx - Ux[1]), Px]
          }))
        }
      }(xx, px.slot) : "track" === px.action ? {
        ...xx,
        tracked: px.slot
      } : {
        ...xx,
        delivering: [...xx.delivering, px.slot]
      }
    }
    const jp = "greenvilleLumberMillView",
      Rp = "greenvilleLumberTrackerView";
    class Ap extends Ip {
      constructor(xx, px, gx, Zx) {
        super(rp, xx, gx), this.publishTracker = px, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = ip, this.selectTab = xx => {
          this.tab = xx, this.set({
            ...this.getView(),
            tab: xx
          })
        }, this.selectOrder = xx => {
          this.selectedSlot = xx, this.set({
            ...this.getView(),
            selectedSlot: xx
          })
        }, this.selectWood = xx => {
          this.selectedWood = xx, this.set({
            ...this.getView(),
            selectedWood: xx
          })
        }, this.accept = xx => {
          this.findOrder(xx).Ik || this.queue({
            action: "accept",
            slot: xx
          })
        }, this.track = xx => {
          this.getView().tracked !== xx && this.findOrder(xx).Ik && this.queue({
            action: "track",
            slot: xx
          })
        }, this.deliver = xx => {
          const px = this.findOrder(xx);
          px.Ik && px.ready && !this.getView().delivering.includes(xx) && this.queue({
            action: "deliver",
            slot: xx
          })
        }, this.sell = xx => {
          this.getView().sellLines.some((px => {
            let [gx, Zx] = px;
            return Zx > 0 && (null === xx || xx === gx)
          })) && this.queue({
            action: "sell",
            item: xx
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Np(((xx, px) => {
          Zx(function(xx, px) {
            return "sell" === xx.action ? {
              lumberAction: "sell",
              lumberSellItem: xx.item,
              greenvilleLumberRequestId: px
            } : {
              lumberAction: xx.action,
              lumberSlot: xx.slot,
              greenvilleLumberRequestId: px
            }
          }(xx, px))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Ls(xx) {
        if ("open" === xx[0]) {
          const gx = xx[5],
            Zx = null === gx ? null : this.commands.takeAnswer(gx),
            Px = !this.getView().open;
          if (null !== gx && Px) return;
          if (Px) this.onReopened(xx);
          else if (null !== Zx) {
            var px;
            this.line = null !== (px = function(xx, px, gx) {
              if ("deliver" === xx.action) {
                const [, Zx] = px[1][xx.slot];
                return gx[1][xx.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: Zx
                }
              }
              if ("sell" !== xx.action) return null;
              let Zx = 0;
              return px[3].forEach(((px, Px) => {
                let [Ux, bx] = px;
                null !== xx.item && xx.item !== Ux || (Zx += Math.max(0, bx - gx[3][Px][1]))
              })), Zx > 0 ? {
                kind: "bought",
                count: Zx
              } : null
            }(Zx, this.board, xx)) && void 0 !== px ? px : this.line
          }
          this.board = xx, this.show(this.getBoardView())
        } else "close" === xx[0] ? this.close() : (this.tracker = null === xx[1] ? null : mp(xx[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(xx) {
        return this.getView().orders.find((px => px.slot === xx))
      }
      onReopened(xx) {
        let [, px, , gx] = xx;
        const Zx = px.map(mp).find((xx => xx.Ik && xx.ready)),
          Px = gx.findIndex((xx => {
            let [, px] = xx;
            return px > 0
          }));
        void 0 === Zx && -1 !== Px || (this.tab = "orders"), void 0 !== Zx && (this.selectedSlot = Zx.slot), -1 === Px || this.selectedWood < gx.length && gx[this.selectedWood][1] > 0 || (this.selectedWood = Px), this.line = ip
      }
      getBoardView() {
        const [, xx, px, gx, Zx] = this.board;
        let Px = {
          open: !0,
          orders: xx.map(mp),
          tracked: px,
          sellLines: gx,
          level: Zx,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Ux of this.commands.getPending()) Px = Ep(Px, Ux);
        return Px
      }
      queue(xx) {
        this.commands.push(xx), this.set(this.getBoardView())
      }
    }
    var xg = gx(1662),
      pg = gx(2473);

    function gg(xx) {
      let {
        amount: px,
        fullAmount: gx = px,
        item: Zx = Pp,
        vk: Px,
        inTile: Ux = !1,
        iconRef: bx
      } = xx;
      return (0, qx.jsx)(xg.h, {
        delayShow: 200,
        hoverOnly: Ux,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, qx.jsx)(Zg, {
          item: Zx,
          amount: px,
          vk: Px
        }),
        children: (0, qx.jsxs)("span", {
          className: Nx()("GreenvilleBoardChip", {
            Short: void 0 !== Px && Px < px
          }),
          children: [(0, qx.jsx)("span", {
            ref: bx,
            className: "GreenvilleBoardChipIcon",
            children: (0, qx.jsx)(Cp, {
              item: Zx
            })
          }), gx > px && (0, qx.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: gx.toLocaleString()
          }), px.toLocaleString()]
        })
      })
    }

    function Zg(xx) {
      let {
        item: px,
        amount: gx,
        vk: Zx
      } = xx;
      const {
        t: Px
      } = (0, yx.D)(), Ux = (0, pg.f)("itemInfo", (xx => xx[px]));
      return (0, qx.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, qx.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, qx.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, qx.jsx)(Cp, {
              item: px
            })
          }), (0, qx.jsx)(Tp, {
            item: px,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Ux || void 0 === Ux ? void 0 : Ux.description) && (0, qx.jsx)(op.e, {
          text: Ux.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== Zx && (0, qx.jsxs)("div", {
          className: Nx()("GreenvilleChipTooltipHeld", {
            Short: Zx < gx
          }),
          children: [(0, qx.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: Px("greenvilleGame:boardYouHave")
          }), (0, qx.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, qx.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: Zx.toLocaleString()
            }), ` / ${gx.toLocaleString()}`]
          }), (0, qx.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, qx.jsx)("span", {
              style: {
                width: (gx > 0 ? 100 * Math.min(1, Zx / gx) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Pg(xx) {
      let {
        children: px
      } = xx;
      const gx = (0, Px.useRef)(null);
      (0, gp.f)(Zp, gx);
      const Zx = (0, gp.h)(Zp, Up());
      return (0, qx.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [px, (0, qx.jsx)(gg, {
          amount: Zx,
          iconRef: gx
        })]
      })
    }

    function Ug(xx, px, gx) {
      const Zx = (0, Px.useRef)({
          slot: xx,
          Ik: px
        }),
        Ux = (0, Px.useRef)(-1 / 0);
      return (0, Px.useLayoutEffect)((() => {
        Zx.current.slot === xx && Zx.current.Ik && !px && (Ux.current = performance.now()), Zx.current = {
          slot: xx,
          Ik: px
        }
      }), [xx, px]), () => {
        performance.now() - Ux.current >= 500 && gx(xx)
      }
    }
    const bg = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Fg(xx, px) {
      return xx.Ik ? xx.ready ? "Ready" : xx.slot === px ? "Tracking" : "Accepted" : "New"
    }

    function fg(xx) {
      let {
        state: px
      } = xx;
      const {
        t: gx
      } = (0, yx.D)();
      return (0, qx.jsx)("span", {
        className: Nx()("GreenvilleBoardBadge GreenvilleLumberState", px, {
          Muted: "Accepted" === px
        }),
        children: gx(`greenvilleGame:${bg[px]}`)
      })
    }

    function zg(xx) {
      let {
        order: px
      } = xx;
      return (0, qx.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: px.items.map((xx => {
          let [px, gx, Zx] = xx;
          const Px = Zx >= gx;
          return (0, qx.jsxs)("span", {
            className: Nx()("GreenvilleLumberNeed", {
              Met: Px
            }),
            children: [(0, qx.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, qx.jsx)(Cp, {
                item: px
              })
            }), (0, qx.jsx)(Tp, {
              item: px,
              className: "GreenvilleLumberNeedName"
            }), (0, qx.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(Zx, gx).toLocaleString(), "/", gx.toLocaleString()]
            }), (0, qx.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: Px && "\u2713"
            })]
          }, px)
        }))
      })
    }

    function kg(xx) {
      let {
        order: px,
        inTile: gx = !1
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)();
      return (0, qx.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, qx.jsx)(gg, {
          amount: px.gold,
          inTile: gx
        }), (0, qx.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: Zx("greenvilleGame:boardExpGain", {
            exp: px.exp
          })
        })]
      })
    }

    function sg(xx) {
      let {
        view: px,
        order: gx,
        controller: Zx
      } = xx;
      const {
        t: Px
      } = (0, yx.D)(), {
        slot: Ux,
        items: bx,
        Ik: Fx,
        ready: fx
      } = gx, zx = Ug(Ux, Fx, Zx.accept), kx = bx.reduce(((xx, px) => {
        let [, gx, Zx] = px;
        return xx + Math.max(0, gx - Zx)
      }), 0);
      return (0, qx.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Fx && (0, qx.jsx)(qp.g, {
          onClick: zx,
          children: Px("greenvilleGame:lumberBoardAccept")
        }), Fx && (0, qx.jsx)(qp.p, {
          disabled: !fx,
          loading: px.delivering.includes(Ux),
          onClick: () => {
            Zx.deliver(Ux)
          },
          children: Px("greenvilleGame:lumberBoardDeliver")
        }), Fx && !fx && (0, qx.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: Px("greenvilleGame:lumberBoardDeliverMissing", {
            count: kx
          })
        }), Fx && Ux !== px.tracked && (0, qx.jsx)(qp.S, {
          onClick: () => {
            Zx.track(Ux)
          },
          children: Px("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function ag(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)(), Px = px.orders[px.selectedSlot], Ux = Fg(Px, px.tracked), bx = Px.Ik && Px.slot === px.tracked;
      return (0, qx.jsxs)(yp, {
        icon: (0, qx.jsx)(Cp, {
          item: Px.items[0][0]
        }),
        name: Zx(`greenvilleGame:${Px.titleKey}`),
        badges: (0, qx.jsxs)(qx.Fragment, {
          children: [(0, qx.jsx)(fg, {
            state: Ux
          }), bx && "Ready" === Ux && (0, qx.jsx)(fg, {
            state: "Tracking"
          })]
        }),
        children: [(0, qx.jsx)(zg, {
          order: Px
        }), (0, qx.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Zx("greenvilleGame:lumberBoardReward")
            }), (0, qx.jsx)("dd", {
              children: (0, qx.jsx)(kg, {
                order: Px
              })
            })]
          })
        }), (0, qx.jsx)(sg, {
          view: px,
          order: Px,
          controller: gx
        })]
      })
    }

    function wg(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)();
      return (0, qx.jsxs)(qx.Fragment, {
        children: [(0, qx.jsx)(ep, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: px.orders.map((xx => {
            const Px = Fg(xx, px.tracked);
            return (0, qx.jsxs)(Xp, {
              icon: (0, qx.jsx)(Cp, {
                item: xx.items[0][0]
              }),
              name: Zx(`greenvilleGame:${xx.titleKey}`),
              selected: xx.slot === px.selectedSlot,
              className: Nx()("GreenvilleLumberTicket", Px),
              onSelect: () => {
                gx.selectOrder(xx.slot)
              },
              children: [(0, qx.jsx)(fg, {
                state: Px
              }), (0, qx.jsx)(zg, {
                order: xx
              }), (0, qx.jsx)(kg, {
                order: xx,
                inTile: !0
              })]
            }, xx.slot)
          }))
        }), (0, qx.jsx)(ag, {
          view: px,
          controller: gx
        })]
      })
    }

    function Ng(xx) {
      let {
        item: px
      } = xx;
      return (0, qx.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, qx.jsx)(Cp, {
          item: px
        })
      })
    }

    function lg(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)(), [Px, Ux, bx] = px.sellLines[px.selectedWood], Fx = function(xx, px) {
        let gx = 0,
          Zx = 0;
        for (const Px of xx.orders)
          if (Px.Ik)
            for (const [xx, Ux, bx] of Px.items) xx === px && (gx += Ux, Zx = bx);
        return Math.min(gx, Zx)
      }(px, Px), fx = px.sellLines.some((xx => {
        let [, px] = xx;
        return px > 0
      }));
      return (0, qx.jsxs)(yp, {
        icon: (0, qx.jsx)(Ng, {
          item: Px
        }),
        name: (0, qx.jsx)(Tp, {
          item: Px
        }),
        badges: Ux > 0 && (0, qx.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Zx("greenvilleGame:lumberBoardSellHeld", {
            count: Ux
          })
        }),
        children: [(0, qx.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Zx("greenvilleGame:boardYouHave")
            }), (0, qx.jsx)("dd", {
              children: (Fx + Ux).toLocaleString()
            })]
          }), (0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Zx("greenvilleGame:lumberBoardSellKept")
            }), (0, qx.jsx)("dd", {
              children: Fx.toLocaleString()
            })]
          }), (0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Zx("greenvilleGame:lumberBoardSellSpare")
            }), (0, qx.jsx)("dd", {
              className: Nx()("GreenvilleLumberSpare", {
                None: 0 === Ux
              }),
              children: Ux.toLocaleString()
            })]
          }), (0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Zx("greenvilleGame:lumberBoardSellEach")
            }), (0, qx.jsx)("dd", {
              children: (0, qx.jsx)(gg, {
                amount: bx
              })
            })]
          })]
        }), (0, qx.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, qx.jsxs)(qp.p, {
            disabled: 0 === Ux,
            onClick: () => {
              gx.sell(Px)
            },
            children: [Ux > 0 && Zx("greenvilleGame:lumberBoardSell", {
              count: Ux
            }), 0 === Ux && Zx(Fx > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, qx.jsx)(qp.g, {
            disabled: !fx,
            onClick: () => {
              gx.sell(null)
            },
            children: Zx("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Ig(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)();
      return (0, qx.jsxs)(qx.Fragment, {
        children: [(0, qx.jsx)(ep, {
          className: "GreenvilleLumberWoodPile",
          children: px.sellLines.map(((xx, Px) => {
            let [Ux, bx, Fx] = xx;
            return (0, qx.jsxs)(Xp, {
              icon: (0, qx.jsx)(Ng, {
                item: Ux
              }),
              name: (0, qx.jsx)(Tp, {
                item: Ux
              }),
              selected: Px === px.selectedWood,
              className: Nx()("GreenvilleLumberWood", {
                Spare: bx > 0
              }),
              onSelect: () => {
                gx.selectWood(Px)
              },
              children: [bx > 0 && (0, qx.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: Zx("greenvilleGame:lumberBoardSellHeld", {
                  count: bx
                })
              }), (0, qx.jsx)(gg, {
                amount: Fx,
                inTile: !0
              })]
            }, Ux)
          }))
        }), (0, qx.jsx)(lg, {
          view: px,
          controller: gx
        })]
      })
    }

    function cg(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, vx.h)(jp, px.getView()),
        {
          t: Zx
        } = (0, yx.D)(),
        Px = function(xx) {
          const {
            t: px
          } = (0, yx.D)();
          return "delivered" === xx.kind ? px("greenvilleGame:lumberTimbertoothThanks", {
            order: px(`greenvilleGame:${xx.titleKey}`)
          }) : "bought" === xx.kind ? px("greenvilleGame:lumberTimbertoothBought", {
            count: xx.count
          }) : px("greenvilleGame:lumberBoardIntro")
        }(gx.line);
      if (0 === gx.orders.length) return null;
      const Ux = gx.orders.filter((xx => xx.Ik && xx.ready)).length,
        bx = gx.sellLines.reduce(((xx, px) => {
          let [, gx] = px;
          return xx + gx
        }), 0);
      return (0, qx.jsxs)(Hp, {
        open: gx.open,
        onDismiss: px.dismiss,
        title: Zx("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, qx.jsx)(Pg, {
          children: (0, qx.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Zx("greenvilleGame:lumberBoardLevel", {
              level: gx.level
            })
          })
        }),
        tabs: (0, qx.jsx)(Bp, {
          tabs: [{
            id: "orders",
            label: Zx("greenvilleGame:lumberBoardOrders"),
            badge: Ux > 0 && (0, qx.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: Zx("greenvilleGame:lumberBoardReadyCount", {
                count: Ux
              })
            })
          }, {
            id: "sell",
            label: Zx("greenvilleGame:lumberBoardSellHeading"),
            badge: bx > 0 && (0, qx.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: Zx("greenvilleGame:lumberBoardSellHeld", {
                count: bx
              })
            })
          }],
          selected: gx.tab,
          onSelect: px.selectTab
        }),
        status: {
          speaker: Zx("greenvilleGame:lumberTimbertoothName"),
          line: Px
        },
        children: ["orders" === gx.tab && (0, qx.jsx)(wg, {
          view: gx,
          controller: px
        }), "sell" === gx.tab && (0, qx.jsx)(Ig, {
          view: gx,
          controller: px
        })]
      })
    }

    function vg(xx) {
      let {
        controller: px
      } = xx;
      (0, vx.h)(Rp, null);
      const {
        t: gx
      } = (0, yx.D)(), Zx = px.getTracker();
      return null === Zx ? null : (0, qx.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, qx.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: gx(`greenvilleGame:${Zx.titleKey}`)
        }), (0, qx.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Zx.items.map((xx => {
            let [px, gx, Zx] = xx;
            return (0, qx.jsxs)("li", {
              className: Nx()("GreenvilleTrackerRow", {
                Done: Zx >= gx
              }),
              children: [(0, qx.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, qx.jsx)(Ix.d, {
                  itemName: px,
                  amount: 0
                })
              }), (0, qx.jsx)(Tp, {
                item: px,
                className: "GreenvilleTrackerLabel"
              }), (0, qx.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Zx, gx), "/", gx]
              })]
            }, px)
          }))
        }), Zx.ready && (0, qx.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: gx("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const dg = "greenvilleOreBuyerView",
      Yg = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class qg extends Ip {
      constructor(xx, px, gx) {
        super(Yg, xx, px), this.sales = void 0, this.serverLines = [], this.select = xx => {
          this.set({
            ...this.getView(),
            selected: xx
          })
        }, this.sell = xx => {
          this.getView().lines.some((px => {
            let [gx, , , Zx] = px;
            return Zx > 0 && (null === xx || xx === gx)
          })) && (this.sales.push(xx), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const xx = this.getView();
          xx.open && this.set({
            ...xx,
            lines: this.getLines()
          })
        }, this.sales = new Np(gx, this.onAnswersTimedOut)
      }
      Ls(xx) {
        if ("close" !== xx[0]) {
          const [, px, gx] = xx, Zx = "open" === xx[0] ? xx[3] : null;
          null !== Zx && this.sales.takeAnswer(Zx);
          const Px = this.getView();
          if ((null !== Zx || "refresh" === xx[0]) && !Px.open) return;
          this.serverLines = px;
          const Ux = px.findIndex((xx => xx[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: Px.open ? Px.selected : Math.max(0, Ux),
            level: gx
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const xx = this.sales.getPending();
        return this.serverLines.map((px => {
          const [gx, Zx, Px, , Ux] = px;
          return xx.some((xx => null === xx || xx === gx)) ? [gx, Zx, Px, 0, Ux] : px
        }))
      }
    }

    function hg(xx) {
      let {
        line: px,
        level: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)(), [, , Px, Ux, bx] = px;
      return (0, qx.jsxs)(qx.Fragment, {
        children: [Ux > 0 && (0, qx.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Zx("greenvilleGame:oreBuyerHeld", {
            count: Ux
          })
        }), Px > gx && (0, qx.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, qx.jsx)(Yp.b, {
            name: "lock"
          }), Zx("greenvilleGame:boardLevelBadge", {
            level: Px
          })]
        }), Px <= gx && bx && (0, qx.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: Zx("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function ng(xx) {
      let {
        line: px
      } = xx;
      return (0, qx.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, qx.jsx)(Cp, {
          item: px[0]
        })
      })
    }

    function og(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)(), Px = px.lines[px.selected], [Ux, bx, Fx, fx, zx] = Px, kx = Fx > px.level, sx = px.lines.some((xx => xx[3] > 0));
      return (0, qx.jsxs)(yp, {
        icon: (0, qx.jsx)(ng, {
          line: Px
        }),
        name: (0, qx.jsx)(Tp, {
          item: Ux
        }),
        badges: (0, qx.jsx)(hg, {
          line: Px,
          level: px.level
        }),
        children: [(0, qx.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Zx("greenvilleGame:boardYouHave")
            }), (0, qx.jsx)("dd", {
              className: Nx()("GreenvilleOreHeld", {
                None: 0 === fx
              }),
              children: fx.toLocaleString()
            })]
          }), (0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Zx("greenvilleGame:oreBuyerPriceEach")
            }), (0, qx.jsx)("dd", {
              children: (0, qx.jsx)(gg, {
                amount: bx
              })
            })]
          })]
        }), zx && (0, qx.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Zx("greenvilleGame:oreBuyerLegendary")
        }), kx && (0, qx.jsxs)(qx.Fragment, {
          children: [(0, qx.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: Zx("greenvilleGame:oreBuyerLocked", {
              level: Fx
            })
          }), (0, qx.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: Zx("greenvilleGame:oreBuyerTip")
          })]
        }), (0, qx.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, qx.jsxs)(qp.p, {
            disabled: 0 === fx,
            onClick: () => {
              gx.sell(Ux)
            },
            children: [fx > 0 && Zx("greenvilleGame:oreBuyerSell", {
              count: fx
            }), 0 === fx && Zx("greenvilleGame:oreBuyerSellNone")]
          }), (0, qx.jsx)(qp.g, {
            disabled: !sx,
            onClick: () => {
              gx.sell(null)
            },
            children: Zx("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Lg(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, vx.h)(dg, px.getView()),
        {
          t: Zx
        } = (0, yx.D)();
      return 0 === gx.lines.length ? null : (0, qx.jsxs)(Hp, {
        open: gx.open,
        onDismiss: px.dismiss,
        title: Zx("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, qx.jsx)(Pg, {
          children: (0, qx.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Zx("greenvilleGame:oreBuyerLevel", {
              level: gx.level
            })
          })
        }),
        status: {
          speaker: Zx("greenvilleGame:oreBuyerName"),
          line: Zx("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, qx.jsx)(ep, {
          roomy: !0,
          children: gx.lines.map(((xx, Zx) => {
            const [Px, Ux, bx, Fx, fx] = xx;
            return (0, qx.jsxs)(Xp, {
              icon: (0, qx.jsx)(ng, {
                line: xx
              }),
              name: (0, qx.jsx)(Tp, {
                item: Px
              }),
              selected: Zx === gx.selected,
              locked: bx > gx.level && 0 === Fx,
              className: Nx()("GreenvilleOreTile", {
                Legendary: fx
              }),
              onSelect: () => {
                px.select(Zx)
              },
              children: [(0, qx.jsx)(hg, {
                line: xx,
                level: gx.level
              }), (0, qx.jsx)(gg, {
                amount: Ux,
                inTile: !0
              })]
            }, Px)
          }))
        }), (0, qx.jsx)(og, {
          view: gx,
          controller: px
        })]
      })
    }
    const Tg = {
      kind: "greet"
    };

    function Cg(xx) {
      return xx.every((xx => {
        let [, , px, gx] = xx;
        return gx >= px
      }))
    }

    function Hg(xx) {
      let [px, gx, Zx, Px, Ux, bx] = xx;
      return {
        slot: px,
        nameKey: gx,
        needs: Zx,
        exp: Px,
        gold: Ux,
        Ik: bx,
        ready: Cg(Zx)
      }
    }

    function Bg(xx, px) {
      let [, , gx, Zx] = xx;
      return px ? gx : gx - Zx
    }

    function eg(xx, px) {
      let [gx, Zx] = xx;
      return gx === px.item && null !== Zx === px.golden
    }

    function Xg(xx, px) {
      return (px.golden ? xx.goldenLines : xx.sellLines).find((xx => eg(xx, px)))
    }

    function yg(xx, px) {
      return "sell" === px.action ? Qg(function(xx, px, gx) {
        const Zx = xx => {
          if (null !== px && !eg(xx, px)) return xx;
          const [Zx, Px, Ux, bx, Fx] = xx;
          return [Zx, Px, Ux - Bg(xx, gx), gx ? 0 : bx, Fx]
        };
        return {
          ...xx,
          sellLines: xx.sellLines.map(Zx),
          goldenLines: Dg(xx.goldenLines.map(Zx))
        }
      }(xx, px.kind, px.all)) : "accept" === px.action ? function(xx, px) {
        var gx;
        const {
          needs: Zx
        } = xx.orders[px], Px = xx => {
          const [px, gx, Px, Ux, bx] = xx, Fx = Jg(Zx, xx);
          return Fx ? [px, gx, Px, Math.min(Px, Ux + Fx[2]), bx] : xx
        };
        return {
          ...xx,
          tracked: null !== (gx = xx.tracked) && void 0 !== gx ? gx : px,
          orders: xx.orders.map((xx => xx.slot === px ? {
            ...xx,
            Ik: !0
          } : xx)),
          sellLines: xx.sellLines.map(Px),
          goldenLines: xx.goldenLines.map(Px)
        }
      }(xx, px.slot) : "track" === px.action ? {
        ...xx,
        tracked: px.slot
      } : Qg(function(xx, px) {
        const {
          needs: gx
        } = xx.orders[px], Zx = xx => {
          const [px, Zx, Px, Ux, bx] = xx, Fx = Jg(gx, xx);
          return Fx ? [px, Zx, Px - Fx[2], Ux - Fx[2], bx] : xx
        };
        return {
          ...xx,
          sellLines: xx.sellLines.map(Zx),
          goldenLines: Dg(xx.goldenLines.map(Zx)),
          delivering: [...xx.delivering, px]
        }
      }(xx, px.slot))
    }

    function Dg(xx) {
      return xx.filter((xx => {
        let [, , px] = xx;
        return px > 0
      }))
    }

    function Jg(xx, px) {
      let [gx, Zx] = px;
      return xx.find((xx => {
        let [px, Px] = xx;
        return px === gx && Px === Zx
      }))
    }

    function Qg(xx) {
      const px = (px, gx) => {
          const Zx = (null === gx ? xx.sellLines : xx.goldenLines).find((xx => {
            let [gx] = xx;
            return gx === px
          }));
          return Zx ? Zx[2] : 0
        },
        gx = xx.orders.map((gx => {
          if (xx.delivering.includes(gx.slot)) return gx;
          const Zx = gx.needs.map((xx => {
            let [gx, Zx, Px] = xx;
            return [gx, Zx, Px, px(gx, Zx)]
          }));
          return {
            ...gx,
            needs: Zx,
            ready: Cg(Zx)
          }
        }));
      return {
        ...xx,
        orders: gx
      }
    }

    function Kg(xx) {
      let [, , , px, gx] = xx;
      return [...px, ...gx].reduce(((xx, px) => {
        let [, , gx] = px;
        return xx + gx
      }), 0)
    }
    const Wg = "greenvilleFarmBoardView",
      tg = "greenvilleFarmTrackerView",
      Og = {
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
        line: Tg
      };
    class Vg extends Ip {
      constructor(xx, px, gx, Zx) {
        super(Og, xx, gx), this.publishTracker = px, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Tg, this.selectTab = xx => {
          this.tab = xx, this.set(this.getBoardView())
        }, this.selectOrder = xx => {
          this.selectedOrder = xx, this.set(this.getBoardView())
        }, this.selectProduce = xx => {
          this.selectedProduce = xx, this.set(this.getBoardView())
        }, this.accept = xx => {
          this.getView().orders[xx].Ik || this.queue({
            action: "accept",
            slot: xx
          })
        }, this.track = xx => {
          const px = this.getView();
          px.tracked !== xx && px.orders[xx].Ik && this.queue({
            action: "track",
            slot: xx
          })
        }, this.deliver = xx => {
          const px = this.getView(),
            gx = px.orders[xx];
          gx.Ik && gx.ready && !px.delivering.includes(xx) && this.queue({
            action: "deliver",
            slot: xx
          })
        }, this.sell = (xx, px) => {
          this.queueSale({
            item: xx,
            golden: px
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Np(((xx, px) => {
          Zx(function(xx, px) {
            return "sell" !== xx.action ? {
              farmAction: xx.action,
              farmSlot: xx.slot,
              greenvilleFarmRequestId: px
            } : xx.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: px
            } : null === xx.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: px
            } : {
              farmAction: xx.kind.golden ? "sellGolden" : "sell",
              farmSellItem: xx.kind.item,
              greenvilleFarmRequestId: px
            }
          }(xx, px))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Ls(xx) {
        if ("open" === xx[0]) {
          const gx = xx[7],
            Zx = null === gx ? null : this.commands.takeAnswer(gx),
            Px = !this.getView().open;
          if (null !== gx && Px) return;
          const Ux = this.board;
          if (this.board = xx, Px) this.onReopened();
          else if (null !== Zx) {
            var px;
            this.line = null !== (px = function(xx, px, gx) {
              const Zx = gx[6] - px[6];
              if (Zx <= 0) return null;
              if ("deliver" === xx.action) return {
                kind: "delivered",
                nameKey: px[1][xx.slot][1],
                gold: Zx
              };
              const Px = Kg(px) - Kg(gx);
              return "sell" === xx.action && Px > 0 ? {
                kind: "sold",
                count: Px,
                gold: Zx
              } : null
            }(Zx, Ux, xx)) && void 0 !== px ? px : this.line
          }
          this.show(this.settleView())
        } else "close" === xx[0] ? this.close() : (this.tracker = null === xx[1] ? null : Hg(xx[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Tg;
        const xx = this.toView(this.board).orders.find((xx => xx.Ik && xx.ready));
        xx && (this.tab = "orders", this.selectedOrder = xx.slot)
      }
      queueSale(xx, px) {
        const {
          sellLines: gx,
          goldenLines: Zx
        } = this.getView();
        [...gx, ...Zx].some((gx => Bg(gx, px) > 0 && (null === xx || eg(gx, xx)))) && this.queue({
          action: "sell",
          kind: xx,
          all: px
        })
      }
      toView(xx) {
        let [, px, gx, Zx, Px, Ux] = xx;
        return {
          open: !0,
          orders: px.map(Hg),
          tracked: gx,
          sellLines: Zx,
          goldenLines: Px,
          level: Ux,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let xx = this.toView(this.board);
        for (const px of this.commands.getPending()) xx = yg(xx, px);
        return {
          ...xx,
          selectedProduce: this.pickProduce(xx)
        }
      }
      settleView() {
        const xx = this.getBoardView();
        return this.commands.ds() && (this.selectedProduce = xx.selectedProduce), xx
      }
      pickProduce(xx) {
        var px, gx;
        const Zx = this.selectedProduce;
        if (Zx && Xg(xx, Zx)) return Zx;
        if (Zx) return {
          item: Zx.item,
          golden: !1
        };
        const [Px, Ux] = null !== (px = null !== (gx = xx.goldenLines[0]) && void 0 !== gx ? gx : xx.sellLines.find((xx => {
          let [, , px] = xx;
          return px > 0
        }))) && void 0 !== px ? px : xx.sellLines[0];
        return {
          item: Px,
          golden: null !== Ux
        }
      }
      queue(xx) {
        this.commands.push(xx), this.set(this.getBoardView())
      }
    }
    var Mg = gx(1785);

    function Gg() {
      const xx = (0, Px.useRef)(null);
      return (0, Mg.d)(xx), (0, qx.jsx)("span", {
        ref: xx,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function Sg(xx) {
      let {
        item: px,
        golden: gx
      } = xx;
      return (0, qx.jsx)("span", {
        className: Nx()("GreenvilleFarmProduce", {
          Golden: gx
        }),
        children: (0, qx.jsx)(Cp, {
          item: px
        })
      })
    }

    function ug(xx) {
      let {
        item: px,
        goldenNameKey: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)();
      return null !== gx ? (0, qx.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: Zx(gx)
      }) : (0, qx.jsx)(Tp, {
        item: px
      })
    }
    const ig = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function rg(xx, px) {
      return xx.Ik ? xx.ready ? "Ready" : px ? "Tracking" : "Accepted" : "New"
    }

    function mg(xx) {
      return xx.needs.some((xx => {
        let [, px] = xx;
        return null !== px
      }))
    }

    function Eg(xx) {
      let {
        order: px
      } = xx;
      const [gx, Zx] = px.needs[0];
      return (0, qx.jsx)(Sg, {
        item: gx,
        golden: null !== Zx
      })
    }

    function jg(xx) {
      let {
        state: px
      } = xx;
      const {
        t: gx
      } = (0, yx.D)();
      return (0, qx.jsx)("span", {
        className: Nx()("GreenvilleBoardBadge GreenvilleFarmState", px),
        children: gx(ig[px])
      })
    }

    function Rg(xx) {
      let {
        needs: px
      } = xx;
      return (0, qx.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: px.map((xx => {
          let [px, gx, Zx, Px] = xx;
          const Ux = Px >= Zx;
          return (0, qx.jsxs)("span", {
            className: Nx()("GreenvilleFarmNeed", {
              Met: Ux,
              Golden: null !== gx
            }),
            children: [(0, qx.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, qx.jsx)(Sg, {
                item: px,
                golden: null !== gx
              })
            }), (0, qx.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, qx.jsx)(ug, {
                item: px,
                goldenNameKey: gx
              })
            }), (0, qx.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Ux && "\u2713 ", Math.min(Px, Zx), "/", Zx]
            })]
          }, `${px}|${gx}`)
        }))
      })
    }

    function Ag(xx) {
      let {
        order: px,
        inTile: gx = !1
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)();
      return (0, qx.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, qx.jsx)(gg, {
          amount: px.gold,
          inTile: gx
        }), (0, qx.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: Zx("greenvilleGame:boardExpGain", {
            exp: px.exp
          })
        })]
      })
    }

    function xZ(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)(), Px = px.orders[px.selectedOrder], {
        slot: Ux,
        nameKey: bx,
        needs: Fx,
        Ik: fx,
        ready: zx
      } = Px, kx = Ux === px.tracked, sx = Ug(Ux, fx, gx.accept), ax = Fx.reduce(((xx, px) => {
        let [, , gx, Zx] = px;
        return xx + Math.max(0, gx - Zx)
      }), 0);
      return (0, qx.jsxs)(yp, {
        icon: (0, qx.jsx)(Eg, {
          order: Px
        }),
        name: Zx(bx),
        badges: (0, qx.jsxs)(qx.Fragment, {
          children: [(0, qx.jsx)(jg, {
            state: rg(Px, kx)
          }), mg(Px) && (0, qx.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: Zx("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, qx.jsx)(Rg, {
          needs: Fx
        }), (0, qx.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Zx("greenvilleGame:farmBoardReward")
            }), (0, qx.jsx)("dd", {
              children: (0, qx.jsx)(Ag, {
                order: Px
              })
            })]
          })
        }), (0, qx.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!fx && (0, qx.jsx)(qp.g, {
            onClick: sx,
            children: Zx("greenvilleGame:farmOrderAccept")
          }), fx && kx && (0, qx.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, qx.jsx)(Yp.b, {
              name: "crosshairs"
            }), Zx("greenvilleGame:farmOrderTracking")]
          }), fx && !kx && (0, qx.jsx)(qp.S, {
            onClick: () => {
              gx.track(Ux)
            },
            children: Zx("greenvilleGame:farmOrderTrack")
          }), fx && (0, qx.jsx)(qp.p, {
            disabled: !zx,
            loading: px.delivering.includes(Ux),
            onClick: () => {
              gx.deliver(Ux)
            },
            children: Zx("greenvilleGame:farmOrderDeliver")
          }), fx && !zx && (0, qx.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Zx("greenvilleGame:farmBoardMissing", {
              count: ax
            })
          })]
        })]
      })
    }

    function pZ(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)();
      return (0, qx.jsxs)(qx.Fragment, {
        children: [(0, qx.jsx)(ep, {
          roomy: !0,
          children: px.orders.map((xx => (0, qx.jsxs)(Xp, {
            icon: (0, qx.jsx)(Eg, {
              order: xx
            }),
            name: Zx(xx.nameKey),
            selected: xx.slot === px.selectedOrder,
            className: Nx()("GreenvilleFarmBasket", {
              WantsGolden: mg(xx)
            }),
            onSelect: () => {
              gx.selectOrder(xx.slot)
            },
            children: [(0, qx.jsx)(jg, {
              state: rg(xx, xx.slot === px.tracked)
            }), (0, qx.jsx)(Rg, {
              needs: xx.needs
            }), (0, qx.jsx)(Ag, {
              order: xx,
              inTile: !0
            })]
          }, xx.slot)))
        }), (0, qx.jsx)(xZ, {
          view: px,
          controller: gx
        })]
      })
    }

    function gZ(xx) {
      let {
        line: px,
        selected: gx,
        onSelect: Zx
      } = xx;
      const [Px, Ux, bx, , Fx] = px, fx = null !== Ux;
      return (0, qx.jsxs)(Xp, {
        icon: (0, qx.jsx)(Sg, {
          item: Px,
          golden: fx
        }),
        name: (0, qx.jsx)(ug, {
          item: Px,
          goldenNameKey: Ux
        }),
        selected: gx,
        className: Nx()("GreenvilleFarmCrate", {
          Golden: fx,
          Empty: 0 === bx
        }),
        onSelect: Zx,
        children: [fx && (0, qx.jsx)(Gg, {}), bx > 0 && (0, qx.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", bx]
        }), (0, qx.jsx)(gg, {
          amount: Fx,
          inTile: !0
        })]
      })
    }

    function ZZ(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)(), Px = [...px.sellLines, ...px.goldenLines], Ux = Px.some((xx => Bg(xx, !1) > 0)), bx = Px.some((xx => Bg(xx, !0) > 0));
      return (0, qx.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, qx.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: Zx("greenvilleGame:farmBoardPrices")
        }), (0, qx.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, qx.jsx)(qp.g, {
            disabled: !Ux,
            onClick: gx.sellSpare,
            children: Zx("greenvilleGame:farmStallSellSurplus")
          }), (0, qx.jsx)(qp.L, {
            disabled: !bx,
            onClick: gx.sellAll,
            children: Zx("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function PZ(xx) {
      let {
        line: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)(), [Px, Ux, bx, Fx, fx] = px, zx = null !== Ux, kx = Bg(px, !1);
      return (0, qx.jsxs)(yp, {
        icon: (0, qx.jsx)(Sg, {
          item: Px,
          golden: zx
        }),
        name: (0, qx.jsx)(ug, {
          item: Px,
          goldenNameKey: Ux
        }),
        badges: zx && (0, qx.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: Zx("greenvilleGame:farmBoardGolden")
        }),
        children: [zx && (0, qx.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Zx("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, qx.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Zx("greenvilleGame:boardYouHave")
            }), (0, qx.jsx)("dd", {
              children: bx
            })]
          }), Fx > 0 && (0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Zx("greenvilleGame:farmBoardKept")
            }), (0, qx.jsx)("dd", {
              children: Fx
            })]
          }), (0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Zx("greenvilleGame:farmBoardSpare")
            }), (0, qx.jsx)("dd", {
              children: kx
            })]
          }), (0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Zx("greenvilleGame:farmBoardPriceEach")
            }), (0, qx.jsx)("dd", {
              children: (0, qx.jsx)(gg, {
                amount: fx
              })
            })]
          })]
        }), (0, qx.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [kx > 0 && (0, qx.jsx)(qp.p, {
            onClick: () => {
              gx.sell(Px, zx)
            },
            children: Zx("greenvilleGame:farmBoardSell", {
              count: kx
            })
          }), 0 === bx && (0, qx.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Zx("greenvilleGame:farmStallNothing")
          }), bx > 0 && 0 === kx && (0, qx.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Zx("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function UZ(xx) {
      let {
        view: px,
        produce: gx,
        controller: Zx
      } = xx;
      const {
        t: Px
      } = (0, yx.D)(), Ux = xx => {
        const [px, Px] = xx;
        return (0, qx.jsx)(gZ, {
          line: xx,
          selected: eg(xx, gx),
          onSelect: () => {
            Zx.selectProduce({
              item: px,
              golden: null !== Px
            })
          }
        }, `${px}|${null!==Px}`)
      };
      return (0, qx.jsxs)(qx.Fragment, {
        children: [(0, qx.jsxs)(ep, {
          children: [(0, qx.jsx)(ZZ, {
            view: px,
            controller: Zx
          }), px.goldenLines.length > 0 && (0, qx.jsxs)(qx.Fragment, {
            children: [(0, qx.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: Px("greenvilleGame:farmBoardGoldenCrops")
            }), px.goldenLines.map(Ux), (0, qx.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), px.sellLines.map(Ux)]
        }), (0, qx.jsx)(PZ, {
          line: Xg(px, gx),
          controller: Zx
        })]
      })
    }

    function bZ(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, vx.h)(Wg, px.getView()),
        {
          t: Zx
        } = (0, yx.D)(),
        Px = function(xx) {
          const {
            t: px
          } = (0, yx.D)();
          return "delivered" === xx.kind ? px("greenvilleGame:tillieDelivered", {
            order: px(xx.nameKey),
            gold: xx.gold
          }) : "sold" === xx.kind ? px("greenvilleGame:tillieSold", {
            count: xx.count,
            gold: xx.gold
          }) : px("greenvilleGame:tillieGreet")
        }(gx.line),
        Ux = gx.selectedProduce;
      if (null === Ux) return null;
      const bx = function(xx) {
        return xx.orders.filter((xx => xx.Ik && xx.ready)).length
      }(gx);
      return (0, qx.jsxs)(Hp, {
        open: gx.open,
        onDismiss: px.dismiss,
        title: Zx("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, qx.jsx)(Pg, {
          children: (0, qx.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Zx("greenvilleGame:farmBoardLevel", {
              level: gx.level
            })
          })
        }),
        tabs: (0, qx.jsx)(Bp, {
          tabs: [{
            id: "orders",
            label: Zx("greenvilleGame:farmBoardOrdersTab"),
            badge: bx > 0 && (0, qx.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: Zx("greenvilleGame:farmBoardReadyCount", {
                count: bx
              })
            })
          }, {
            id: "stall",
            label: Zx("greenvilleGame:farmBoardStallTab")
          }],
          selected: gx.tab,
          onSelect: px.selectTab
        }),
        status: {
          speaker: Zx("greenvilleGame:farmTillieName"),
          line: Px
        },
        children: ["orders" === gx.tab && (0, qx.jsx)(pZ, {
          view: gx,
          controller: px
        }), "stall" === gx.tab && (0, qx.jsx)(UZ, {
          view: gx,
          produce: Ux,
          controller: px
        })]
      })
    }
    var FZ = gx(42138);

    function fZ(xx) {
      let {
        controller: px
      } = xx;
      (0, vx.h)(tg, null);
      const {
        t: gx
      } = (0, yx.D)(), Zx = px.getTracker();
      return null === Zx ? null : (0, qx.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, qx.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: gx(Zx.nameKey)
        }), (0, qx.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Zx.needs.map((xx => {
            let [px, Zx, Px, Ux] = xx;
            return (0, qx.jsxs)("li", {
              className: Nx()("GreenvilleTrackerRow", {
                Done: Ux >= Px,
                Golden: null !== Zx
              }),
              children: [(0, qx.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, qx.jsx)(Ix.d, {
                  itemName: px,
                  amount: 0
                })
              }), (0, qx.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === Zx ? (0, FZ.f)(gx, px) : gx(Zx)
              }), (0, qx.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Ux, Px), "/", Px]
              })]
            }, `${px}|${Zx}`)
          }))
        }), Zx.ready && (0, qx.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: gx("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const zZ = "greenvillePlaceView",
      kZ = "greenvilleMoodView";
    class sZ {
      constructor(xx, px) {
        this.publishPlace = xx, this.publishMood = px, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Ls(xx) {
        const px = performance.now();
        switch (xx[0]) {
          case "hudMood": {
            const [, gx, Zx, Px, Ux, bx, Fx] = xx;
            return this.mood = {
              energy: gx,
              earningsPercent: Zx,
              breakEvenEnergy: Px,
              restedEndsAt: Ux > 0 ? px + Ux : 0,
              adBoosted: bx,
              luckPercent: Fx
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [px, gx, Zx] = xx;
            this.place = {
              kind: px,
              place: gx,
              levels: Zx
            };
            break
          }
          case "hudJob": {
            const [px, gx, Zx, Px, Ux, bx, Fx, fx, zx] = xx;
            this.place = {
              kind: px,
              place: gx,
              job: Zx,
              level: Px,
              expInto: Ux,
              expNeeded: bx,
              status: null === Fx ? null : aZ(Fx),
              next: null === fx ? null : {
                item: fx[0],
                nameKey: fx[1],
                level: fx[2]
              },
              stats: zx.map((xx => {
                let [px, gx, Zx, Px] = xx;
                return {
                  stat: px,
                  value: gx,
                  max: Zx,
                  boosted: Px
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [gx, Zx, Px, Ux, bx, Fx, fx, zx, kx] = xx;
            this.place = {
              kind: gx,
              houseName: Zx,
              ownerName: Px,
              isOwner: Ux,
              visitorsAllowed: bx,
              pvp: Fx,
              parkour: fx,
              runStartedAt: zx < 0 ? null : this.getRunStart(px - zx),
              bestTimes: kx.map((xx => {
                let [px, gx] = xx;
                return {
                  playerName: px,
                  seconds: gx
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [px, gx, Zx] = xx;
            this.place = {
              kind: px,
              eliminations: gx,
              wins: Zx
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(xx) {
        var px;
        const gx = "hudHome" === (null === (px = this.place) || void 0 === px ? void 0 : px.kind) ? this.place.runStartedAt : null;
        return null !== gx && Math.abs(gx - xx) < 500 ? gx : xx
      }
    }

    function aZ(xx) {
      switch (xx[0]) {
        case "hudTier":
          return {
            kind: xx[0], tierKey: xx[1], locked: xx[2]
          };
        case "hudBay":
          return {
            kind: xx[0], materialKey: xx[1], objectKey: xx[2], percent: xx[3]
          };
        case "hudBayEmpty":
          return {
            kind: xx[0]
          };
        case "hudFarmTier":
          return {
            kind: xx[0], goldenPercent: xx[1]
          }
      }
    }
    var wZ = gx(5451),
      NZ = gx(1363),
      lZ = gx(1243),
      IZ = gx(39751),
      cZ = gx(1495),
      vZ = gx(909);
    const dZ = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"h":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      YZ = vZ.f.Is,
      qZ = 1e3 * YZ,
      hZ = YZ,
      nZ = hZ + 2 * YZ,
      oZ = 4 * nZ + hZ;

    function LZ(xx, px, gx) {
      return px >= xx.x0 && px <= xx.x1 && gx >= xx.z0 && gx <= xx.z1
    }
    const TZ = dZ.h,
      CZ = Object.fromEntries(Object.entries(dZ.e).map((xx => {
        let [px, {
          name: gx
        }] = xx;
        return [px, gx]
      })));

    function HZ(xx, px) {
      return [qZ + hZ + xx * nZ, qZ + hZ + px * nZ]
    }

    function BZ() {
      const xx = [];
      TZ.forEach(((px, gx) => {
        px.forEach(((px, Zx) => {
          if ("residential" !== px.kind) return;
          const [Px, Ux] = HZ(Zx, gx);
          for (const [gx, bx, Fx] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) xx.push({
            chunk: [Px / YZ + gx, 0, Ux / YZ + bx],
            facing: Fx,
            neighbourhood: px.name
          })
        }))
      }));
      const px = qZ + oZ / 2,
        gx = xx => {
          let {
            chunk: gx
          } = xx;
          return Math.hypot(gx[0] * YZ + YZ / 2 - px, gx[2] * YZ + YZ / 2 - px)
        };
      return xx.sort(((xx, px) => gx(xx) - gx(px)))
    }
    const eZ = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      XZ = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function yZ(xx, px) {
      switch (px) {
        case "quarry":
          return CZ.quarry;
        case "demolitionYard":
          return CZ.industry;
        case "marketStreet":
          return CZ.market;
        case "farm":
          return CZ.farm;
        case "lumberMill":
          return CZ.lumberMill;
        case "supermarket":
          return xx("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return xx(`greenvilleGame:${px}`)
      }
    }

    function DZ(xx) {
      let {
        controller: px,
        children: gx
      } = xx;
      (0, vx.h)(zZ, null);
      const [Zx, Ux] = (0, Px.useState)(null), [bx, Fx] = (0, Px.useState)(null);
      (0, wZ.n)(bx, ".RightElements"),
      function(xx) {
        const px = (0, IZ.g)(lx.r),
          gx = (0, lZ.o)(NZ.l);
        (0, Px.useLayoutEffect)((() => {
          if (!xx || null === px || !gx) return;
          const Zx = new ResizeObserver((() => {
            xx.style.setProperty("--greenville-top-bar-below", `${Math.ceil(px-xx.getBoundingClientRect().top)}px`)
          }));
          return Zx.observe(xx, {
            box: "border-box"
          }), () => {
            Zx.disconnect(), xx.style.removeProperty("--greenville-top-bar-below")
          }
        }), [xx, px, gx])
      }(Zx);
      const fx = px.getPlace(),
        zx = "hudTown" === (null === fx || void 0 === fx ? void 0 : fx.kind) ? fx : null;
      return (0, qx.jsx)(lx.g, {
        placement: "topRight",
        children: (0, qx.jsx)("div", {
          ref: Ux,
          className: "GreenvilleHudColumn",
          children: (0, qx.jsxs)("div", {
            ref: Fx,
            className: "GreenvilleHudColumnStack",
            children: [gx, zx && (0, qx.jsx)(QZ, {
              levels: zx.levels
            }), "hudJob" === (null === fx || void 0 === fx ? void 0 : fx.kind) && (0, qx.jsx)(KZ, {
              job: fx
            }), "hudHome" === (null === fx || void 0 === fx ? void 0 : fx.kind) && fx.bestTimes.length > 0 && (0, qx.jsx)(WZ, {
              home: fx
            }), "hudSpleef" === (null === fx || void 0 === fx ? void 0 : fx.kind) && (0, qx.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, qx.jsx)(JZ, {
                rows: [
                  ["greenvilleGame:spleefEliminations", fx.eliminations],
                  ["greenvilleGame:spleefWins", fx.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function JZ(xx) {
      let {
        rows: px
      } = xx;
      const {
        t: gx
      } = (0, yx.D)();
      return (0, qx.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: px.map((xx => {
          let [px, Zx] = xx;
          return (0, qx.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, qx.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: gx(px)
            }), (0, qx.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, xp.e)(Zx)
            })]
          }, px)
        }))
      })
    }

    function QZ(xx) {
      let {
        levels: px
      } = xx;
      const {
        t: gx
      } = (0, yx.D)();
      return (0, qx.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, qx.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: gx("greenvilleGame:jobs")
        }), (0, qx.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Zx.map(((xx, Zx) => {
            const Px = px[Zx],
              Ux = gx(`greenvilleGame:${xx}`);
            return (0, qx.jsxs)("li", {
              className: Nx()("GreenvilleJobsStripJob", {
                Max: Px >= 50
              }),
              "aria-label": gx("greenvilleGame:jobLevel", {
                job: Ux,
                level: Px
              }),
              children: [(0, qx.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, qx.jsx)(Ix.d, {
                  itemName: eZ[xx],
                  amount: 0
                })
              }), (0, qx.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: Ux
              }), (0, qx.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: gx("greenvilleGame:levelShort", {
                  level: Px
                })
              })]
            }, xx)
          }))
        })]
      })
    }

    function KZ(xx) {
      let {
        job: {
          stats: px,
          next: gx
        }
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)();
      return (0, qx.jsxs)(qx.Fragment, {
        children: [px.length > 0 && (0, qx.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, qx.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: px.map((xx => {
              let {
                stat: px,
                value: gx,
                max: Px,
                boosted: Ux
              } = xx;
              return (0, qx.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, qx.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: Zx(XZ[px])
                }), (0, qx.jsxs)("span", {
                  className: Nx()("GreenvilleTrackerValue", {
                    Boosted: Ux
                  }),
                  children: [(0, xp.e)(gx), null !== Px && `/${(0,xp.e)(Px)}`]
                })]
              }, px)
            }))
          })
        }), null !== gx && (0, qx.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, qx.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: Zx("greenvilleGame:nextUnlock")
          }), (0, qx.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, qx.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, qx.jsx)(Ix.d, {
                itemName: gx.item,
                amount: 0
              })
            }), (0, qx.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, qx.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: Zx(gx.nameKey)
              }), (0, qx.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: Zx("greenvilleGame:unlockAtLevel", {
                  level: gx.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function WZ(xx) {
      let {
        home: px
      } = xx;
      const {
        t: gx,
        selectedLanguage: Zx
      } = (0, yx.D)(), Px = (0, pg.g)("hiddenPlayerNames");
      return (0, qx.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, qx.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, qx.jsx)(Yp.b, {
            name: "trophy"
          }), gx("greenvilleGame:parkourBestTimes")]
        }), (0, qx.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: px.bestTimes.slice(0, 3).map(((xx, px) => {
            let {
              playerName: Ux,
              seconds: bx
            } = xx;
            return (0, qx.jsxs)("li", {
              className: Nx()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === px
              }),
              children: [(0, qx.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: px + 1
              }), (0, qx.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, cZ.e)(Ux, Px)
              }), (0, qx.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: gx("greenvilleGame:parkourTime", {
                  seconds: bx.toLocaleString(Zx.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${px}|${Ux}`)
          }))
        })]
      })
    }
    const tZ = "greenvilleLevelUpsView";
    class OZ {
      constructor(xx) {
        this.publishReveals = xx, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = xx => {
          var px, gx;
          this.dispose(), this.heldAfterToken = null !== (px = null === (gx = this.reveals[0]) || void 0 === gx ? void 0 : gx.token) && void 0 !== px ? px : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), xx)
        }, this.celebrate = (xx, px) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: xx,
            gold: px,
            token: ++this.token
          }])
        }, this.revealed = xx => {
          this.setReveals(this.reveals.filter((px => px.token !== xx)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((xx => xx.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Ls(xx) {
        const [px, gx, Zx] = xx;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: px,
          level: gx,
          unlocks: Zx.map((xx => {
            let [px, gx, Zx] = xx;
            return {
              item: px,
              nameKey: gx,
              level: Zx
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(xx) {
        this.reveals = xx, this.publishReveals(this.getReveals())
      }
    }
    const VZ = [{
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
      MZ = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      GZ = Array.from({
        length: 16
      }, ((xx, px) => ({
        "--angle": 360 * px / 16 + px % 3 * 7 + "deg",
        "--distance": 5 + px % 4 * 1.2 + "rem",
        "--delay": px % 5 * 30 + "ms"
      })));

    function SZ(xx) {
      let {
        controller: px
      } = xx;
      (0, vx.h)(tZ, null);
      const gx = px.getReveals();
      return 0 === gx.length ? null : (0, Bx.createPortal)((0, qx.jsx)(uZ, {
        reveal: gx[0],
        onDone: px.revealed
      }, gx[0].token), document.body)
    }

    function uZ(xx) {
      let {
        reveal: px,
        onDone: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)(), Ux = (0, Px.useRef)(null), bx = "levelUp" === px.kind ? px.unlocks : [], Fx = 0 === bx.length ? 2600 : 4200;
      return (0, Px.useLayoutEffect)((() => {
        const xx = document.querySelector(".GreenvilleTopBar");
        xx && Ux.current.style.setProperty("--top-bar-bottom", `${xx.getBoundingClientRect().bottom}px`)
      }), []), (0, Px.useEffect)((() => {
        const xx = Ux.current.animate(VZ, {
          duration: Fx,
          fill: "both"
        });
        return xx.onfinish = () => {
          gx(px.token)
        }, () => {
          xx.onfinish = null, xx.cancel()
        }
      }), [px, Fx, gx]), (0, qx.jsxs)("div", {
        ref: Ux,
        className: Nx()("GreenvilleLevelUpReveal", {
          Plain: 0 === bx.length
        }),
        style: {
          "--reveal-ms": `${Fx}ms`,
          "--unlock-count": bx.length
        },
        role: "status",
        children: [bx.length > 0 && (0, qx.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, qx.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, qx.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, qx.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, qx.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: GZ.map(((xx, px) => (0, qx.jsx)("span", {
                style: xx
              }, px)))
            }), (0, qx.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: bx.map((xx => (0, qx.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, qx.jsx)(Ix.d, {
                  itemName: xx.item,
                  amount: 0
                })
              }, `${xx.level}|${xx.nameKey}`)))
            })]
          })
        }), (0, qx.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === px.kind && (0, qx.jsx)(iZ, {
            levelUp: px
          }), "celebration" === px.kind && (0, qx.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Zx(MZ[px.celebration], {
              gold: (0, xp.e)(px.gold)
            })
          })]
        })]
      })
    }

    function iZ(xx) {
      let {
        levelUp: {
          job: px,
          level: gx,
          unlocks: Zx
        }
      } = xx;
      const {
        t: Px
      } = (0, yx.D)(), Ux = Px(`greenvilleGame:${px}`);
      return (0, qx.jsxs)(qx.Fragment, {
        children: [Zx.length > 0 && (0, qx.jsxs)(qx.Fragment, {
          children: [(0, qx.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Px("greenvilleGame:levelUpUnlockHeading", {
              job: Ux,
              level: 1 === Zx.length ? Zx[0].level : gx
            })
          }), (0, qx.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: Zx.map((xx => (0, qx.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: Px(xx.nameKey)
            }, `${xx.level}|${xx.nameKey}`)))
          })]
        }), 0 === Zx.length && (0, qx.jsxs)(qx.Fragment, {
          children: [(0, qx.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Px("greenvilleGame:levelUpHeading")
          }), (0, qx.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Px("greenvilleGame:jobLevel", {
              job: Ux,
              level: gx
            })
          })]
        })]
      })
    }
    const rZ = "greenvilleMarketView";

    function mZ(xx) {
      return xx.map((xx => {
        let [px, gx, Zx, Px, Ux, bx] = xx;
        return {
          key: `${px}|${gx}|${Zx}|${Px}|${Ux}`,
          icon: px,
          target: [gx, Zx, Px],
          item: Ux,
          label: bx
        }
      }))
    }

    function EZ(xx, px) {
      return px > 0 ? xx + px : 0
    }
    class jZ {
      constructor(xx) {
        this.Ak = xx, this.view = null
      }
      getView() {
        return this.view
      }
      Ls(xx) {
        const px = performance.now();
        switch (xx[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [gx, Zx, Px, Ux, bx, Fx] = xx;
            this.view = {
              job: {
                kind: gx,
                goods: Zx,
                shelves: Ux,
                speedyEndsAt: EZ(px, bx),
                onTimeEndsAt: EZ(px, Fx)
              },
              waypoints: mZ(Px)
            };
            break
          }
          case "marketStock": {
            const [gx, Zx, Px, Ux, bx] = xx;
            this.view = {
              job: {
                kind: gx,
                goods: Zx,
                shelves: [],
                speedyEndsAt: EZ(px, Ux),
                onTimeEndsAt: EZ(px, bx)
              },
              waypoints: mZ(Px)
            };
            break
          }
          case "marketDeliver": {
            const [gx, Zx, Px, Ux, bx, Fx] = xx;
            this.view = {
              job: {
                kind: gx,
                parcelsLeft: Zx,
                delivered: Px,
                gold: Ux,
                endsAt: px + Fx
              },
              waypoints: mZ(bx)
            };
            break
          }
        }
        this.Ak(this.view)
      }
    }
    var RZ = gx(40219);
    const AZ = [{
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

    function xP(xx) {
      var px;
      let {
        controller: gx
      } = xx;
      (0, vx.h)(rZ, null);
      const Zx = null === (px = gx.getView()) || void 0 === px ? void 0 : px.job;
      return "marketDeliver" !== (null === Zx || void 0 === Zx ? void 0 : Zx.kind) ? null : (0, qx.jsx)(lx.g, {
        placement: "topCentre",
        children: (0, qx.jsx)(pP, {
          endsAt: Zx.endsAt,
          delivered: Zx.delivered
        })
      })
    }

    function pP(xx) {
      let {
        endsAt: px,
        delivered: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)(), Ux = (0, RZ.e)(px), bx = (0, Px.useRef)(null), Fx = (0, Px.useRef)(null), fx = (0, Px.useRef)({
        endsAt: px,
        delivered: gx
      }), [zx, sx] = (0, Px.useState)(null);
      return (0, Px.useLayoutEffect)((() => {
        const xx = gx > fx.current.delivered ? Math.round((px - fx.current.endsAt) / 1e3) : 0;
        var Zx;
        (fx.current = {
          endsAt: px,
          delivered: gx
        }, xx <= 0) || (sx((px => {
          var gx;
          return {
            seconds: xx,
            token: (null !== (gx = null === px || void 0 === px ? void 0 : px.token) && void 0 !== gx ? gx : 0) + 1
          }
        })), (0, kx.e)() || (null === (Zx = Fx.current) || void 0 === Zx || Zx.cancel(), Fx.current = bx.current.animate(AZ, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [px, gx]), (0, Px.useEffect)((() => () => {
        var xx;
        null === (xx = Fx.current) || void 0 === xx || xx.cancel()
      }), []), (0, qx.jsxs)("div", {
        className: Nx()("GreenvilleMarketCountdown Market", {
          Urgent: Ux < 10
        }),
        role: "timer",
        children: [(0, qx.jsx)("div", {
          ref: bx,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, RZ.c)(Ux)
        }), null !== zx && (0, qx.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            sx(null)
          },
          children: Zx("greenvilleGame:marketCountdownAdded", {
            seconds: zx.seconds
          })
        }, zx.token)]
      })
    }

    function gP(xx) {
      var px;
      let {
        controller: gx
      } = xx;
      (0, vx.h)(rZ, null);
      const Zx = null === (px = gx.getView()) || void 0 === px ? void 0 : px.job;
      return Zx ? (0, qx.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === Zx.kind && (0, qx.jsx)(UP, {
          shift: Zx
        }), "marketDeliver" !== Zx.kind && (0, qx.jsx)(ZP, {
          task: Zx
        })]
      }) : null
    }

    function ZP(xx) {
      let {
        task: px
      } = xx;
      const {
        t: gx
      } = (0, yx.D)(), Zx = "marketPick" === px.kind && px.goods.every((xx => {
        let [, px] = xx;
        return 0 === px
      }));
      return (0, qx.jsxs)(qx.Fragment, {
        children: [(0, qx.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: gx("marketPick" === px.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, qx.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: px.goods.map((xx => {
            let [px, Zx, Px] = xx;
            return (0, qx.jsxs)("li", {
              className: Nx()("GreenvilleTrackerRow", {
                Done: 0 === Zx
              }),
              children: [(0, qx.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, qx.jsx)(Ix.d, {
                  itemName: px,
                  amount: 0
                })
              }), (0, qx.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, FZ.f)(gx, px)
              }), (0, qx.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Px - Zx, "/", Px]
              })]
            }, px)
          }))
        }), Zx && (0, qx.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: gx("greenvilleGame:marketPanelReturn")
        }), (0, qx.jsx)(PP, {
          speedyEndsAt: px.speedyEndsAt,
          onTimeEndsAt: px.onTimeEndsAt
        })]
      })
    }

    function PP(xx) {
      let {
        speedyEndsAt: px,
        onTimeEndsAt: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)(), Px = (0, RZ.e)(px), Ux = (0, RZ.e)(gx);
      return Px > 0 ? (0, qx.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: Zx("greenvilleGame:marketPanelSpeedy", {
          seconds: Px
        })
      }) : Ux > 0 ? (0, qx.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: Zx("greenvilleGame:marketPanelOnTime", {
          seconds: Ux
        })
      }) : null
    }

    function UP(xx) {
      let {
        shift: px
      } = xx;
      const {
        t: gx
      } = (0, yx.D)();
      return (0, qx.jsxs)(qx.Fragment, {
        children: [(0, qx.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: gx("greenvilleGame:marketPanelDeliveries")
        }), (0, qx.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, qx.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, qx.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: gx("greenvilleGame:marketPanelParcels")
            }), (0, qx.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: px.parcelsLeft
            })]
          }), (0, qx.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, qx.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: gx("greenvilleGame:marketPanelDelivered")
            }), (0, qx.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: px.delivered
            })]
          }), (0, qx.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, qx.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: gx("greenvilleGame:marketPanelEarned")
            }), (0, qx.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, qx.jsx)(Ix.d, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, qx.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, xp.e)(px.gold)
            })]
          })]
        }), 0 === px.parcelsLeft && (0, qx.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: gx("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var bP = gx(42174);
    const FP = [1, .8, .2],
      fP = .02,
      zP = [];
    class kP {
      constructor(xx, px) {
        this.api = xx, this.market = px, this.shelves = zP, this.goods = new Map
      }
      frame() {
        var xx;
        const px = null === (xx = this.market.getView()) || void 0 === xx ? void 0 : xx.job,
          gx = "marketPick" === (null === px || void 0 === px ? void 0 : px.kind) ? px.shelves : zP;
        if (gx !== this.shelves) {
          this.shelves = gx;
          for (const [xx, px] of this.goods) {
            gx.some((px => {
              let [gx] = px;
              return gx === xx
            })) || (this.disposeMeshes(px), this.goods.delete(xx))
          }
          for (const [xx, px] of gx) this.goods.has(xx) || this.goods.set(xx, [this.buildMesh(px, !1), this.buildMesh(px, !0)])
        }
      }
      dispose() {
        for (const xx of this.goods.values()) this.disposeMeshes(xx);
        this.goods.clear(), this.shelves = zP
      }
      buildMesh(xx, px) {
        const gx = [xx[0], xx[1], xx[2]],
          Zx = [],
          Px = [];
        for (let Ux = 0; Ux < xx.length; Ux += 6) {
          const bx = [xx[Ux] - gx[0] - fP, xx[Ux + 1] - gx[1] - fP, xx[Ux + 2] - gx[2] - fP],
            Fx = [xx[Ux + 3] - gx[0] + fP, xx[Ux + 4] - gx[1] + fP, xx[Ux + 5] - gx[2] + fP],
            fx = [Fx[0] - bx[0], Fx[1] - bx[1], Fx[2] - bx[2]],
            zx = [(bx[0] + Fx[0]) / 2, (bx[1] + Fx[1]) / 2, (bx[2] + Fx[2]) / 2];
          px ? (0, bP.d)(Zx, Px, zx, fx, .06) : (0, bP.i)(Zx, Px, zx, fx)
        }
        return this.api.createGameMesh({
          positions: Zx,
          indices: Px
        }, {
          rgb: FP,
          alpha: px ? .85 : .14
        }, gx)
      }
      disposeMeshes(xx) {
        for (const px of xx) this.api.disposeGameMesh(px)
      }
    }
    const sP = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      aP = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function wP(xx) {
      let {
        market: px,
        markers: gx
      } = xx;
      (0, vx.h)(rZ, null);
      const Zx = px.getView();
      if (null === Zx || void 0 === Zx || !Zx.waypoints.length) return null;
      const {
        job: Px,
        waypoints: Ux
      } = Zx, bx = "marketDeliver" === Px.kind ? [] : Px.goods;
      return (0, qx.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: Ux.map((xx => {
          var px, Zx;
          return (0, qx.jsx)(NP, {
            waypoint: xx,
            left: null !== (px = null === (Zx = bx.find((px => {
              let [gx] = px;
              return gx === xx.item
            }))) || void 0 === Zx ? void 0 : Zx[1]) && void 0 !== px ? px : null,
            bind: gx.waypoints.bindMarker(xx.key)
          }, xx.key)
        }))
      })
    }

    function NP(xx) {
      let {
        waypoint: {
          icon: px,
          item: gx,
          label: Zx
        },
        left: Px,
        bind: Ux
      } = xx;
      return (0, qx.jsxs)(lP, {
        bind: Ux,
        look: aP[px],
        label: Zx,
        children: [null !== gx && (0, qx.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, qx.jsx)(Ix.d, {
            itemName: gx,
            amount: 0
          })
        }), null !== Px && (0, qx.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", Px]
        }), null === gx && (0, qx.jsx)(Yp.b, {
          name: sP[px]
        })]
      })
    }

    function lP(xx) {
      let {
        bind: px,
        look: gx,
        label: Zx,
        extra: Px,
        children: Ux
      } = xx;
      return (0, qx.jsxs)("div", {
        ref: px,
        className: Nx()("GreenvilleMarketWaypoint", {
          House: "house" === gx,
          Shelf: "shelf" === gx
        }),
        children: ["house" === gx && (0, qx.jsx)(IP, {}), (0, qx.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: Ux
        }), Px, (0, qx.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== Zx && (0, qx.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: Zx
          }), (0, qx.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function IP() {
      const xx = (0, Px.useRef)(null);
      return (0, Mg.d)(xx), (0, qx.jsx)("span", {
        ref: xx,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const cP = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class vP {
      constructor(xx) {
        this.market = xx, this.waypoints = new zx.c(cP, "greenvilleGame:marketDistance")
      }
      frame(xx, px) {
        this.waypoints.setRender(xx);
        const gx = this.market.getView();
        if (gx && this.waypoints.hasMarkers())
          for (const {
              key: Zx,
              icon: Px,
              target: Ux
            }
            of gx.waypoints) {
            const [xx, bx, Fx] = Ux;
            if (this.waypoints.update(Zx, xx, bx + 1, Fx, px), "marketShelf" === Px && "marketPick" === gx.job.kind) {
              const gx = null !== px && Math.hypot(xx - px[0], Fx - px[2]) < 6;
              this.waypoints.toggleClass(Zx, "Near", gx)
            }
          }
      }
    }
    const dP = "greenvilleMapView",
      YP = {
        open: !1
      };
    class qP extends Ip {
      constructor(xx, px, gx) {
        super(YP, xx, px), this.nav = gx, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(xx) {
        super.set(xx), this.nav.setFullMapOpen(xx.open)
      }
    }
    var hP = gx(42352),
      nP = gx(42342);
    const oP = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function LP(xx, px) {
      return px.map(((px, gx) => {
        const Zx = px.lastIndexOf(" "),
          Px = px.slice(Zx + 1);
        let Ux = oP[Px];
        return void 0 === Ux && (console.warn(`Greenville street "${px}" has no suffix abbreviation`), Ux = Px), {
          axis: xx,
          line: gx,
          name: px,
          shortName: px.slice(0, Zx),
          suffix: Ux
        }
      }))
    }
    const TP = {
        eastWest: LP("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: LP("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      CP = {
        kind: "outside"
      };

    function HP(xx, px, gx) {
      return 100 * (xx + 1) + px + (gx ? 1 : 0)
    }

    function BP(xx, px, gx, Zx) {
      return {
        x0: qZ + xx,
        z0: qZ + px,
        x1: qZ + xx + gx - 1,
        z1: qZ + px + Zx - 1
      }
    }
    let eP = null;

    function XP(xx, px, gx, Zx) {
      if (Zx && "outside" !== Zx.kind) {
        const {
          box: gx
        } = Zx;
        if (!LZ(gx, xx, px) && LZ({
            x0: gx.x0 - 2,
            z0: gx.z0 - 2,
            x1: gx.x1 + 2,
            z1: gx.z1 + 2
          }, xx, px)) return Zx
      }
      return function(xx, px, gx) {
        const {
          eastWest: Zx,
          northSouth: Px
        } = TP;
        switch (xx.kind) {
          case "outside":
            return CP;
          case "street": {
            const px = xx.segment * nZ + hZ,
              gx = xx.line * nZ;
            return {
              kind: "street",
              box: "eastWest" === xx.axis ? BP(px, gx, nZ - hZ, hZ) : BP(gx, px, hZ, nZ - hZ),
              street: TP[xx.axis][xx.line],
              block: 100 * (xx.segment + 1)
            }
          }
          case "junction": {
            const Ux = BP(xx.column * nZ, xx.row * nZ, hZ, hZ),
              bx = [Zx[xx.row], Px[xx.column]],
              Fx = "street" === (null === gx || void 0 === gx ? void 0 : gx.kind) ? gx.street : "junction" === (null === gx || void 0 === gx ? void 0 : gx.kind) ? gx.along : null,
              fx = Fx && bx.includes(Fx) ? Fx : Math.abs(Math.sin(px)) > Math.abs(Math.cos(px)) ? bx[0] : bx[1];
            return {
              kind: "junction",
              box: Ux,
              along: fx,
              cross: fx === bx[0] ? bx[1] : bx[0]
            }
          }
          case "plot": {
            const px = xx.column * nZ + hZ + xx.dx * hZ,
              gx = xx.row * nZ + hZ + xx.dz * hZ,
              Px = 0 === xx.dz;
            return {
              kind: "plot",
              box: BP(px, gx, hZ, hZ),
              plotId: (Ux = (qZ + px) / hZ, bx = (qZ + gx) / hZ, eP || (eP = new Map(BZ().map(((xx, px) => {
                let {
                  chunk: gx
                } = xx;
                return [`${gx[0]},${gx[2]}`, px + 1]
              })))), eP.get(`${Ux},${bx}`)),
              number: HP(xx.column, 0 === xx.dx ? 30 : 70, Px),
              street: Zx[Px ? xx.row : xx.row + 1],
              neighbourhood: xx.neighbourhood
            }
          }
          case "tile": {
            const {
              column: px,
              row: gx,
              district: Px
            } = xx;
            return {
              kind: "tile",
              box: BP(px * nZ + hZ, gx * nZ + hZ, nZ - hZ, nZ - hZ),
              district: Px,
              number: HP(px, 50, !0),
              street: Zx[gx]
            }
          }
        }
        var Ux, bx
      }(function(xx, px) {
        const gx = xx - qZ,
          Zx = px - qZ;
        if (gx < 0 || Zx < 0 || gx >= oZ || Zx >= oZ) return {
          kind: "outside"
        };
        const Px = Math.floor(gx / nZ),
          Ux = Math.floor(Zx / nZ),
          bx = gx - Px * nZ - hZ,
          Fx = Zx - Ux * nZ - hZ;
        if (bx < 0 && Fx < 0) return {
          kind: "junction",
          column: Px,
          row: Ux
        };
        if (Fx < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Ux,
          segment: Px
        };
        if (bx < 0) return {
          kind: "street",
          axis: "northSouth",
          line: Px,
          segment: Ux
        };
        const fx = TZ[Ux][Px];
        return "residential" === fx.kind ? {
          kind: "plot",
          column: Px,
          row: Ux,
          dx: Math.floor(bx / hZ),
          dz: Math.floor(Fx / hZ),
          neighbourhood: fx.name
        } : {
          kind: "tile",
          column: Px,
          row: Ux,
          district: fx.district
        }
      }(xx, px), gx, Zx)
    }

    function yP(xx) {
      switch (xx.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${xx.along.name}|${xx.cross.name}`;
        case "plot":
        case "tile":
          return `${xx.kind}|${xx.number}|${xx.street.name}`;
        case "street":
          return `street|${xx.block}|${xx.street.name}`
      }
    }
    const DP = vZ.f.Is,
      JP = {
        origin: qZ,
        size: oZ,
        Rg: -2 * DP,
        Ag: 4 * DP
      },
      QP = new Set(["quarry", "industry"]);
    const KP = {
        origin: 1562 * DP,
        size: 13 * DP,
        Rg: 0,
        Ag: 5 * DP
      },
      WP = gx.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var tP = gx(42252),
      OP = gx(42345),
      VP = gx(43326),
      MP = gx(43321),
      GP = gx(943);
    const SP = vZ.f.Is;
    class uP {
      constructor(xx, px, gx) {
        this.api = xx, this.map = px, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(SP, SP), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.DN = !1, this.ids = new Uint16Array(SP * SP), this.tops = new Int32Array(SP * SP), this.edgeIds = new Uint16Array(SP), this.edgeTops = new Int32Array(SP), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = xx => {
          this.cancelIdle = null;
          let px = !1;
          const gx = performance.now();
          let Zx = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const Px of this.order) {
              if (!this.readVersions(Px)) continue;
              const Ux = !xx.didTimeout && xx.timeRemaining() < 2;
              if (!Zx && (Ux || performance.now() - gx > 6)) {
                px = !0;
                break
              }
              Zx = !1, this.versions.set(this.current, Px * this.layers), this.paint(Px % this.columns, Math.floor(Px / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(px ? 0 : 500)
        };
        const {
          origin: Zx,
          size: Px,
          Rg: Ux,
          Ag: bx
        } = px.area;
        this.columns = Px / SP, this.lowestLayer = Ux / SP, this.layers = (bx - Ux) / SP, this.plots = new Set(gx.map((xx => {
          let {
            chunkX: px,
            chunkZ: gx
          } = xx;
          return gx * this.columns + px
        }))), this.heights = new Int32Array(Px * Px).fill(VP.g), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = Px, this.canvas.height = Px, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== gx.length ? (this.focusOn(Zx + Px / 2, Zx + Px / 2), Promise.all([(0, MP.e)(), this.drawBakedMap()]).then((xx => {
          let [px] = xx;
          this.colours = {
            lookup: px,
            drawn: px.getDrawnIds()
          }
        }), (xx => {
          console.error("Greenville map: block colours failed to load", xx)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(xx) {
        this.host = xx, null === xx || void 0 === xx || xx.replaceChildren(this.canvas)
      }
      focusOn(xx, px) {
        const {
          columns: gx
        } = this, {
          origin: Zx
        } = this.map.area, Px = Math.min(gx - 1, Math.max(0, Math.floor((xx - Zx) / SP))), Ux = Math.min(gx - 1, Math.max(0, Math.floor((px - Zx) / SP)));
        Px === this.focus.column && Ux === this.focus.row || (this.focus = {
          column: Px,
          row: Ux
        }, this.order = [...this.plots].sort(((xx, px) => Math.hypot(xx % gx - Px, Math.floor(xx / gx) - Ux) - Math.hypot(px % gx - Px, Math.floor(px / gx) - Ux))))
      }
      forget(xx, px) {
        const gx = px * this.columns + xx;
        this.stale[gx] = 1, this.versions.fill(NaN, gx * this.layers, (gx + 1) * this.layers)
      }
      dispose() {
        var xx, px;
        null !== this.timer && clearTimeout(this.timer), null === (xx = this.cancelIdle) || void 0 === xx || xx.call(this), this.host = null, this.DN = !0, null === (px = this.baked) || void 0 === px || px.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const xx = await fetch(this.map.imageUrl);
          if (!xx.ok) throw new Error(`HTTP ${xx.status}`);
          const px = await createImageBitmap(await xx.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.DN) return void px.close();
          this.baked = px, this.context.drawImage(px, 0, 0)
        } catch (xx) {
          console.error("Greenville map: the baked map failed to load", xx)
        }
      }
      schedule(xx) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, GP.e)(this.pass, {
            timeoutMs: 1e3
          })
        }), xx)
      }
      readVersions(xx) {
        const {
          origin: px
        } = this.map.area, gx = px / SP + xx % this.columns, Zx = px / SP + Math.floor(xx / this.columns);
        let Px = !1;
        for (let bx = 0; bx < this.layers; bx++) {
          var Ux;
          const px = null !== (Ux = this.api.getChunkVersion(gx, this.lowestLayer + bx, Zx)) && void 0 !== Ux ? Ux : 0;
          this.current[bx] = px, Px ||= px !== this.versions[xx * this.layers + bx]
        }
        return Px
      }
      repaintIfPainted(xx, px) {
        const gx = px * this.columns + xx;
        xx < this.columns && px < this.columns && 1 === this.painted[gx] && this.versions.fill(NaN, gx * this.layers, (gx + 1) * this.layers)
      }
      storeHeights(xx, px) {
        const {
          size: gx
        } = this.map.area;
        let Zx = !1,
          Px = !1;
        for (let Ux = 0; Ux < this.ids.length; Ux++) {
          const bx = Ux % SP,
            Fx = Math.floor(Ux / SP),
            fx = (px * SP + Fx) * gx + xx * SP + bx,
            zx = 0 === this.ids[Ux] ? VP.g : this.tops[Ux];
          this.heights[fx] !== zx && (Zx ||= bx === SP - 1, Px ||= Fx === SP - 1, this.heights[fx] = zx)
        }
        Zx && this.repaintIfPainted(xx + 1, px), Px && this.repaintIfPainted(xx, px + 1)
      }
      readEdgeHeights(xx, px, gx, Zx, Px) {
        const {
          origin: Ux,
          size: bx,
          Rg: Fx,
          Ag: fx
        } = this.map.area;
        this.api.readColumnTops(xx, px, gx, Zx, Fx, fx, Px, this.edgeIds, this.edgeTops);
        const zx = gx - xx;
        for (let kx = 0; kx < SP; kx++) {
          const gx = (px - Ux + Math.floor(kx / zx)) * bx + xx - Ux + kx % zx;
          this.heights[gx] = 0 === this.edgeIds[kx] ? VP.g : this.edgeTops[kx]
        }
      }
      paint(xx, px, gx, Zx) {
        const {
          origin: Px,
          size: Ux,
          Rg: bx,
          Ag: Fx
        } = this.map.area, fx = px * this.columns + xx, zx = 1 === this.stale[fx];
        this.stale[fx] = 0;
        const kx = Px + xx * SP,
          sx = Px + px * SP,
          ax = Ux - (xx + 1) * SP,
          {
            ids: wx,
            tops: Nx,
            heights: lx
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(zx && (this.context.clearRect(ax, px * SP, SP, SP), this.baked && this.context.drawImage(this.baked, ax, px * SP, SP, SP, ax, px * SP, SP, SP), wx.fill(0), this.storeHeights(xx, px)));
        this.painted[fx] = 1, this.api.readColumnTops(kx, sx, kx + SP, sx + SP, bx, Fx, Zx, wx, Nx), this.storeHeights(xx, px), this.plots.has(fx - 1) || this.readEdgeHeights(kx - 1, sx, kx, sx + SP, Zx), this.plots.has(fx - this.columns) || this.readEdgeHeights(kx, sx - 1, kx + SP, sx, Zx);
        const Ix = this.image.data;
        for (let cx = 0; cx < SP; cx++)
          for (let Zx = 0; Zx < SP; Zx++) {
            const Px = 4 * (cx * SP + SP - 1 - Zx),
              bx = wx[cx * SP + Zx];
            if (0 === bx) {
              Ix[Px + 3] = 0;
              continue
            }
            const Fx = xx * SP + Zx,
              fx = px * SP + cx;
            gx.drawPixel(Ix, Px, bx, Nx[cx * SP + Zx], lx[(fx - 1) * Ux + Fx], lx[fx * Ux + Fx - 1])
          }
        this.context.putImageData(this.image, ax, px * SP)
      }
    }
    const iP = 5 * Math.PI / 180,
      rP = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class mP {
      constructor(xx) {
        this.onTerrainHost = xx, this.terrainHost = null, this.ys = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...rP
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = xx => {
          this.terrainHost = xx, this.onTerrainHost()
        }, this.mountWorld = xx => {
          var px;
          this.ys = xx, this.written = {
            ...rP
          }, null === (px = this.worldResize) || void 0 === px || px.disconnect(), this.worldResize = null, xx && (this.worldResize = new ResizeObserver((xx => {
            let [px] = xx;
            this.worldPx = {
              width: px.contentRect.width,
              height: px.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(xx))
        }, this.mountArrow = xx => {
          var px;
          this.arrowTrack = xx, this.arrow = null !== (px = null === xx || void 0 === xx ? void 0 : xx.querySelector(".GreenvilleNavArrow")) && void 0 !== px ? px : null, this.written = {
            ...rP
          }
        }, this.mountGoal = xx => {
          this.goalTrack = xx, xx && (xx.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(xx) {
        this.goal = xx, this.goalTrack && (this.goalTrack.hidden = null === xx), this.written.left = NaN
      }
      write(xx, px, gx, Zx, Px, Ux, bx) {
        const {
          ys: Fx,
          arrowTrack: fx,
          arrow: zx,
          written: kx
        } = this;
        if (!Fx || !fx || !zx) return;
        const sx = Math.abs(Math.atan2(Math.sin(gx - kx.heading), Math.cos(gx - kx.heading))),
          ax = Ux !== kx.scale,
          {
            width: wx,
            height: Nx
          } = this.worldPx,
          lx = ax || !(Math.hypot((Zx - kx.left) * wx, (Px - kx.top) * Nx) < 1),
          Ix = ax || !(Math.hypot(xx - kx.u, px - kx.v) * Math.min(wx, Nx) * Ux < 1);
        lx && (this.written.left = Zx, this.written.top = Px, Fx.style.transform = `translate(${100*Zx}%, ${100*Px}%) scale(${Ux})`, this.writeGoal(Zx, Px, Ux)), Ix && (this.written.u = xx, this.written.v = px, fx.style.transform = `translate(${100*xx}%, ${100*px}%)`), (ax || sx >= iP) && (zx.style.transform = `translate(-50%, -50%) scale(${1/Ux}) rotate(${180+180*gx/Math.PI}deg)`, this.written.heading = gx), ax && (Fx.style.setProperty("--greenville-map-unzoom", String(1 / Ux)), Fx.style.setProperty("--greenville-map-fade", String(bx)), this.written.scale = Ux)
      }
      writeGoal(xx, px, gx) {
        const {
          goal: Zx,
          goalTrack: Px
        } = this;
        if (!Zx || !Px) return;
        const Ux = xx + Zx[0] * gx - .5,
          bx = px + Zx[1] * gx - .5,
          Fx = Math.min(1, .4 / Math.max(Math.abs(Ux), Math.abs(bx)));
        Px.style.transform = `translate(${100*(.5+Ux*Fx)}%, ${100*(.5+bx*Fx)}%)`
      }
    }
    const EP = "greenvilleNavAddress",
      jP = "greenvilleNavPlots",
      RP = "greenvilleNavMarkers",
      AP = {
        kind: "outside"
      };
    class xU {
      constructor(xx, px, gx, Zx) {
        this.map = xx, this.publishAddress = px, this.publishPlots = gx, this.publishMarkers = Zx, this.address = AP, this.addressKey = yP(AP), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = OP.d, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new mP(this.placeTerrain), this.fullMap = new mP(this.placeTerrain);
        const {
          origin: Px,
          size: Ux
        } = xx.area;
        this.logLocalScale = Math.log(Ux / 80), this.plots = {
          plots: (xx.city ? BZ() : []).map(((xx, px) => {
            let {
              chunk: gx,
              facing: Zx
            } = xx;
            return {
              plotId: px + 1,
              chunkX: gx[0] - Px / vZ.f.Is,
              chunkZ: gx[2] - Px / vZ.f.Is,
              facing: Zx,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(xx) {
        this.terrain = new uP(xx, this.map, this.plots.plots)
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
      setGoal(xx) {
        const {
          origin: px,
          size: gx
        } = this.map.area;
        this.minimap.setGoal(xx && [(px + gx - xx.x) / gx, (xx.z - px) / gx])
      }
      Ls(xx) {
        const px = [...this.plots.plots];
        for (const [Ux, bx, Fx] of "plotsAll" === xx[0] ? xx[1] : [xx[1]]) {
          const xx = px[Ux - 1];
          var gx;
          if (xx.state === bx && xx.mine === Fx || (px[Ux - 1] = {
              ...xx,
              state: bx,
              mine: Fx
            }), xx.state !== bx) null === (gx = this.terrain) || void 0 === gx || gx.forget(xx.chunkX, xx.chunkZ)
        }
        this.plots = {
          plots: px,
          animate: "plotsOne" === xx[0]
        };
        const Zx = px.find((xx => xx.mine)),
          Px = this.map.area.origin / vZ.f.Is;
        this.homeGate = Zx ? function(xx, px, gx) {
          const Zx = xx[0] * YZ,
            Px = xx[2] * YZ,
            Ux = YZ / 2 + .5;
          return "north" === px ? [Zx + Ux, Px - gx] : [Zx + YZ - Ux, Px + YZ + gx]
        }([Zx.chunkX + Px, 0, Zx.chunkZ + Px], Zx.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(xx) {
        this.markers = xx.map((xx => {
          const [px, gx] = [this.toMapUnits(xx[2]), this.toMapUnits(xx[3])];
          return "mapPlace" === xx[0] ? {
            kind: "place",
            place: xx[1],
            x: px,
            z: gx
          } : {
            kind: "npc",
            face: null === xx[1] ? "npc" : `npc_${xx[1]}`,
            x: px,
            z: gx
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(xx) {
        xx !== this.fullMapOpen && (this.fullMapOpen = xx, this.fullMapZoom = OP.d, this.placeTerrain())
      }
      setFullMapZoom(xx) {
        this.fullMapZoom = xx
      }
      frame(xx, px, gx) {
        if (!px) return;
        const Zx = Math.floor(px[0]),
          Px = Math.floor(px[1]),
          Ux = Math.floor(px[2]),
          {
            origin: bx,
            size: Fx
          } = this.map.area;
        if (Zx !== this.block.x || Px !== this.block.y || Ux !== this.block.z) {
          Zx === this.block.x && Ux === this.block.z || (this.terrain.focusOn(Zx, Ux), this.address = XP(Zx, Ux, xx.cameraHeading, this.address)), this.block = {
            x: Zx,
            y: Px,
            z: Ux
          };
          const px = this.map.city && (fx = this.address, zx = Px, kx = this.inSewers, !(zx >= (kx ? -1 : -3)) && ("street" === fx.kind || "junction" === fx.kind || "tile" === fx.kind && !QP.has(fx.district))),
            gx = yP(this.address);
          gx === this.addressKey && px === this.inSewers || (this.addressKey = gx, this.inSewers = px, this.publishAddress(this.address))
        }
        var fx, zx, kx;
        const sx = performance.now(),
          ax = function(xx, px, gx, Zx) {
            return !xx || Zx || "tile" === px.kind && "quarry" === px.district ? 1 : gx || "plot" !== px.kind && "tile" !== px.kind ? 0 : 1
          }(this.map.city, this.address, gx, this.inSewers);
        if (this.zoom !== ax) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const xx = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(sx - this.lastFrameMs) / 150);
          this.zoom += (ax - this.zoom) * (Number.isNaN(xx) ? 1 : xx), Math.abs(ax - this.zoom) < .002 && (this.zoom = ax)
        }
        this.lastFrameMs = sx;
        const wx = (bx + Fx - px[0]) / Fx,
          Nx = (px[2] - bx) / Fx,
          lx = xx.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: xx,
            x: px,
            y: gx
          } = this.fullMapZoom;
          this.fullMap.write(wx, Nx, lx, px, gx, xx, 0)
        } else if (this.isMapShown()) {
          const xx = Math.exp(this.zoom * this.logLocalScale),
            px = wx + (.5 - wx) * this.zoom - wx * xx,
            gx = Nx + (.5 - Nx) * this.zoom - Nx * xx;
          this.minimap.write(wx, Nx, lx, px, gx, xx, this.zoom)
        }
      }
      toMapUnits(xx) {
        return (xx - this.map.area.origin) / vZ.f.Is
      }
    }
    const pU = oZ / vZ.f.Is,
      gU = `matrix(-1 0 0 1 ${pU} 0)`,
      ZU = .08,
      PU = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      UU = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      bU = {
        quarry: eZ.mining,
        industry: eZ.demolition,
        market: eZ.market,
        lumberMill: eZ.woodcutting,
        farm: eZ.farming,
        dealership: "Light Blue Car"
      },
      FU = {
        drillBay: eZ.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: eZ.demolition,
        farmField: eZ.farming,
        woods: eZ.woodcutting
      },
      fU = TZ.flatMap(((xx, px) => xx.map(((xx, gx) => ({
        tile: xx,
        x: 1 + 3 * gx,
        z: 1 + 3 * px
      }))))),
      zU = fU.flatMap((xx => {
        let {
          tile: px,
          x: gx,
          z: Zx
        } = xx;
        return "residential" === px.kind ? [] : [{
          tile: px,
          x: gx,
          z: Zx
        }]
      })),
      kU = fU.flatMap((xx => {
        let {
          tile: px,
          x: gx,
          z: Zx
        } = xx;
        return "residential" === px.kind ? [{
          name: px.name,
          x: gx,
          z: Zx
        }] : []
      })),
      sU = [...TP.eastWest, ...TP.northSouth],
      aU = {
        "--greenville-sewers-fog": 32 / (2 * oZ) * 100 + "%"
      },
      wU = {
        "--greenville-map-tile": 2 / pU * 100 + "cqw"
      };

    function NU(xx, px) {
      return {
        left: (pU - xx) / pU * 100 + "%",
        top: px / pU * 100 + "%"
      }
    }

    function lU(xx) {
      let {
        axis: px,
        line: gx
      } = xx;
      const Zx = .3,
        Px = 3 * gx + Zx,
        Ux = pU - .6;
      return "eastWest" === px ? {
        x: Zx,
        y: Px,
        width: Ux,
        height: .4
      } : {
        x: Px,
        y: Zx,
        width: .4,
        height: Ux
      }
    }

    function IU(xx) {
      let {
        controller: px,
        full: gx = !1
      } = xx;
      const Zx = gx ? px.fullMap : px.minimap;
      (0, vx.h)(jP, null), (0, vx.h)(EP, null);
      const Px = px.isInSewers(),
        {
          plots: Ux,
          animate: bx
        } = px.getPlots(),
        {
          city: Fx
        } = px.map;
      return (0, qx.jsxs)("div", {
        className: Nx()("GreenvilleNavMap", {
          Full: gx,
          Sewers: Px
        }),
        style: gx ? wU : void 0,
        children: [(0, qx.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: Zx.mountWorld,
          children: (0, qx.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Fx && (0, qx.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${pU} ${pU}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, qx.jsxs)("g", {
                transform: gU,
                children: [(0, qx.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: pU,
                  height: pU
                }), sU.map((xx => (0, qx.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...lU(xx)
                }, xx.name))), zU.map((xx => {
                  let {
                    tile: px,
                    x: gx,
                    z: Zx
                  } = xx;
                  return (0, qx.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": px.district,
                    x: gx,
                    y: Zx,
                    width: 2,
                    height: 2
                  }, px.district)
                })), Ux.map((xx => (0, qx.jsx)(dU, {
                  plot: xx,
                  animate: bx
                }, xx.plotId)))]
              })
            }), (0, qx.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: Zx.mountTerrain
            }), Fx && (0, qx.jsxs)(qx.Fragment, {
              children: [(0, qx.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${pU} ${pU}`,
                preserveAspectRatio: "none",
                children: (0, qx.jsx)("g", {
                  transform: gU,
                  children: Ux.map((xx => (0, qx.jsx)("rect", {
                    className: Nx()("GreenvilleNavLot", {
                      Vacant: "vacant" === xx.state,
                      Loading: "loading" === xx.state,
                      Mine: xx.mine
                    }),
                    x: xx.chunkX + ZU,
                    y: xx.chunkZ + ZU,
                    width: .84,
                    height: .84
                  }, xx.plotId)))
                })
              }), Px && (0, qx.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: WP,
                alt: "",
                draggable: !1
              }), zU.map((xx => {
                let {
                  tile: px,
                  x: gx,
                  z: Zx
                } = xx;
                const Px = bU[px.district];
                return Px && (0, qx.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: NU(gx + 1, Zx + 1),
                  children: (0, qx.jsx)(Ix.d, {
                    itemName: Px,
                    amount: 0
                  })
                }, px.district)
              })), gx && (0, qx.jsx)(cU, {}), (0, qx.jsx)(vU, {
                controller: px
              })]
            }), (0, qx.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: Zx.mountArrow,
              children: [Px && (0, qx.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: aU
              }), (0, qx.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, qx.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, qx.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Ux.map((xx => xx.mine && (0, qx.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: NU(xx.chunkX + .5, xx.chunkZ + ("north" === xx.facing ? 0 : 1)),
              children: (0, qx.jsx)(Yp.b, {
                name: "house"
              })
            }, xx.plotId)))]
          })
        }), !gx && (0, qx.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: px.minimap.mountGoal,
          children: (0, qx.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, qx.jsx)(Yp.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function cU() {
      return (0, qx.jsxs)(qx.Fragment, {
        children: [zU.map((xx => {
          let {
            tile: px,
            x: gx,
            z: Zx
          } = xx;
          return (0, qx.jsx)("span", {
            className: Nx()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: px.district in bU
            }),
            style: NU(gx + 1, Zx + 1),
            children: CZ[px.district]
          }, px.district)
        })), kU.map((xx => {
          let {
            name: px,
            x: gx,
            z: Zx
          } = xx;
          return (0, qx.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: NU(gx + 1, Zx + 1),
            children: px
          }, px)
        }))]
      })
    }

    function vU(xx) {
      let {
        controller: px
      } = xx;
      return (0, vx.h)(RP, null), (0, qx.jsx)(qx.Fragment, {
        children: px.getMarkers().map(((xx, px) => (0, qx.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: NU(xx.x, xx.z),
          children: ["npc" === xx.kind && (0, qx.jsx)(tP.d, {
            icon: xx.face
          }), "place" === xx.kind && (0, qx.jsx)(Ix.d, {
            itemName: FU[xx.place],
            amount: 0
          })]
        }, px)))
      })
    }
    const dU = (0, Px.memo)((function(xx) {
      let {
        plot: px,
        animate: gx
      } = xx;
      const Zx = (0, Px.useRef)(null),
        Ux = (0, Px.useRef)(px.state),
        bx = (0, Px.useRef)(null);
      return (0, Px.useLayoutEffect)((() => {
        var xx;
        const Px = Ux.current;
        Ux.current = px.state, Px !== px.state && (null === (xx = bx.current) || void 0 === xx || xx.cancel(), gx && !(0, kx.e)() && ("built" === px.state ? bx.current = Zx.current.animate(PU, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === px.state && (bx.current = Zx.current.animate(UU, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [px.state]), (0, Px.useEffect)((() => () => {
        var xx;
        null === (xx = bx.current) || void 0 === xx || xx.cancel()
      }), []), (0, qx.jsxs)(qx.Fragment, {
        children: [(0, qx.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: px.chunkX + ZU,
          y: px.chunkZ + ZU,
          width: .84,
          height: .84
        }), (0, qx.jsx)("rect", {
          ref: Zx,
          className: Nx()("GreenvilleNavPlotRoof", {
            Loading: "loading" === px.state,
            Built: "built" === px.state,
            Mine: px.mine
          }),
          x: px.chunkX + ZU,
          y: px.chunkZ + ZU,
          width: .84,
          height: .84
        })]
      })
    }));

    function YU(xx) {
      let {
        controller: px,
        nav: gx
      } = xx;
      const Zx = (0, vx.h)(dP, px.getView()),
        {
          t: Ux
        } = (0, yx.D)(),
        bx = (0, Px.useRef)(null);
      return (0, qx.jsx)(Hp, {
        open: Zx.open,
        onDismiss: px.dismiss,
        title: Ux("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, qx.jsxs)("div", {
          ref: bx,
          className: "GreenvilleMapFrame",
          children: [(0, qx.jsx)(IU, {
            controller: gx,
            full: !0
          }), (0, qx.jsx)(qU, {
            frame: bx,
            nav: gx
          })]
        })
      })
    }

    function qU(xx) {
      let {
        frame: px,
        nav: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)(), Ux = (0, nP.c)(px, !0, "", 1);
      return (0, Px.useEffect)((() => {
        gx.setFullMapZoom(Ux.view)
      }), [gx, Ux.view]), (0, qx.jsx)(hP.e, {
        zoom: Ux,
        zoomInLabel: Zx("greenvilleGame:mapZoomIn"),
        zoomOutLabel: Zx("greenvilleGame:mapZoomOut")
      })
    }
    var hU = gx(1809);

    function nU(xx) {
      let {
        controller: px,
        onOpen: gx
      } = xx;
      const [Zx, Ux] = (0, Px.useState)((() => px.isMapShown()));
      (0, vx.g)(EP, (() => {
        Ux(px.isMapShown())
      }));
      const bx = (0, cx.c)(),
        {
          isTouchScreen: Fx
        } = (0, ex.p)(["isTouchScreen"]),
        {
          t: fx
        } = (0, yx.D)(),
        [zx, kx] = (0, Px.useState)(null);
      return function(xx) {
        (0, Px.useLayoutEffect)((() => {
          if (!xx) return;
          const px = xx.closest(".GreenvilleHudColumnStack"),
            gx = new ResizeObserver((() => {
              xx.offsetWidth > 0 && px.style.setProperty("--greenville-map-width", `${xx.offsetWidth}px`)
            }));
          return gx.observe(xx), () => {
            gx.disconnect()
          }
        }), [xx])
      }(zx), (0, qx.jsx)("div", {
        className: Nx()("GreenvilleNavRoom", {
          Hidden: bx || !Zx
        }),
        children: (0, qx.jsxs)("button", {
          ref: kx,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": fx("greenvilleGame:map"),
          ...(0, hU.g)(gx, "pointerup"),
          onMouseDown: xx => {
            xx.preventDefault()
          },
          children: [(0, qx.jsx)(IU, {
            controller: px
          }), (0, qx.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Fx && (0, qx.jsx)(Yp.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Fx && (0, qx.jsx)(Xx.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const oU = gx.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      LU = gx.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      TU = {
        area: JP,
        imageUrl: oU,
        city: !0
      },
      CU = {
        area: KP,
        imageUrl: LU,
        city: !1
      };

    function HU(xx) {
      return xx >= 75 ? "face-smile" : xx >= 50 ? "face-diagonal-mouth" : xx >= 25 ? "face-worried" : "face-dizzy"
    }

    function BU(xx) {
      const px = Math.round(xx);
      return `${px>0?"+":""}${px}%`
    }

    function eU(xx) {
      let {
        controller: px
      } = xx;
      (0, vx.h)(kZ, null);
      const gx = px.getMood();
      return gx ? (0, qx.jsx)(lx.g, {
        placement: "statBars",
        children: (0, qx.jsx)(XU, {
          mood: gx
        })
      }) : null
    }

    function XU(xx) {
      let {
        mood: px
      } = xx;
      const {
        t: gx
      } = (0, yx.D)(), Zx = function(xx) {
        const [, px] = (0, Px.useState)(0);
        return (0, Px.useEffect)((() => {
          const gx = xx - performance.now();
          if (gx <= 0) return;
          const Zx = window.setTimeout((() => {
            px((xx => xx + 1))
          }), gx);
          return () => {
            window.clearTimeout(Zx)
          }
        }), [xx]), xx > performance.now()
      }(px.restedEndsAt), {
        energy: Ux,
        breakEvenEnergy: bx,
        luckPercent: Fx
      } = px, fx = null !== Fx && void 0 !== Fx ? Fx : px.earningsPercent;
      return (0, qx.jsxs)("div", {
        className: Nx()("GreenvilleMoodChip", {
          Exhausted: Ux < 25,
          Rested: Zx,
          Tired: !Zx && Ux < bx && Ux >= 25,
          Drained: !Zx && Ux < 25
        }),
        role: "img",
        "aria-label": gx("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(Ux)
        }),
        children: [(0, qx.jsx)(Yp.b, {
          name: HU(Ux),
          className: "GreenvilleMoodChipFace"
        }), Zx && (0, qx.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: gx("greenvilleGame:moodRestedGlyph")
        }), (0, qx.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${bx}%`
          },
          children: [(0, qx.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, qx.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,Ux))/100})`
              }
            })
          }), (0, qx.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Fx && (0, qx.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, qx.jsx)(Ix.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, qx.jsxs)("span", {
          className: Nx()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(fx) > 0,
            Negative: Math.round(fx) < 0
          }),
          children: [null !== Fx && (0, qx.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: gx("greenvilleGame:luck")
          }), BU(fx)]
        }), px.adBoosted && (0, qx.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, qx.jsx)(Yp.b, {
            name: "bolt"
          })
        })]
      })
    }

    function yU(xx) {
      let {
        controller: px
      } = xx;
      (0, vx.h)(zZ, null);
      const gx = px.getPlace();
      return "hudHome" !== (null === gx || void 0 === gx ? void 0 : gx.kind) || null === gx.runStartedAt ? null : (0, qx.jsx)(lx.g, {
        placement: "topCentre",
        children: (0, qx.jsx)(DU, {
          startedAt: gx.runStartedAt
        })
      })
    }

    function DU(xx) {
      let {
        startedAt: px
      } = xx;
      const gx = Math.max(0, Math.floor(-(0, RZ.d)(px)));
      return (0, qx.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, qx.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(gx / 60), ":", String(gx % 60).padStart(2, "0")]
        })
      })
    }
    const JU = "greenvilleSmugglerView",
      QU = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class KU extends Ip {
      constructor(xx, px, gx, Zx) {
        super(QU, xx, px), this.onBought = Zx, this.purchases = void 0, this.day = 0, this.select = xx => {
          this.set({
            ...this.getView(),
            selected: xx
          })
        }, this.buy = xx => {
          const px = this.getView();
          px.open && this.purchases.ds() && !px.soldOutSlots.includes(xx) && this.purchases.push([this.day, xx])
        }, this.purchases = new Np(((xx, px) => {
          let [Zx, Px] = xx;
          gx(Zx, Px, px)
        }), (() => {}))
      }
      Ls(xx) {
        if ("close" === xx[0]) return void this.close();
        const [px, gx, Zx, Px, Ux, bx] = xx;
        null !== bx && this.purchases.takeAnswer(bx[0]);
        const Fx = this.getView();
        if ("update" === px && !Fx.open) return;
        this.day = gx;
        const fx = Zx.findIndex(((xx, px) => !Ux.includes(px)));
        let zx = "update" === px ? Fx : QU;
        if (null !== bx) {
          const [, xx, px] = bx;
          zx = {
            statusKey: null === xx ? px : "greenvilleGame:smugglerBought",
            boughtSlot: xx
          }
        }
        const kx = {
          open: !0,
          deals: Zx,
          soldOutSlots: Ux,
          selected: Fx.open ? Fx.selected : Math.max(0, fx),
          rotatesAtMs: Date.now() + Px,
          statusKey: zx.statusKey,
          boughtSlot: zx.boughtSlot
        };
        "open" === px ? this.show(kx) : this.set(kx), null !== bx && null !== bx[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var WU = gx(42361);
    const tU = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function OU(xx) {
      let {
        deal: px
      } = xx;
      const {
        t: gx
      } = (0, yx.D)(), [Zx, Px] = px;
      return (0, qx.jsxs)(qx.Fragment, {
        children: [(0, qx.jsx)(Tp, {
          item: Zx
        }), Px > 1 && ` ${gx("greenvilleGame:smugglerAmount",{amount:Px})}`]
      })
    }

    function VU(xx, px) {
      return xx.boughtSlot === px ? "bought" : xx.soldOutSlots.includes(px) ? "soldOut" : "forSale"
    }

    function MU(xx) {
      let [, , px, gx] = xx;
      return px < gx
    }

    function GU(xx) {
      let {
        state: px,
        deal: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)();
      return (0, qx.jsxs)(qx.Fragment, {
        children: ["bought" === px && (0, qx.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Zx("greenvilleGame:smugglerJustBought")
        }), "soldOut" === px && (0, qx.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: Zx("greenvilleGame:smugglerSoldOut")
        }), "forSale" === px && MU(gx) && (0, qx.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, qx.jsx)(Yp.b, {
            name: "cloud-fog"
          }), Zx("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const SU = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function uU(xx) {
      let {
        view: px,
        gold: gx,
        controller: Zx
      } = xx;
      const {
        t: Px
      } = (0, yx.D)(), Ux = px.selected, bx = px.deals[Ux], [Fx, , fx, zx] = bx, kx = VU(px, Ux), sx = fx > gx;
      return (0, qx.jsxs)(yp, {
        icon: (0, qx.jsx)(Cp, {
          item: Fx
        }),
        name: (0, qx.jsx)(OU, {
          deal: bx
        }),
        badges: (0, qx.jsx)(GU, {
          state: kx,
          deal: bx
        }),
        children: [(0, qx.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, qx.jsxs)("div", {
            children: [(0, qx.jsx)("dt", {
              children: Px("greenvilleGame:smugglerPrice")
            }), (0, qx.jsx)("dd", {
              children: (0, qx.jsx)(gg, {
                amount: fx,
                fullAmount: "forSale" === kx ? zx : fx,
                vk: "forSale" === kx ? gx : void 0
              })
            })]
          })
        }), (0, qx.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === kx && sx && (0, qx.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Px("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, qx.jsx)(qp.p, {
            disabled: "forSale" !== kx || sx,
            onClick: () => {
              Zx.buy(Ux)
            },
            children: Px(SU[kx])
          })]
        })]
      })
    }

    function iU(xx) {
      var px;
      let {
        controller: gx
      } = xx;
      const Zx = (0, vx.h)(JU, gx.getView()),
        Px = Up(),
        {
          t: Ux
        } = (0, yx.D)(),
        bx = (0, WU.e)(tU, Zx.rotatesAtMs, Zx.open);
      return 0 === Zx.deals.length ? null : (0, qx.jsxs)(Hp, {
        open: Zx.open,
        onDismiss: gx.dismiss,
        title: Ux("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, qx.jsx)(Pg, {
          children: (0, qx.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: bx
          })
        }),
        status: {
          speaker: Ux("greenvilleGame:smugglerName"),
          line: Ux(null !== (px = Zx.statusKey) && void 0 !== px ? px : "greenvilleGame:smugglerIntro")
        },
        children: [(0, qx.jsx)(ep, {
          roomy: !0,
          children: Zx.deals.map(((xx, px) => {
            const [Ux, , bx] = xx, Fx = VU(Zx, px);
            return (0, qx.jsxs)(Xp, {
              icon: (0, qx.jsx)(Cp, {
                item: Ux
              }),
              name: (0, qx.jsx)(OU, {
                deal: xx
              }),
              selected: px === Zx.selected,
              locked: "soldOut" === Fx,
              className: Nx()("GreenvilleSmugglerPocket", {
                Bought: "bought" === Fx
              }),
              onSelect: () => {
                gx.select(px)
              },
              children: [(0, qx.jsx)(GU, {
                state: Fx,
                deal: xx
              }), (0, qx.jsx)(gg, {
                amount: bx,
                vk: "forSale" === Fx ? Px : void 0,
                inTile: !0
              })]
            }, px)
          }))
        }), (0, qx.jsx)(uU, {
          view: Zx,
          gold: Px,
          controller: gx
        })]
      })
    }
    var rU = gx(37116);
    const mU = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      EU = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function jU(xx) {
      return xx ? `${xx.number}|${xx.street.name}` : ""
    }

    function RU(xx) {
      let {
        address: px,
        large: gx,
        rootRef: Zx
      } = xx;
      const Ux = function(xx) {
          switch (xx.kind) {
            case "junction":
              return [{
                street: xx.along,
                number: null
              }, {
                street: xx.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: xx.street,
                number: xx.number
              }, null];
            case "street":
              return [{
                street: xx.street,
                number: xx.block
              }, null]
          }
        }(px),
        bx = gx && "plot" === px.kind ? px.neighbourhood : null,
        Fx = (0, Px.useRef)(null),
        fx = (0, Px.useRef)(null),
        zx = (0, Px.useRef)(Ux),
        sx = (0, Px.useRef)({
          large: gx,
          top: 0,
          height: 0
        }),
        ax = (0, Px.useRef)([]),
        wx = (0, Px.useRef)(null);
      (0, Px.useLayoutEffect)((() => {
        const xx = zx.current;
        if (zx.current = Ux, (0, kx.e)()) return;
        const px = [];
        if (jU(xx[0]) !== jU(Ux[0]) && px.push(Fx.current.animate(mU, {
            duration: 180,
            easing: "ease-out"
          })), Ux[1] && !xx[1] && px.push(fx.current.animate(EU, {
            duration: 220,
            easing: "ease-out"
          })), px.length > 0) {
          for (const xx of ax.current) xx.cancel();
          ax.current = px
        }
      }), [jU(Ux[0]), jU(Ux[1])]), (0, Px.useLayoutEffect)((() => {
        var xx;
        const px = Zx.current,
          Px = sx.current;
        sx.current = {
          large: gx,
          top: px.offsetTop,
          height: px.offsetHeight
        }, Px.large === gx || 0 === Px.height || 0 === px.offsetHeight || (0, kx.e)() || (null === (xx = wx.current) || void 0 === xx || xx.cancel(), wx.current = px.animate([{
          transform: `translateY(${Px.top-px.offsetTop}px) scale(${Px.height/px.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [gx, bx, jU(Ux[0]), jU(Ux[1])]), (0, Px.useEffect)((() => {
        const xx = Zx.current,
          px = new ResizeObserver((() => {
            sx.current = {
              ...sx.current,
              top: xx.offsetTop,
              height: xx.offsetHeight
            }
          }));
        return px.observe(xx.parentElement), () => {
          var xx;
          px.disconnect();
          for (const px of ax.current) px.cancel();
          null === (xx = wx.current) || void 0 === xx || xx.cancel()
        }
      }), [Zx]);
      const [lx, Ix] = Ux;
      return (0, qx.jsxs)("div", {
        ref: Zx,
        className: Nx()("GreenvilleNavSign", {
          Large: gx
        }),
        children: [(0, qx.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== bx && (0, qx.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: bx
          }), (0, qx.jsx)(AU, {
            blade: lx,
            textRef: Fx
          })]
        }), Ix && (0, qx.jsx)("div", {
          ref: fx,
          className: "GreenvilleNavBlade",
          children: (0, qx.jsx)(AU, {
            blade: Ix
          })
        })]
      })
    }

    function AU(xx) {
      let {
        blade: px,
        textRef: gx
      } = xx;
      return (0, qx.jsxs)("span", {
        ref: gx,
        className: "GreenvilleNavBladeText",
        children: [null !== px.number && (0, qx.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: px.number
        }), (0, qx.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [px.street.shortName, " ", (0, qx.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: px.street.suffix
          })]
        })]
      })
    }
    const xb = "4rem",
      pb = `translateY(${xb}) scale(1.4)`,
      gb = [{
        transform: pb,
        opacity: 0
      }, {
        transform: pb,
        opacity: 1,
        offset: .12
      }, {
        transform: pb,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Zb = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Pb(xx) {
      var px;
      let {
        controller: gx,
        nav: Zx
      } = xx;
      (0, vx.h)(zZ, null), (0, vx.h)(EP, null);
      const {
        t: Ux
      } = (0, yx.D)(), bx = (0, cx.c)(), Fx = (0, Px.useRef)(null), fx = (0, Px.useRef)(null), zx = (0, Px.useRef)(null), sx = (0, Px.useRef)(null), ax = (0, Px.useRef)(null), wx = (0, Px.useRef)(null), Nx = (0, pg.g)("hiddenPlayerNames"), [Ix, dx] = (0, Px.useState)(null), {
        top: Yx,
        bottom: hx,
        belowToasts: nx
      } = (0, rU.q)(Ix, Ix, !1, !0), ox = gx.getPlace(), Lx = Zx.getAddress(), Tx = Zx.isInSewers(), Cx = ox && function(xx, px, gx, Zx, Px) {
        if (Zx) return {
          key: "sewers",
          name: xx("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (px.kind) {
          case "hudTown":
            return "city" !== px.place ? {
              key: px.place,
              name: xx(`greenvilleGame:${px.place}`),
              eyebrow: null
            } : "tile" === gx.kind ? {
              key: `place|${CZ[gx.district]}`,
              name: CZ[gx.district],
              eyebrow: null
            } : "outside" === gx.kind ? {
              key: "city|outside",
              name: xx("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const gx = yZ(xx, px.place);
            return {
              key: `place|${gx}`,
              name: gx,
              eyebrow: null
            }
          }
          case "hudHome": {
            const gx = px.isOwner ? xx("greenvilleGame:placeYourHouse") : xx("greenvilleGame:homePlayersHouse", {
                player: (0, cZ.e)(px.ownerName, Px)
              }),
              Zx = `home|${px.ownerName}|${px.houseName}`;
            return null === px.houseName ? {
              key: Zx,
              name: gx,
              eyebrow: null
            } : {
              key: Zx,
              name: px.houseName,
              eyebrow: gx
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: xx("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(Ux, ox, Lx, Tx, Nx), Hx = Cx ? Cx.key : null;
      (0, Px.useLayoutEffect)((() => {
        var xx, px, gx, Zx;
        if (null === Hx) return null === (gx = sx.current) || void 0 === gx || gx.cancel(), void(null === (Zx = ax.current) || void 0 === Zx || Zx.cancel());
        if (Fx.current === Hx) return;
        if (Fx.current = Hx, bx) return;
        const Px = (0, kx.e)();
        null === (xx = sx.current) || void 0 === xx || xx.cancel(), sx.current = fx.current.animate(Px ? Zb : gb, {
          duration: Px ? 400 : 2200
        }), null === (px = ax.current) || void 0 === px || px.cancel(), !Px && zx.current && (ax.current = zx.current.animate(function(xx) {
          const px = `0 calc(${xb} + ${(1.4-1)*xx}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: px,
            offset: .12
          }, {
            translate: px,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(fx.current.offsetHeight), {
          duration: 2200
        }))
      }), [Hx]), (0, Px.useLayoutEffect)((() => () => {
        var xx, px;
        null === (xx = sx.current) || void 0 === xx || xx.cancel(), null === (px = ax.current) || void 0 === px || px.cancel(), lx.r.set(null)
      }), []);
      const Bx = Ix && hx;
      if ((0, Px.useLayoutEffect)((() => {
          lx.r.set(Bx)
        }), [Bx]), !ox) return null;
      let ex = "outside" === Lx.kind || Tx ? null : Lx;
      return !Cx || "plot" !== Lx.kind && "tile" !== Lx.kind ? Cx && ex && (null === (px = wx.current) || void 0 === px ? void 0 : px.key) === Cx.key && (ex = wx.current.address) : wx.current = {
        key: Cx.key,
        address: Lx
      }, (0, qx.jsxs)("div", {
        ref: dx,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === Yx ? void 0 : `${Yx}px`,
          "--greenville-toasts-clearance": null === nx ? void 0 : `${nx}px`
        },
        children: [Cx && (0, qx.jsx)(Ub, {
          title: Cx,
          tagRef: fx,
          job: Tx || "hudJob" !== ox.kind ? null : ox,
          home: Tx || "hudHome" !== ox.kind ? null : ox,
          sewers: Tx
        }), ex && (0, qx.jsx)(RU, {
          address: ex,
          large: !Cx,
          rootRef: zx
        })]
      })
    }

    function Ub(xx) {
      let {
        title: px,
        tagRef: gx,
        job: Zx,
        home: Px,
        sewers: Ux
      } = xx;
      return (0, qx.jsxs)("div", {
        ref: gx,
        className: Nx()("GreenvillePlaceTag", {
          Sewers: Ux
        }),
        role: "status",
        children: [null !== px.eyebrow && (0, qx.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: px.eyebrow
        }), (0, qx.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: px.name
        }), Zx && (0, qx.jsx)(bb, {
          job: Zx
        }), Px && (0, qx.jsx)(fb, {
          home: Px
        })]
      })
    }

    function bb(xx) {
      let {
        job: px
      } = xx;
      const {
        t: gx
      } = (0, yx.D)(), {
        level: Zx,
        expInto: Px,
        expNeeded: Ux
      } = px, bx = 0 === Ux;
      return (0, qx.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, qx.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, qx.jsx)(Ix.d, {
            itemName: eZ[px.job],
            amount: 0
          })
        }), (0, qx.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: gx("greenvilleGame:levelShort", {
            level: Zx
          })
        }), (0, qx.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": bx ? 100 : Math.round(Px / Ux * 100),
          children: (0, qx.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${bx?1:Math.min(1,Px/Ux)})`
            }
          })
        }), !bx && (0, qx.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, xp.e)(Px), "/", (0, xp.e)(Ux)]
        }), bx && (0, qx.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: gx("greenvilleGame:levelMax")
        }), null !== px.status && (0, qx.jsx)(Fb, {
          status: px.status
        })]
      })
    }

    function Fb(xx) {
      let {
        status: px
      } = xx;
      const {
        t: gx
      } = (0, yx.D)();
      switch (px.kind) {
        case "hudTier":
          return (0, qx.jsxs)("span", {
            className: Nx()("GreenvillePlaceChip", {
              Locked: px.locked
            }),
            children: [px.locked && (0, qx.jsx)(Yp.b, {
              name: "lock"
            }), gx(`greenvilleGame:${px.tierKey}`)]
          });
        case "hudBay":
          return (0, qx.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [gx("greenvilleGame:demolitionBayObject", {
              material: gx(`greenvilleGame:${px.materialKey}`),
              object: gx(`greenvilleGame:${px.objectKey}`)
            }), (0, qx.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, qx.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${px.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, qx.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: gx("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, qx.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: gx("greenvilleGame:farmGoldenChance", {
              percent: px.goldenPercent
            })
          })
      }
    }

    function fb(xx) {
      let {
        home: px
      } = xx;
      const {
        t: gx
      } = (0, yx.D)();
      return px.pvp || px.parkour || !px.visitorsAllowed ? (0, qx.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [px.pvp && (0, qx.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: gx("greenvilleGame:houseChipPvp")
        }), px.parkour && (0, qx.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: gx("greenvilleGame:houseChipParkour")
        }), !px.visitorsAllowed && (0, qx.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, qx.jsx)(Yp.b, {
            name: "lock"
          }), gx("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const zb = "greenvilleTutorialView",
      kb = "target",
      sb = "home",
      ab = ap.b + 1e4,
      wb = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Nb(xx) {
      return null === xx ? "" : "jobs" === xx.kind ? xx.kind : `${xx.owner}|${xx.lineKey}|${xx.action}`
    }
    class lb {
      constructor(xx, px, gx, Zx, Px) {
        this.markers = xx, this.Ak = px, this.send = gx, this.celebrate = Zx, this.nav = Px, this.view = wb, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = xx => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: xx
          })
        }, this.skip = xx => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: xx
          })
        }, this.Cw = xx => {
          const px = this.view.picker;
          null === px || px.movingIn || xx === this.getLatestHouse() || (this.tries.push(xx), this.set({
            ...this.view,
            picker: {
              ...px,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const xx = this.view.picker;
          null === xx || xx.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, ab), this.set({
            ...this.view,
            picker: {
              ...xx,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const xx = this.view.picker;
          null !== xx && this.set({
            ...this.view,
            picker: {
              ...xx,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const xx = this.view.picker;
          null !== xx && void 0 !== xx && xx.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...xx,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new Np(((xx, px) => {
          gx({
            tutorialAction: "try",
            tutorialHouse: xx,
            greenvilleHouseTryRequestId: px
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Ls(xx) {
        switch (xx[0]) {
          case "tutCard": {
            const [, px, gx, Zx, Px, Ux, bx, Fx, fx] = xx;
            this.setCard({
              kind: "step",
              owner: px,
              lineKey: gx,
              byDevice: Zx,
              count: Px,
              goal: Ux,
              action: bx,
              target: Fx && {
                x: Fx[0],
                y: Fx[1],
                z: Fx[2],
                labelKey: Fx[3]
              },
              skippable: fx
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: xx[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var px;
            const [, gx, Zx, Px] = xx, Ux = this.view.picker;
            null !== Px && this.tries.takeAnswer(Px), this.confirmedHouse = Zx, this.set({
              ...this.view,
              picker: {
                houses: gx.map((xx => {
                  let [px, gx, Zx] = xx;
                  return {
                    schemName: px,
                    icon: gx,
                    titleKey: Zx
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (px = null === Ux || void 0 === Ux ? void 0 : Ux.movingIn) && void 0 !== px && px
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
            this.celebrate(xx[1], xx[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: xx[1]
            })
        }
      }
      getTarget() {
        const xx = this.view.card;
        return "step" === (null === xx || void 0 === xx ? void 0 : xx.kind) ? xx.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const xx = this.nav.getHomeGate(),
          px = this.getTarget();
        return null === xx || px && Math.hypot(px.x - xx[0], px.z - xx[1]) < 12 ? null : xx
      }
      frame(xx, px) {
        if (this.markers.setRender(xx), !this.markers.hasMarkers()) return;
        const gx = this.getTarget();
        gx && this.markers.update(kb, gx.x, gx.y + 1, gx.z, px);
        const Zx = px && this.getShownHome();
        Zx && this.markers.update(sb, Zx[0], 2, Zx[1], px)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(xx) {
        Nb(xx) !== Nb(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: xx
        });
        const px = this.getTarget();
        this.nav.setGoal(px && {
          x: px.x,
          z: px.z
        })
      }
      set(xx) {
        this.view = xx, this.Ak(xx)
      }
      press(xx) {
        const px = JSON.stringify(xx);
        this.pressed.has(px) || (this.pressed.set(px, setTimeout((() => {
          this.pressed.delete(px)
        }), 3e3)), this.send(xx))
      }
      forgetPresses() {
        for (const xx of this.pressed.values()) clearTimeout(xx);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var xx;
        return null !== (xx = this.tries.getPending().at(-1)) && void 0 !== xx ? xx : this.confirmedHouse
      }
    }
    const Ib = "GreenvilleHousePickerTitle";

    function cb() {}

    function vb(xx) {
      let {
        controller: px
      } = xx;
      (0, vx.h)(zb, null);
      const gx = px.getView().picker;
      return (0, qx.jsx)(Lp.b, {
        show: null !== gx,
        forcePointerUnlock: null !== gx,
        close: cb,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== gx && (0, qx.jsx)(db, {
          picker: gx,
          controller: px
        })
      })
    }

    function db(xx) {
      let {
        picker: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, yx.D)();
      return (0, qx.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Ib,
        children: [(0, qx.jsx)("h2", {
          id: Ib,
          className: "GreenvilleHousePickerTitle",
          children: Zx("greenvilleGame:tutPickerTitle")
        }), (0, qx.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: px.houses.map((xx => {
            let {
              schemName: Px,
              icon: Ux,
              titleKey: bx
            } = xx;
            const Fx = Px === px.selected;
            return (0, qx.jsxs)("button", {
              type: "button",
              className: Nx()("GreenvilleHousePickerHouse", {
                Selected: Fx
              }),
              "aria-pressed": Fx,
              disabled: px.movingIn,
              "data-pad-default-focus": Fx || void 0,
              onClick: () => {
                gx.Cw(Px)
              },
              children: [(0, qx.jsx)("img", {
                src: `/textures/games/greenville/${Ux}`,
                alt: "",
                draggable: !1
              }), (0, qx.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: Zx(`greenvilleGame:${bx}`)
              })]
            }, Px)
          }))
        }), (0, qx.jsx)(qp.p, {
          className: "GreenvilleHousePickerMoveIn",
          loading: px.movingIn,
          onClick: gx.moveIn,
          children: Zx("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Yb = gx(42143),
      qb = gx(1980),
      hb = gx(2767),
      nb = gx(5730);

    function ob(xx, px, gx, Zx, Ux) {
      const bx = Ux ? null : Zx,
        {
          isTouchScreen: Fx
        } = (0, ex.p)(["isTouchScreen"]),
        fx = (0, cx.c)(),
        zx = (0, Px.useRef)(1 / 0),
        kx = px => () => {
          performance.now() >= zx.current && !(0, qb.r)() && null === xx.getView().picker && px()
        },
        sx = !Fx && !fx && (null !== gx || null !== bx),
        ax = (0, nb.f)("hudCard", sx ? {
          yes: gx && kx(gx),
          no: bx && kx(bx)
        } : null);
      return (0, Px.useLayoutEffect)((() => {
        zx.current = ax ? performance.now() + hb.u : 1 / 0
      }), [ax, px]), ax
    }

    function Lb(xx) {
      let {
        keyCode: px
      } = xx;
      return (0, qx.jsx)(Xx.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: px,
        padHidesKey: !0
      })
    }
    const Tb = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      Cb = new IZ.d;

    function Hb() {
      const [xx, px] = (0, Px.useState)(null);
      return (0, Px.useLayoutEffect)((() => xx ? Cb.claim(xx) : void 0), [xx]), (0, qx.jsx)("div", {
        ref: px,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function Bb(xx) {
      let {
        controller: px
      } = xx;
      (0, vx.h)(zb, null);
      const gx = (0, lZ.o)(NZ.l),
        Zx = (0, lx.s)("topCentre"),
        Ux = (0, IZ.g)(Cb),
        bx = gx ? Ux : Zx,
        [Fx] = (0, Px.useState)((() => {
          const xx = document.createElement("div");
          return xx.style.display = "contents", xx
        }));
      (0, Px.useLayoutEffect)((() => {
        if (bx) return bx.append(Fx), () => {
          Fx.remove()
        }
      }), [bx, Fx]);
      const fx = px.getView().card;
      return bx && (0, Bx.createPortal)((0, qx.jsxs)(qx.Fragment, {
        children: ["step" === (null === fx || void 0 === fx ? void 0 : fx.kind) && (0, qx.jsx)(eb, {
          card: fx,
          controller: px,
          wide: !gx
        }), "jobs" === (null === fx || void 0 === fx ? void 0 : fx.kind) && (0, qx.jsx)(Xb, {
          card: fx,
          controller: px,
          wide: !gx
        })]
      }), Fx)
    }

    function eb(xx) {
      let {
        card: px,
        controller: gx,
        wide: Zx
      } = xx;
      const {
        t: Px
      } = (0, yx.D)(), {
        isTouchScreen: Ux
      } = (0, ex.p)(["isTouchScreen"]), bx = Px(`greenvilleGame:${px.lineKey}${px.byDevice&&Ux?"Touch":""}`, {
        count: (0, xp.e)(px.count),
        goal: (0, xp.e)(px.goal),
        target: px.target && Px(px.target.labelKey)
      }), Fx = px.goal > 0, fx = px.skippable ? () => {
        gx.skip(px.owner)
      } : null, zx = Db(), kx = ob(gx, Nb(px), "go" === px.action ? gx.go : null, fx, zx.compact), sx = "go" === px.action && (0, qx.jsxs)(qp.p, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: gx.go,
        children: [Px("greenvilleGame:tutGo"), kx && (0, qx.jsx)(Lb, {
          keyCode: "KeyY"
        })]
      });
      return (0, qx.jsx)(Jb, {
        wide: Zx,
        fold: zx,
        heading: (0, qx.jsxs)(qx.Fragment, {
          children: [(0, qx.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: bx
          }), Fx && (0, qx.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, xp.e)(Math.min(px.count, px.goal)), "/", (0, xp.e)(px.goal)]
          })]
        }),
        compactAction: sx,
        body: Fx && (0, qx.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, qx.jsx)("span", {
            style: {
              width: `${Math.min(100,100*px.count/px.goal)}%`
            }
          })
        }),
        actions: (sx || fx) && (0, qx.jsxs)(qx.Fragment, {
          children: [sx, fx && (0, qx.jsx)(yb, {
            owner: px.owner,
            skip: fx,
            showKey: kx
          })]
        })
      })
    }

    function Xb(xx) {
      let {
        card: px,
        controller: gx,
        wide: Zx
      } = xx;
      const {
        t: Px
      } = (0, yx.D)(), Ux = () => {
        gx.skip("guide")
      }, bx = Db(), Fx = ob(gx, Nb(px), null, Ux, bx.compact);
      return (0, qx.jsx)(Jb, {
        wide: Zx,
        fold: bx,
        jobs: !0,
        heading: (0, qx.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: Px("greenvilleGame:tutJobsTitle")
        }),
        body: (0, qx.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: px.places.map((xx => (0, qx.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, qx.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, qx.jsx)(Ix.d, {
                itemName: eZ[Tb[xx]],
                amount: 0
              })
            }), (0, qx.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: yZ(Px, xx)
            }), (0, qx.jsx)(qp.p, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                gx.goTo(xx)
              },
              children: Px("greenvilleGame:tutGo")
            })]
          }, xx)))
        }),
        actions: (0, qx.jsx)(yb, {
          owner: "guide",
          skip: Ux,
          showKey: Fx
        })
      })
    }

    function yb(xx) {
      let {
        owner: px,
        skip: gx,
        showKey: Zx
      } = xx;
      const {
        t: Px
      } = (0, yx.D)();
      return (0, qx.jsxs)(qp.j, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: gx,
        children: [Px("guide" === px ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Zx && (0, qx.jsx)(Lb, {
          keyCode: "KeyX"
        })]
      })
    }

    function Db() {
      const xx = (0, Yb.c)(),
        [px, gx] = (0, Px.useState)(!1);
      return {
        phone: xx,
        expanded: px,
        setExpanded: gx,
        compact: xx && !px
      }
    }

    function Jb(xx) {
      let {
        wide: px,
        fold: {
          phone: gx,
          expanded: Zx,
          setExpanded: Px,
          compact: Ux
        },
        jobs: bx = !1,
        heading: Fx,
        compactAction: fx,
        body: zx,
        actions: kx
      } = xx;
      return (0, qx.jsxs)("div", {
        className: Nx()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: px,
          Jobs: bx,
          Compact: Ux
        }),
        children: [(0, qx.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, qx.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [gx && (0, qx.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": Zx,
              ...(0, hU.g)((() => {
                Px(!Zx)
              }), "pointerup"),
              children: [Fx, (0, qx.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: Zx ? "\u25b4" : "\u25be"
              })]
            }), !gx && Fx, Ux && fx]
          }), !Ux && zx]
        }), !Ux && kx && (0, qx.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: kx
        })]
      })
    }

    function Qb(xx) {
      let {
        controller: px
      } = xx;
      (0, vx.h)(zb, null), (0, vx.h)(jP, null);
      const {
        isTouchScreen: gx
      } = (0, ex.p)(["isTouchScreen"]), {
        t: Zx
      } = (0, yx.D)(), Px = px.getTarget(), Ux = px.getShownHome();
      return null === Px && null === Ux ? null : (0, qx.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== Px && (0, qx.jsx)(lP, {
          bind: px.markers.bindMarker(kb),
          look: "house",
          label: Zx(Px.labelKey),
          extra: gx && (0, qx.jsx)(Yp.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, qx.jsx)(Yp.b, {
            name: "flag"
          })
        }), null !== Ux && (0, qx.jsx)(lP, {
          bind: px.markers.bindMarker(sb),
          look: "house",
          label: Zx("greenvilleGame:tutMarkHome"),
          children: (0, qx.jsx)(Yp.b, {
            name: "house"
          })
        })]
      })
    }
    var Kb = gx(43345),
      Wb = gx(43348);
    class tb {
      constructor(xx, px, gx) {
        this.api = xx, this.localPlayerId = px, this.muffle = gx, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), xx.preloadSounds(["thunderRain"])
      }
      strike(xx, px, gx) {
        const Zx = this.api.getCameraPosition(),
          Px = Math.hypot(Zx[0] - xx, Zx[2] - px);
        if (Px > 160) return;
        if ("underground" !== this.muffle()) {
          var Ux;
          const xx = .55 * (1 - .6 * Px / 160) * (gx ? .35 : 1);
          null === (Ux = this.flashAnimation) || void 0 === Ux || Ux.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: xx,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const bx = setTimeout((() => {
          this.thunders.delete(bx), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - Px / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), Px / 60 * 1e3);
        this.thunders.add(bx)
      }
      dispose() {
        var xx;
        null === (xx = this.flashAnimation) || void 0 === xx || xx.cancel(), this.flash.remove();
        for (const px of this.thunders) clearTimeout(px);
        this.thunders.clear()
      }
    }
    const Ob = {
        rain: {
          style: Wb.c,
          rate: .6
        },
        storm: {
          style: Wb.c,
          rate: 1
        },
        snow: {
          style: {
            ...Wb.d,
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
      Vb = "greenvilleWeatherView";
    class Mb {
      constructor(xx, px, gx) {
        this.api = xx, this.localPlayerId = px, this.name = gx, this.sound = null, xx.preloadSounds([gx])
      }
      set(xx, px) {
        0 === xx ? this.stop() : this.sound ? this.sound.setRelativeVolume(xx).setMuffle(px) : this.sound = this.api.playSound(this.localPlayerId, this.name, xx, 1, void 0, !0).setMuffle(px)
      }
      stop() {
        var xx;
        null === (xx = this.sound) || void 0 === xx || xx.stop(), this.sound = null
      }
    }
    class Gb {
      constructor(xx, px, gx) {
        this.api = xx, this.localPlayerId = px, this.publishWeather = gx, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new tb(xx, px, (() => this.muffle())), this.rain = new Mb(xx, px, "rainLoop"), this.roofPatter = new Mb(xx, px, "rainOnRoofLoop"), xx.prepareSoundMuffle("underground")
      }
      Ls(xx) {
        if ("weather" === xx[0]) this.weather = xx[1], this.publishWeather(this.weather);
        else if ("lightning" === xx[0]) {
          var px, gx;
          this.lightning.strike(xx[1], xx[2], null !== (px = null === (gx = this.precipitation) || void 0 === gx ? void 0 : gx.isRoofed()) && void 0 !== px && px)
        } else this.inCabin = xx[1]
      }
      getWeather() {
        return this.weather
      }
      frame(xx, px) {
        this.inSewers = px;
        const gx = performance.now(),
          Zx = 0 === this.lastMs ? 0 : Math.min(gx - this.lastMs, 250);
        if (this.lastMs = gx, this.shown !== this.weather && 0 === this.strength) {
          var Px, Ux;
          this.shown = this.weather;
          const xx = null === (Px = Ob[this.shown]) || void 0 === Px ? void 0 : Px.style;
          var bx;
          if (xx && xx !== (null === (Ux = this.precipitation) || void 0 === Ux ? void 0 : Ux.style)) null === (bx = this.precipitation) || void 0 === bx || bx.dispose(), this.precipitation = new Kb.b(this.api, xx)
        }
        const Fx = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = Fx > this.strength ? Math.min(Fx, this.strength + Zx / 2e4) : Math.max(Fx, this.strength - Zx / 2e4);
        const fx = Ob[this.shown];
        fx && this.precipitation.onAfterRender(xx, this.strength * fx.rate);
        const zx = (null === fx || void 0 === fx ? void 0 : fx.style) === Wb.c ? this.strength * fx.rate : 0;
        this.rain.set(.35 * zx, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * zx : 0, null)
      }
      dispose() {
        var xx;
        null === (xx = this.precipitation) || void 0 === xx || xx.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Sb = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      ub = {
        clear: Sb,
        rain: {
          ...Sb,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Sb,
          deliveryGold: 1.5
        },
        snow: {
          ...Sb,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Sb,
          smugglerPrice: .75
        }
      },
      ib = {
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

    function rb(xx) {
      let {
        controller: px
      } = xx;
      (0, vx.h)(Vb, null);
      const {
        t: gx
      } = (0, yx.D)(), Zx = px ? px.getWeather() : "clear";
      if ("clear" === Zx) return null;
      const {
        modifier: Px,
        icon: Ux,
        nameKey: bx,
        perkKey: Fx,
        perk: fx
      } = ib[Zx], zx = gx(Fx, {
        percent: Math.round(100 * Math.abs(ub[Zx][fx] - 1))
      });
      return (0, qx.jsx)(lx.g, {
        placement: "statBars",
        children: (0, qx.jsxs)("div", {
          className: Nx()("GreenvilleWeatherChip", Px),
          role: "img",
          "aria-label": `${gx(bx)}: ${zx}`,
          children: [(0, qx.jsx)(Yp.b, {
            name: Ux,
            className: "GreenvilleWeatherChipIcon"
          }), (0, qx.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: zx
          })]
        })
      })
    }
    const mb = function(xx, px, gx, Zx) {
      let kx, {
        localPlayerId: wx
      } = Zx;
      const Nx = new OZ((xx => {
          Ux.m.Ak(tZ, xx)
        })),
        lx = new ax((xx => {
          Ux.m.Ak(sx, xx)
        }), Nx.holdFor),
        Ix = {
          onGain: () => {
            kx.playSound(wx, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (xx, px) => {
            kx.playSound(wx, "pickUp", .3, 1 + .5 * xx / Math.max(1, px - 1))
          }
        },
        cx = [],
        vx = {
          open: xx => {
            for (const px of cx) px !== xx && px.onMenuClosed();
            (0, fx.G)()
          },
          close: fx.p,
          dismiss: fx.t
        },
        dx = new qg((xx => {
          Ux.m.Ak(dg, xx)
        }), vx, ((xx, px) => {
          kx.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: xx,
            greenvilleOreSellRequestId: px
          })
        })),
        Yx = new dp((xx => {
          Ux.m.Ak(cp, xx)
        }), vx, ((xx, px) => {
          kx.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: xx,
            greenvilleDemolitionPickRequestId: px
          })
        })),
        qx = new Vp((xx => {
          Ux.m.Ak(tp, xx)
        }), vx, ((xx, px) => {
          kx.sendMessageToServer("greenvilleGaragePick", {
            garageCar: xx,
            greenvilleGaragePickRequestId: px
          })
        })),
        hx = new jZ((xx => {
          Ux.m.Ak(rZ, xx)
        })),
        nx = new sZ((xx => {
          Ux.m.Ak(zZ, xx)
        }), (xx => {
          Ux.m.Ak(kZ, xx)
        })),
        ox = new xU(function(xx) {
          return "profIsland" === xx ? CU : TU
        }(gx), (xx => {
          Ux.m.Ak(EP, xx)
        }), (xx => {
          Ux.m.Ak(jP, xx)
        }), (xx => {
          Ux.m.Ak(RP, xx)
        })),
        Lx = new qP((xx => {
          Ux.m.Ak(dP, xx)
        }), vx, ox);
      let Tx = null,
        Cx = null,
        Hx = null,
        Bx = null;
      const ex = new Ap((xx => {
          Ux.m.Ak(jp, xx)
        }), (xx => {
          Ux.m.Ak(Rp, xx)
        }), vx, (xx => {
          kx.sendMessageToServer("greenvilleLumberAction", xx)
        })),
        Xx = new Vg((xx => {
          Ux.m.Ak(Wg, xx)
        }), (xx => {
          Ux.m.Ak(tg, xx)
        }), vx, (xx => {
          kx.sendMessageToServer("greenvilleFarmAction", xx)
        })),
        yx = new KU((xx => {
          Ux.m.Ak(JU, xx)
        }), vx, ((xx, px, gx) => {
          kx.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: xx,
            smugglerSlot: px,
            greenvilleSmuggleRequestId: gx
          })
        }), (() => {
          (0, bx.d)(kx, wx)
        }));
      cx.push(dx, Yx, qx, ex, Xx, yx, Lx);
      let Dx = null,
        Jx = null,
        Qx = null;
      return {
        onCreate: xx => {
          kx = xx, ox.start(xx), Tx = new vP(hx), Cx = new kP(xx, hx), Bx = gx ? null : new Gb(xx, wx, (xx => {
            Ux.m.Ak(Vb, xx)
          })), Hx = new lb(new zx.c(cP, "greenvilleGame:marketDistance"), (xx => {
            Ux.m.Ak(zb, xx)
          }), (px => {
            xx.sendMessageToServer("greenvilleTutorialAction", px)
          }), Nx.celebrate, ox), Dx = (0, fx.W)((0, Px.createElement)(Px.Fragment, null, (0, Px.createElement)(Pb, {
            controller: nx,
            nav: ox
          }), (0, Px.createElement)(Ex, {
            controller: lx
          }), (0, Px.createElement)(SZ, {
            controller: Nx
          }), (0, Px.createElement)(wP, {
            market: hx,
            markers: Tx
          }), (0, Px.createElement)(Qb, {
            controller: Hx
          }), (0, Px.createElement)(vb, {
            controller: Hx
          }), (0, Px.createElement)(xP, {
            controller: hx
          }), (0, Px.createElement)(Bb, {
            controller: Hx
          }), (0, Px.createElement)(eU, {
            controller: nx
          }), (0, Px.createElement)(rb, {
            controller: Bx
          }), (0, Px.createElement)(DZ, {
            controller: nx
          }, (0, Px.createElement)(Hb), (0, Px.createElement)(nU, {
            controller: ox,
            onOpen: Lx.open
          }), (0, Px.createElement)(zp, {
            sounds: Ix
          }), (0, Px.createElement)(fZ, {
            controller: Xx
          }), (0, Px.createElement)(gP, {
            controller: hx
          }), (0, Px.createElement)(vg, {
            controller: ex
          })), (0, Px.createElement)(yU, {
            controller: nx
          })), {
            content: (0, Px.createElement)(Px.Fragment, null, (0, Px.createElement)(Lg, {
              controller: dx
            }), (0, Px.createElement)(Wp, {
              controller: Yx
            }), (0, Px.createElement)(Sp, {
              controller: qx
            }), (0, Px.createElement)(cg, {
              controller: ex
            }), (0, Px.createElement)(bZ, {
              controller: Xx
            }), (0, Px.createElement)(iU, {
              controller: yx
            }), (0, Px.createElement)(YU, {
              controller: Lx,
              nav: ox
            })),
            onClose: () => {
              for (const xx of cx) xx.onMenuClosed()
            }
          }), Jx = (0, fx.P)(Lx.open), Qx = (0, Fx.q)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: Lx.open
          })
        },
        onClose: () => {
          var xx;
          Dx(), Jx(), Qx(), ox.dispose(), Nx.dispose(), lx.dispose(), dx.dropPresses(), Yx.dropPresses(), qx.dropPresses(), Tx.waypoints.dispose(), Cx.dispose(), ex.dropPresses(), Xx.dropPresses(), Hx.dispose(), yx.dropPresses(), null === (xx = Bx) || void 0 === xx || xx.dispose()
        },
        onAfterRender: (xx, px) => {
          var gx;
          const Zx = kx.getPositionView(wx);
          Tx.frame(px, Zx), Cx.frame(), Hx.frame(px, Zx), ox.frame(px, Zx, kx.isLocalPlayerInVehicle()), null === (gx = Bx) || void 0 === gx || gx.frame(px.cameraPosition, ox.isInSewers())
        },
        onReceivedMessageFromServer: (xx, px) => {
          "greenvilleBackpack" === xx ? lx.Ls(px) : "greenvilleOreBuyer" === xx ? dx.Ls(px) : "greenvilleLumberMill" === xx ? ex.Ls(px) : "greenvilleDemolition" === xx ? Yx.Ls(px) : "greenvilleGarage" === xx ? qx.Ls(px) : "greenvilleFarmBoard" === xx ? Xx.Ls(px) : "greenvilleSmuggler" === xx ? yx.Ls(px) : "greenvilleMarket" === xx ? hx.Ls(px) : "greenvilleHud" === xx ? nx.Ls(px) : "greenvilleLevelUp" === xx ? Nx.Ls(px) : "greenvillePlots" === xx ? ox.Ls(px) : "greenvilleMapMarkers" === xx ? ox.receiveMarkers(px) : "greenvilleTutorial" === xx ? Hx.Ls(px) : "greenvilleWeather" === xx && Bx.Ls(px)
        }
      }
    }
  },
  43345: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    var Zx = gx(110);
    class Px {
      constructor(xx, px) {
        this.api = xx, this.style = px, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Zx.isMobile)() ? px.touch : px.desktop;
        const {
          half: gx,
          low: Px,
          high: Ux
        } = px.box;
        this.boxHalfExtents = [gx, (Ux - Px) / 2, gx]
      }
      onAfterRender(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const gx = performance.now(),
          Zx = 0 === this.lastMs ? 0 : Math.min(gx - this.lastMs, 250) / 1e3;
        this.lastMs = gx;
        const {
          half: Px,
          low: Ux,
          high: bx
        } = this.style.box, Fx = Math.hypot(xx[0] - this.last[0], xx[1] - this.last[1], xx[2] - this.last[2]) > Px;
        if (this.last[0] = xx[0], this.last[1] = xx[1], this.last[2] = xx[2], Fx && this.dispose(), (Fx || gx >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = gx + 250, this.roofed = this.hasRoof(xx)), !this.api.particlesEnabled()) return void this.dispose();
        const fx = this.tier.perS * px;
        if (this.roofed || fx <= 0) return void(this.budget = 0);
        const zx = this.at;
        let kx;
        zx[0] = xx[0], zx[1] = xx[1] + (Ux + bx) / 2, zx[2] = xx[2], this.system ? (this.budget = Math.min(this.budget + fx * Zx, fx / 4), kx = Math.floor(this.budget), this.budget -= kx) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: zx,
          half: this.boxHalfExtents
        }), kx = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), kx > 0 && (this.system.moveTo(zx, this.boxHalfExtents), this.system.emit(kx))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var xx;
        null === (xx = this.system) || void 0 === xx || xx.dispose(), this.system = null
      }
      hasRoof(xx) {
        let [px, gx, Zx] = xx;
        const Px = Math.floor(px),
          Ux = Math.floor(Zx);
        let bx = 0;
        for (let Fx = Math.floor(gx) + 1; Fx <= Math.floor(gx) + this.style.box.high; Fx++)
          if (bx = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Px, Fx, Ux)) ? bx + 1 : 0, bx >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43310: (xx, px, gx) => {
    function Zx(xx) {
      return document.querySelector(`.HotBar [data-inven-idx="${xx}"]`)
    }
    gx.d(px, {
      c: () => Zx
    })
  },
  43348: (xx, px, gx) => {
    gx.d(px, {
      c: () => sx,
      d: () => fx
    });
    var Zx = gx(3595),
      Px = gx(42206);

    function Ux(xx, px, gx, Zx) {
      let [Px, Ux, bx] = xx;
      return [{
        timeFraction: 0,
        minColor: [Px, Ux, bx, 0]
      }, {
        timeFraction: gx,
        minColor: [Px, Ux, bx, px]
      }, {
        timeFraction: Zx,
        minColor: [Px, Ux, bx, px]
      }, {
        timeFraction: 1,
        minColor: [Px, Ux, bx, 0]
      }]
    }
    const bx = [8, 12],
      Fx = .3,
      fx = {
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
          minLifeTime: bx[0] / Px.c,
          maxLifeTime: bx[1] / Px.c,
          minEmitPower: 1.1 * Px.c * .8,
          maxEmitPower: 1.1 * Px.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Fx, -1, Fx],
          colorGradients: Ux([245, 250, 255], .9, .12, .85),
          blendMode: Zx.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      zx = [.9, 1.2],
      kx = [.04, .1],
      sx = {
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
          minLifeTime: zx[0] / Px.c,
          maxLifeTime: zx[1] / Px.c,
          minEmitPower: 14 * Px.c * .9,
          maxEmitPower: 14 * Px.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [kx[0], -1, kx[0]],
          dir2: [kx[1], -1, kx[1]],
          colorGradients: Ux([190, 210, 235], .6, .08, .9),
          blendMode: Zx.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  43326: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      g: () => bx
    });
    var Zx = gx(11659);
    const Px = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Ux = [150, 150, 150],
      bx = -2147483648;
    class Fx {
      constructor(xx) {
        this.averages = xx, this.byId = new Map
      }
      get(xx) {
        var px, gx, bx, Fx, fx;
        const zx = this.byId.get(xx);
        if (void 0 !== zx) return zx;
        const kx = null !== (px = null === (gx = Zx.i[xx]) || void 0 === gx ? void 0 : gx.name) && void 0 !== px ? px : "",
          sx = kx.split("|")[0],
          ax = null !== (bx = this.averages[kx]) && void 0 !== bx ? bx : this.averages[sx],
          wx = null !== (Fx = null !== (fx = null === ax || void 0 === ax ? void 0 : ax[0]) && void 0 !== fx ? fx : Px[sx]) && void 0 !== Fx ? Fx : 0 === (null === ax || void 0 === ax ? void 0 : ax.length) ? null : Ux;
        return this.byId.set(xx, wx), wx
      }
      getDrawnIds() {
        const xx = new Uint8Array(65536);
        for (let px = 1; px < 65536; px++) void 0 !== Zx.i[px] && null !== this.get(px) && (xx[px] = 1);
        return xx
      }
      drawPixel(xx, px, gx, Zx, Px, Ux) {
        const Fx = function(xx, px, gx) {
            const Zx = xx - px + (xx - gx);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Zx))
          }(Zx, Px === bx ? Zx : Px, Ux === bx ? Zx : Ux),
          fx = this.get(gx);
        xx[px] = fx[0] * Fx, xx[px + 1] = fx[1] * Fx, xx[px + 2] = fx[2] * Fx, xx[px + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);