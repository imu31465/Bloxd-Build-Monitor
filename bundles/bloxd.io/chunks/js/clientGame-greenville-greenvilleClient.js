export const id = 23;
export const ids = [23];
export const modules = {
  41759: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    const lY = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function HY(YY, QY, bY) {
      const HY = Math.abs(YY - QY),
        vY = Date.now() - bY;
      for (const qY of lY)
        if (YY < qY.maxDist) return HY >= qY.hardUpdateDist || vY > qY.timeBetweenSoftChecks && HY >= qY.softUpdateDist;
      return !1
    }
  },
  42393: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(42396);
    async function HY() {
      const {
        averageColors: YY
      } = await bY.e(10).then((() => bY(38768)));
      return new lY.b(YY)
    }
  },
  65973: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY
    });
    var lY = bY(41759),
      HY = bY(1517),
      vY = bY(1561),
      qY = bY(65734),
      BY = bY(65978);
    class VY {
      constructor(YY, QY) {
        var bY;
        this.classes = YY, this.distanceKey = QY, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Sf = !1, this.WK = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.WK), null === (bY = window.visualViewport) || void 0 === bY || bY.addEventListener("resize", this.WK)
      }
      bindMarker(YY) {
        const QY = this.refs.get(YY);
        if (QY) return QY;
        const bY = QY => {
          var lY;
          null === (lY = this.markers.get(YY)) || void 0 === lY || lY.stopObserving(), this.markers.delete(YY), QY && !this.Sf ? (this.markers.set(YY, this.mount(QY)), this.refs.set(YY, bY)) : this.refs.delete(YY)
        };
        return this.refs.set(YY, bY), bY
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(YY) {
        this.render = YY
      }
      update(YY, QY, bY, lY, HY) {
        const vY = this.markers.get(YY);
        vY && (vY.target ??= [0, 0, 0], vY.target[0] = QY, vY.target[1] = bY, vY.target[2] = lY, this.place(vY), this.CY(vY, HY && Math.hypot(QY - HY[0], bY - HY[1], lY - HY[2])))
      }
      toggleClass(YY, QY, bY) {
        var lY;
        null === (lY = this.markers.get(YY)) || void 0 === lY || lY.root.classList.toggle(QY, bY)
      }
      dispose() {
        var YY;
        this.Sf = !0, window.removeEventListener("resize", this.WK), null === (YY = window.visualViewport) || void 0 === YY || YY.removeEventListener("resize", this.WK);
        for (const QY of this.markers.values()) QY.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(YY) {
        const {
          render: QY,
          viewport: bY
        } = this;
        if (!QY || !YY.target) return;
        const lY = (50 - QY.screenBandPct.y) / 100 * bY.height,
          HY = {
            x: YY.halfSize.width + 8,
            top: YY.halfSize.height + 8,
            bottom: YY.halfSize.height + YY.labelsBelow + lY
          },
          vY = QY.projectWorldPosToViewport(YY.target),
          VY = null !== vY && void 0 !== vY ? vY : QY.projectWorldPosToScreenPos(YY.target),
          yY = (0, BY.e)({
            x: VY.x,
            y: VY.y,
            text: vY
          }, HY, bY);
        (0, qY.e)(YY.root, Math.round(100 * yY.x) / 100, Math.round(100 * yY.y) / 100)
      }
      CY(YY, QY) {
        if (null === QY) return void(null !== YY.metres && (YY.metres = null, YY.distance.textContent = ""));
        const bY = Date.now();
        (null === YY.metres || (0, lY.d)(QY, YY.metres, YY.metresShownAt)) && (YY.metres = Math.round(QY), YY.metresShownAt = bY, YY.distance.textContent = (0, HY.w)(vY.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(YY.metres)
        }))
      }
      mount(YY) {
        const QY = {
            root: YY,
            distance: YY.querySelector(`.${this.classes.distance}`),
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
          bY = YY.querySelector(`.${this.classes.labels}`),
          lY = new ResizeObserver((() => {
            QY.halfSize = {
              width: Math.max(YY.offsetWidth, bY.offsetWidth) / 2,
              height: YY.offsetHeight / 2
            }, QY.labelsBelow = bY.offsetTop + bY.offsetHeight - YY.offsetHeight, this.place(QY)
          }));
        return lY.observe(YY, {
          box: "border-box"
        }), lY.observe(bY, {
          box: "border-box"
        }), QY.stopObserving = () => {
          lY.disconnect()
        }, QY
      }
    }
  },
  65589: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      d: () => qY,
      e: () => BY,
      i: () => yY,
      j: () => ZY,
      m: () => fY,
      n: () => pY
    });
    const lY = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      HY = [0, 1, 2, 0, 2, 3],
      vY = [4, 5];

    function qY(YY, QY, bY, lY, HY) {
      for (let qY = 0; qY < 6; qY++) vY.includes(qY) === HY && CY(YY, QY, bY, lY, qY)
    }

    function BY(YY, QY, bY, lY) {
      for (let HY = 0; HY < 6; HY++) CY(YY, QY, bY, lY, HY)
    }

    function VY(YY, QY, bY, lY, HY) {
      for (let vY = 0; vY < 3; vY++) {
        const [qY, VY] = [(vY + 1) % 3, (vY + 2) % 3];
        for (const yY of [-1, 1])
          for (const pY of [-1, 1]) {
            const ZY = [bY[0], bY[1], bY[2]];
            ZY[qY] += yY * lY[qY] / 2, ZY[VY] += pY * lY[VY] / 2;
            const fY = [HY, HY, HY];
            fY[vY] = lY[vY] + HY, BY(YY, QY, ZY, fY)
          }
      }
    }

    function yY(YY, QY, bY, vY, qY) {
      for (let BY = 0; BY < 6; BY++)
        for (const VY of [0, 1]) {
          const [yY, pY, ZY] = [VY + 2, VY + 1, (VY + 3) % 4], fY = YY.length / 3;
          for (const [QY, HY] of [
              [VY, pY],
              [yY, pY],
              [yY, ZY],
              [VY, ZY]
            ])
            for (let VY = 0; VY < 3; VY++) {
              const yY = lY[3 * (4 * BY + QY) + VY],
                pY = lY[3 * (4 * BY + HY) + VY];
              YY.push((yY + (pY - yY) * qY) * vY / 2 + bY[VY])
            }
          for (const YY of HY) QY.push(fY + YY)
        }
    }

    function pY(YY, QY, bY) {
      const lY = [QY[0] - YY[0], QY[1] - YY[1], QY[2] - YY[2]],
        HY = [(YY[0] + QY[0]) / 2, (YY[1] + QY[1]) / 2, (YY[2] + QY[2]) / 2],
        vY = [];
      for (let qY = 0; qY < 3; qY++) {
        const BY = (qY + 1) % 3,
          VY = (qY + 2) % 3;
        for (const yY of [YY[BY], QY[BY]])
          for (const pY of [YY[VY], QY[VY]]) {
            const YY = [0, 0, 0],
              QY = [bY, bY, bY];
            YY[qY] = HY[qY], QY[qY] = lY[qY] + bY, YY[BY] = yY, YY[VY] = pY, vY.push([YY, QY])
          }
      }
      return vY
    }

    function ZY(YY, QY, bY) {
      const lY = QY[0][0],
        HY = [],
        vY = [];
      for (const [qY, VY] of QY) BY(HY, vY, [qY[0] - lY[0], qY[1] - lY[1], qY[2] - lY[2]], VY);
      return YY.createGameMesh({
        positions: HY,
        indices: vY
      }, bY, lY)
    }

    function fY(YY, QY, bY, lY) {
      const HY = [],
        vY = [];
      for (const [qY, VY, yY, pY, ZY, fY] of QY) BY(HY, vY, [pY + .5, ZY + .5, fY + .5], [qY, VY, yY]);
      return YY.createGameMesh({
        positions: HY,
        indices: vY
      }, bY, lY)
    }

    function CY(YY, QY, bY, vY, qY) {
      let [BY, VY, yY] = bY, [pY, ZY, fY] = vY;
      const CY = YY.length / 3;
      for (let HY = 4 * qY; HY < 4 * qY + 4; HY++) YY.push(lY[3 * HY] * pY / 2 + BY, lY[3 * HY + 1] * ZY / 2 + VY, lY[3 * HY + 2] * fY / 2 + yY);
      for (const lY of HY) QY.push(CY + lY)
    }
  },
  65720: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      h: () => BY
    });
    var lY = bY(446),
      HY = bY(38412),
      vY = bY(5916);

    function qY(YY) {
      const QY = (0, vY.c)(YY);
      return (0, lY.Yb)(YY, void 0 === QY ? void 0 : (0, HY.displayNameOf)(QY))
    }

    function BY(YY, QY) {
      return YY(qY(QY))
    }
  },
  65988: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => Tq
    });
    const lY = ["market", "demolition", "mining", "woodcutting", "farming"];
    var HY = bY(64),
      vY = bY(18),
      qY = bY(65995),
      BY = bY(4204),
      VY = bY(4196),
      yY = bY(65973),
      pY = bY(4630);
    const ZY = "greenvilleBackpackView";
    class fY {
      constructor(YY, QY) {
        this.Rp = YY, this.onCentredBurst = QY, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      eZ(YY) {
        if ("hide" === YY[0]) this.view = null;
        else if ("show" === YY[0]) {
          var QY, bY;
          const [, lY, HY, vY, qY] = YY;
          this.view = {
            bag: lY,
            capacity: HY,
            shardsPerItem: vY,
            pile: qY.flatMap((YY => {
              let [QY, bY] = YY;
              return Array(bY).fill(QY)
            })),
            total: qY.reduce(((YY, QY) => {
              let [, bY] = QY;
              return YY + bY
            }), 0),
            contents: qY,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (QY = null === (bY = this.view) || void 0 === bY ? void 0 : bY.unload) && void 0 !== QY ? QY : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${YY[0]} with no backpack shown`);
          if ("unload" === YY[0]) {
            const QY = this.view.total >= this.view.capacity && !(0, pY.e)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: YY[1],
                bursting: QY
              }
            }, QY && this.startBurst()
          } else {
            var lY, HY;
            const QY = YY[1],
              bY = this.view.contents.find((YY => {
                let [bY] = YY;
                return bY === QY
              })),
              vY = this.view.contents.filter((YY => {
                let [bY] = YY;
                return bY !== QY
              })),
              qY = null !== (lY = null === bY || void 0 === bY ? void 0 : bY[1]) && void 0 !== lY ? lY : 0,
              BY = null !== (HY = null === bY || void 0 === bY ? void 0 : bY[2]) && void 0 !== HY ? HY : 0;
            "shard" === YY[0] ? this.view = {
              ...this.view,
              contents: [...vY, [QY, qY, BY + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...vY, [QY, qY + 1, 0]],
              pile: [...this.view.pile, QY],
              arrival: {
                item: QY,
                token: ++this.arrivalToken,
                fromShards: BY > 0
              }
            }
          }
        }
        this.Rp(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var YY;
          this.burstTimer = null;
          const QY = null === (YY = this.view) || void 0 === YY ? void 0 : YY.unload;
          QY && (this.view = {
            ...this.view,
            unload: {
              ...QY,
              bursting: !1
            }
          }, this.Rp(this.view))
        }), 900)
      }
    }
    var CY = bY(1391),
      oY = bY.n(CY),
      FY = bY(41701),
      xY = bY(2676),
      KY = bY(5098),
      eY = bY(1897);
    const DY = bY.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const GY = bY.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var AY = bY(1418);
    const LY = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPQAAAF1CAYAAADftMc3AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAgAElEQVR42u3dCZgsV1k38Pk+c++dXqd79n1funt6uqd79qVn37e75M7dl5CEkIQsJCRAEiAJBAUUWURRfCAIRlBABP2QRUBQZBFBPhBBBZVFg5oQboCEkHuP76nu6qmuPrVX9VTVOfU8/yeQyZ1770z95j116pz3lJXt4zV0zdJAGbvYxS7nX0MXF25KnZ5BkJ9APpE+M/uq9PnZ7cT5yVr21WEXuxxyzc3NXZW+sPi2HGZiBk9nvpk6O/eOoTOzNw1fmEmxrxq72GXDK33N3DiA/aocZok8mTo9+/H02bmHIFup3UwN+2qyi137eA1fWLhFB2Rihi7M4/wjDNMfTp+be97gmblB9hVmF7tKcHXfun4I8L3DZMykXBq6OPex1JmZVw6em98cOj1Xzb767GKXmVX54vxU+vTM10qAmZyL8/8weGb27VDJb0idnE+y7wi72KXzGjo3d/vwxQUkTkkgSyR1ZvYJwP3R5MnMg4MnZjb6dycqzfr77kRDM+vdZYfYd55d7oJ8w7Y3fX7+nSTMeoCbiFkqX0+emH7b4InMc9OnMwnNkPuqG7di4Q9tRcMIZzsa/vxGpPKNG5Hw6c2eik52R7DLsVfq4sIMIP2GWsxyyM2CrICZlB/Bc/hHBk/NPJA6ObU+cGY6LPX33YqEtzej4f/gMRMTC39vKxZ632ak8q7NWDizGys7yO4UdjlgiD1/p1HI+VyzWJASQZZM+vTs1wZPZn4Xcn3i5Fwc/303Y5UPykKWz+c2o5Wvhx8Gp1b6KjrY3cMu21xT104Fhs7PP2IVZqmUCjNU64IM706gpdHWZwxgLggMzdFGNPzdzUjovfBD4oVQ0afn5squYncWu0p+JU9MzQOeb5USshrgVmGe3Eyh9YEa8yBL58pGX+grSz2hr7C7jF0luWD4ebdUdSw1ZlLMxjw714dMrcoKmekM/nykyf8edqexy1rIR+ZCqZOZ92h9ni0lZmPICyGPHB+HIXYL2gRk4liBeb2v8qmJtgBKNfoQA80ua2exT0wvAc5/MWPmuZSQ1QMvxDy1OYjW4zVEzFqBq6nKy72hHw83+znMDDS7rH1ePjXzYrNeI9kBs9QzOI95DobYaiErIVeDebY7hIYA8+CZmTfDD5fzGPRwe8WH2Z3HLlOv0aOLVbDo4r1uxSz+842dnETLEkNsPVGCvBatRJPtgSzmUxkusFecz39CPgCNIF4yeHrmPjxCiu3O+dldyS5dF6z4WoVXUv8KcXVV5jO9BbPY/dUlgYyzFKlEIy2SmInB+8Rhh9mXk6cybwHkFwdOT0TYncouZczn5u/lIMulxJj5m14YszAvLETQkf7KkmGe7QppgpwHDavoYE+4KPM/TJ+Z+xB8nntTZzOLifMrPnYHs4u7cAsgqAB/rIhZJXArMUtF0xD7xCRaH2/lMJNi+hA7JjvE1gk6G+HXIHUq83fpszO/CfMBF5IXpnvZnU3jK6nzMxsA87u6MIti5tBYC2Y54GLMma1BdDhRLYlZC3I1VXkxWqV5iK0WtPLXYfpR+OcHB89m7oEtrQtDNwx52R1f5ua12LMvMwOymZiNQi4I16tsL4vzfZohS0XVQpGuCg7y0IWFbC7qixi0ka8JbCP9Ej+rPnbNcg9T4IaqfCIzBUs4vwjDbHdiFkEeOTaG1sZaTMO8HSNnbxa7Ck20Bwsxk752OkCb9TUizaoPX7M0N7E74WFCHHZFj00cjawPIS6bw0/Ej078CPYHcwstnDrElsI8vZZEh+NVlkIWZiVWhUZbA8qYpSID2gLMxKQvLnxx+OLSb4xcWDyXvm6um4lxEmhRoutDT/cfHn0scXzyKdgfjKSquGmQRQALYhDz3GwPQKzKxXrMc7mFIrogywGHZ/9SQJbJDyB/PHTNwotHnrM8O3fNXDlT5BDQRORQxQeOjj+RODEFUGZLg1kLcPEQ+ygMsUdbBJilYg7mjXg1zGIHzcd8fj6/9j3/eXMpIeai0UIuXxg6O/umobMzZ4ZOLnQxVQ4CLUxsewQHqvgYVPGpp7lh+oUF6zGrzNRaAh0ZqFaBWRm4mqq8DAtFhpp81mGWAK0FuAWYSfl+6tTM+9PnZu+G12Yzsd1d1qXFQaCLEj88+kT82PgTyRPwPhSG6aWGzA2xZ7p1Qi4OdBbhIocZtjtyGyryeE5mzMesEjQxFxdKhVniNJSZz6fOzr4xdW729MiZad291rYilSuwPv47W9HKv1iPhh9ahzZQK11+dnySlaCLsjP2FFfFd6e5Kg7tfS2DPHJ0FK2rGmJrw0wKhoyXik60BoowS0U3ZCOgDcyqG4Us0/zxe7C0+H1wSMJd6VOzGXgvfkDpXt2MVd0r07vtH6E548MbfeEb12OhFANtJWhRIhvDKLo18kRsZ/SJgWOT8D502hTM06sD6Ei82nLIfBb7wtwQm8N8UhmzFuBy+8cNY9Ywq242Zpklwlcgn4PVba9PnZk7NXhqrp2/R9e7/TXb0cr3a9x7fmkrGvr4RrTylfD6cGu7N1DNQFsIuiibI0/FtkYf6z8y/nOYVYebXRvmhZketAMVUxgrMWc6gnuQTY5SdxfTISsA37eDEi7Mf3d6M/mZzXjVj0zpFBMNfwOG7G/fiIWft9UfSjLQVoImBap4NFfFEyeniJAnVuJoNd1UhJkUMzCvwucZb/EXYOZvQKOQVXV7UQPaimd3Awcl6G3LPLsUs7rt0483IqGPQQfWV8x3B193NBKoYqCtBF1UxYd/Ft0ceSx+dPyZxC4Ah3fjmWQDNyE11xtGCzDLvNqbhacGuBC5qiE2nsVu9hExGwWtZedafsa6xJhLdVDCyOkMWp5oL1kPt/VI6JmptsBjrEKXGvTGUFEmEg2/wKDFme0Jobm+KrTSl/2myaEu2GghM8ROw/MyXlzDR7zDzGrMYtAFsWpWXedBCXoxT+0MobVEreHeberbPoWfGMGvGZt832OgbQB6fKABkUCTUlDFIwTMhHBD7FZ/AWYpCPzHrYAsC9rKWXUT2jKr/bvNLUUN927TgnmuK/gU37+NgXYgaHEysDxzDmAvAfC13lDRjbMA/x4vElGDWQiaFDMwE0FbPategoMSRk9No6XxNsO921QPsbm2T9nVfAy0m0B3FGemNws5A00IMGQ88aYGsxJouaG6LtClmlW3uL/69OFh7vCCUnWKWY7iDTP+/Ay+eJ84vF25PX1yaty5oA+PMtCiTHdWZKtyDrTaIasqyAZbOnGgTYK83wclzMMsdqmaMXJDbH7DjOD9utI+8fTZ2demzs1fnTg71+wY0P07o0gcqkHzE2AQPKtuBmizWjqZVZ3386CEsTMwi21wiK0FMx5iT/EbZkQLZhTXvRd+T74NhzL+wdCZ2dvgf485CrQa4DSAxr9HbGv4Sfz7ww6zyyn8jT4/pwm0mZ1gzABtSjtmvUNsmMXeTtYZ7t2meogNcySjLX7JFXCKm1jkvydPD5+b/zRU8dekz8wcS51abnQMaFJoAU34YXaZ/zPB8AxBx00iaCtaOgmf6Usxq25m48cFmMU22rtNU2dVwhBbCXTRf6P9+/UvkN9Pnc7cmtzNjDoKNGy4KAhFoItHK5sjl7gqfnzqEu74Aj+1LWnpRAJt5ay6GZjHTk+jtYk2w40lVA+xoVPMVK6zqtJadcWtpTq+Z6IGjk8NnZ37FGwnfXXy1PTRoXOZBseAJoUW0BxqPGoRPJ6oHapraeukFrRZs+pGMWdgiL2TrLWs7VPR4QXwvIzbPnFAVaxVV9wnbgyzVP4J8i4Y3d2SOjU37CjQJOC0gJYaqsePTVwSDtW1tHTSAnq/D0pYWIxa3oyxoO1Tj+jwAhULaRS3jZoLWSo/g3wyeXr6V2A0dXhkd67eMaDFoQy05FA9uTt1BS+XVNPdxRTMFh6UMA5rsddhLXapMG/2V+VnsQuG0CpWxSluIbUes1QX12/BcUfvHDw78/z0mekhx4DWhtx9oIveGuyMXI4fHn984OrJJ/E3Nn1+QTPo/eyvPr2dRjuJWsO92zR1Vm0JkGeqVayK0/I1KCFmUn4Cj22fgMm2X06dm9mJn16scwxoaeAUgCZ2fBm9FD8y/hjXCOIk3viQsR3k7BA7Yrh3mxbMs7nDCyRfPalY3qr3a8H9sC0dZomGmJlvQs+234MFMDfF1tO3OAY0aYJNsNuqcOmmG0GLJhTx7wHft8vxIxOPWz2rrmqIDWux18fbTGv7pNhZFf6borZPCqClFsbompiU+T1LAlkQ3AykezH5496l9FsdDZrPZLJBEqYScieDFkY4qx4/Cr3bTJxVV5zF3k7BELvG0rZPQsx4FluuKpM2rsgtW9X82lAjOCsx92+Poo5M7OftU1HUNZ94LTWgpYC7DTRpVh1+zeNGZtVlh9gLkZI0Y+TDd1ZVe9iAmmWsakGbes6aCelbTT2NIfOhGrRSeND45nE4aOKsevzI2GNqZ9VJmTg1hVbHWg33blOLeQ0mvsbbAnnMRkEXRO1yWzNOK9HRR508xB74sRAzA60CNL9P1m2gtc6qizMDs9jbcD6Y0d5taqvyEn94AWmTigmglfaJW41ZC/J++H51TseeEWMuAN27lj7K3ywMNIWgFWbV8TCdxzw33o5m++A5FrLeF0LQWldz7zZNQ+yu7DZWyV1nJoKW2ie+H5hJ6VtNP0WCLAtaHAbal0VEG2jxfbA9+mz/9thjI5m+p4vaOsHqrHno3baKe7dFQ6pwy/Vu44fYE23ZBhPwWoa4AMZK0Fp/cFgJGTfCxLPY7VMxZBi0InJKQKvdJ+5W0HyGJ7sVXwXid8PCKr4laNCouCVS2FkVIPORWtVmBWg9IwGrMMMoCWax+5/JYrYIdAFuCkHL7RNnoCWQ94TRfKQKOmyGOORSoGf4yUgBZjnQOOL/1ghovUN7K0D3rQ//bA8yA10y0AX7w7dGuDDQCu/8ocXTbG8ld5TQKiBfhao8keusKgYqB5r038r+OgnQsuBNfNWkeoi9wA+xGWhbgLaypZMrQIuCO4pgzHjiTQ1Mqf9O1Q8C0edRrOAWvksmDrGnY78gY7Yx6L61NHWgzWrp5EbQIznQeFZdDqbw9ZkR0Fp6hpdqoUhkLf1TacgOAC0ObaD1tnRyM2j+jQJePFGAm7AARi/oov7gCttIrYYM7/9RD8xid870I1eBVoPc7aDVdntxM2jh9z+ynn5aagGMHtDEhv8a9oibjRn/vTpn489izFSAFof0Z5gC0AvwqsSNoKW2ktICWu77DgcWPpXEBxaeziiClj3BQ2PTB7lZdY1rsX/KQzYDdM/SoPNA98FNKA4PWhy3guYqd+73KcWsul1BF1TyjaEn1A7VjYBWMypQHGIfm+AWiogxGwGNf61rQE8myKCNIHca6FIdlGBX0OLwQ3V+n7jcWnW1oNVgVkLObXec6b9MwqwXNP9rqQStFrgbQFtxUIJTQMv9On6fOL9WXQm0EcjCwBD7J1KQ9YAW/1oGGi9R7CwODxqfGYzjFtBmHJTgBtDiKO0TNwo5ibc7zsUvkRDqBU36tQy0BGgcvMuHBtBaD0pwI2ilfeJGMOOvcftk9IocRK2gpX5tHjTeDy2+QRhoOkErvfsfnurW1bvNCaCl9onj5/HY9uhjambVRUPsJ6Wed/WAhtdbsr9WHrRK4DSAxr8HzaCFGZnq0dW7zZGgZX4fPKsO1fxHRbPqkMTuJOqazQ6xzQLNYTYVtARyWkCr3StOO2g54G4CTZpVh+/DY3D08C/k3hXrAZ3HbDnoLbpBk4Az0PridNB8epaTT5kFugAyA1160Nw3fzXNxeqWTm4DPQxfZ/4VIQMtgZmB3n/Qmts6MdDUg5bEbGvQQpSUgTajpZNbQUv9sKcCtBxkLaDjW8Nz0cPj98V2xj4Y2xr9fslBi0MZaD1vDdwMGl4RcaEKtBrMakGLr8TuaEf/zvhF2MXzFgD+pSh0fCwpaDngDDQ1oIUhvRt3DWi1mPWCLrruv///JrZHFwD5S+Em+FP4S/6gpKAVMsGBDuXiftDczcP/PpSC5v87R4PWAlkFaHj3/Vrdh8TPbw4M7a53/+32ZgRNbQ/CF3jUJqBJcS/oUs2q2xU0KY4ArQezBOh8gwO9oF++Urn84Frltx9crUJ87l+tRjdvtKATm71oeXsADe0M2Qi0NHC3gbZqVt1JoJWG6vsOWi9mAuiCjiV6QD+4UnWPELJc7lqrR8/Z7ETbW1E0tTNoI9B7yeAVTLhvtCTogONBm3lQgtNBEzvAmAi6dzn5tCTmWYOYRaCLWhBpAf3AXKD6/pWq971irRrhqEVdUMXXcBVvRSe2etDCRj8aXB+0DWhxsqADrgRtZC0+A62wBHQlKYPZHNCSPcXUgr5/tXINEP8bj1kqalA/tF5dkBetQxXf6ECbGxE0uTFgG9DTnUEGmhLQSvvEjYLew2wctGyTQDWgYYh9nxJktcDFmEl5cL0GPR+exXc3urNVfGOQgbYR6FEAbWbvNruClvp9tIAuhGwcdPtkRD/oexdr62CI/QG9mMV51Xo2D+nI3VDFr1nPVvGJ9cT+gFa5T5xG0GYAdwpopVl1HjQZc79+yHz0gL5/uWYDEH7PTMhS0QP8AajieEZ9dx0/i8fQVClBK+wTZ6D1IXcyaGGiK4MymPuNYdYD+s7Z8CfvWaxEL1+1HrNZyK9OhPcPtCjRzWEGWsU7fxJo/FaBgZbBrAf0LVMVn7thPIRwbpwIXbojE37sxfOVV166VFUSzOLAsN9xoHGsbOnkBtDijLcy0LKQzQAtznPHQ5dvngw9/sLZ8JP3LlVyi0msgsxjlorjQJvY0omBdi9oWcxmgyblxomKSy/IVfGXL1dZDlkqL1uuRrdPV6GLI2F0NB5CS902B22gpRMDzUBbBrqwglfgPHvrdOjxu+bCT94Hw/QH16zHTMp9MIK4LRNG1wDwXajg6xFtoDMC0DglAb3FQIv3QzPQ+w+6KM/LPYu/ZKGSw1YKzKTcNV8JI4owOpsOocOxEFrsllkpJgC9k65BV2/2oPmtATS4nXsnzUCXBLTcUcMM9D6BLk7w2Vugir9oNlvFX7ZsLWS5wGgCXRwOoWMDFWi5t6IAdKY9gG6GHwDiBTJ3rjWg87BGfWMzisZhp1keSKlAwyMA//uUYlbdrqBJlZxq0PP7BppUxSsu3TEDyOez0EqBmZR7FqvQzZNhtNNfgV66rG6N+ktXa9Dz1lvRcajiC1wVH8Z9m0sG2upZdSeALt4HzUDvK2hxbhgP/uL2TOixu+bDP7kHhupyVdwszC+Hz0WK1k0o98J7/FuW6tGp1Xa0utaHRmGNOgauBrlpoC06KMEpoOV+HQO9D6BJuXEyiO6YDaEXLVSahlgJs1bgGDMpdy9Vo+estKDDq3CUzHo/SsAadRJwy0CbdFACA20A9AwDLZubJ0Lo+VMhdPtMCMGsOsIr3KyErIRcCrNUnr9cj06vdqAVqOIjsEYdA8c4SwZ6i4EWNj2wDLSGtkNUg74JQItzy2QFN9H1wrlK9OKFcEkwkz63VtxcVmrQc9da0LGNHjS7EUeJzTQR+H6CHuFAh1wJWupRxBDoGQbaEOiiTO5V8bvnKvNV3ErMUpHDLDU/cNtqIzqz1olWYRPK6GayCPL+gdbWu83JoOUm3WRBz5gIWgYyXaAJuQF+7QsAOD+jXgrMcsC1zObfu1qLngsz6kc3etHsZhwlt4ZsBFoeuF7Qwwsx24GWAs6BNtBMXy/m9unYD3rmk8eoBH3dWEVBrofcNoOH6WGEF7+8dKXaUsh8iG2adLx/v22tEZ1d70RrG1E0tpWyEejiVXnaV4pJT97ZCXQ+CwPmglaBuWOm/2ORxUgVcS/09WNB6kCTgqv4HTN7M+qlwKwH+AOE3LMCVXytFR2DDqxz8F48uTVsG9Di7IHOrsoTAlJ6veZq0GqqMmRqou1p2ZZDGDRsm0Ti0AaaVMXx1+E2mHCDd+PcUNlqzErIH9AQropvdKG1TXgWF1Tx/QbNRwh6ZCmq6n25Ei6pobrtQauA3DvVh1aH69DpVODHukCrAe5m0Dh4cq0g02Hun3fMhhVn1M2ALFW5H9CRe1fq4Fm8DR3b6kNz2wmU3BmxDWi1C2DUnJjhONAqMA9OdqGrByvQycGAeaBJkYL3yTd60Ntu96P7doLuAi3KzQCcq+IZmFEXVXErIGsdiosj/ty3rzehs5tdaH27H43upPcPtMoFMGqOv3Eb6OnxFg4yH0tBiwG88kQAfecDh9CVLx/I50efPIC+/HA5ev/9XvRrF/zo5ox7QJNyKyDH2zhfBMBfahC2kY0rcpAlV72tQRXf4Kt4EiUPj+wP6C11oNUO1Z0Ium+qF62O1BZgLinol2wH0fc/egD9118cRE9//mABanG+Deg/8XoP+t3b/Oje7aCrQHOZ3Mstk9mh+p25lW1q14qbtbVUax91cc5O1NgStJahutNApwRD7H0DjfP377kK/f0fZvPNP7kKfe8jV6EfAPInPn1AFvjjnzyIvvT2cvS+l3vRq8/60U1T7gFNCl7ZditXxeGV2XKlJZDFmPUelHD9eNg2oLmlshtDkkfsugH09HgzEfK+gxbn6++9Cn3nz65C3/9Irop/obiKP/O3e/mn9x5Cf/4aL/rtm/3ons2gq0CTcvNUOL8+/eXL1kJWixz3b7thotI2oMdhiC13ZrbaWXyzQONZ9eGJTlNARyZ70RoMsXeTAWeAJuVbUMW/C1X8e39+AD32qULQ4vzw4wfRX7/1IHr/Ax5XghYHGkIg2E6KtO4XN/ughHu5/eJV6Fy6Eu3E9hd0Ecx9BD07046OJ+DvMNYujTmjDnR6shMdHwxymB0Nms/f/UE2+H//8wevQv/+4QPoPz96EP30b/ZAf/GRA+jdr/4ldP+xABWgiyt47p04vDLD+8VJVdxszKTgj985W4WuHa3keret9tEHenOigcMsCzqjDnQGZrF5yK4DTco/vB/++Z5f4jDjvOJ4gKtetIEmP4tnV7fxw/T9OigBd325Car42XS4oIqrAT3eUYGmJztQbD1d0G3VUtAKz95SkPGs+nYKuswO+OVBZ5RB989G0XpuiE0VaJy/ekcxaFJoA82HX+gDbZ24Kn43PIvfx7VT2p+DEnC3mTugiuMOrEcHoDljDxn0egTaPi3t9Vx/AbwXPwOr25ZhjfrIRjJ/1KvloEW/ju82I8S8MNPBQeZDBJ0hhIB5KNONdgcDRMwMtExoAy3RRx3dOZPdhPJyiWF5KQ5KwI8JN8IE2+lUCK1Ac8ZjAF3qZBR+cc6dy7Xo4moL2lrrQVNrca6KC4FbDZqfVd+cbCjATASdUQd6eqxFEjIDrTLX59ZmX08h6CLg47kqDgtfMPCH1qr37bAEOcxSuXG5Ee1C15eFdZhMWt+r4laAxrPqOzAZKMZcBDqjDDo2E0HL0B76SNzPQJsJWhzaQJPW4t8IXV/uxJNti9nXVftxUILe5o+4ip9faUWbqz1oElfx3FJQubXqakAvzHYQIYtBj050KIIemu7mIPOxFDQscNi8PRN+1a2Z0Mdvmqj4HyOgv+JA0HLIaQFd1IF1IsgtX30xPIvjybZXru3PQQl6d7Xdut6MTm12o5WtfjS8XbxxQwn0xni9LGbVoGdi3BBbiNly0EUND2bCA7dPh2+G/B6sS/66GtCnYFiyGG8C0AdcAZrPzfh10SR9oCX6qHNVHL+XfmC1yraYSXnxej26dr0d7WxF0PRWEsUFByWQQCthVgM6Nr03xDYL9G7C/6Xzw+F4mZHr1vXKIMDehp/Yvwzf1J/jb6wY9FaiBg13t7imQotBk0IbaFIVxwtf+L3iela3lbp5hDC35Kr4MlTxIajii7PtHFQzQA/DQhESZCOgT6UCbysz+zqZ9D4KgfeNPvSc4QB67lgQ3j9WoO1ENUp1NlEFWhY4BaCJfdRzVfzFuK2TzOo2Ox2UgP88141WqEKsBLorE0Mzue2O5oEOXjqT9t9QZsXFgxZnNRamHrQw/O9LG+iiYTpuzijYK46ruJ0OSsBbXDEarZhJoPun+9DGUE0eohmgTySDX9xN+WNlVl2SoKNZ0H//gavQV3NhoItDG2jSbjloSsk1hMAng75kwXrMUsE73vRAJoEenuri/rewshoFfWow8NYyqy8toEmhHbRVyJ3c5BE/ouCvAzdUx9tJl6oshYxXsV07GoSFLQFTQK8LqrIZoE8MBp44kwpcV1aKyyhoKeA0gxaGe1VGGWjiaShT2cUvd+GDEhaqTMOMt6dibBizWaClZqT1gD6ZDH7u5Gigt6xUl9mgSVEEfcLdoIkLXCgDTT4oIbz3LK4D8y1ToTxks0DLvS/WChpmsd9RVuqrFKBJwDHo97wuGxpBKwGnsa86t7oNH5SwmB2mS0F+qWCIbRZojFIOszbQfrQV9aGduK+OCtA4QtB37ZSji8N+AAevzCbwaq4wdaCLbu4JdlDCc8fwjHquiudemeGTUU4kA0TMekHzKM0AfWzABxtVPGixu5xe0Hdulxf9/ufTfnTdSAAfGs81AqARNDsooTDXjoYkIesBLUZpFPSRfh8HmQ8DrZALQ4Acqjhe7EAjaOoPSjARNAmlXtBH49khthDzPoL2OQL08URxzqT86CJUcTxUvw6eqWgDreWgBAZaHrNe0MehMq/mhtg2Au1D4vCgxyON6JpN2Nd6SwX6g9d60Wd//5BtQItzAv7c52Co/hzA/bzxEJWgi55DFUD+xg1+dOdSkArQckNmPaBxZSZBtinoSg40KduTdeiF5yrRW+4LoA+/xWMb0KScxlV8OFvFrx0JUgeaONnEbcSoQJ/5bU++3fIPPnwQffa3POhdd/u4dQFuA62EWSvonX6fLGbbgV6LSYMWZyLaiJ6zVY1++dYK9O5fhSr+yCHbgJaq4tcAbnyT4JuLNtAPnQ5AixtAnGcAACAASURBVGX5k1B+9jcH0dcfKUd/9iovetNz/egOiSruBNBqMKsFjSe/Vvs8aKmn3Hmgk+2NBVELHGdnqg7deTaM3nyPD334tw5Jgv6dew6gC6PekoEmVvFBPzo/FEDPAeR4K6nbQd+YCXKr+b76R9Bi+U+zp6H88OMH0E8+K38ayg/+H/RRz1XxB3NV3M6g1UJWC/po3MdB5iMFeSEX24MmRQ51oq0BRZpqUaK1Bp0Z9qJ7j5ej37nrIPrQrx9An/rdq9Cv3XxI1ey21aDFOSmo4vi5G28ndSNoUr7xx1ehf4Me6v/xkexBCVK4cV/1H3/mIPr/7ypHf/KgD73pWj+6a7HCNqC1YlYCvdPvLcAsBXrB6aDlgPOgB1qq0dVxLxce6Llhr2rMpQadz8BeTsPqn/PpbBXXUrGdBlocrop/EB93tFfF5U5D+fcPHUJ/+QYPeuQlXvSas4F9Aa0HsxToE/B9X+krL8JMAr3gRtBcOrIZaK9HvY01BaB3E8VxAmhxTiR86Cw34RbkNtO7FTRpFx0+0+zbf3oAfRcq+X994mAR6n/98FXoj15zFbpvu7Sg8VpsvZhJoK9O+IiQxaAXJEItaDXA7QaalPyz+DCu4hWuBS3OV96dPZkUH3f0pUeuym+6ednh0oHmd0qZBXo75pXFzINeYKD1xQmgxTkJP+G51W0wTMe7i/AqNzeCFuYvH/6lAtCmHpQgAZrHbAZovLECr8VWwoyzwEDrB300XhgngCblrGB127UjQepAGzooQQRaCNkM0HhjhRrIS93ZMNAmgibFCaCLqjieUYcqfi23ui27hJU20KoPShCAJmHWDRogqxliCzEz0CUAbTrwgdKG/7viNeq4emeb8gWpAy2JPAdaCrMe0NwQu8ejGTMDvQ+g87CFcBwAWpxTgz5uvziu3jdOVFAJmkM9UiGLWSvoqzUOsRloO4Ie0ADcJqBJOYs3oXCTbcGCKs5AK0PGK752YIi90qsfs21Bn4D90BB0IumlE7QcchuDFr/mO53ywcq2vYMSGGhyTuTWYmPMSqDnux0OWhjcaJ9a0Lkci2fjBNCknM+9MhNOttEM+uoBfx6yHGgMmQ8D7ULQpDgBtDhnclX8pkyAMtAwi93vKcJMAi3E7DLQlWgQ1mMz0OriBND5yj3i1XUaihNB47XYqwTIJNBizEZAc8tCO2wImhQG2hrk+wFa7UkoekBfXGpAh1ON6MxoLbp+srLkoPHk14oMZh40CbIR0ItOA60InIHWBdwOoJWQawF9cq4JTUc78pnrb0ObyWa0O1SPTg9Bb21Aes1IyBLQm5Fsny8l0HKY9YBedANocfDWSR50X24/NH8zHenPhkbQSsjtClrNSSgk0Ecz9WiqrwXNRNsLYBekr8lU0McT0OdLsBNKDvNyj3mgic0O3AQ6lavcUqBJmeoKoLWonyrQwugdwZQatBxyHjTuRrMzXVewP36ouwWN9bYA5FY0FWnj7o+p7mrTQB8h9PmSgszHDNCLDHRhVvu8KNIQRM3VIS4tNSHu/4+2B9FCbwAdhm8ULaBJcQJoPp9++16vODFoYQba6rjmF2aAvhqq8maU3EpXDrMZoBcZ6MLMdPlRa00FJJQHTUpXXQUabAmgyc4AWon4qQKtBJxm0LsJ+Va6cpiNgJ7vOqTYJJBK0BsRL6oLBbjUh4KoIQyVuqoCtQHyluoKSeC4iscag2i4LYjmevBPaB81oMXJru5zFuh4axb0ZFc1LHYJoOdNagedPUeqXBE0CbIR0BgzA60CNCn14QBqqAxyVbxNqorXhLl014fQYFsFmujwo+U+H2WgxXEG6NHOqvxS293cVlJuCWuuIQQZtB+2O+4tFJFDJYdZD2geMwOtE3QRcL6KQ/Vuq93DTEoLJNZcgUbaAmgeqvhOzEcRaGnkGPRDFzzo4XsOoT9/80H05ffZAzSxAyvsNNuF4NZO10PvtjPpYNFzcSlACyEz0CaCLgjAxqmvrEANMExvBeCtCsi7oIonm4NoqtOP1iI+ykAXRvh3feG2B73hlkPofa+G3tu/Zx/QxwY8iu+SrQZNwmxb0LDX1vGgSWmorNir4rVk3I1V+L8Jor6GABqFKr6Aq3g/PaBJn4v/u1+X8aJXnC9HD993CH3kzQfQl99LJ2gpzLYGjTfQC+MG0OLsVXE82RbkMEulszaIEs0BroqvwLM4TaClgPNV/E1QxR95lQd96uFDsqDf/tBBR4Ne7s3GFaBx1vqrXAVamJqQH9Vyvz6AGisD8KwdRE0ywHEVx+/FuWfxbj/Xf4oW0KTM9tZw39+VoQZ0y8kq9IYXBdEH3+SBZ/EDHOhfu8uLRiPyp6rYGTSPmYF2EGhSaiH4480AXL6Kh1AnvBfPPovjDfM+qkDP5ECTcusJdYccmgfaYypoIWbXgRZuuKABdDHwbBVvqsJVvCJXxUPE4HfmkYa9GXU9VdwNoNXGHNAe00CLIRsFzTXitzNoUtwOujgBQA7P4+FgftGLFPBsFQ+hREuuikd8rhpyGzmZ1DhoT0GMgpbCrAd0wckaTgMtBVwMGm+fPNrvDtCk4M+Jqzd+FpcDjmfcY40V3Bp1UhV3MmitwPWD9pgKWg6zVtBFR+U4HTQffOokzkBrQ34/NAaNI/6GuQG0OFwVr8wufsHBmKXei/c0wHvxlgo0jXeaRXyuAa2EnAc93F4l20e9ELTHNNDzXdmYBZp49pXbQMdb6xVB4/e+bgMtDsaN34vj9edKq9u4Kt6U3Wm2mHsv7hbQwuYX8bZa7t4QgiYlC1o+WkHzmM0ALXuYHQPtTtBS78Vx5eZ2mikg764PQhUPogw8i68TqribQe/EzAUtxGwUtOLplLSCruWGqXSBLgYuUcUJm1H4Kj7Wka3i+AQIBloetBiyUdBK1ZmBlggtoItSmZ1Nb8ztNMOR2y/eC6/M0ngraXcQbfX7GWgBaCnMekArPTcz0AqgZYG7GTQOaSspfmVWJbOVVFDF402wlbQTdidFAsQq7nbQXBPALvNAK81qM9A6QAvDQ6MFdHH4Kh4AwIVVnLTCDT+LD3ENIYLQeN7vatD5rp4mgVZ658xAmwhaHHpAkxtC1HKr27JDdblNKPjjcXgWH28PoKVeaH8bcwfogja9BkErrQazHWhY7PEoXvDhJtBKyN0Muq7o65JdvloPVby1JrvCTQ45ruI4q70+x4Em9t02ABp/3LGgxTFy+qQdQRfiDlAEmrBGPeznqngzruLV4p1lFaimwl90P9gdtGQjfZ2g+Y8z0A4BTQotoKW+Jg2QyoAPQMv3JMvYDLTsyRgaQYs/zkA7GLQycPeCxqmHyuwk0DxCs0CTPu4q0In2hqLQBFqcWgaaC94+afRkUqOghRDNAC31cT2g8ydqOAG0GuBuBl38Z6AXtJGTSY2AFg+TjYBWilbQBeddORE0MUWgqwo+t5tAq0FOE2jVJ5PmQI90qActNYGlF/RSj7mgi06idA3oXOJt9ainsboItDBH4u4DXbS6jWLQkieTAui+3H5occdZEmi510t6QOcPeTcBtOQ50Qy0W0GTQi9oHHx/SIEW5ljco7j4QwtocVU1Cnqhm4FmoNUCZ6ChSpsHmvTMawT0QjcDTQQtvpHpBE0IA20aaKkZaT2g+S2ZDLRK0KTQCLroz81Aawat9K5YK2hhswQG2gBoEnDaQBP/Lgy0bHU2E7S4+wkDbSJoUtWmETQJOAOtPNTWAlqq0SADbTFo9dsr3QuaPyBAzw86N4BWmtXWClquBbAtQR/p9zwKQXzcBFoKOW2gVf+gy4GuBtB8H3UngZZ736wHNP6cjgfNZ7HPnaCNYHMLaMkfdCLQpNgVtNICEi2ghRWfgXYYaC0A3Qya+3OqAI0z22cf0HgVmdLyTi2gxc/iRkDvxG0EeqE3jAZhiR4ObaClQDLQ9gLNr/E2A7TUTLle0It2Bk0KTaBJMKkGLdoPvR+ghbuvjIKWe4+tB/SiE0GrAc6DjrdWuw60luG420GrPZXUDNCkvdFGQCsdJq8FtHgRiqNBk4JB4y1yGDT/eYVbJ90EWg45baDVnEzKg8b7ofEppGpAS3Uu0QNaCbJW0Is0gE4ogM6fbeVS0EVrsikGLW5+gUHzDQ7ERwzzEYKW6ymmFbRazGpBLzLQlIImHudDJ+gBOE5WCTTO4X7lJoFaQGvBLAd6pdcLrY798Dm9gNfDQAtB6zn9wjWgZYAz0OaB1gpZDvQaQN6Khguy0VcBwAPwcR/8fh4GWs8JGK4EbcJGCwa6ELRezCTQ63BOmBgzKZvRENqOhv9svS/8oo1oaGa9u+wQ9aCVgNMAWlcjfQZa8f2yVtB4iL0ZqVCFWTqhL2xEKt+4EQmf3uyp6KQetFk3rtNBKwFnoI1DFoJe64MhdiRsEHNuaB4pyPc3IqH3bUTDd2/GwpkbhsoOjHVXBhloykGLQztoszDjrPcFTYFMwEzMYlfoU4a3TzLQDLRbQJsFebXPC5hDJcO81hd6cqItgEabA6+1ZD80A00vaPy1Fd4LTgBtalWO+OF5OSwZ06tyT+jSSIsfDTX7rQO9GnUvaNLpFgw0HDkLX9PKYDFocewG2kzMm5GgLGYtwNVgznRWcJD5MNAmgVYDnIHOge6zE2hzh9haMUtFCfJqbogtxGwpaO70yY7GgtAEmnxGFQNtH9BmTnz5SwaZG2J3h54cbi7GXHLQWoG7DbTuiu1C0EZPJjUG2sQhdjRYUsyZjiARsi1AKyHnQQ8AaP6sIjeBVj0spwS0lpNJ9YM2B/IaDLG3YyH4PSq5WI15rS98abwtIIvZlqCTgr3R+dMnBaCvFmU76i7QROCUgpY7mRSDxnvlRzoqC/fHS4I2cxY7kIcsFfOH2H5FzPYH3cZAE4+XpRl0/oc9GbQ4WdBmYfZws9hKmNUiN2OIzUC7ALTVwN0EGp8+acUQ22i2wYfCLDZSM8R2JWjhhgsaQZuNnIEuzEZfwFTIcsGYF7qgKrf4NWN2JWhSaARtBDgDnUufh5vFLhVmnOn2oC7IVIGWAk4TaC3IGejcEBsWRx3prxLEOsjrkRAaaw2gVKOPgdbbgkgvNreAlgJOO2i8FrsQslyMY17sruAg82GgTQCtBZ9bQRv9czoftAeeYSs0YJYHrgYznsUWYjYCGr/agipvDPRuwvuosK2uW0DL3egMtMQ7cweDXuvzoZ1Y2CDmbDa5FkJ7IQ6xYRZ7DCa+xJj1gh62ArQwK1H3gd5bk23sB4KbQYcDXlQd9CLSHnm7gtY2xNaGmZSFnhARsl7Qwwy0OaDNHMa7AXQtNDaQA80Hb5+0C2j8/LrcU4HWe3HltB7zNGGIrRf0MCGWgV6CWTt8wgFtoM2aeGOgrQc933UIzXUF0ExnMJ85eAe80FUBrXYroQ9YpWmQV3sruCF2uslnCujh/QJNCk2gzXhd5jbQ3PnQRk8mNQgaYyaBFme2MwscV3HouFlUxdVgnodRAIbMxyjoYbuBVgLudtBaF7i4GbSeU0mNguYxqwFNRJ6r4su9IdzLSxbzVHugALMR0PzHbQ9aHP7sIgw60lyLkq018M3xceFvCjeBVkJOE2jVJ5PmQVepBi2EbAQ0H/zKCQc/F2PkS91Bbg32Rl92LTY/xDYDtPDjzgQNiTXXSYLmsxHxuBJ0wQEBlIMmAY/n9kNj0PzoTRgxaBJms0AXpTNAhKwXtPjjDLQLQJMb5NMJmjtquLVWFjSf7ZhHErNloDvMAS31cQbapaCtAs5A7z9ouY9TAJrUuoc+0KRNFgy080ArhVLQysBpAG1WC2IGmoG2GWjSgej0gTbr0AAGmoG2IWgxHvpAmxoGet9BQ/N9Blo+9IEWf50YaGeAHm0JGAdN2g/tLtDFwGkDTYocaPxn5kEx0KUBjTFbBhpnJepW0H4GWgo4gOb3Q0sBY6DNBc1DZqAZaNNPyRR2LJFDNtNjH9Dz3QEOYSlAG4UsBi3GbClofPokA81A2xk0tyQ0B5oUM0GbhZkHTcLMQJcYdOHrInpBc+dDGzyZ1Ajogp1XMqCVgKsFXSrMjgGdANDHB7yuAk1+J0wvaK3A9YIu2kqpAbT6BEyHrDTUtjVoPhzopj3QWdSFcRNoKeA0glZCzoMe7dzbPqkEmtjowCLQVmF2NGhcpZVAH4l7XQt6D5jg81AMuvBk0roi0OLwoOV6itkdtNwrKgbaDaDFYaBlGxwcH3AuaLkFJO4Gzd/ENIKWQc5AOxe03PJOekCTQiNow78fA71foJWaADLQMsAZaAbaTqDVdPVkoGVx61vwwUAz0GaDVtuml4FWAVrrii73g+Y/BwNtNWitfbeVQI8ZB+17NLuKyz2glZDTA1ocBtpM0Hoa6UuBHoF/j2Mi6MKswtlWbgJtRpwPWh75Huji+4GBVn86hlbQPGYGmoE29ferD0uDFiZDMegRA+dWkUALMVsKGp8PzUAz0HYHvQD7ofGxNnysBM2jMwO0GHJJQCfbG4tCM+gaBprLZHe18ZNJDYJe6slGDJoUM0AL0RkFPSKTkoPWAtyNoPV02HQraK2nkpoFmsesFrR24AEiZDNAS31O24CWQ86DHmipzh9OB00JXQVaDXJaQGs6mVQHaCFkI6D5zHbuhQRaCp0e0FLV3hGg+W/eQHvuOFkRaGEO97sPtFldRt0AumjUJgCN98qPdakDTcJsJujCBGXRaQUtN3xnoJ0IWuef3ZWg+eYXLTWqQUthdgJouck1BtpNoFX8XRho54KWe4ftftAa9gi7FrSp+6EZ6P0ErbQohT7QaoG7HLR4DToDbX/QKRW9yBhoKeSUgSaFgbYHaA4yHwbaeJ9sWkGTgDPQpQVdgJmB9lrW+J5G0Ea+Bgy0dtBFmA2Axh8zfJzsCdgPDUF83ATabOBOBK3l65AHDWdc8X3UGWgyaCJkA6D5j5kOms9qLOw60EaRuwW01NeAAx3YAy0OA53DJ4dZB2jhxxjoElUvN4Pmw+2HlgHNJ9NrH9B4+2RpQQdMA036mIWgK9EgfANwaAIth5yBthdofj/0QleIELNBB/IxA7TUx0oCWhzaQAsPi2egsx1L9hu0sMEBGbQycPWgA6aClsu+gFZELgKNt08y0Ay0GaBJHUvUgS6OOtABOkELw2+bw6D7cvuh89sl+/fCQDPQePvk8YQ60FItiPSCzuAjZQUpBB2QDJWgU7mqLQcaZyNCAWgdB9W5FXT+ZFIMumkPtDhi0HI9xcwCzWemM8BAM9A69kNTDJrbDy0Dms8xFU0CGWi7gda5XNHxoBWQM9AMtHNB69hN5UrQ+/h3ZKAZaGtBKwCnAXQpkTPQBkGbcKY0XaAJwGkEbRVwBtoA6EYG2hTQpa3a9gRt1teBgdYJutG8TLRVGAN9atDnKtDWIncOaD1fAwZaI+hGc4M/tymgIUgcN4E2D7hzQav5OuRBwz/5lX04DDQBtMmQ+VgGeq2/ioF2Oeii/dCC42SFoMWhGbSaJoB6MTPQDPS+gJ6xEeiFniCag+WaOFaDVtvVUy9my0GLd1Ex0Ay0fSq0h4sQNClmgdbSplcP5H0BrRY4A+1+0EZOJTUO2qMatBxwNaD19N12LGgp5GLQeD/0UcB7tJ+BditorSeT6gftMQRamPzhdBKg9TbSdxVoHH6L3EBrQ77BAQ9a/A3b6Weg3QpaDjgPeri9Ch2Fz8lHGrSHGFNAi4JBGzkZw7Wg4631DDQDTWx+EW+r5e4NMWhxsqA9pQXdwUAz0Ay0JaB3Ygy040AXHOPCQDPQDLR7QBed00Qz6BIfzMdAM9CWg5ZFThPoEpy+yUAz0PsCmo/eI25cA9pk4Aw0A20L0NpPwHApaFHrIgaaQtCweutRfhWXm0DLAacFtNYfdAz0/oE2bT+0ELQwRk6ftCPowps6wIVG0HLAhfuhxfcDA20daFMbHNAMWhwaQRfsh66QBi1MhmLQZu+yMr1jiRzoRHsDVaCVkTPQdgK9nNsPLQZpFWgzt01a1oJICbQ4tIEWppaB5oL3Qxs9mdQoaIxZCrRa4GpBm91qyNKeYlpBq0HuZtDkPwe9oPWeTGoENI9ZLWgp5GpAW9E3zPagiyIA3dNYDaCLTxh0E2gl4DSBVn0yaQ403j6pFrQQslHQcuFBW9VqyHmgc4m3SYPONzyIuw900cq2cIBq0MSTSQF0X24/tLjjLAk0CbOVoK3sG8ZAuwK0OPSC5o6VhftDCrQwx+LSmO0OWrJrqNtBt1bRCFoFcgYaqrQzQcu2AXYzaD47/T402w3PLa0B1FWnDpD7QIvCQDsStBxmakCLg7+ZK31+NNYeQLFGP2qtpg808c/OQNsW9EhLIBsGWl12Ytkqnm71o+46jIU+0GqAM9ClB53HzEDrz4kEruJwYl+7H0Ub/Ki5ij7Qph4ny0DrAl2A2SBoQ6dPJurqfHBW0WWngiZlG6r4TLcPDbb4UWcdnaD1Ppow0NpAF0E2CHqiPfiGMqPXQL3n0eEmL5pu96DFHg/ainiedTJoUhVf7vWh0TYfiuAqXkkfaLUTinU50NUAml/Zx0BrxKwDdLrJ/8Op9oqTZWZcGDQECZNo8KCRdneA5lELswVVPNPlR0lYDdRZSydoEnASaHEYaAXMGkGPt/o/mWnzNpSZdZFA4yRb3AtanF04InVJUMVbqukDzf05VYDGme2zE+ggmpVZl20maH59t1mgx9sCrysz+5ICnYAbO9EUQsnWaliDWwdrsxtdC5oU/Cw+2eFDA01+1FHDQNsRNF4SyoMmxUzQwt1XRkHDEPs/JlsrjpdZcUmBJiJvCnCVOwmHzyUAq5tB4xyL7wWvK16AybbhXBVvqqQYtGg/dKlBC3deyYHWC1wMWrwv2ghoGGJ/PNPtrymz6tICWphUA/7LBlGqOQyru+Andnu9JOhUWxVa7/U+uysxo+4E0KSsR3xoCqp4Ar7JHbX0gtZzMqle0OKtlFpAi7PQHZIFLdW1RC/osbbAa8usvgyBJqUJkEMVH4TdNPhAskRTuODjo81wQ3R60Fqv9wqcPvmsk0GLcyTugxsMboRWH+qr36viNIKWAi4GjfdD8yeRKoEmNTowClocNT3FtIIebfF/f6I9dKSsFJfpoAviL/p3yXpvQdLwk3CyDSalur1oM+J9Ft6LX3Eq6Dzsfk8+q31eeL+YfRZvr6EXdPHJpHX5BgdHCMcM88AxaLmeYmaDzqbCNNATrf6PTrdWhMtKdVkL2qcImpQRrop7s1U8bryK7ydocbZjXjTXBT/IYOFLbz1e3cZAS4HGOdzvXNCjrcE3lZX6siNocVKNXq6KzwOEjT54Fk9oq+J2Ak3KikQVZ6CdCXoY/pt4nQfFa311DLREEqIMQxWf6YBVYN3eK1crVHG7g+aT79IBW0nn4BFkqDVbxRsrAwy0Q0DjybRIjQf1Vpcz0FpAizMIVXyiFfo0QxVfhyp+XFDFnQaaFO5ZHGbU47n34gy0/UAnGrwcZD4MtAHQpOBn8UwHN0y/DCiedTJocbZxFcfP4lDFI6IqzkCXGDT8u1itpwAzA20B6Hz1bshmCDahZGATynIPgIhmZ9SdCloYfiSyCavbpjuz78XxszgDbT3owSZ4RSmCvK+g4UZ/FN/sNIAmZbwVJts6s1X8mKiKOw100XlU8HdYgh9eI23+gvfiDLQ5oAdEQ2xbgRaHFtDi5Ks4TEptQRUHMFecCpqUzShU8S5cxQNFVRyDbgjD4pie4l/HQAtB+1F/nUcWs+1AKyF3K2hSxlrg3XEnnmzzXIaDAZ51Mmhx8J93AQAPQxVvqfJx/1/p1+DNGW4GPS8DGt8PkZpyyWG2o0CLQwtouSqOn8Whal1xKmg9sRPo5Z5yaMyB1yj4ASmkK2gcdBcZNL6XMGQ+rgOtB7kbQBOfxVuyz+JrUMW3oeuL20EbPZnUOOhyySzhY2a78VsAPyRoCuj+2vICzLKgq7JxBWgl4G4FLUx2jTq0dYLVbfyM+k7Uc8VtoI2cTGoMdLmmFFTxrkAeuRrQ+PsphiwLusrloKVueLeDJoWv4pu4ikeLq7jTQWs5mVQ/6HJTsgT98zIdviuwEwrmR4JE0PE6acx9CpipAq0HuBtAF+0045ozQiviXBWHm/eK20BLnUyKQeO98iMdlYVHI0mCLjczV4abs+h6csHLNfFKL7wOe6otiKI12X+vCnQVOdSCVoPCjaDF4Z/F57I7zZ7FM+quA803v5AAXXTs8IC5mBe6yp/FGyd4dD0KUQRdxUDrCi2gxcGbUKYF+8WPxIuruJtBH4ubB3qq7dBlMTpDoKsY6H1B7mTQpEy0Cqu451kGWnFS7MpIMxmdHtCRXBjofQLuNtBFbxKaPLBfHO8088ASVg9evnqFgc5mHg+xa6XRaQUdYaD3H7nbQZOW5o62eGC/OLRA6vHAJhRzq7hTQE+0lV9WQqcFdISBtkdSgtACumjtPVTxKb6KR4xVcbuDxkPs4SaMzoPMAB2RCANtA9Ck0ACalAnoTjoH+8VXe7yXr9ZQxe0MeqYDD7E9HGYzQEecBnqoMRAZavBeDyub3ga9u75KI2izgTsFtHgV3wi0z5mG3mZ4Rj33LO4o0BOt5Zd5yGaAlqvOtgUtviaayzzpFt9qqtH/Cri5PwI3zH/RBpqPXmxOBU3KJFTx+Y7sjPrxuOeyHUHjIfZQYzkSY9YLWu652XGgSVeq3h9LN3ifB3273j7Y4PsajaC14HMTaFIVH+2wD2jxENsoaLlZbdeALj4ovsw3UO9dh6VyDw3UeT8KN9V/0wZaDqSbQXNptQfo8dbyK91VhyQxawUt985ZK+j+Gs97ypx8Jev9/ckG743J+vKH4VXR12gEnU9DLi4FnYQzzZLNcNwRwE6qOLTQbNB4iJ1qPIQwZjNAy60G0wH6mVjtoReWue2K1ZT54/XeTajir4Iq/nG48f6HOtCkuAF00d/Xj5JNFQC8ClKXmNmqAQAABQJJREFU3YBhEeiZ9vJnI9V7mI2ClsOsA/TXY3WesTJarkSdPz5U770JZtPfAc/iX6cStAxwx4ImBar4YK6Kk44e7m/Jgh5uD8MadekZdSHosZbsEFscvaCVMGsBDW18Hymj/Zqqrg4km7xbsI3wValGz1/AzfkYdaAFcRVoQhVPNIXgbPFqropj0AONFfnludx+cTyjznV94VosX+ZB4yH2YEMxZL2g1UBWDbq6/GloGPiCMnaRr3SzLzHU6L051eB5J9w8/8BAuwS0aH39AHwepU01cB9wxx3115VLYtYKWgtmJdCwh/qr8QbvMFOrZeFLZ7gCFr1sQwX/lVS95xNwAz/OQDsftNrgP6ccZi2gtWKWA91f63kn02nWe/EmXzJd73/+YIPnXXCDfYN20HpR0wJaD2RJ0DWHfgYNEm5lCq1cj94eCsFE206y0fOawXrPJwHjj2gD7dbDEoyCNoJZDDpW4/kKHH0zyMTtwzXc6E0l6/y3QhX//XSD75s0glYC7nbQvQYxC0FHa73vYKpsdE00ByuHWwKH042e18JN+Sl4Ln+CNtBOPCxBD2hhJ07DoGvKfxKv9d7EBDlhwq3Bm4ZNKLfBId2PQL5FI2g9wO0MWtxa11h19nwJr51gUhx6jTYFqtLNgaNQxX8Vbty/TNZ5f0wbaLsdlqAFNKnxvV7M0Mb3bUyEG2fU4T3jUIPvdkD+7mSd759oBG3WbjKrQMudL6XjmflSrNZ7A7vzaRmmNwaq082eYxBcxT+drPNcog10KQ9LUAKtdGictudlzxfjDQej7C6n/Bpp8Y7ATPoLoIq/h6viFIJWA9xs0GpOgVQ9xK4tfyu7k9lVJrEJpTbR4Ll6oMHzumS97zPJes+TtIEmATcLtOpTINVhfiJa472O3bXsKtO2X9wzmmzw3QH//ENY/PLPtIHWe1CCGLTqUyBVgI7Wej4XrTnUw+5OdpUZ3y/uqx9s8u9CJX89VK+/Aug/GaQQtRJwIWhNx7oqgI7Vlr+F3YXssnbCrdkzlqr3vRBWt/0R5Nu0A+dXtykNm7WAhtdbj/fX+C6yu41dpQde7W1INvpPAu43wM392cFGz0/pq9rmgY7Ulv91oq68g91Z7LLNlW7yjA/W++6Cm/29AP07DLQ60NEaz5vZ3cMu21+pFm8jLF89lYYqDjvO/gb2jf+Mgd5LpNbz3/C8fI7dKexy7DXS6JlMN/ruTjV53w9V/F8pBv2ZeKOnhd0R7HLVlWz2NMHmk9PQ1umNUMU/B3nK7aChEcEb2XeeXWX07Bf3TA3U+14Er81wFf83t4Duq/b8MFrtOcW+w+yi+sJD04FGzxl4TfQbgOjzsNDlaaeB7qk+9KkovBlg3012sYtwJRrKMwN1vpfAEtYPQBX/dzuDjtQe+nX2HWMXu8q07DQrbx2s9Z2FTSi/CdtKvwCHF/58v0FDR5H/hF5fu+y7wy52lZnx2sw/A6eg3AMTbX8Cr8y+W0rQsFDkE3gjDPsusItdljWEKG+DfeLnuSre5P0iQH/GCtBw9Myvsq82u9i1H8ib/bNwvvi9uIrDs/j3DIGuKf8BnAd9lH1V2cUum1yD9eXtsAnlQqre+1uA9m/hn79QAxqaEHwsAn3f2FeQXeyy9/V/kk3+eaji90EV/xBMuH1fDDpad+jV7MvELnY59BqpO9QJm1Auwl7xD8Ua/KxpH7vYxS7nXv8L41KhtQ+H9vYAAAAASUVORK5CYII=",
          front: null
        },
        basket: {
          className: "Basket",
          back: DY,
          front: GY
        }
      },
      mY = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      PY = (0, HY.forwardRef)((function(YY, QY) {
        let {
          bag: bY,
          contents: lY,
          pile: HY,
          capacity: vY,
          full: qY,
          children: BY
        } = YY;
        const VY = LY[bY];
        return (0, AY.jsxs)("div", {
          ref: QY,
          className: oY()("GreenvilleBackpackBag", VY.className, {
            Full: qY
          }),
          children: [BY, (0, AY.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: VY.back,
            alt: "",
            draggable: !1
          }), "rucksack" === bY && (0, AY.jsx)(jY, {
            contents: lY,
            capacity: vY
          }), "basket" === bY && (0, AY.jsx)(cY, {
            pile: HY
          }), null !== VY.front && (0, AY.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: VY.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function rY() {
      for (const {
          back: YY,
          front: QY
        }
        of Object.values(LY))
        for (const bY of null === QY ? [YY] : [YY, QY]) {
          const YY = new Image;
          YY.src = bY, YY.decode().catch((YY => {
            console.error("[greenville] bag art failed to load", bY, YY)
          }))
        }
    }

    function jY(YY) {
      let {
        contents: QY,
        capacity: bY
      } = YY;
      const lY = [...QY].sort(((YY, QY) => {
        let [bY] = YY, [lY] = QY;
        return bY.localeCompare(lY)
      }));
      let HY = 0;
      return (0, AY.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: lY.map((YY => {
          let [QY, lY] = YY;
          const vY = Math.min(1 - HY, lY / bY),
            qY = (0, AY.jsx)(hY, {
              item: QY,
              below: HY,
              share: vY
            }, QY);
          return HY += vY, qY
        }))
      })
    }

    function cY(YY) {
      let {
        pile: QY
      } = YY;
      return (0, AY.jsx)(AY.Fragment, {
        children: QY.map(((YY, QY) => {
          const [bY, lY, HY] = mY[QY];
          return (0, AY.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${bY}%`,
              top: `${lY}%`,
              rotate: `${HY}deg`
            },
            children: (0, AY.jsx)(xY.d, {
              itemName: YY,
              amount: 0
            })
          }, QY)
        }))
      })
    }
    const hY = (0, HY.memo)((function(YY) {
      let {
        item: QY,
        below: bY,
        share: lY
      } = YY;
      return (0, AY.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${bY})`,
          height: `calc(var(--rise) * ${lY} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((YY, bY) => (0, AY.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, AY.jsx)(xY.d, {
            itemName: QY,
            amount: 0
          })
        }, bY)))
      })
    }));
    var wY = bY(84),
      dY = bY(16),
      gY = bY(2506),
      zY = bY(1517);
    const iY = [{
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

    function uY(YY, QY) {
      const bY = YY.getBoundingClientRect(),
        lY = QY.left + QY.width / 2 - (bY.left + bY.width / 2);
      return YY.animate([{
        transform: `translate(${lY}px, ${QY.bottom-bY.bottom}px) scale(${QY.width/bY.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function OY(YY) {
      let {
        view: QY,
        bursting: bY,
        leaving: lY,
        bagRef: vY,
        cornerBag: qY,
        leftFrom: BY
      } = YY;
      const {
        t: VY
      } = (0, zY.B)(), {
        isTouchScreen: yY
      } = (0, dY.o)(["isTouchScreen"]), ZY = (0, HY.useRef)(null), fY = (0, HY.useRef)(bY).current;
      return (0, HY.useLayoutEffect)((() => {
        const YY = ZY.current,
          QY = fY || (0, pY.e)() ? null : uY(YY, qY.current.getBoundingClientRect());
        return () => {
          BY.current = YY.getBoundingClientRect(), null === QY || void 0 === QY || QY.cancel()
        }
      }), [fY, qY, BY]), (0, HY.useLayoutEffect)((() => {
        if (!bY || (0, pY.e)()) return;
        const YY = vY.current.animate(iY, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          YY.cancel()
        }
      }), [bY, vY]), (0, wY.createPortal)((0, AY.jsxs)("div", {
        className: oY()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === QY.bag,
          Bursting: bY,
          Leaving: lY
        }),
        role: "status",
        children: [(0, AY.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: VY("basket" === QY.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, AY.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, AY.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, AY.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, AY.jsx)("div", {
            ref: ZY,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, AY.jsx)(PY, {
              ref: vY,
              bag: QY.bag,
              contents: QY.contents,
              pile: QY.pile,
              capacity: QY.capacity,
              full: !bY
            })
          })]
        }), (0, AY.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === QY.bag && VY("greenvilleGame:basketReturnClerk"), "rucksack" === QY.bag && yY && VY("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === QY.bag && !yY && (0, AY.jsxs)(AY.Fragment, {
            children: [(0, AY.jsx)(gY.b, {
              noaAction: "SpecialAction2"
            }), VY("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var WY = bY(2547),
      tY = bY(66002);
    const EY = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let UY = 1;

    function NY(YY) {
      let {
        x: QY,
        y: bY
      } = YY;
      return {
        x: Math.min(Math.max(QY, 32), window.innerWidth - 32),
        y: Math.min(Math.max(bY, 32), window.innerHeight - 32)
      }
    }

    function IY(YY) {
      let {
        unload: QY,
        from: bY
      } = YY;
      const lY = (0, KY.b)(),
        [vY, qY] = (0, HY.useState)([]),
        [BY, VY] = (0, HY.useState)([]),
        yY = (0, HY.useRef)(null),
        ZY = (0, HY.useRef)(null === QY || void 0 === QY ? void 0 : QY.token);
      (0, HY.useLayoutEffect)((() => {
        if (null !== QY && QY.token !== ZY.current && (ZY.current = QY.token, !lY && !(0, pY.e)())) {
          const YY = function(YY, QY) {
            const bY = Math.max(1, Math.min(4, Math.floor(14 / YY.items.length))),
              lY = [];
            for (const [vY, qY] of YY.items) {
              const YY = Math.min(qY, bY);
              for (let QY = 0; QY < YY; QY++) lY.push({
                item: vY,
                gain: QY === YY - 1 ? qY : null
              })
            }
            const HY = {
              x: QY.left + QY.width / 2,
              y: QY.top + .55 * QY.height
            };
            return lY.map(((YY, bY) => {
              let {
                item: vY,
                gain: qY
              } = YY;
              const BY = (240 * (bY + .5) / lY.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                VY = QY.height * (.6 + .35 * Math.random());
              return {
                id: UY++,
                item: vY,
                order: bY,
                from: HY,
                burstTo: NY({
                  x: HY.x + Math.cos(BY) * VY,
                  y: HY.y + Math.sin(BY) * VY
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: qY
              }
            }))
          }(QY, bY.current.getBoundingClientRect());
          qY((QY => [...QY, ...YY]))
        }
      }), [QY]), (0, HY.useEffect)((() => () => {
        var YY;
        null === (YY = yY.current) || void 0 === YY || YY.cancel()
      }), []);
      const fY = (0, HY.useCallback)(((YY, QY) => {
          var bY;
          null !== QY && void 0 !== QY && QY.slot && (null === (bY = yY.current) || void 0 === bY || bY.cancel(), yY.current = QY.element.animate(EY, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== QY && null !== YY.gain) {
            const bY = QY.element.getBoundingClientRect(),
              lY = {
                id: YY.id,
                item: YY.item,
                count: YY.gain,
                at: {
                  x: bY.left + bY.width / 2,
                  y: bY.top
                }
              };
            VY((YY => [...YY, lY]))
          }
          qY((QY => QY.filter((QY => QY.id !== YY.id))))
        }), []),
        CY = (0, HY.useCallback)((YY => {
          VY((QY => QY.filter((QY => QY.id !== YY))))
        }), []);
      return (0, wY.createPortal)((0, AY.jsxs)(AY.Fragment, {
        children: [vY.map((YY => (0, AY.jsx)(nY, {
          flight: YY,
          onLanded: fY
        }, YY.id))), BY.map((YY => (0, AY.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: YY.at.x,
            top: YY.at.y
          },
          onAnimationEnd: () => {
            CY(YY.id)
          },
          children: ["+", YY.count, (0, AY.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, AY.jsx)(xY.d, {
              itemName: YY.item,
              amount: 0
            })
          })]
        }, YY.id)))]
      }), document.body)
    }

    function sY(YY, QY, bY) {
      let {
        x: lY,
        y: HY
      } = YY;
      return `translate(${lY}px, ${HY}px) scale(${QY}) rotate(${bY}deg)`
    }

    function nY(YY) {
      let {
        flight: QY,
        onLanded: bY
      } = YY;
      const lY = (0, HY.useRef)(null);
      return (0, HY.useEffect)((() => {
        const {
          from: YY,
          burstTo: HY,
          spinDeg: vY,
          order: qY
        } = QY, BY = lY.current, VY = BY.animate([{
          transform: sY(YY, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: sY(HY, 1.3, vY),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * qY,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let yY = null;
        return VY.onfinish = () => {
          const YY = function(YY) {
            const QY = WY.gameBridge.latest("hotbar").items.findIndex((QY => (null === QY || void 0 === QY ? void 0 : QY.name) === YY)),
              bY = -1 === QY ? null : (0, tY.c)(QY);
            if (null !== bY) return {
              element: bY,
              slot: !0
            };
            const lY = document.querySelector(".HotBar");
            return null === lY ? null : {
              element: lY,
              slot: !1
            }
          }(QY.item);
          if (null === YY) return void bY(QY, null);
          const lY = YY.element.getBoundingClientRect();
          yY = BY.animate([{
            transform: sY(HY, 1.3, vY),
            easing: "ease-out"
          }, {
            transform: sY({
              x: HY.x,
              y: HY.y - 24
            }, 1.4, 1.1 * vY),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: sY({
              x: lY.left + lY.width / 2,
              y: lY.top + lY.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * qY,
            fill: "both"
          }), yY.onfinish = () => {
            bY(QY, YY)
          }
        }, () => {
          VY.onfinish = null, VY.cancel(), null !== yY && (yY.onfinish = null, yY.cancel())
        }
      }), [QY, bY]), (0, AY.jsx)("div", {
        ref: lY,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, AY.jsx)(xY.d, {
          itemName: QY.item,
          amount: 0
        })
      })
    }
    const MY = 1800,
      aY = [{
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
      XY = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let TY = 1;

    function RY(YY) {
      let {
        controller: QY
      } = YY;
      (0, eY.f)(ZY, null), (0, HY.useEffect)(rY, []);
      const bY = QY.getView();
      return null === bY ? null : (0, AY.jsx)(FY.g, {
        placement: "bottomLeft",
        children: (0, AY.jsx)(SY, {
          view: bY
        })
      })
    }

    function SY(YY) {
      let {
        view: QY
      } = YY;
      const bY = (0, KY.b)(),
        [lY, vY] = (0, HY.useState)([]),
        qY = (0, HY.useRef)(null),
        BY = (0, HY.useRef)(null),
        VY = (0, HY.useRef)(null),
        yY = (0, HY.useRef)(null),
        ZY = (0, HY.useRef)([]),
        fY = (0, HY.useRef)({
          arrival: QY.arrival,
          showToken: QY.showToken
        }),
        {
          arrival: CY,
          showToken: FY,
          unload: eY
        } = QY,
        DY = null !== eY && eY.bursting;
      (0, HY.useLayoutEffect)((() => {
        var YY;
        if (FY !== fY.current.showToken) vY([]);
        else if (null !== CY && CY.token !== (null === (YY = fY.current.arrival) || void 0 === YY ? void 0 : YY.token) && !(0, pY.e)()) {
          const YY = {
            id: TY++,
            item: CY.item,
            fromShards: CY.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          vY((QY => QY.length < 6 ? [...QY, YY] : QY))
        }
        fY.current = {
          arrival: CY,
          showToken: FY
        }
      }), [CY, FY]), (0, HY.useEffect)((() => () => {
        for (const YY of ZY.current) YY.cancel()
      }), []);
      const GY = (0, HY.useCallback)((() => {
          for (const YY of ZY.current) YY.cancel();
          ZY.current = [qY.current.animate(aY, {
            duration: 300,
            easing: "ease-out"
          }), yY.current.animate(XY, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        LY = (0, HY.useCallback)((YY => {
          vY((QY => QY.filter((QY => QY.id !== YY)))), GY()
        }), [GY]),
        mY = QY.total - lY.length,
        rY = mY >= QY.capacity,
        jY = function(YY) {
          const [QY, bY] = (0, HY.useState)(null);
          return (0, HY.useLayoutEffect)((() => {
            if (!YY) return void bY(null);
            bY("shown");
            const QY = window.setTimeout((() => {
                bY("leaving")
              }), MY),
              lY = window.setTimeout((() => {
                bY(null)
              }), 2050);
            return () => {
              window.clearTimeout(QY), window.clearTimeout(lY)
            }
          }), [YY]), QY
        }("basket" === QY.bag && rY),
        cY = !bY && ("basket" === QY.bag ? null !== jY : rY || DY);
      (0, HY.useLayoutEffect)((() => {
        const YY = VY.current;
        if (cY || null === YY) return;
        if (VY.current = null, (0, pY.e)()) return;
        const QY = uY(qY.current, YY);
        return () => {
          QY.cancel()
        }
      }), [cY]);
      const hY = QY.contents.map((YY => {
          let [bY, HY, vY] = YY;
          const qY = lY.filter((YY => YY.item === bY)),
            BY = qY.some((YY => YY.fromShards));
          return [bY, HY - qY.length, BY ? QY.shardsPerItem : vY]
        })),
        wY = hY.filter((YY => {
          let [, QY, bY] = YY;
          return QY > 0 || bY > 0
        })).reverse().slice(0, 4);
      return (0, AY.jsxs)("div", {
        className: oY()("GreenvilleBackpack", {
          Basket: "basket" === QY.bag,
          Away: cY
        }),
        children: [(0, AY.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, AY.jsx)("span", {
            ref: yY,
            className: oY()("GreenvilleBackpackTotal", {
              Full: rY
            }),
            children: mY
          }), (0, AY.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", QY.capacity]
          })]
        }), (0, AY.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, AY.jsx)(PY, {
            ref: qY,
            bag: QY.bag,
            contents: hY,
            pile: QY.pile.slice(0, QY.pile.length - lY.length),
            capacity: QY.capacity,
            full: rY,
            children: lY.map((YY => (0, AY.jsx)(kY, {
              drop: YY,
              onLanded: LY
            }, YY.id)))
          }), cY && (0, AY.jsx)(OY, {
            view: QY,
            bursting: DY,
            leaving: "leaving" === jY,
            bagRef: BY,
            cornerBag: qY,
            leftFrom: VY
          }), (0, AY.jsx)(IY, {
            unload: eY,
            from: cY ? BY : qY
          }), (0, AY.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: wY.length > 0 && (0, AY.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: wY.map((YY => {
                let [bY, lY, HY] = YY;
                return (0, AY.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, AY.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, AY.jsx)(xY.d, {
                      itemName: bY,
                      amount: 0
                    })
                  }), lY > 0 && (0, AY.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", lY]
                  }), HY > 0 && (0, AY.jsx)(JY, {
                    shards: HY,
                    shardsPerItem: QY.shardsPerItem
                  })]
                }, bY)
              }))
            })
          })]
        })]
      })
    }

    function JY(YY) {
      let {
        shards: QY,
        shardsPerItem: bY
      } = YY;
      return (0, AY.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: bY
        }, ((YY, bY) => (0, AY.jsx)("span", {
          className: oY()("GreenvilleBackpackShard", {
            Filled: bY < QY
          })
        }, bY)))
      })
    }

    function kY(YY) {
      let {
        drop: QY,
        onLanded: bY
      } = YY;
      const lY = (0, HY.useRef)(null);
      return (0, HY.useLayoutEffect)((() => {
        const {
          driftEm: YY,
          spinDeg: HY
        } = QY, vY = lY.current.animate([{
          transform: `translate(${YY}em, -3.2em) rotate(${HY}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*YY}em, -2.4em) rotate(${.7*HY}deg) scale(1.1)`,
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
        return vY.onfinish = () => {
          bY(QY.id)
        }, () => {
          vY.onfinish = null, vY.cancel()
        }
      }), [QY, bY]), (0, AY.jsx)("div", {
        ref: lY,
        className: "GreenvilleBackpackFalling",
        children: (0, AY.jsx)(xY.d, {
          itemName: QY.item,
          amount: 0
        })
      })
    }
    var YQ = bY(38443),
      QQ = bY(4158),
      bQ = bY(1587),
      lQ = bY(4499);
    const HQ = "gold",
      vQ = "Gold Coin";

    function qQ() {
      var YY, QY;
      return null !== (YY = null === (QY = (0, QQ.k)("currencyAmounts")) || void 0 === QY ? void 0 : QY[HQ].amount) && void 0 !== YY ? YY : 0
    }
    const BQ = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      VQ = [{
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
    let yQ = 1;

    function pQ(YY) {
      var QY;
      let {
        sounds: bY
      } = YY;
      const lY = null === (QY = (0, QQ.k)("currencyAmounts")) || void 0 === QY ? void 0 : QY[HQ];
      return !lY || lY.hidden ? null : (0, AY.jsx)(ZQ, {
        gold: lY.amount,
        sounds: bY
      })
    }

    function ZQ(YY) {
      let {
        gold: QY,
        sounds: bY
      } = YY;
      const lY = (0, KY.b)(),
        [vY, qY] = (0, HY.useState)([]),
        BY = (0, HY.useRef)(null),
        VY = (0, HY.useRef)(null),
        yY = (0, HY.useRef)(null),
        ZY = (0, HY.useRef)(null),
        fY = (0, HY.useRef)(QY);
      (0, HY.useLayoutEffect)((() => {
        const YY = QY - fY.current;
        if (fY.current = QY, !(YY <= 0) && (bY.onGain(), !lY && !(0, pY.e)())) {
          const QY = function(YY) {
            const QY = Math.max(1, Math.min(8, Math.floor(YY))),
              bY = Math.floor(YY / QY),
              lY = [];
            for (let HY = 0; HY < QY; HY++) {
              const vY = -Math.PI / 2 + (1 === QY ? 0 : 2.4 * (HY / (QY - 1) - .5)) + .3 * (Math.random() - .5),
                qY = 40 + 35 * Math.random();
              lY.push({
                id: yQ++,
                burst: {
                  x: Math.cos(vY) * qY,
                  y: Math.sin(vY) * qY
                },
                gold: HY === QY - 1 ? YY - bY * (QY - 1) : bY,
                delayMs: 45 * HY,
                step: HY,
                steps: QY
              })
            }
            return lY
          }(YY);
          qY((YY => [...YY, ...QY.slice(0, Math.max(0, 24 - YY.length))]))
        }
      }), [QY]), (0, HY.useEffect)((() => () => {
        var YY;
        null === (YY = yY.current) || void 0 === YY || YY.cancel()
      }), []), (0, HY.useLayoutEffect)((() => () => {
        lQ.h.setInFlight(HQ, 0)
      }), []);
      const CY = (0, HY.useCallback)(((YY, QY) => {
          ZY.current = QY, bY.onCoinLanded(YY.step, YY.steps), qY((QY => QY.filter((QY => {
            let {
              id: bY
            } = QY;
            return bY !== YY.id
          }))))
        }), [bY]),
        oY = vY.length,
        FY = (0, HY.useRef)(oY);
      (0, HY.useEffect)((() => {
        var YY, QY;
        oY < FY.current && (null === (YY = yY.current) || void 0 === YY || YY.cancel(), yY.current = (null !== (QY = ZY.current) && void 0 !== QY ? QY : BY.current).animate(0 === oY ? VQ : BQ, {
          duration: 0 === oY ? 380 : 160,
          easing: "ease-out"
        }));
        FY.current = oY
      }), [oY]);
      const eY = vY.reduce(((YY, QY) => YY + QY.gold), 0);
      return (0, HY.useLayoutEffect)((() => {
        lQ.h.setInFlight(HQ, eY)
      }), [eY]), (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsx)(bQ.c, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, AY.jsxs)("div", {
            ref: BY,
            className: "GreenvilleGoldPurseBody",
            children: [(0, AY.jsx)("span", {
              ref: VY,
              className: "GreenvilleGoldPurseIcon",
              children: (0, AY.jsx)(xY.d, {
                itemName: vQ,
                amount: 0
              })
            }), (0, AY.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, YQ.g)(Math.max(0, QY - eY))
            })]
          })
        }), (0, wY.createPortal)(vY.map((YY => (0, AY.jsx)(fQ, {
          coin: YY,
          target: VY,
          onLanded: CY
        }, YY.id))), document.body)]
      })
    }

    function fQ(YY) {
      let {
        coin: QY,
        target: bY,
        onLanded: lY
      } = YY;
      const vY = (0, HY.useRef)(null),
        [qY] = (0, HY.useState)((() => lQ.h.getLanding(HQ))),
        [BY, VY] = (0, HY.useState)(null !== qY);
      return (0, HY.useEffect)((() => {
        const YY = (null !== qY && void 0 !== qY ? qY : bY.current).getBoundingClientRect(),
          {
            burst: HY
          } = QY,
          BY = window.innerWidth / 2,
          yY = window.innerHeight / 2,
          pY = YY.left + YY.width / 2,
          ZY = YY.top + YY.height / 2,
          fY = vY.current.animate([{
            transform: `translate(${BY}px, ${yY}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${BY+.7*HY.x}px, ${yY+.7*HY.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${BY+HY.x}px, ${yY+HY.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${BY+HY.x}px, ${yY+HY.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${pY}px, ${ZY}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: QY.delayMs,
            fill: "both"
          });
        let CY = fY;
        CY.onfinish = () => {
          lY(QY, qY)
        };
        const oY = lQ.h.subscribe((() => {
          var YY;
          if (null === qY || CY !== fY || lQ.h.hasLanding(HQ, qY)) return;
          const HY = bY.current.getBoundingClientRect();
          fY.commitStyles(), CY = vY.current.animate([{
            transform: `translate(${HY.left+HY.width/2}px, ${HY.top+HY.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + QY.delayMs - Number(null !== (YY = fY.currentTime) && void 0 !== YY ? YY : 0)),
            easing: "ease-in",
            fill: "both"
          }), CY.onfinish = () => {
            lY(QY, null)
          }, fY.onfinish = null, fY.cancel(), VY(!1)
        }));
        return () => {
          oY(), CY.onfinish = null, CY.cancel()
        }
      }), [QY, bY, qY, lY]), (0, AY.jsx)("div", {
        ref: vY,
        className: oY()("GreenvilleGoldCoin", {
          IntoMenu: BY
        }),
        children: (0, AY.jsx)(xY.d, {
          itemName: vQ,
          amount: 0
        })
      })
    }
    var CQ = bY(45544);
    class oQ {
      constructor(YY) {
        this.onTimedOut = YY, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CQ.c;
        this.timer ??= setTimeout(this.onTimeout, YY)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class FQ {
      constructor(YY, QY) {
        this.send = YY, this.onAnswersTimedOut = QY, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const YY = performance.now();
          for (; this.unanswered.length > 0 && YY - this.unanswered[0].sentAtMs >= CQ.c;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new oQ(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((YY => {
          let {
            request: QY
          } = YY;
          return QY
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(YY) {
        const QY = this.nextId++;
        this.unanswered.push({
          request: YY,
          id: QY,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(YY, QY)
      }
      takeAnswer(YY) {
        const QY = this.unanswered.findIndex((QY => QY.id === YY));
        if (-1 === QY) return null;
        const {
          request: bY
        } = this.unanswered[QY];
        return this.unanswered.splice(0, QY + 1), this.waitForOldest(), bY
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + CQ.c - performance.now()))
      }
    }
    class xQ {
      constructor(YY, QY, bY) {
        this.confirmed = YY, this.send = QY, this.onAnswersTimedOut = bY, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new oQ(this.onAnswerTimeout)
      }
      confirm(YY) {
        this.confirmed = YY
      }
      getLastPending() {
        var YY, QY;
        return null !== (YY = this.held) && void 0 !== YY ? YY : null === (QY = this.sent) || void 0 === QY ? void 0 : QY.Jf
      }
      getLatest() {
        var YY;
        return null !== (YY = this.getLastPending()) && void 0 !== YY ? YY : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(YY) {
        void 0 === this.sent ? this.sendPick(YY) : this.held = YY
      }
      takeAnswer(YY, QY) {
        var bY;
        this.confirmed = QY, YY === (null === (bY = this.sent) || void 0 === bY ? void 0 : bY.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(YY) {
        this.sent = {
          Jf: YY,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(YY, this.sent.id)
      }
      sendHeld() {
        const YY = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== YY && YY !== this.confirmed && (this.sendPick(YY), !0)
      }
    }
    class KQ {
      constructor(YY, QY, bY) {
        this.closed = YY, this.Rp = QY, this.menu = bY, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = YY
      }
      getView() {
        return this.view
      }
      show(YY) {
        this.set(YY), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(YY) {
        this.view = YY, this.Rp(YY)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const eQ = "greenvilleDepotView",
      DQ = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class GQ extends KQ {
      constructor(YY, QY, bY) {
        super(DQ, YY, QY), this.picks = void 0, this.select = YY => {
          this.set({
            ...this.getView(),
            selected: YY
          })
        }, this.Jf = YY => {
          const QY = this.getView();
          YY !== QY.picked && (this.picks.push(YY), this.set({
            ...QY,
            picked: YY,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const YY = this.getView();
          YY.open && this.set({
            ...YY,
            picked: this.picks.getLatest()
          })
        }, this.picks = new xQ(0, bY, this.onAnswersTimedOut)
      }
      eZ(YY) {
        if ("openDepot" === YY[0]) {
          const QY = YY[4];
          null !== QY && this.picks.takeAnswer(QY, YY[2]);
          const bY = this.getView();
          if (null !== QY && !bY.open) return;
          this.picks.confirm(YY[2]);
          const lY = this.picks.getLatest(),
            HY = !bY.open;
          this.show({
            open: !0,
            explosives: YY[1],
            picked: lY,
            selected: HY ? lY : bY.selected,
            level: YY[3],
            line: HY ? "demolitionDepotIntro" : bY.line
          })
        } else "closeDepot" !== YY[0] && "hide" !== YY[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var AQ = bY(1813),
      LQ = bY(1900),
      mQ = bY(38412),
      PQ = bY(5916),
      rQ = bY(2503),
      jQ = bY(6682);

    function cQ(YY) {
      var QY;
      let {
        item: bY,
        className: lY
      } = YY;
      return (0, AY.jsx)(rQ.b, {
        className: lY,
        text: null !== (QY = (0, mQ.displayNameOf)((0, PQ.c)(bY))) && void 0 !== QY ? QY : bY
      })
    }

    function hQ(YY) {
      let {
        item: QY
      } = YY;
      return (0, AY.jsx)(xY.d, {
        itemName: QY,
        amount: 0
      })
    }

    function wQ(YY) {
      let {
        open: QY,
        onDismiss: bY,
        title: lY,
        className: HY,
        headerExtra: vY,
        tabs: qY,
        status: BY,
        children: VY
      } = YY;
      const yY = `${HY}Title`;
      return (0, AY.jsx)(jQ.c, {
        show: QY,
        close: bY,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, AY.jsxs)("section", {
          className: oY()("GreenvilleBoard", HY),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": yY,
          children: [(0, AY.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, AY.jsx)("h2", {
              id: yY,
              className: "VisuallyHidden",
              children: lY
            }), vY, (0, AY.jsx)(LQ.j, {
              onClick: bY
            })]
          }), qY, (0, AY.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: VY
          }), BY && (0, AY.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, AY.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: BY.speaker
            }), BY.line]
          })]
        })
      })
    }

    function dQ(YY) {
      let {
        tabs: QY,
        selected: bY,
        onSelect: lY
      } = YY;
      return (0, AY.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: QY.map((YY => {
          const QY = YY.id === bY;
          return (0, AY.jsxs)("button", {
            type: "button",
            className: oY()("GreenvilleBoardTab", {
              Selected: QY
            }),
            "aria-pressed": QY,
            "data-pad-tab": !0,
            "data-pad-selected": QY ? "true" : void 0,
            onClick: () => {
              lY(YY.id)
            },
            children: [YY.label, YY.badge]
          }, YY.id)
        }))
      })
    }

    function gQ(YY) {
      let {
        className: QY,
        roomy: bY = !1,
        children: lY
      } = YY;
      return (0, AY.jsx)("div", {
        className: oY()("GreenvilleBoardTiles", QY, {
          Roomy: bY
        }),
        style: bY ? {
          "--tile-columns": (vY = HY.Children.count(lY), vY <= 3 ? vY : Math.min(4, Math.ceil(vY / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: lY
      });
      var vY
    }

    function zQ(YY) {
      let {
        icon: QY,
        name: bY,
        selected: lY,
        locked: HY = !1,
        className: vY,
        onSelect: qY,
        children: BY
      } = YY;
      return (0, AY.jsxs)("button", {
        type: "button",
        className: oY()("GreenvilleBoardTile", vY, {
          Selected: lY,
          Locked: HY
        }),
        "aria-pressed": lY,
        "data-pad-default-focus": lY || void 0,
        onClick: qY,
        children: [(0, AY.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: QY
        }), (0, AY.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: bY
        }), BY]
      })
    }

    function iQ(YY) {
      let {
        icon: QY,
        name: bY,
        badges: lY,
        children: HY
      } = YY;
      return (0, AY.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, AY.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, AY.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, AY.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: QY
            })
          }), (0, AY.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, AY.jsx)("h3", {
              children: bY
            }), lY && (0, AY.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: lY
            })]
          })]
        }), HY]
      })
    }

    function uQ(YY) {
      let {
        level: QY
      } = YY;
      const {
        t: bY
      } = (0, zY.B)();
      return (0, AY.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, AY.jsx)(AQ.e, {
          name: "lock"
        }), bY("greenvilleGame:boardLevelBadge", {
          level: QY
        })]
      })
    }

    function OQ() {
      const {
        t: YY
      } = (0, zY.B)();
      return (0, AY.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: YY("greenvilleGame:demolitionDepotPicked")
      })
    }

    function WQ(YY) {
      let {
        line: QY,
        picked: bY,
        level: lY
      } = YY;
      const HY = QY[3];
      return (0, AY.jsxs)(AY.Fragment, {
        children: [bY && (0, AY.jsx)(OQ, {}), HY > lY && (0, AY.jsx)(uQ, {
          level: HY
        })]
      })
    }

    function tQ(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)(), HY = QY.selected, vY = QY.explosives[HY], [qY, BY, VY, yY, pY] = vY, ZY = HY === QY.picked, fY = yY > QY.level;
      return (0, AY.jsxs)(iQ, {
        icon: (0, AY.jsx)(hQ, {
          item: qY
        }),
        name: lY(`greenvilleGame:${BY}`),
        badges: fY && (0, AY.jsx)(uQ, {
          level: yY
        }),
        children: [(0, AY.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: lY(`greenvilleGame:${VY}`)
        }), (0, AY.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: lY("greenvilleGame:demolitionDepotMaxLive", {
            count: pY
          })
        }), (0, AY.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [ZY && (0, AY.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: lY("greenvilleGame:demolitionDepotPicked")
          }), !ZY && (0, AY.jsx)(LQ.e, {
            disabled: fY,
            onClick: () => {
              bY.Jf(HY)
            },
            children: lY("greenvilleGame:demolitionDepotLoad")
          }), fY && (0, AY.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: lY("greenvilleGame:demolitionDepotLocked", {
              level: yY
            })
          })]
        })]
      })
    }

    function EQ(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, eY.f)(eQ, QY.getView()),
        {
          t: lY
        } = (0, zY.B)();
      return 0 === bY.explosives.length ? null : (0, AY.jsxs)(wQ, {
        open: bY.open,
        onDismiss: QY.dismiss,
        title: lY("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, AY.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: lY("greenvilleGame:demolitionDepotLevel", {
            level: bY.level
          })
        }),
        status: {
          speaker: lY("greenvilleGame:demolitionGrubnikName"),
          line: lY(`greenvilleGame:${bY.line}`)
        },
        children: [(0, AY.jsx)(gQ, {
          roomy: !0,
          children: bY.explosives.map(((YY, HY) => {
            const [vY, qY, BY, VY, yY] = YY;
            return (0, AY.jsxs)(zQ, {
              icon: (0, AY.jsx)(hQ, {
                item: vY
              }),
              name: lY(`greenvilleGame:${qY}`),
              selected: HY === bY.selected,
              locked: VY > bY.level,
              className: oY()("GreenvilleDepotCrate", {
                Picked: HY === bY.picked
              }),
              onSelect: () => {
                QY.select(HY)
              },
              children: [(0, AY.jsx)(WQ, {
                line: YY,
                picked: HY === bY.picked,
                level: bY.level
              }), (0, AY.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: lY("greenvilleGame:demolitionDepotMaxLive", {
                  count: yY
                })
              }), (0, AY.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: lY(`greenvilleGame:${BY}`)
              })]
            }, vY)
          }))
        }), (0, AY.jsx)(tQ, {
          view: bY,
          controller: QY
        })]
      })
    }
    const UQ = "greenvilleGarageView",
      NQ = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class IQ extends KQ {
      constructor(YY, QY, bY) {
        super(NQ, YY, QY), this.picks = void 0, this.select = YY => {
          this.set({
            ...this.getView(),
            selected: YY
          })
        }, this.Jf = YY => {
          YY !== this.picks.getLastPending() && (this.picks.push(YY), this.set({
            ...this.getView(),
            out: YY,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const YY = this.getView();
          YY.open && this.set({
            ...YY,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new xQ(null, bY, this.onAnswersTimedOut)
      }
      eZ(YY) {
        if ("open" === YY[0]) {
          var QY;
          const bY = YY[3];
          null !== bY && this.picks.takeAnswer(bY, YY[2]);
          const lY = this.getView();
          if (null !== bY && !lY.open) return;
          this.picks.confirm(YY[2]);
          const HY = YY[1],
            vY = this.picks.getLatest(),
            qY = !lY.open;
          this.show({
            open: !0,
            cars: HY,
            out: vY,
            awaiting: !this.picks.isEmpty(),
            selected: qY ? null !== (QY = null !== vY && void 0 !== vY ? vY : HY[0]) && void 0 !== QY ? QY : null : lY.selected,
            line: qY ? "dealershipGarageIntro" : lY.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function sQ() {
      const {
        t: YY
      } = (0, zY.B)();
      return (0, AY.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: YY("greenvilleGame:dealershipGarageOut")
      })
    }

    function nQ(YY) {
      let {
        car: QY,
        out: bY,
        awaiting: lY,
        controller: HY
      } = YY;
      const {
        t: vY
      } = (0, zY.B)();
      return (0, AY.jsx)(iQ, {
        icon: (0, AY.jsx)(hQ, {
          item: QY
        }),
        name: (0, AY.jsx)(cQ, {
          item: QY
        }),
        children: (0, AY.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [bY && (0, AY.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: vY("greenvilleGame:dealershipGarageOut")
          }), (0, AY.jsx)(LQ.e, {
            disabled: bY && lY,
            onClick: () => {
              HY.Jf(QY)
            },
            children: vY(bY ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function MQ(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, eY.f)(UQ, QY.getView()),
        {
          t: lY
        } = (0, zY.B)(),
        HY = 0 === bY.cars.length;
      return (0, AY.jsxs)(wQ, {
        open: bY.open,
        onDismiss: QY.dismiss,
        title: lY("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: lY("greenvilleGame:dealershipDelName"),
          line: lY(HY ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${bY.line}`)
        },
        children: [!HY && (0, AY.jsx)(gQ, {
          roomy: !0,
          children: bY.cars.map((YY => {
            const lY = YY === bY.out;
            return (0, AY.jsx)(zQ, {
              icon: (0, AY.jsx)(hQ, {
                item: YY
              }),
              name: (0, AY.jsx)(cQ, {
                item: YY
              }),
              selected: YY === bY.selected,
              className: oY()("GreenvilleGarageBay", {
                Out: lY
              }),
              onSelect: () => {
                QY.select(YY)
              },
              children: lY && (0, AY.jsx)(sQ, {})
            }, YY)
          }))
        }), null !== bY.selected && (0, AY.jsx)(nQ, {
          car: bY.selected,
          out: bY.selected === bY.out,
          awaiting: bY.awaiting,
          controller: QY
        })]
      })
    }
    const aQ = {
        kind: "intro"
      },
      XQ = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: aQ
      };

    function TQ(YY) {
      let [QY, bY, lY, HY, vY, qY] = YY;
      return {
        slot: QY,
        titleKey: bY,
        items: lY,
        exp: HY,
        gold: vY,
        zV: qY,
        ready: lY.every((YY => {
          let [, QY, bY] = YY;
          return bY >= QY
        }))
      }
    }

    function RQ(YY, QY) {
      return "sell" === QY.action ? function(YY, QY) {
        const bY = YY.sellLines.map((YY => {
          const [bY, , lY] = YY;
          return null !== QY && QY !== bY ? YY : [bY, 0, lY]
        }));
        return {
          ...YY,
          sellLines: bY
        }
      }(YY, QY.item) : "accept" === QY.action ? function(YY, QY) {
        var bY;
        const lY = YY.orders[QY];
        return {
          ...YY,
          tracked: null !== (bY = YY.tracked) && void 0 !== bY ? bY : QY,
          orders: YY.orders.map((YY => YY === lY ? {
            ...YY,
            zV: !0
          } : YY)),
          sellLines: YY.sellLines.map((YY => {
            const [QY, bY, HY] = YY, vY = lY.items.find((YY => {
              let [bY] = YY;
              return bY === QY
            }));
            return void 0 === vY ? YY : [QY, Math.max(0, bY - vY[1]), HY]
          }))
        }
      }(YY, QY.slot) : "track" === QY.action ? {
        ...YY,
        tracked: QY.slot
      } : {
        ...YY,
        delivering: [...YY.delivering, QY.slot]
      }
    }
    const SQ = "greenvilleLumberMillView",
      JQ = "greenvilleLumberTrackerView";
    class kQ extends KQ {
      constructor(YY, QY, bY, lY) {
        super(XQ, YY, bY), this.publishTracker = QY, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = aQ, this.selectTab = YY => {
          this.tab = YY, this.set({
            ...this.getView(),
            tab: YY
          })
        }, this.selectOrder = YY => {
          this.selectedSlot = YY, this.set({
            ...this.getView(),
            selectedSlot: YY
          })
        }, this.selectWood = YY => {
          this.selectedWood = YY, this.set({
            ...this.getView(),
            selectedWood: YY
          })
        }, this.accept = YY => {
          this.findOrder(YY).zV || this.queue({
            action: "accept",
            slot: YY
          })
        }, this.track = YY => {
          this.getView().tracked !== YY && this.findOrder(YY).zV && this.queue({
            action: "track",
            slot: YY
          })
        }, this.deliver = YY => {
          const QY = this.findOrder(YY);
          QY.zV && QY.ready && !this.getView().delivering.includes(YY) && this.queue({
            action: "deliver",
            slot: YY
          })
        }, this.sell = YY => {
          this.getView().sellLines.some((QY => {
            let [bY, lY] = QY;
            return lY > 0 && (null === YY || YY === bY)
          })) && this.queue({
            action: "sell",
            item: YY
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new FQ(((YY, QY) => {
          lY(function(YY, QY) {
            return "sell" === YY.action ? {
              lumberAction: "sell",
              lumberSellItem: YY.item,
              greenvilleLumberRequestId: QY
            } : {
              lumberAction: YY.action,
              lumberSlot: YY.slot,
              greenvilleLumberRequestId: QY
            }
          }(YY, QY))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      eZ(YY) {
        if ("open" === YY[0]) {
          const bY = YY[5],
            lY = null === bY ? null : this.commands.takeAnswer(bY),
            HY = !this.getView().open;
          if (null !== bY && HY) return;
          if (HY) this.onReopened(YY);
          else if (null !== lY) {
            var QY;
            this.line = null !== (QY = function(YY, QY, bY) {
              if ("deliver" === YY.action) {
                const [, lY] = QY[1][YY.slot];
                return bY[1][YY.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: lY
                }
              }
              if ("sell" !== YY.action) return null;
              let lY = 0;
              return QY[3].forEach(((QY, HY) => {
                let [vY, qY] = QY;
                null !== YY.item && YY.item !== vY || (lY += Math.max(0, qY - bY[3][HY][1]))
              })), lY > 0 ? {
                kind: "bought",
                count: lY
              } : null
            }(lY, this.board, YY)) && void 0 !== QY ? QY : this.line
          }
          this.board = YY, this.show(this.getBoardView())
        } else "close" === YY[0] ? this.close() : (this.tracker = null === YY[1] ? null : TQ(YY[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(YY) {
        return this.getView().orders.find((QY => QY.slot === YY))
      }
      onReopened(YY) {
        let [, QY, , bY] = YY;
        const lY = QY.map(TQ).find((YY => YY.zV && YY.ready)),
          HY = bY.findIndex((YY => {
            let [, QY] = YY;
            return QY > 0
          }));
        void 0 === lY && -1 !== HY || (this.tab = "orders"), void 0 !== lY && (this.selectedSlot = lY.slot), -1 === HY || this.selectedWood < bY.length && bY[this.selectedWood][1] > 0 || (this.selectedWood = HY), this.line = aQ
      }
      getBoardView() {
        const [, YY, QY, bY, lY] = this.board;
        let HY = {
          open: !0,
          orders: YY.map(TQ),
          tracked: QY,
          sellLines: bY,
          level: lY,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const vY of this.commands.getPending()) HY = RQ(HY, vY);
        return HY
      }
      queue(YY) {
        this.commands.push(YY), this.set(this.getBoardView())
      }
    }
    var Yb = bY(1792),
      Qb = bY(2596);

    function bb(YY) {
      let {
        amount: QY,
        fullAmount: bY = QY,
        item: lY = vQ,
        held: HY,
        inTile: vY = !1,
        iconRef: qY
      } = YY;
      return (0, AY.jsx)(Yb.g, {
        delayShow: 200,
        hoverOnly: vY,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, AY.jsx)(lb, {
          item: lY,
          amount: QY,
          held: HY
        }),
        children: (0, AY.jsxs)("span", {
          className: oY()("GreenvilleBoardChip", {
            Short: void 0 !== HY && HY < QY
          }),
          children: [(0, AY.jsx)("span", {
            ref: qY,
            className: "GreenvilleBoardChipIcon",
            children: (0, AY.jsx)(hQ, {
              item: lY
            })
          }), bY > QY && (0, AY.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: bY.toLocaleString()
          }), QY.toLocaleString()]
        })
      })
    }

    function lb(YY) {
      let {
        item: QY,
        amount: bY,
        held: lY
      } = YY;
      const {
        t: HY
      } = (0, zY.B)(), vY = (0, Qb.h)("itemInfo", (YY => YY[QY]));
      return (0, AY.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, AY.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, AY.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, AY.jsx)(hQ, {
              item: QY
            })
          }), (0, AY.jsx)(cQ, {
            item: QY,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === vY || void 0 === vY ? void 0 : vY.description) && (0, AY.jsx)(rQ.b, {
          text: vY.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== lY && (0, AY.jsxs)("div", {
          className: oY()("GreenvilleChipTooltipHeld", {
            Short: lY < bY
          }),
          children: [(0, AY.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: HY("greenvilleGame:boardYouHave")
          }), (0, AY.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, AY.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: lY.toLocaleString()
            }), ` / ${bY.toLocaleString()}`]
          }), (0, AY.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, AY.jsx)("span", {
              style: {
                width: (bY > 0 ? 100 * Math.min(1, lY / bY) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Hb(YY) {
      let {
        children: QY
      } = YY;
      const bY = (0, HY.useRef)(null);
      (0, lQ.k)(HQ, bY);
      const lY = (0, lQ.m)(HQ, qQ());
      return (0, AY.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [QY, (0, AY.jsx)(bb, {
          amount: lY,
          iconRef: bY
        })]
      })
    }

    function vb(YY, QY, bY) {
      const lY = (0, HY.useRef)({
          slot: YY,
          zV: QY
        }),
        vY = (0, HY.useRef)(-1 / 0);
      return (0, HY.useLayoutEffect)((() => {
        lY.current.slot === YY && lY.current.zV && !QY && (vY.current = performance.now()), lY.current = {
          slot: YY,
          zV: QY
        }
      }), [YY, QY]), () => {
        performance.now() - vY.current >= 500 && bY(YY)
      }
    }
    const qb = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Bb(YY, QY) {
      return YY.zV ? YY.ready ? "Ready" : YY.slot === QY ? "Tracking" : "Accepted" : "New"
    }

    function Vb(YY) {
      let {
        state: QY
      } = YY;
      const {
        t: bY
      } = (0, zY.B)();
      return (0, AY.jsx)("span", {
        className: oY()("GreenvilleBoardBadge GreenvilleLumberState", QY, {
          Muted: "Accepted" === QY
        }),
        children: bY(`greenvilleGame:${qb[QY]}`)
      })
    }

    function yb(YY) {
      let {
        order: QY
      } = YY;
      return (0, AY.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: QY.items.map((YY => {
          let [QY, bY, lY] = YY;
          const HY = lY >= bY;
          return (0, AY.jsxs)("span", {
            className: oY()("GreenvilleLumberNeed", {
              Met: HY
            }),
            children: [(0, AY.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, AY.jsx)(hQ, {
                item: QY
              })
            }), (0, AY.jsx)(cQ, {
              item: QY,
              className: "GreenvilleLumberNeedName"
            }), (0, AY.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(lY, bY).toLocaleString(), "/", bY.toLocaleString()]
            }), (0, AY.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: HY && "\u2713"
            })]
          }, QY)
        }))
      })
    }

    function pb(YY) {
      let {
        order: QY,
        inTile: bY = !1
      } = YY;
      const {
        t: lY
      } = (0, zY.B)();
      return (0, AY.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, AY.jsx)(bb, {
          amount: QY.gold,
          inTile: bY
        }), (0, AY.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: lY("greenvilleGame:boardExpGain", {
            exp: QY.exp
          })
        })]
      })
    }

    function Zb(YY) {
      let {
        view: QY,
        order: bY,
        controller: lY
      } = YY;
      const {
        t: HY
      } = (0, zY.B)(), {
        slot: vY,
        items: qY,
        zV: BY,
        ready: VY
      } = bY, yY = vb(vY, BY, lY.accept), pY = qY.reduce(((YY, QY) => {
        let [, bY, lY] = QY;
        return YY + Math.max(0, bY - lY)
      }), 0);
      return (0, AY.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!BY && (0, AY.jsx)(LQ.e, {
          onClick: yY,
          children: HY("greenvilleGame:lumberBoardAccept")
        }), BY && (0, AY.jsx)(LQ.n, {
          disabled: !VY,
          loading: QY.delivering.includes(vY),
          onClick: () => {
            lY.deliver(vY)
          },
          children: HY("greenvilleGame:lumberBoardDeliver")
        }), BY && !VY && (0, AY.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: HY("greenvilleGame:lumberBoardDeliverMissing", {
            count: pY
          })
        }), BY && vY !== QY.tracked && (0, AY.jsx)(LQ.Y, {
          onClick: () => {
            lY.track(vY)
          },
          children: HY("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function fb(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)(), HY = QY.orders[QY.selectedSlot], vY = Bb(HY, QY.tracked), qY = HY.zV && HY.slot === QY.tracked;
      return (0, AY.jsxs)(iQ, {
        icon: (0, AY.jsx)(hQ, {
          item: HY.items[0][0]
        }),
        name: lY(`greenvilleGame:${HY.titleKey}`),
        badges: (0, AY.jsxs)(AY.Fragment, {
          children: [(0, AY.jsx)(Vb, {
            state: vY
          }), qY && "Ready" === vY && (0, AY.jsx)(Vb, {
            state: "Tracking"
          })]
        }),
        children: [(0, AY.jsx)(yb, {
          order: HY
        }), (0, AY.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: lY("greenvilleGame:lumberBoardReward")
            }), (0, AY.jsx)("dd", {
              children: (0, AY.jsx)(pb, {
                order: HY
              })
            })]
          })
        }), (0, AY.jsx)(Zb, {
          view: QY,
          order: HY,
          controller: bY
        })]
      })
    }

    function Cb(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)();
      return (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsx)(gQ, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: QY.orders.map((YY => {
            const HY = Bb(YY, QY.tracked);
            return (0, AY.jsxs)(zQ, {
              icon: (0, AY.jsx)(hQ, {
                item: YY.items[0][0]
              }),
              name: lY(`greenvilleGame:${YY.titleKey}`),
              selected: YY.slot === QY.selectedSlot,
              className: oY()("GreenvilleLumberTicket", HY),
              onSelect: () => {
                bY.selectOrder(YY.slot)
              },
              children: [(0, AY.jsx)(Vb, {
                state: HY
              }), (0, AY.jsx)(yb, {
                order: YY
              }), (0, AY.jsx)(pb, {
                order: YY,
                inTile: !0
              })]
            }, YY.slot)
          }))
        }), (0, AY.jsx)(fb, {
          view: QY,
          controller: bY
        })]
      })
    }

    function ob(YY) {
      let {
        item: QY
      } = YY;
      return (0, AY.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, AY.jsx)(hQ, {
          item: QY
        })
      })
    }

    function Fb(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)(), [HY, vY, qY] = QY.sellLines[QY.selectedWood], BY = function(YY, QY) {
        let bY = 0,
          lY = 0;
        for (const HY of YY.orders)
          if (HY.zV)
            for (const [YY, vY, qY] of HY.items) YY === QY && (bY += vY, lY = qY);
        return Math.min(bY, lY)
      }(QY, HY), VY = QY.sellLines.some((YY => {
        let [, QY] = YY;
        return QY > 0
      }));
      return (0, AY.jsxs)(iQ, {
        icon: (0, AY.jsx)(ob, {
          item: HY
        }),
        name: (0, AY.jsx)(cQ, {
          item: HY
        }),
        badges: vY > 0 && (0, AY.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: lY("greenvilleGame:lumberBoardSellHeld", {
            count: vY
          })
        }),
        children: [(0, AY.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: lY("greenvilleGame:boardYouHave")
            }), (0, AY.jsx)("dd", {
              children: (BY + vY).toLocaleString()
            })]
          }), (0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: lY("greenvilleGame:lumberBoardSellKept")
            }), (0, AY.jsx)("dd", {
              children: BY.toLocaleString()
            })]
          }), (0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: lY("greenvilleGame:lumberBoardSellSpare")
            }), (0, AY.jsx)("dd", {
              className: oY()("GreenvilleLumberSpare", {
                None: 0 === vY
              }),
              children: vY.toLocaleString()
            })]
          }), (0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: lY("greenvilleGame:lumberBoardSellEach")
            }), (0, AY.jsx)("dd", {
              children: (0, AY.jsx)(bb, {
                amount: qY
              })
            })]
          })]
        }), (0, AY.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, AY.jsxs)(LQ.n, {
            disabled: 0 === vY,
            onClick: () => {
              bY.sell(HY)
            },
            children: [vY > 0 && lY("greenvilleGame:lumberBoardSell", {
              count: vY
            }), 0 === vY && lY(BY > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, AY.jsx)(LQ.e, {
            disabled: !VY,
            onClick: () => {
              bY.sell(null)
            },
            children: lY("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function xb(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)();
      return (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsx)(gQ, {
          className: "GreenvilleLumberWoodPile",
          children: QY.sellLines.map(((YY, HY) => {
            let [vY, qY, BY] = YY;
            return (0, AY.jsxs)(zQ, {
              icon: (0, AY.jsx)(ob, {
                item: vY
              }),
              name: (0, AY.jsx)(cQ, {
                item: vY
              }),
              selected: HY === QY.selectedWood,
              className: oY()("GreenvilleLumberWood", {
                Spare: qY > 0
              }),
              onSelect: () => {
                bY.selectWood(HY)
              },
              children: [qY > 0 && (0, AY.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: lY("greenvilleGame:lumberBoardSellHeld", {
                  count: qY
                })
              }), (0, AY.jsx)(bb, {
                amount: BY,
                inTile: !0
              })]
            }, vY)
          }))
        }), (0, AY.jsx)(Fb, {
          view: QY,
          controller: bY
        })]
      })
    }

    function Kb(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, eY.f)(SQ, QY.getView()),
        {
          t: lY
        } = (0, zY.B)(),
        HY = function(YY) {
          const {
            t: QY
          } = (0, zY.B)();
          return "delivered" === YY.kind ? QY("greenvilleGame:lumberTimbertoothThanks", {
            order: QY(`greenvilleGame:${YY.titleKey}`)
          }) : "bought" === YY.kind ? QY("greenvilleGame:lumberTimbertoothBought", {
            count: YY.count
          }) : QY("greenvilleGame:lumberBoardIntro")
        }(bY.line);
      if (0 === bY.orders.length) return null;
      const vY = bY.orders.filter((YY => YY.zV && YY.ready)).length,
        qY = bY.sellLines.reduce(((YY, QY) => {
          let [, bY] = QY;
          return YY + bY
        }), 0);
      return (0, AY.jsxs)(wQ, {
        open: bY.open,
        onDismiss: QY.dismiss,
        title: lY("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, AY.jsx)(Hb, {
          children: (0, AY.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: lY("greenvilleGame:lumberBoardLevel", {
              level: bY.level
            })
          })
        }),
        tabs: (0, AY.jsx)(dQ, {
          tabs: [{
            id: "orders",
            label: lY("greenvilleGame:lumberBoardOrders"),
            badge: vY > 0 && (0, AY.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: lY("greenvilleGame:lumberBoardReadyCount", {
                count: vY
              })
            })
          }, {
            id: "sell",
            label: lY("greenvilleGame:lumberBoardSellHeading"),
            badge: qY > 0 && (0, AY.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: lY("greenvilleGame:lumberBoardSellHeld", {
                count: qY
              })
            })
          }],
          selected: bY.tab,
          onSelect: QY.selectTab
        }),
        status: {
          speaker: lY("greenvilleGame:lumberTimbertoothName"),
          line: HY
        },
        children: ["orders" === bY.tab && (0, AY.jsx)(Cb, {
          view: bY,
          controller: QY
        }), "sell" === bY.tab && (0, AY.jsx)(xb, {
          view: bY,
          controller: QY
        })]
      })
    }

    function eb(YY) {
      let {
        controller: QY
      } = YY;
      (0, eY.f)(JQ, null);
      const {
        t: bY
      } = (0, zY.B)(), lY = QY.getTracker();
      return null === lY ? null : (0, AY.jsxs)(bQ.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, AY.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: bY(`greenvilleGame:${lY.titleKey}`)
        }), (0, AY.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: lY.items.map((YY => {
            let [QY, bY, lY] = YY;
            return (0, AY.jsxs)("li", {
              className: oY()("GreenvilleTrackerRow", {
                Done: lY >= bY
              }),
              children: [(0, AY.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, AY.jsx)(xY.d, {
                  itemName: QY,
                  amount: 0
                })
              }), (0, AY.jsx)(cQ, {
                item: QY,
                className: "GreenvilleTrackerLabel"
              }), (0, AY.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(lY, bY), "/", bY]
              })]
            }, QY)
          }))
        }), lY.ready && (0, AY.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: bY("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const Db = "greenvilleOreBuyerView",
      Gb = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Ab extends KQ {
      constructor(YY, QY, bY) {
        super(Gb, YY, QY), this.sales = void 0, this.serverLines = [], this.select = YY => {
          this.set({
            ...this.getView(),
            selected: YY
          })
        }, this.sell = YY => {
          this.getView().lines.some((QY => {
            let [bY, , , lY] = QY;
            return lY > 0 && (null === YY || YY === bY)
          })) && (this.sales.push(YY), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const YY = this.getView();
          YY.open && this.set({
            ...YY,
            lines: this.getLines()
          })
        }, this.sales = new FQ(bY, this.onAnswersTimedOut)
      }
      eZ(YY) {
        if ("close" !== YY[0]) {
          const [, QY, bY] = YY, lY = "open" === YY[0] ? YY[3] : null;
          null !== lY && this.sales.takeAnswer(lY);
          const HY = this.getView();
          if ((null !== lY || "refresh" === YY[0]) && !HY.open) return;
          this.serverLines = QY;
          const vY = QY.findIndex((YY => YY[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: HY.open ? HY.selected : Math.max(0, vY),
            level: bY
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const YY = this.sales.getPending();
        return this.serverLines.map((QY => {
          const [bY, lY, HY, , vY] = QY;
          return YY.some((YY => null === YY || YY === bY)) ? [bY, lY, HY, 0, vY] : QY
        }))
      }
    }

    function Lb(YY) {
      let {
        line: QY,
        level: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)(), [, , HY, vY, qY] = QY;
      return (0, AY.jsxs)(AY.Fragment, {
        children: [vY > 0 && (0, AY.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: lY("greenvilleGame:oreBuyerHeld", {
            count: vY
          })
        }), HY > bY && (0, AY.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, AY.jsx)(AQ.e, {
            name: "lock"
          }), lY("greenvilleGame:boardLevelBadge", {
            level: HY
          })]
        }), HY <= bY && qY && (0, AY.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: lY("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function mb(YY) {
      let {
        line: QY
      } = YY;
      return (0, AY.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, AY.jsx)(hQ, {
          item: QY[0]
        })
      })
    }

    function Pb(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)(), HY = QY.lines[QY.selected], [vY, qY, BY, VY, yY] = HY, pY = BY > QY.level, ZY = QY.lines.some((YY => YY[3] > 0));
      return (0, AY.jsxs)(iQ, {
        icon: (0, AY.jsx)(mb, {
          line: HY
        }),
        name: (0, AY.jsx)(cQ, {
          item: vY
        }),
        badges: (0, AY.jsx)(Lb, {
          line: HY,
          level: QY.level
        }),
        children: [(0, AY.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: lY("greenvilleGame:boardYouHave")
            }), (0, AY.jsx)("dd", {
              className: oY()("GreenvilleOreHeld", {
                None: 0 === VY
              }),
              children: VY.toLocaleString()
            })]
          }), (0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: lY("greenvilleGame:oreBuyerPriceEach")
            }), (0, AY.jsx)("dd", {
              children: (0, AY.jsx)(bb, {
                amount: qY
              })
            })]
          })]
        }), yY && (0, AY.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: lY("greenvilleGame:oreBuyerLegendary")
        }), pY && (0, AY.jsxs)(AY.Fragment, {
          children: [(0, AY.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: lY("greenvilleGame:oreBuyerLocked", {
              level: BY
            })
          }), (0, AY.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: lY("greenvilleGame:oreBuyerTip")
          })]
        }), (0, AY.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, AY.jsxs)(LQ.n, {
            disabled: 0 === VY,
            onClick: () => {
              bY.sell(vY)
            },
            children: [VY > 0 && lY("greenvilleGame:oreBuyerSell", {
              count: VY
            }), 0 === VY && lY("greenvilleGame:oreBuyerSellNone")]
          }), (0, AY.jsx)(LQ.e, {
            disabled: !ZY,
            onClick: () => {
              bY.sell(null)
            },
            children: lY("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function rb(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, eY.f)(Db, QY.getView()),
        {
          t: lY
        } = (0, zY.B)();
      return 0 === bY.lines.length ? null : (0, AY.jsxs)(wQ, {
        open: bY.open,
        onDismiss: QY.dismiss,
        title: lY("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, AY.jsx)(Hb, {
          children: (0, AY.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: lY("greenvilleGame:oreBuyerLevel", {
              level: bY.level
            })
          })
        }),
        status: {
          speaker: lY("greenvilleGame:oreBuyerName"),
          line: lY("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, AY.jsx)(gQ, {
          roomy: !0,
          children: bY.lines.map(((YY, lY) => {
            const [HY, vY, qY, BY, VY] = YY;
            return (0, AY.jsxs)(zQ, {
              icon: (0, AY.jsx)(mb, {
                line: YY
              }),
              name: (0, AY.jsx)(cQ, {
                item: HY
              }),
              selected: lY === bY.selected,
              locked: qY > bY.level && 0 === BY,
              className: oY()("GreenvilleOreTile", {
                Legendary: VY
              }),
              onSelect: () => {
                QY.select(lY)
              },
              children: [(0, AY.jsx)(Lb, {
                line: YY,
                level: bY.level
              }), (0, AY.jsx)(bb, {
                amount: vY,
                inTile: !0
              })]
            }, HY)
          }))
        }), (0, AY.jsx)(Pb, {
          view: bY,
          controller: QY
        })]
      })
    }
    const jb = {
      kind: "greet"
    };

    function cb(YY) {
      return YY.every((YY => {
        let [, , QY, bY] = YY;
        return bY >= QY
      }))
    }

    function hb(YY) {
      let [QY, bY, lY, HY, vY, qY] = YY;
      return {
        slot: QY,
        nameKey: bY,
        needs: lY,
        exp: HY,
        gold: vY,
        zV: qY,
        ready: cb(lY)
      }
    }

    function wb(YY, QY) {
      let [, , bY, lY] = YY;
      return QY ? bY : bY - lY
    }

    function db(YY, QY) {
      let [bY, lY] = YY;
      return bY === QY.item && null !== lY === QY.golden
    }

    function gb(YY, QY) {
      return (QY.golden ? YY.goldenLines : YY.sellLines).find((YY => db(YY, QY)))
    }

    function zb(YY, QY) {
      return "sell" === QY.action ? Ob(function(YY, QY, bY) {
        const lY = YY => {
          if (null !== QY && !db(YY, QY)) return YY;
          const [lY, HY, vY, qY, BY] = YY;
          return [lY, HY, vY - wb(YY, bY), bY ? 0 : qY, BY]
        };
        return {
          ...YY,
          sellLines: YY.sellLines.map(lY),
          goldenLines: ib(YY.goldenLines.map(lY))
        }
      }(YY, QY.kind, QY.all)) : "accept" === QY.action ? function(YY, QY) {
        var bY;
        const {
          needs: lY
        } = YY.orders[QY], HY = YY => {
          const [QY, bY, HY, vY, qY] = YY, BY = ub(lY, YY);
          return BY ? [QY, bY, HY, Math.min(HY, vY + BY[2]), qY] : YY
        };
        return {
          ...YY,
          tracked: null !== (bY = YY.tracked) && void 0 !== bY ? bY : QY,
          orders: YY.orders.map((YY => YY.slot === QY ? {
            ...YY,
            zV: !0
          } : YY)),
          sellLines: YY.sellLines.map(HY),
          goldenLines: YY.goldenLines.map(HY)
        }
      }(YY, QY.slot) : "track" === QY.action ? {
        ...YY,
        tracked: QY.slot
      } : Ob(function(YY, QY) {
        const {
          needs: bY
        } = YY.orders[QY], lY = YY => {
          const [QY, lY, HY, vY, qY] = YY, BY = ub(bY, YY);
          return BY ? [QY, lY, HY - BY[2], vY - BY[2], qY] : YY
        };
        return {
          ...YY,
          sellLines: YY.sellLines.map(lY),
          goldenLines: ib(YY.goldenLines.map(lY)),
          delivering: [...YY.delivering, QY]
        }
      }(YY, QY.slot))
    }

    function ib(YY) {
      return YY.filter((YY => {
        let [, , QY] = YY;
        return QY > 0
      }))
    }

    function ub(YY, QY) {
      let [bY, lY] = QY;
      return YY.find((YY => {
        let [QY, HY] = YY;
        return QY === bY && HY === lY
      }))
    }

    function Ob(YY) {
      const QY = (QY, bY) => {
          const lY = (null === bY ? YY.sellLines : YY.goldenLines).find((YY => {
            let [bY] = YY;
            return bY === QY
          }));
          return lY ? lY[2] : 0
        },
        bY = YY.orders.map((bY => {
          if (YY.delivering.includes(bY.slot)) return bY;
          const lY = bY.needs.map((YY => {
            let [bY, lY, HY] = YY;
            return [bY, lY, HY, QY(bY, lY)]
          }));
          return {
            ...bY,
            needs: lY,
            ready: cb(lY)
          }
        }));
      return {
        ...YY,
        orders: bY
      }
    }

    function Wb(YY) {
      let [, , , QY, bY] = YY;
      return [...QY, ...bY].reduce(((YY, QY) => {
        let [, , bY] = QY;
        return YY + bY
      }), 0)
    }
    const tb = "greenvilleFarmBoardView",
      Eb = "greenvilleFarmTrackerView",
      Ub = {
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
        line: jb
      };
    class Nb extends KQ {
      constructor(YY, QY, bY, lY) {
        super(Ub, YY, bY), this.publishTracker = QY, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = jb, this.selectTab = YY => {
          this.tab = YY, this.set(this.getBoardView())
        }, this.selectOrder = YY => {
          this.selectedOrder = YY, this.set(this.getBoardView())
        }, this.selectProduce = YY => {
          this.selectedProduce = YY, this.set(this.getBoardView())
        }, this.accept = YY => {
          this.getView().orders[YY].zV || this.queue({
            action: "accept",
            slot: YY
          })
        }, this.track = YY => {
          const QY = this.getView();
          QY.tracked !== YY && QY.orders[YY].zV && this.queue({
            action: "track",
            slot: YY
          })
        }, this.deliver = YY => {
          const QY = this.getView(),
            bY = QY.orders[YY];
          bY.zV && bY.ready && !QY.delivering.includes(YY) && this.queue({
            action: "deliver",
            slot: YY
          })
        }, this.sell = (YY, QY) => {
          this.queueSale({
            item: YY,
            golden: QY
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new FQ(((YY, QY) => {
          lY(function(YY, QY) {
            return "sell" !== YY.action ? {
              farmAction: YY.action,
              farmSlot: YY.slot,
              greenvilleFarmRequestId: QY
            } : YY.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: QY
            } : null === YY.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: QY
            } : {
              farmAction: YY.kind.golden ? "sellGolden" : "sell",
              farmSellItem: YY.kind.item,
              greenvilleFarmRequestId: QY
            }
          }(YY, QY))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      eZ(YY) {
        if ("open" === YY[0]) {
          const bY = YY[7],
            lY = null === bY ? null : this.commands.takeAnswer(bY),
            HY = !this.getView().open;
          if (null !== bY && HY) return;
          const vY = this.board;
          if (this.board = YY, HY) this.onReopened();
          else if (null !== lY) {
            var QY;
            this.line = null !== (QY = function(YY, QY, bY) {
              const lY = bY[6] - QY[6];
              if (lY <= 0) return null;
              if ("deliver" === YY.action) return {
                kind: "delivered",
                nameKey: QY[1][YY.slot][1],
                gold: lY
              };
              const HY = Wb(QY) - Wb(bY);
              return "sell" === YY.action && HY > 0 ? {
                kind: "sold",
                count: HY,
                gold: lY
              } : null
            }(lY, vY, YY)) && void 0 !== QY ? QY : this.line
          }
          this.show(this.settleView())
        } else "close" === YY[0] ? this.close() : (this.tracker = null === YY[1] ? null : hb(YY[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = jb;
        const YY = this.toView(this.board).orders.find((YY => YY.zV && YY.ready));
        YY && (this.tab = "orders", this.selectedOrder = YY.slot)
      }
      queueSale(YY, QY) {
        const {
          sellLines: bY,
          goldenLines: lY
        } = this.getView();
        [...bY, ...lY].some((bY => wb(bY, QY) > 0 && (null === YY || db(bY, YY)))) && this.queue({
          action: "sell",
          kind: YY,
          all: QY
        })
      }
      toView(YY) {
        let [, QY, bY, lY, HY, vY] = YY;
        return {
          open: !0,
          orders: QY.map(hb),
          tracked: bY,
          sellLines: lY,
          goldenLines: HY,
          level: vY,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let YY = this.toView(this.board);
        for (const QY of this.commands.getPending()) YY = zb(YY, QY);
        return {
          ...YY,
          selectedProduce: this.pickProduce(YY)
        }
      }
      settleView() {
        const YY = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = YY.selectedProduce), YY
      }
      pickProduce(YY) {
        var QY, bY;
        const lY = this.selectedProduce;
        if (lY && gb(YY, lY)) return lY;
        if (lY) return {
          item: lY.item,
          golden: !1
        };
        const [HY, vY] = null !== (QY = null !== (bY = YY.goldenLines[0]) && void 0 !== bY ? bY : YY.sellLines.find((YY => {
          let [, , QY] = YY;
          return QY > 0
        }))) && void 0 !== QY ? QY : YY.sellLines[0];
        return {
          item: HY,
          golden: null !== vY
        }
      }
      queue(YY) {
        this.commands.push(YY), this.set(this.getBoardView())
      }
    }
    var Ib = bY(1921);

    function sb() {
      const YY = (0, HY.useRef)(null);
      return (0, Ib.d)(YY), (0, AY.jsx)("span", {
        ref: YY,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function nb(YY) {
      let {
        item: QY,
        golden: bY
      } = YY;
      return (0, AY.jsx)("span", {
        className: oY()("GreenvilleFarmProduce", {
          Golden: bY
        }),
        children: (0, AY.jsx)(hQ, {
          item: QY
        })
      })
    }

    function Mb(YY) {
      let {
        item: QY,
        goldenNameKey: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)();
      return null !== bY ? (0, AY.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: lY(bY)
      }) : (0, AY.jsx)(cQ, {
        item: QY
      })
    }
    const ab = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function Xb(YY, QY) {
      return YY.zV ? YY.ready ? "Ready" : QY ? "Tracking" : "Accepted" : "New"
    }

    function Tb(YY) {
      return YY.needs.some((YY => {
        let [, QY] = YY;
        return null !== QY
      }))
    }

    function Rb(YY) {
      let {
        order: QY
      } = YY;
      const [bY, lY] = QY.needs[0];
      return (0, AY.jsx)(nb, {
        item: bY,
        golden: null !== lY
      })
    }

    function Sb(YY) {
      let {
        state: QY
      } = YY;
      const {
        t: bY
      } = (0, zY.B)();
      return (0, AY.jsx)("span", {
        className: oY()("GreenvilleBoardBadge GreenvilleFarmState", QY),
        children: bY(ab[QY])
      })
    }

    function Jb(YY) {
      let {
        needs: QY
      } = YY;
      return (0, AY.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: QY.map((YY => {
          let [QY, bY, lY, HY] = YY;
          const vY = HY >= lY;
          return (0, AY.jsxs)("span", {
            className: oY()("GreenvilleFarmNeed", {
              Met: vY,
              Golden: null !== bY
            }),
            children: [(0, AY.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, AY.jsx)(nb, {
                item: QY,
                golden: null !== bY
              })
            }), (0, AY.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, AY.jsx)(Mb, {
                item: QY,
                goldenNameKey: bY
              })
            }), (0, AY.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [vY && "\u2713 ", Math.min(HY, lY), "/", lY]
            })]
          }, `${QY}|${bY}`)
        }))
      })
    }

    function kb(YY) {
      let {
        order: QY,
        inTile: bY = !1
      } = YY;
      const {
        t: lY
      } = (0, zY.B)();
      return (0, AY.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, AY.jsx)(bb, {
          amount: QY.gold,
          inTile: bY
        }), (0, AY.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: lY("greenvilleGame:boardExpGain", {
            exp: QY.exp
          })
        })]
      })
    }

    function Yl(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)(), HY = QY.orders[QY.selectedOrder], {
        slot: vY,
        nameKey: qY,
        needs: BY,
        zV: VY,
        ready: yY
      } = HY, pY = vY === QY.tracked, ZY = vb(vY, VY, bY.accept), fY = BY.reduce(((YY, QY) => {
        let [, , bY, lY] = QY;
        return YY + Math.max(0, bY - lY)
      }), 0);
      return (0, AY.jsxs)(iQ, {
        icon: (0, AY.jsx)(Rb, {
          order: HY
        }),
        name: lY(qY),
        badges: (0, AY.jsxs)(AY.Fragment, {
          children: [(0, AY.jsx)(Sb, {
            state: Xb(HY, pY)
          }), Tb(HY) && (0, AY.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: lY("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, AY.jsx)(Jb, {
          needs: BY
        }), (0, AY.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: lY("greenvilleGame:farmBoardReward")
            }), (0, AY.jsx)("dd", {
              children: (0, AY.jsx)(kb, {
                order: HY
              })
            })]
          })
        }), (0, AY.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!VY && (0, AY.jsx)(LQ.e, {
            onClick: ZY,
            children: lY("greenvilleGame:farmOrderAccept")
          }), VY && pY && (0, AY.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, AY.jsx)(AQ.e, {
              name: "crosshairs"
            }), lY("greenvilleGame:farmOrderTracking")]
          }), VY && !pY && (0, AY.jsx)(LQ.Y, {
            onClick: () => {
              bY.track(vY)
            },
            children: lY("greenvilleGame:farmOrderTrack")
          }), VY && (0, AY.jsx)(LQ.n, {
            disabled: !yY,
            loading: QY.delivering.includes(vY),
            onClick: () => {
              bY.deliver(vY)
            },
            children: lY("greenvilleGame:farmOrderDeliver")
          }), VY && !yY && (0, AY.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: lY("greenvilleGame:farmBoardMissing", {
              count: fY
            })
          })]
        })]
      })
    }

    function Ql(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)();
      return (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsx)(gQ, {
          roomy: !0,
          children: QY.orders.map((YY => (0, AY.jsxs)(zQ, {
            icon: (0, AY.jsx)(Rb, {
              order: YY
            }),
            name: lY(YY.nameKey),
            selected: YY.slot === QY.selectedOrder,
            className: oY()("GreenvilleFarmBasket", {
              WantsGolden: Tb(YY)
            }),
            onSelect: () => {
              bY.selectOrder(YY.slot)
            },
            children: [(0, AY.jsx)(Sb, {
              state: Xb(YY, YY.slot === QY.tracked)
            }), (0, AY.jsx)(Jb, {
              needs: YY.needs
            }), (0, AY.jsx)(kb, {
              order: YY,
              inTile: !0
            })]
          }, YY.slot)))
        }), (0, AY.jsx)(Yl, {
          view: QY,
          controller: bY
        })]
      })
    }

    function bl(YY) {
      let {
        line: QY,
        selected: bY,
        onSelect: lY
      } = YY;
      const [HY, vY, qY, , BY] = QY, VY = null !== vY;
      return (0, AY.jsxs)(zQ, {
        icon: (0, AY.jsx)(nb, {
          item: HY,
          golden: VY
        }),
        name: (0, AY.jsx)(Mb, {
          item: HY,
          goldenNameKey: vY
        }),
        selected: bY,
        className: oY()("GreenvilleFarmCrate", {
          Golden: VY,
          Empty: 0 === qY
        }),
        onSelect: lY,
        children: [VY && (0, AY.jsx)(sb, {}), qY > 0 && (0, AY.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", qY]
        }), (0, AY.jsx)(bb, {
          amount: BY,
          inTile: !0
        })]
      })
    }

    function ll(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)(), HY = [...QY.sellLines, ...QY.goldenLines], vY = HY.some((YY => wb(YY, !1) > 0)), qY = HY.some((YY => wb(YY, !0) > 0));
      return (0, AY.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, AY.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: lY("greenvilleGame:farmBoardPrices")
        }), (0, AY.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, AY.jsx)(LQ.e, {
            disabled: !vY,
            onClick: bY.sellSpare,
            children: lY("greenvilleGame:farmStallSellSurplus")
          }), (0, AY.jsx)(LQ.R, {
            disabled: !qY,
            onClick: bY.sellAll,
            children: lY("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function Hl(YY) {
      let {
        line: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)(), [HY, vY, qY, BY, VY] = QY, yY = null !== vY, pY = wb(QY, !1);
      return (0, AY.jsxs)(iQ, {
        icon: (0, AY.jsx)(nb, {
          item: HY,
          golden: yY
        }),
        name: (0, AY.jsx)(Mb, {
          item: HY,
          goldenNameKey: vY
        }),
        badges: yY && (0, AY.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: lY("greenvilleGame:farmBoardGolden")
        }),
        children: [yY && (0, AY.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: lY("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, AY.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: lY("greenvilleGame:boardYouHave")
            }), (0, AY.jsx)("dd", {
              children: qY
            })]
          }), BY > 0 && (0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: lY("greenvilleGame:farmBoardKept")
            }), (0, AY.jsx)("dd", {
              children: BY
            })]
          }), (0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: lY("greenvilleGame:farmBoardSpare")
            }), (0, AY.jsx)("dd", {
              children: pY
            })]
          }), (0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: lY("greenvilleGame:farmBoardPriceEach")
            }), (0, AY.jsx)("dd", {
              children: (0, AY.jsx)(bb, {
                amount: VY
              })
            })]
          })]
        }), (0, AY.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [pY > 0 && (0, AY.jsx)(LQ.n, {
            onClick: () => {
              bY.sell(HY, yY)
            },
            children: lY("greenvilleGame:farmBoardSell", {
              count: pY
            })
          }), 0 === qY && (0, AY.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: lY("greenvilleGame:farmStallNothing")
          }), qY > 0 && 0 === pY && (0, AY.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: lY("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function vl(YY) {
      let {
        view: QY,
        produce: bY,
        controller: lY
      } = YY;
      const {
        t: HY
      } = (0, zY.B)(), vY = YY => {
        const [QY, HY] = YY;
        return (0, AY.jsx)(bl, {
          line: YY,
          selected: db(YY, bY),
          onSelect: () => {
            lY.selectProduce({
              item: QY,
              golden: null !== HY
            })
          }
        }, `${QY}|${null!==HY}`)
      };
      return (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsxs)(gQ, {
          children: [(0, AY.jsx)(ll, {
            view: QY,
            controller: lY
          }), QY.goldenLines.length > 0 && (0, AY.jsxs)(AY.Fragment, {
            children: [(0, AY.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: HY("greenvilleGame:farmBoardGoldenCrops")
            }), QY.goldenLines.map(vY), (0, AY.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), QY.sellLines.map(vY)]
        }), (0, AY.jsx)(Hl, {
          line: gb(QY, bY),
          controller: lY
        })]
      })
    }

    function ql(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, eY.f)(tb, QY.getView()),
        {
          t: lY
        } = (0, zY.B)(),
        HY = function(YY) {
          const {
            t: QY
          } = (0, zY.B)();
          return "delivered" === YY.kind ? QY("greenvilleGame:tillieDelivered", {
            order: QY(YY.nameKey),
            gold: YY.gold
          }) : "sold" === YY.kind ? QY("greenvilleGame:tillieSold", {
            count: YY.count,
            gold: YY.gold
          }) : QY("greenvilleGame:tillieGreet")
        }(bY.line),
        vY = bY.selectedProduce;
      if (null === vY) return null;
      const qY = function(YY) {
        return YY.orders.filter((YY => YY.zV && YY.ready)).length
      }(bY);
      return (0, AY.jsxs)(wQ, {
        open: bY.open,
        onDismiss: QY.dismiss,
        title: lY("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, AY.jsx)(Hb, {
          children: (0, AY.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: lY("greenvilleGame:farmBoardLevel", {
              level: bY.level
            })
          })
        }),
        tabs: (0, AY.jsx)(dQ, {
          tabs: [{
            id: "orders",
            label: lY("greenvilleGame:farmBoardOrdersTab"),
            badge: qY > 0 && (0, AY.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: lY("greenvilleGame:farmBoardReadyCount", {
                count: qY
              })
            })
          }, {
            id: "stall",
            label: lY("greenvilleGame:farmBoardStallTab")
          }],
          selected: bY.tab,
          onSelect: QY.selectTab
        }),
        status: {
          speaker: lY("greenvilleGame:farmTillieName"),
          line: HY
        },
        children: ["orders" === bY.tab && (0, AY.jsx)(Ql, {
          view: bY,
          controller: QY
        }), "stall" === bY.tab && (0, AY.jsx)(vl, {
          view: bY,
          produce: vY,
          controller: QY
        })]
      })
    }
    var Bl = bY(65720);

    function Vl(YY) {
      let {
        controller: QY
      } = YY;
      (0, eY.f)(Eb, null);
      const {
        t: bY
      } = (0, zY.B)(), lY = QY.getTracker();
      return null === lY ? null : (0, AY.jsxs)(bQ.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, AY.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: bY(lY.nameKey)
        }), (0, AY.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: lY.needs.map((YY => {
            let [QY, lY, HY, vY] = YY;
            return (0, AY.jsxs)("li", {
              className: oY()("GreenvilleTrackerRow", {
                Done: vY >= HY,
                Golden: null !== lY
              }),
              children: [(0, AY.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, AY.jsx)(xY.d, {
                  itemName: QY,
                  amount: 0
                })
              }), (0, AY.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === lY ? (0, Bl.h)(bY, QY) : bY(lY)
              }), (0, AY.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(vY, HY), "/", HY]
              })]
            }, `${QY}|${lY}`)
          }))
        }), lY.ready && (0, AY.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: bY("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const yl = "greenvillePlaceView",
      pl = "greenvilleMoodView";
    class Zl {
      constructor(YY, QY) {
        this.publishPlace = YY, this.publishMood = QY, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      eZ(YY) {
        const QY = performance.now();
        switch (YY[0]) {
          case "hudMood": {
            const [, bY, lY, HY, vY, qY, BY] = YY;
            return this.mood = {
              energy: bY,
              earningsPercent: lY,
              breakEvenEnergy: HY,
              restedEndsAt: vY > 0 ? QY + vY : 0,
              adBoosted: qY,
              luckPercent: BY
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [QY, bY, lY] = YY;
            this.place = {
              kind: QY,
              place: bY,
              levels: lY
            };
            break
          }
          case "hudJob": {
            const [QY, bY, lY, HY, vY, qY, BY, VY, yY] = YY;
            this.place = {
              kind: QY,
              place: bY,
              job: lY,
              level: HY,
              expInto: vY,
              expNeeded: qY,
              status: null === BY ? null : fl(BY),
              next: null === VY ? null : {
                item: VY[0],
                nameKey: VY[1],
                level: VY[2]
              },
              stats: yY.map((YY => {
                let [QY, bY, lY, HY] = YY;
                return {
                  stat: QY,
                  value: bY,
                  max: lY,
                  boosted: HY
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [bY, lY, HY, vY, qY, BY, VY, yY, pY] = YY;
            this.place = {
              kind: bY,
              houseName: lY,
              ownerName: HY,
              isOwner: vY,
              visitorsAllowed: qY,
              pvp: BY,
              parkour: VY,
              runStartedAt: yY < 0 ? null : this.getRunStart(QY - yY),
              bestTimes: pY.map((YY => {
                let [QY, bY] = YY;
                return {
                  playerName: QY,
                  seconds: bY
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [QY, bY, lY] = YY;
            this.place = {
              kind: QY,
              eliminations: bY,
              wins: lY
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(YY) {
        var QY;
        const bY = "hudHome" === (null === (QY = this.place) || void 0 === QY ? void 0 : QY.kind) ? this.place.runStartedAt : null;
        return null !== bY && Math.abs(bY - YY) < 500 ? bY : YY
      }
    }

    function fl(YY) {
      switch (YY[0]) {
        case "hudTier":
          return {
            kind: YY[0], tierKey: YY[1], locked: YY[2]
          };
        case "hudBay":
          return {
            kind: YY[0], materialKey: YY[1], objectKey: YY[2], percent: YY[3]
          };
        case "hudBayEmpty":
          return {
            kind: YY[0]
          };
        case "hudFarmTier":
          return {
            kind: YY[0], goldenPercent: YY[1]
          }
      }
    }
    var Cl = bY(6046),
      ol = bY(1436),
      Fl = bY(1197),
      xl = bY(41315),
      Kl = bY(1574),
      el = bY(912);
    const Dl = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"f":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Gl = el.f.ZZ,
      Al = 1e3 * Gl,
      Ll = Gl,
      ml = Ll + 2 * Gl,
      Pl = 4 * ml + Ll;

    function rl(YY, QY, bY) {
      return QY >= YY.x0 && QY <= YY.x1 && bY >= YY.z0 && bY <= YY.z1
    }
    const jl = Dl.f,
      cl = Object.fromEntries(Object.entries(Dl.e).map((YY => {
        let [QY, {
          name: bY
        }] = YY;
        return [QY, bY]
      })));

    function hl(YY, QY) {
      return [Al + Ll + YY * ml, Al + Ll + QY * ml]
    }

    function wl() {
      const YY = [];
      jl.forEach(((QY, bY) => {
        QY.forEach(((QY, lY) => {
          if ("residential" !== QY.kind) return;
          const [HY, vY] = hl(lY, bY);
          for (const [bY, qY, BY] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) YY.push({
            chunk: [HY / Gl + bY, 0, vY / Gl + qY],
            facing: BY,
            neighbourhood: QY.name
          })
        }))
      }));
      const QY = Al + Pl / 2,
        bY = YY => {
          let {
            chunk: bY
          } = YY;
          return Math.hypot(bY[0] * Gl + Gl / 2 - QY, bY[2] * Gl + Gl / 2 - QY)
        };
      return YY.sort(((YY, QY) => bY(YY) - bY(QY)))
    }
    const dl = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      gl = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function zl(YY, QY) {
      switch (QY) {
        case "quarry":
          return cl.quarry;
        case "demolitionYard":
          return cl.industry;
        case "marketStreet":
          return cl.market;
        case "farm":
          return cl.farm;
        case "lumberMill":
          return cl.lumberMill;
        case "supermarket":
          return YY("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return YY(`greenvilleGame:${QY}`)
      }
    }

    function il(YY) {
      let {
        controller: QY,
        children: bY
      } = YY;
      (0, eY.f)(yl, null);
      const [lY, vY] = (0, HY.useState)(null), [qY, BY] = (0, HY.useState)(null);
      (0, Cl.o)(qY, ".RightElements"),
      function(YY) {
        const QY = (0, xl.h)(FY.t),
          bY = (0, Fl.n)(ol.p);
        (0, HY.useLayoutEffect)((() => {
          if (!YY || null === QY || !bY) return;
          const lY = new ResizeObserver((() => {
            YY.style.setProperty("--greenville-top-bar-below", `${Math.ceil(QY-YY.getBoundingClientRect().top)}px`)
          }));
          return lY.observe(YY, {
            box: "border-box"
          }), () => {
            lY.disconnect(), YY.style.removeProperty("--greenville-top-bar-below")
          }
        }), [YY, QY, bY])
      }(lY);
      const VY = QY.getPlace(),
        yY = "hudTown" === (null === VY || void 0 === VY ? void 0 : VY.kind) ? VY : null;
      return (0, AY.jsx)(FY.g, {
        placement: "topRight",
        children: (0, AY.jsx)("div", {
          ref: vY,
          className: "GreenvilleHudColumn",
          children: (0, AY.jsxs)("div", {
            ref: BY,
            className: "GreenvilleHudColumnStack",
            children: [bY, yY && (0, AY.jsx)(Ol, {
              levels: yY.levels
            }), "hudJob" === (null === VY || void 0 === VY ? void 0 : VY.kind) && (0, AY.jsx)(Wl, {
              job: VY
            }), "hudHome" === (null === VY || void 0 === VY ? void 0 : VY.kind) && VY.bestTimes.length > 0 && (0, AY.jsx)(tl, {
              home: VY
            }), "hudSpleef" === (null === VY || void 0 === VY ? void 0 : VY.kind) && (0, AY.jsx)(bQ.c, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, AY.jsx)(ul, {
                rows: [
                  ["greenvilleGame:spleefEliminations", VY.eliminations],
                  ["greenvilleGame:spleefWins", VY.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function ul(YY) {
      let {
        rows: QY
      } = YY;
      const {
        t: bY
      } = (0, zY.B)();
      return (0, AY.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: QY.map((YY => {
          let [QY, lY] = YY;
          return (0, AY.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, AY.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: bY(QY)
            }), (0, AY.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, YQ.g)(lY)
            })]
          }, QY)
        }))
      })
    }

    function Ol(YY) {
      let {
        levels: QY
      } = YY;
      const {
        t: bY
      } = (0, zY.B)();
      return (0, AY.jsxs)(bQ.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, AY.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: bY("greenvilleGame:jobs")
        }), (0, AY.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: lY.map(((YY, lY) => {
            const HY = QY[lY],
              vY = bY(`greenvilleGame:${YY}`);
            return (0, AY.jsxs)("li", {
              className: oY()("GreenvilleJobsStripJob", {
                Max: HY >= 50
              }),
              "aria-label": bY("greenvilleGame:jobLevel", {
                job: vY,
                level: HY
              }),
              children: [(0, AY.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, AY.jsx)(xY.d, {
                  itemName: dl[YY],
                  amount: 0
                })
              }), (0, AY.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: vY
              }), (0, AY.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: bY("greenvilleGame:levelShort", {
                  level: HY
                })
              })]
            }, YY)
          }))
        })]
      })
    }

    function Wl(YY) {
      let {
        job: {
          stats: QY,
          next: bY
        }
      } = YY;
      const {
        t: lY
      } = (0, zY.B)();
      return (0, AY.jsxs)(AY.Fragment, {
        children: [QY.length > 0 && (0, AY.jsx)(bQ.c, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, AY.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: QY.map((YY => {
              let {
                stat: QY,
                value: bY,
                max: HY,
                boosted: vY
              } = YY;
              return (0, AY.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, AY.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: lY(gl[QY])
                }), (0, AY.jsxs)("span", {
                  className: oY()("GreenvilleTrackerValue", {
                    Boosted: vY
                  }),
                  children: [(0, YQ.g)(bY), null !== HY && `/${(0,YQ.g)(HY)}`]
                })]
              }, QY)
            }))
          })
        }), null !== bY && (0, AY.jsxs)(bQ.c, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, AY.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: lY("greenvilleGame:nextUnlock")
          }), (0, AY.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, AY.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, AY.jsx)(xY.d, {
                itemName: bY.item,
                amount: 0
              })
            }), (0, AY.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, AY.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: lY(bY.nameKey)
              }), (0, AY.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: lY("greenvilleGame:unlockAtLevel", {
                  level: bY.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function tl(YY) {
      let {
        home: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: lY
      } = (0, zY.B)(), HY = (0, Qb.k)("hiddenPlayerNames");
      return (0, AY.jsxs)(bQ.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, AY.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, AY.jsx)(AQ.e, {
            name: "trophy"
          }), bY("greenvilleGame:parkourBestTimes")]
        }), (0, AY.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: QY.bestTimes.slice(0, 3).map(((YY, QY) => {
            let {
              playerName: vY,
              seconds: qY
            } = YY;
            return (0, AY.jsxs)("li", {
              className: oY()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === QY
              }),
              children: [(0, AY.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: QY + 1
              }), (0, AY.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Kl.g)(vY, HY)
              }), (0, AY.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: bY("greenvilleGame:parkourTime", {
                  seconds: qY.toLocaleString(lY.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${QY}|${vY}`)
          }))
        })]
      })
    }
    const El = "greenvilleLevelUpsView";
    class Ul {
      constructor(YY) {
        this.publishReveals = YY, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = YY => {
          var QY, bY;
          this.dispose(), this.heldAfterToken = null !== (QY = null === (bY = this.reveals[0]) || void 0 === bY ? void 0 : bY.token) && void 0 !== QY ? QY : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), YY)
        }, this.celebrate = (YY, QY) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: YY,
            gold: QY,
            token: ++this.token
          }])
        }, this.revealed = YY => {
          this.setReveals(this.reveals.filter((QY => QY.token !== YY)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((YY => YY.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      eZ(YY) {
        const [QY, bY, lY] = YY;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: QY,
          level: bY,
          unlocks: lY.map((YY => {
            let [QY, bY, lY] = YY;
            return {
              item: QY,
              nameKey: bY,
              level: lY
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(YY) {
        this.reveals = YY, this.publishReveals(this.getReveals())
      }
    }
    const Nl = [{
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
      Il = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      sl = Array.from({
        length: 16
      }, ((YY, QY) => ({
        "--angle": 360 * QY / 16 + QY % 3 * 7 + "deg",
        "--distance": 5 + QY % 4 * 1.2 + "rem",
        "--delay": QY % 5 * 30 + "ms"
      })));

    function nl(YY) {
      let {
        controller: QY
      } = YY;
      (0, eY.f)(El, null);
      const bY = QY.getReveals();
      return 0 === bY.length ? null : (0, wY.createPortal)((0, AY.jsx)(Ml, {
        reveal: bY[0],
        onDone: QY.revealed
      }, bY[0].token), document.body)
    }

    function Ml(YY) {
      let {
        reveal: QY,
        onDone: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)(), vY = (0, HY.useRef)(null), qY = "levelUp" === QY.kind ? QY.unlocks : [], BY = 0 === qY.length ? 2600 : 4200;
      return (0, HY.useLayoutEffect)((() => {
        const YY = document.querySelector(".GreenvilleTopBar");
        YY && vY.current.style.setProperty("--top-bar-bottom", `${YY.getBoundingClientRect().bottom}px`)
      }), []), (0, HY.useEffect)((() => {
        const YY = vY.current.animate(Nl, {
          duration: BY,
          fill: "both"
        });
        return YY.onfinish = () => {
          bY(QY.token)
        }, () => {
          YY.onfinish = null, YY.cancel()
        }
      }), [QY, BY, bY]), (0, AY.jsxs)("div", {
        ref: vY,
        className: oY()("GreenvilleLevelUpReveal", {
          Plain: 0 === qY.length
        }),
        style: {
          "--reveal-ms": `${BY}ms`,
          "--unlock-count": qY.length
        },
        role: "status",
        children: [qY.length > 0 && (0, AY.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, AY.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, AY.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, AY.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, AY.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: sl.map(((YY, QY) => (0, AY.jsx)("span", {
                style: YY
              }, QY)))
            }), (0, AY.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: qY.map((YY => (0, AY.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, AY.jsx)(xY.d, {
                  itemName: YY.item,
                  amount: 0
                })
              }, `${YY.level}|${YY.nameKey}`)))
            })]
          })
        }), (0, AY.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === QY.kind && (0, AY.jsx)(al, {
            levelUp: QY
          }), "celebration" === QY.kind && (0, AY.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: lY(Il[QY.celebration], {
              gold: (0, YQ.g)(QY.gold)
            })
          })]
        })]
      })
    }

    function al(YY) {
      let {
        levelUp: {
          job: QY,
          level: bY,
          unlocks: lY
        }
      } = YY;
      const {
        t: HY
      } = (0, zY.B)(), vY = HY(`greenvilleGame:${QY}`);
      return (0, AY.jsxs)(AY.Fragment, {
        children: [lY.length > 0 && (0, AY.jsxs)(AY.Fragment, {
          children: [(0, AY.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: HY("greenvilleGame:levelUpUnlockHeading", {
              job: vY,
              level: 1 === lY.length ? lY[0].level : bY
            })
          }), (0, AY.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: lY.map((YY => (0, AY.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: HY(YY.nameKey)
            }, `${YY.level}|${YY.nameKey}`)))
          })]
        }), 0 === lY.length && (0, AY.jsxs)(AY.Fragment, {
          children: [(0, AY.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: HY("greenvilleGame:levelUpHeading")
          }), (0, AY.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: HY("greenvilleGame:jobLevel", {
              job: vY,
              level: bY
            })
          })]
        })]
      })
    }
    const Xl = "greenvilleMarketView";

    function Tl(YY) {
      return YY.map((YY => {
        let [QY, bY, lY, HY, vY, qY] = YY;
        return {
          key: `${QY}|${bY}|${lY}|${HY}|${vY}`,
          icon: QY,
          target: [bY, lY, HY],
          item: vY,
          label: qY
        }
      }))
    }

    function Rl(YY, QY) {
      return QY > 0 ? YY + QY : 0
    }
    class Sl {
      constructor(YY) {
        this.Rp = YY, this.view = null
      }
      getView() {
        return this.view
      }
      eZ(YY) {
        const QY = performance.now();
        switch (YY[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [bY, lY, HY, vY, qY, BY] = YY;
            this.view = {
              job: {
                kind: bY,
                goods: lY,
                shelves: vY,
                speedyEndsAt: Rl(QY, qY),
                onTimeEndsAt: Rl(QY, BY)
              },
              waypoints: Tl(HY)
            };
            break
          }
          case "marketStock": {
            const [bY, lY, HY, vY, qY] = YY;
            this.view = {
              job: {
                kind: bY,
                goods: lY,
                shelves: [],
                speedyEndsAt: Rl(QY, vY),
                onTimeEndsAt: Rl(QY, qY)
              },
              waypoints: Tl(HY)
            };
            break
          }
          case "marketDeliver": {
            const [bY, lY, HY, vY, qY, BY] = YY;
            this.view = {
              job: {
                kind: bY,
                parcelsLeft: lY,
                delivered: HY,
                gold: vY,
                endsAt: QY + BY
              },
              waypoints: Tl(qY)
            };
            break
          }
        }
        this.Rp(this.view)
      }
    }
    var Jl = bY(41727);
    const kl = [{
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

    function YH(YY) {
      var QY;
      let {
        controller: bY
      } = YY;
      (0, eY.f)(Xl, null);
      const lY = null === (QY = bY.getView()) || void 0 === QY ? void 0 : QY.job;
      return "marketDeliver" !== (null === lY || void 0 === lY ? void 0 : lY.kind) ? null : (0, AY.jsx)(FY.g, {
        placement: "topCentre",
        children: (0, AY.jsx)(QH, {
          endsAt: lY.endsAt,
          delivered: lY.delivered
        })
      })
    }

    function QH(YY) {
      let {
        endsAt: QY,
        delivered: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)(), vY = (0, Jl.f)(QY), qY = (0, HY.useRef)(null), BY = (0, HY.useRef)(null), VY = (0, HY.useRef)({
        endsAt: QY,
        delivered: bY
      }), [yY, ZY] = (0, HY.useState)(null);
      return (0, HY.useLayoutEffect)((() => {
        const YY = bY > VY.current.delivered ? Math.round((QY - VY.current.endsAt) / 1e3) : 0;
        var lY;
        (VY.current = {
          endsAt: QY,
          delivered: bY
        }, YY <= 0) || (ZY((QY => {
          var bY;
          return {
            seconds: YY,
            token: (null !== (bY = null === QY || void 0 === QY ? void 0 : QY.token) && void 0 !== bY ? bY : 0) + 1
          }
        })), (0, pY.e)() || (null === (lY = BY.current) || void 0 === lY || lY.cancel(), BY.current = qY.current.animate(kl, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [QY, bY]), (0, HY.useEffect)((() => () => {
        var YY;
        null === (YY = BY.current) || void 0 === YY || YY.cancel()
      }), []), (0, AY.jsxs)("div", {
        className: oY()("GreenvilleMarketCountdown Market", {
          Urgent: vY < 10
        }),
        role: "timer",
        children: [(0, AY.jsx)("div", {
          ref: qY,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, Jl.c)(vY)
        }), null !== yY && (0, AY.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            ZY(null)
          },
          children: lY("greenvilleGame:marketCountdownAdded", {
            seconds: yY.seconds
          })
        }, yY.token)]
      })
    }

    function bH(YY) {
      var QY;
      let {
        controller: bY
      } = YY;
      (0, eY.f)(Xl, null);
      const lY = null === (QY = bY.getView()) || void 0 === QY ? void 0 : QY.job;
      return lY ? (0, AY.jsxs)(bQ.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === lY.kind && (0, AY.jsx)(vH, {
          shift: lY
        }), "marketDeliver" !== lY.kind && (0, AY.jsx)(lH, {
          task: lY
        })]
      }) : null
    }

    function lH(YY) {
      let {
        task: QY
      } = YY;
      const {
        t: bY
      } = (0, zY.B)(), lY = "marketPick" === QY.kind && QY.goods.every((YY => {
        let [, QY] = YY;
        return 0 === QY
      }));
      return (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: bY("marketPick" === QY.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, AY.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: QY.goods.map((YY => {
            let [QY, lY, HY] = YY;
            return (0, AY.jsxs)("li", {
              className: oY()("GreenvilleTrackerRow", {
                Done: 0 === lY
              }),
              children: [(0, AY.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, AY.jsx)(xY.d, {
                  itemName: QY,
                  amount: 0
                })
              }), (0, AY.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Bl.h)(bY, QY)
              }), (0, AY.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [HY - lY, "/", HY]
              })]
            }, QY)
          }))
        }), lY && (0, AY.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: bY("greenvilleGame:marketPanelReturn")
        }), (0, AY.jsx)(HH, {
          speedyEndsAt: QY.speedyEndsAt,
          onTimeEndsAt: QY.onTimeEndsAt
        })]
      })
    }

    function HH(YY) {
      let {
        speedyEndsAt: QY,
        onTimeEndsAt: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)(), HY = (0, Jl.f)(QY), vY = (0, Jl.f)(bY);
      return HY > 0 ? (0, AY.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: lY("greenvilleGame:marketPanelSpeedy", {
          seconds: HY
        })
      }) : vY > 0 ? (0, AY.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: lY("greenvilleGame:marketPanelOnTime", {
          seconds: vY
        })
      }) : null
    }

    function vH(YY) {
      let {
        shift: QY
      } = YY;
      const {
        t: bY
      } = (0, zY.B)();
      return (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: bY("greenvilleGame:marketPanelDeliveries")
        }), (0, AY.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, AY.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, AY.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: bY("greenvilleGame:marketPanelParcels")
            }), (0, AY.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: QY.parcelsLeft
            })]
          }), (0, AY.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, AY.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: bY("greenvilleGame:marketPanelDelivered")
            }), (0, AY.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: QY.delivered
            })]
          }), (0, AY.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, AY.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: bY("greenvilleGame:marketPanelEarned")
            }), (0, AY.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, AY.jsx)(xY.d, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, AY.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, YQ.g)(QY.gold)
            })]
          })]
        }), 0 === QY.parcelsLeft && (0, AY.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: bY("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var qH = bY(65589);
    const BH = [1, .8, .2],
      VH = .02,
      yH = [];
    class pH {
      constructor(YY, QY) {
        this.api = YY, this.market = QY, this.shelves = yH, this.goods = new Map
      }
      frame() {
        var YY;
        const QY = null === (YY = this.market.getView()) || void 0 === YY ? void 0 : YY.job,
          bY = "marketPick" === (null === QY || void 0 === QY ? void 0 : QY.kind) ? QY.shelves : yH;
        if (bY !== this.shelves) {
          this.shelves = bY;
          for (const [YY, QY] of this.goods) {
            bY.some((QY => {
              let [bY] = QY;
              return bY === YY
            })) || (this.disposeMeshes(QY), this.goods.delete(YY))
          }
          for (const [YY, QY] of bY) this.goods.has(YY) || this.goods.set(YY, [this.buildMesh(QY, !1), this.buildMesh(QY, !0)])
        }
      }
      dispose() {
        for (const YY of this.goods.values()) this.disposeMeshes(YY);
        this.goods.clear(), this.shelves = yH
      }
      buildMesh(YY, QY) {
        const bY = [YY[0], YY[1], YY[2]],
          lY = [],
          HY = [];
        for (let vY = 0; vY < YY.length; vY += 6) {
          const qY = [YY[vY] - bY[0] - VH, YY[vY + 1] - bY[1] - VH, YY[vY + 2] - bY[2] - VH],
            BY = [YY[vY + 3] - bY[0] + VH, YY[vY + 4] - bY[1] + VH, YY[vY + 5] - bY[2] + VH],
            VY = [BY[0] - qY[0], BY[1] - qY[1], BY[2] - qY[2]],
            yY = [(qY[0] + BY[0]) / 2, (qY[1] + BY[1]) / 2, (qY[2] + BY[2]) / 2];
          QY ? (0, qH.c)(lY, HY, yY, VY, .06) : (0, qH.e)(lY, HY, yY, VY)
        }
        return this.api.createGameMesh({
          positions: lY,
          indices: HY
        }, {
          rgb: BH,
          alpha: QY ? .85 : .14
        }, bY)
      }
      disposeMeshes(YY) {
        for (const QY of YY) this.api.disposeGameMesh(QY)
      }
    }
    const ZH = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      fH = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function CH(YY) {
      let {
        market: QY,
        markers: bY
      } = YY;
      (0, eY.f)(Xl, null);
      const lY = QY.getView();
      if (null === lY || void 0 === lY || !lY.waypoints.length) return null;
      const {
        job: HY,
        waypoints: vY
      } = lY, qY = "marketDeliver" === HY.kind ? [] : HY.goods;
      return (0, AY.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: vY.map((YY => {
          var QY, lY;
          return (0, AY.jsx)(oH, {
            waypoint: YY,
            left: null !== (QY = null === (lY = qY.find((QY => {
              let [bY] = QY;
              return bY === YY.item
            }))) || void 0 === lY ? void 0 : lY[1]) && void 0 !== QY ? QY : null,
            bind: bY.waypoints.bindMarker(YY.key)
          }, YY.key)
        }))
      })
    }

    function oH(YY) {
      let {
        waypoint: {
          icon: QY,
          item: bY,
          label: lY
        },
        left: HY,
        bind: vY
      } = YY;
      return (0, AY.jsxs)(FH, {
        bind: vY,
        look: fH[QY],
        label: lY,
        children: [null !== bY && (0, AY.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, AY.jsx)(xY.d, {
            itemName: bY,
            amount: 0
          })
        }), null !== HY && (0, AY.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", HY]
        }), null === bY && (0, AY.jsx)(AQ.e, {
          name: ZH[QY]
        })]
      })
    }

    function FH(YY) {
      let {
        bind: QY,
        look: bY,
        label: lY,
        extra: HY,
        children: vY
      } = YY;
      return (0, AY.jsxs)("div", {
        ref: QY,
        className: oY()("GreenvilleMarketWaypoint", {
          House: "house" === bY,
          Shelf: "shelf" === bY
        }),
        children: ["house" === bY && (0, AY.jsx)(xH, {}), (0, AY.jsx)(bQ.c, {
          level: "plain" === bY ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: vY
        }), HY, (0, AY.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== lY && (0, AY.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: lY
          }), (0, AY.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function xH() {
      const YY = (0, HY.useRef)(null);
      return (0, Ib.d)(YY), (0, AY.jsx)("span", {
        ref: YY,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const KH = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class eH {
      constructor(YY) {
        this.market = YY, this.waypoints = new yY.e(KH, "greenvilleGame:marketDistance")
      }
      frame(YY, QY) {
        this.waypoints.setRender(YY);
        const bY = this.market.getView();
        if (bY && this.waypoints.hasMarkers())
          for (const {
              key: lY,
              icon: HY,
              target: vY
            }
            of bY.waypoints) {
            const [YY, qY, BY] = vY;
            if (this.waypoints.update(lY, YY, qY + 1, BY, QY), "marketShelf" === HY && "marketPick" === bY.job.kind) {
              const bY = null !== QY && Math.hypot(YY - QY[0], BY - QY[2]) < 6;
              this.waypoints.toggleClass(lY, "Near", bY)
            }
          }
      }
    }
    const DH = "greenvilleMapView",
      GH = {
        open: !1
      };
    class AH extends KQ {
      constructor(YY, QY, bY) {
        super(GH, YY, QY), this.nav = bY, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(YY) {
        super.set(YY), this.nav.setFullMapOpen(YY.open)
      }
    }
    var LH = bY(66010),
      mH = bY(66019);
    const PH = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function rH(YY, QY) {
      return QY.map(((QY, bY) => {
        const lY = QY.lastIndexOf(" "),
          HY = QY.slice(lY + 1);
        let vY = PH[HY];
        return void 0 === vY && (console.warn(`Greenville street "${QY}" has no suffix abbreviation`), vY = HY), {
          axis: YY,
          line: bY,
          name: QY,
          shortName: QY.slice(0, lY),
          suffix: vY
        }
      }))
    }
    const jH = {
        eastWest: rH("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: rH("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      cH = {
        kind: "outside"
      };

    function hH(YY, QY, bY) {
      return 100 * (YY + 1) + QY + (bY ? 1 : 0)
    }

    function wH(YY, QY, bY, lY) {
      return {
        x0: Al + YY,
        z0: Al + QY,
        x1: Al + YY + bY - 1,
        z1: Al + QY + lY - 1
      }
    }
    let dH = null;

    function gH(YY, QY, bY, lY) {
      if (lY && "outside" !== lY.kind) {
        const {
          box: bY
        } = lY;
        if (!rl(bY, YY, QY) && rl({
            x0: bY.x0 - 2,
            z0: bY.z0 - 2,
            x1: bY.x1 + 2,
            z1: bY.z1 + 2
          }, YY, QY)) return lY
      }
      return function(YY, QY, bY) {
        const {
          eastWest: lY,
          northSouth: HY
        } = jH;
        switch (YY.kind) {
          case "outside":
            return cH;
          case "street": {
            const QY = YY.segment * ml + Ll,
              bY = YY.line * ml;
            return {
              kind: "street",
              box: "eastWest" === YY.axis ? wH(QY, bY, ml - Ll, Ll) : wH(bY, QY, Ll, ml - Ll),
              street: jH[YY.axis][YY.line],
              block: 100 * (YY.segment + 1)
            }
          }
          case "junction": {
            const vY = wH(YY.column * ml, YY.row * ml, Ll, Ll),
              qY = [lY[YY.row], HY[YY.column]],
              BY = "street" === (null === bY || void 0 === bY ? void 0 : bY.kind) ? bY.street : "junction" === (null === bY || void 0 === bY ? void 0 : bY.kind) ? bY.along : null,
              VY = BY && qY.includes(BY) ? BY : Math.abs(Math.sin(QY)) > Math.abs(Math.cos(QY)) ? qY[0] : qY[1];
            return {
              kind: "junction",
              box: vY,
              along: VY,
              cross: VY === qY[0] ? qY[1] : qY[0]
            }
          }
          case "plot": {
            const QY = YY.column * ml + Ll + YY.dx * Ll,
              bY = YY.row * ml + Ll + YY.dz * Ll,
              HY = 0 === YY.dz;
            return {
              kind: "plot",
              box: wH(QY, bY, Ll, Ll),
              plotId: (vY = (Al + QY) / Ll, qY = (Al + bY) / Ll, dH || (dH = new Map(wl().map(((YY, QY) => {
                let {
                  chunk: bY
                } = YY;
                return [`${bY[0]},${bY[2]}`, QY + 1]
              })))), dH.get(`${vY},${qY}`)),
              number: hH(YY.column, 0 === YY.dx ? 30 : 70, HY),
              street: lY[HY ? YY.row : YY.row + 1],
              neighbourhood: YY.neighbourhood
            }
          }
          case "tile": {
            const {
              column: QY,
              row: bY,
              district: HY
            } = YY;
            return {
              kind: "tile",
              box: wH(QY * ml + Ll, bY * ml + Ll, ml - Ll, ml - Ll),
              district: HY,
              number: hH(QY, 50, !0),
              street: lY[bY]
            }
          }
        }
        var vY, qY
      }(function(YY, QY) {
        const bY = YY - Al,
          lY = QY - Al;
        if (bY < 0 || lY < 0 || bY >= Pl || lY >= Pl) return {
          kind: "outside"
        };
        const HY = Math.floor(bY / ml),
          vY = Math.floor(lY / ml),
          qY = bY - HY * ml - Ll,
          BY = lY - vY * ml - Ll;
        if (qY < 0 && BY < 0) return {
          kind: "junction",
          column: HY,
          row: vY
        };
        if (BY < 0) return {
          kind: "street",
          axis: "eastWest",
          line: vY,
          segment: HY
        };
        if (qY < 0) return {
          kind: "street",
          axis: "northSouth",
          line: HY,
          segment: vY
        };
        const VY = jl[vY][HY];
        return "residential" === VY.kind ? {
          kind: "plot",
          column: HY,
          row: vY,
          dx: Math.floor(qY / Ll),
          dz: Math.floor(BY / Ll),
          neighbourhood: VY.name
        } : {
          kind: "tile",
          column: HY,
          row: vY,
          district: VY.district
        }
      }(YY, QY), bY, lY)
    }

    function zH(YY) {
      switch (YY.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${YY.along.name}|${YY.cross.name}`;
        case "plot":
        case "tile":
          return `${YY.kind}|${YY.number}|${YY.street.name}`;
        case "street":
          return `street|${YY.block}|${YY.street.name}`
      }
    }
    const iH = el.f.ZZ,
      uH = {
        origin: Al,
        size: Pl,
        Gl: -2 * iH,
        Al: 4 * iH
      },
      OH = new Set(["quarry", "industry"]);
    const WH = {
        origin: 1562 * iH,
        size: 13 * iH,
        Gl: 0,
        Al: 5 * iH
      },
      tH = bY.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var EH = bY(66027),
      UH = bY(66012),
      NH = bY(42396),
      IH = bY(42393),
      sH = bY(945);
    const nH = el.f.ZZ;
    class MH {
      constructor(YY, QY, bY) {
        this.api = YY, this.map = QY, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(nH, nH), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Sf = !1, this.ids = new Uint16Array(nH * nH), this.tops = new Int32Array(nH * nH), this.edgeIds = new Uint16Array(nH), this.edgeTops = new Int32Array(nH), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = YY => {
          this.cancelIdle = null;
          let QY = !1;
          const bY = performance.now();
          let lY = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const HY of this.order) {
              if (!this.readVersions(HY)) continue;
              const vY = !YY.didTimeout && YY.timeRemaining() < 2;
              if (!lY && (vY || performance.now() - bY > 6)) {
                QY = !0;
                break
              }
              lY = !1, this.versions.set(this.current, HY * this.layers), this.paint(HY % this.columns, Math.floor(HY / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(QY ? 0 : 500)
        };
        const {
          origin: lY,
          size: HY,
          Gl: vY,
          Al: qY
        } = QY.area;
        this.columns = HY / nH, this.lowestLayer = vY / nH, this.layers = (qY - vY) / nH, this.plots = new Set(bY.map((YY => {
          let {
            chunkX: QY,
            chunkZ: bY
          } = YY;
          return bY * this.columns + QY
        }))), this.heights = new Int32Array(HY * HY).fill(NH.c), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = HY, this.canvas.height = HY, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== bY.length ? (this.focusOn(lY + HY / 2, lY + HY / 2), Promise.all([(0, IH.d)(), this.drawBakedMap()]).then((YY => {
          let [QY] = YY;
          this.colours = {
            lookup: QY,
            drawn: QY.getDrawnIds()
          }
        }), (YY => {
          console.error("Greenville map: block colours failed to load", YY)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(YY) {
        this.host = YY, null === YY || void 0 === YY || YY.replaceChildren(this.canvas)
      }
      focusOn(YY, QY) {
        const {
          columns: bY
        } = this, {
          origin: lY
        } = this.map.area, HY = Math.min(bY - 1, Math.max(0, Math.floor((YY - lY) / nH))), vY = Math.min(bY - 1, Math.max(0, Math.floor((QY - lY) / nH)));
        HY === this.focus.column && vY === this.focus.row || (this.focus = {
          column: HY,
          row: vY
        }, this.order = [...this.plots].sort(((YY, QY) => Math.hypot(YY % bY - HY, Math.floor(YY / bY) - vY) - Math.hypot(QY % bY - HY, Math.floor(QY / bY) - vY))))
      }
      forget(YY, QY) {
        const bY = QY * this.columns + YY;
        this.stale[bY] = 1, this.versions.fill(NaN, bY * this.layers, (bY + 1) * this.layers)
      }
      dispose() {
        var YY, QY;
        null !== this.timer && clearTimeout(this.timer), null === (YY = this.cancelIdle) || void 0 === YY || YY.call(this), this.host = null, this.Sf = !0, null === (QY = this.baked) || void 0 === QY || QY.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const YY = await fetch(this.map.imageUrl);
          if (!YY.ok) throw new Error(`HTTP ${YY.status}`);
          const QY = await createImageBitmap(await YY.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Sf) return void QY.close();
          this.baked = QY, this.context.drawImage(QY, 0, 0)
        } catch (YY) {
          console.error("Greenville map: the baked map failed to load", YY)
        }
      }
      schedule(YY) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, sH.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), YY)
      }
      readVersions(YY) {
        const {
          origin: QY
        } = this.map.area, bY = QY / nH + YY % this.columns, lY = QY / nH + Math.floor(YY / this.columns);
        let HY = !1;
        for (let qY = 0; qY < this.layers; qY++) {
          var vY;
          const QY = null !== (vY = this.api.getChunkVersion(bY, this.lowestLayer + qY, lY)) && void 0 !== vY ? vY : 0;
          this.current[qY] = QY, HY ||= QY !== this.versions[YY * this.layers + qY]
        }
        return HY
      }
      repaintIfPainted(YY, QY) {
        const bY = QY * this.columns + YY;
        YY < this.columns && QY < this.columns && 1 === this.painted[bY] && this.versions.fill(NaN, bY * this.layers, (bY + 1) * this.layers)
      }
      storeHeights(YY, QY) {
        const {
          size: bY
        } = this.map.area;
        let lY = !1,
          HY = !1;
        for (let vY = 0; vY < this.ids.length; vY++) {
          const qY = vY % nH,
            BY = Math.floor(vY / nH),
            VY = (QY * nH + BY) * bY + YY * nH + qY,
            yY = 0 === this.ids[vY] ? NH.c : this.tops[vY];
          this.heights[VY] !== yY && (lY ||= qY === nH - 1, HY ||= BY === nH - 1, this.heights[VY] = yY)
        }
        lY && this.repaintIfPainted(YY + 1, QY), HY && this.repaintIfPainted(YY, QY + 1)
      }
      readEdgeHeights(YY, QY, bY, lY, HY) {
        const {
          origin: vY,
          size: qY,
          Gl: BY,
          Al: VY
        } = this.map.area;
        this.api.readColumnTops(YY, QY, bY, lY, BY, VY, HY, this.edgeIds, this.edgeTops);
        const yY = bY - YY;
        for (let pY = 0; pY < nH; pY++) {
          const bY = (QY - vY + Math.floor(pY / yY)) * qY + YY - vY + pY % yY;
          this.heights[bY] = 0 === this.edgeIds[pY] ? NH.c : this.edgeTops[pY]
        }
      }
      paint(YY, QY, bY, lY) {
        const {
          origin: HY,
          size: vY,
          Gl: qY,
          Al: BY
        } = this.map.area, VY = QY * this.columns + YY, yY = 1 === this.stale[VY];
        this.stale[VY] = 0;
        const pY = HY + YY * nH,
          ZY = HY + QY * nH,
          fY = vY - (YY + 1) * nH,
          {
            ids: CY,
            tops: oY,
            heights: FY
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(yY && (this.context.clearRect(fY, QY * nH, nH, nH), this.baked && this.context.drawImage(this.baked, fY, QY * nH, nH, nH, fY, QY * nH, nH, nH), CY.fill(0), this.storeHeights(YY, QY)));
        this.painted[VY] = 1, this.api.readColumnTops(pY, ZY, pY + nH, ZY + nH, qY, BY, lY, CY, oY), this.storeHeights(YY, QY), this.plots.has(VY - 1) || this.readEdgeHeights(pY - 1, ZY, pY, ZY + nH, lY), this.plots.has(VY - this.columns) || this.readEdgeHeights(pY, ZY - 1, pY + nH, ZY, lY);
        const xY = this.image.data;
        for (let KY = 0; KY < nH; KY++)
          for (let lY = 0; lY < nH; lY++) {
            const HY = 4 * (KY * nH + nH - 1 - lY),
              qY = CY[KY * nH + lY];
            if (0 === qY) {
              xY[HY + 3] = 0;
              continue
            }
            const BY = YY * nH + lY,
              VY = QY * nH + KY;
            bY.drawPixel(xY, HY, qY, oY[KY * nH + lY], FY[(VY - 1) * vY + BY], FY[VY * vY + BY - 1])
          }
        this.context.putImageData(this.image, fY, QY * nH)
      }
    }
    const aH = 5 * Math.PI / 180,
      XH = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class TH {
      constructor(YY) {
        this.onTerrainHost = YY, this.terrainHost = null, this.rZ = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...XH
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = YY => {
          this.terrainHost = YY, this.onTerrainHost()
        }, this.mountWorld = YY => {
          var QY;
          this.rZ = YY, this.written = {
            ...XH
          }, null === (QY = this.worldResize) || void 0 === QY || QY.disconnect(), this.worldResize = null, YY && (this.worldResize = new ResizeObserver((YY => {
            let [QY] = YY;
            this.worldPx = {
              width: QY.contentRect.width,
              height: QY.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(YY))
        }, this.mountArrow = YY => {
          var QY;
          this.arrowTrack = YY, this.arrow = null !== (QY = null === YY || void 0 === YY ? void 0 : YY.querySelector(".GreenvilleNavArrow")) && void 0 !== QY ? QY : null, this.written = {
            ...XH
          }
        }, this.mountGoal = YY => {
          this.goalTrack = YY, YY && (YY.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(YY) {
        this.goal = YY, this.goalTrack && (this.goalTrack.hidden = null === YY), this.written.left = NaN
      }
      write(YY, QY, bY, lY, HY, vY, qY) {
        const {
          rZ: BY,
          arrowTrack: VY,
          arrow: yY,
          written: pY
        } = this;
        if (!BY || !VY || !yY) return;
        const ZY = Math.abs(Math.atan2(Math.sin(bY - pY.heading), Math.cos(bY - pY.heading))),
          fY = vY !== pY.scale,
          {
            width: CY,
            height: oY
          } = this.worldPx,
          FY = fY || !(Math.hypot((lY - pY.left) * CY, (HY - pY.top) * oY) < 1),
          xY = fY || !(Math.hypot(YY - pY.u, QY - pY.v) * Math.min(CY, oY) * vY < 1);
        FY && (this.written.left = lY, this.written.top = HY, BY.style.transform = `translate(${100*lY}%, ${100*HY}%) scale(${vY})`, this.writeGoal(lY, HY, vY)), xY && (this.written.u = YY, this.written.v = QY, VY.style.transform = `translate(${100*YY}%, ${100*QY}%)`), (fY || ZY >= aH) && (yY.style.transform = `translate(-50%, -50%) scale(${1/vY}) rotate(${180+180*bY/Math.PI}deg)`, this.written.heading = bY), fY && (BY.style.setProperty("--greenville-map-unzoom", String(1 / vY)), BY.style.setProperty("--greenville-map-fade", String(qY)), this.written.scale = vY)
      }
      writeGoal(YY, QY, bY) {
        const {
          goal: lY,
          goalTrack: HY
        } = this;
        if (!lY || !HY) return;
        const vY = YY + lY[0] * bY - .5,
          qY = QY + lY[1] * bY - .5,
          BY = Math.min(1, .4 / Math.max(Math.abs(vY), Math.abs(qY)));
        HY.style.transform = `translate(${100*(.5+vY*BY)}%, ${100*(.5+qY*BY)}%)`
      }
    }
    const RH = "greenvilleNavAddress",
      SH = "greenvilleNavPlots",
      JH = "greenvilleNavMarkers",
      kH = {
        kind: "outside"
      };
    class Yv {
      constructor(YY, QY, bY, lY) {
        this.map = YY, this.publishAddress = QY, this.publishPlots = bY, this.publishMarkers = lY, this.address = kH, this.addressKey = zH(kH), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = UH.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new TH(this.placeTerrain), this.fullMap = new TH(this.placeTerrain);
        const {
          origin: HY,
          size: vY
        } = YY.area;
        this.logLocalScale = Math.log(vY / 80), this.plots = {
          plots: (YY.city ? wl() : []).map(((YY, QY) => {
            let {
              chunk: bY,
              facing: lY
            } = YY;
            return {
              plotId: QY + 1,
              chunkX: bY[0] - HY / el.f.ZZ,
              chunkZ: bY[2] - HY / el.f.ZZ,
              facing: lY,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(YY) {
        this.terrain = new MH(YY, this.map, this.plots.plots)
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
      setGoal(YY) {
        const {
          origin: QY,
          size: bY
        } = this.map.area;
        this.minimap.setGoal(YY && [(QY + bY - YY.x) / bY, (YY.z - QY) / bY])
      }
      eZ(YY) {
        const QY = [...this.plots.plots];
        for (const [vY, qY, BY] of "plotsAll" === YY[0] ? YY[1] : [YY[1]]) {
          const YY = QY[vY - 1];
          var bY;
          if (YY.state === qY && YY.mine === BY || (QY[vY - 1] = {
              ...YY,
              state: qY,
              mine: BY
            }), YY.state !== qY) null === (bY = this.terrain) || void 0 === bY || bY.forget(YY.chunkX, YY.chunkZ)
        }
        this.plots = {
          plots: QY,
          animate: "plotsOne" === YY[0]
        };
        const lY = QY.find((YY => YY.mine)),
          HY = this.map.area.origin / el.f.ZZ;
        this.homeGate = lY ? function(YY, QY, bY) {
          const lY = YY[0] * Gl,
            HY = YY[2] * Gl,
            vY = Gl / 2 + .5;
          return "north" === QY ? [lY + vY, HY - bY] : [lY + Gl - vY, HY + Gl + bY]
        }([lY.chunkX + HY, 0, lY.chunkZ + HY], lY.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(YY) {
        this.markers = YY.map((YY => {
          const [QY, bY] = [this.toMapUnits(YY[2]), this.toMapUnits(YY[3])];
          return "mapPlace" === YY[0] ? {
            kind: "place",
            place: YY[1],
            x: QY,
            z: bY
          } : {
            kind: "npc",
            face: null === YY[1] ? "npc" : `npc_${YY[1]}`,
            x: QY,
            z: bY
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(YY) {
        YY !== this.fullMapOpen && (this.fullMapOpen = YY, this.fullMapZoom = UH.g, this.placeTerrain())
      }
      setFullMapZoom(YY) {
        this.fullMapZoom = YY
      }
      frame(YY, QY, bY) {
        if (!QY) return;
        const lY = Math.floor(QY[0]),
          HY = Math.floor(QY[1]),
          vY = Math.floor(QY[2]),
          {
            origin: qY,
            size: BY
          } = this.map.area;
        if (lY !== this.block.x || HY !== this.block.y || vY !== this.block.z) {
          lY === this.block.x && vY === this.block.z || (this.terrain.focusOn(lY, vY), this.address = gH(lY, vY, YY.cameraHeading, this.address)), this.block = {
            x: lY,
            y: HY,
            z: vY
          };
          const QY = this.map.city && (VY = this.address, yY = HY, pY = this.inSewers, !(yY >= (pY ? -1 : -3)) && ("street" === VY.kind || "junction" === VY.kind || "tile" === VY.kind && !OH.has(VY.district))),
            bY = zH(this.address);
          bY === this.addressKey && QY === this.inSewers || (this.addressKey = bY, this.inSewers = QY, this.publishAddress(this.address))
        }
        var VY, yY, pY;
        const ZY = performance.now(),
          fY = function(YY, QY, bY, lY) {
            return !YY || lY || "tile" === QY.kind && "quarry" === QY.district ? 1 : bY || "plot" !== QY.kind && "tile" !== QY.kind ? 0 : 1
          }(this.map.city, this.address, bY, this.inSewers);
        if (this.zoom !== fY) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const YY = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(ZY - this.lastFrameMs) / 150);
          this.zoom += (fY - this.zoom) * (Number.isNaN(YY) ? 1 : YY), Math.abs(fY - this.zoom) < .002 && (this.zoom = fY)
        }
        this.lastFrameMs = ZY;
        const CY = (qY + BY - QY[0]) / BY,
          oY = (QY[2] - qY) / BY,
          FY = YY.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: YY,
            x: QY,
            y: bY
          } = this.fullMapZoom;
          this.fullMap.write(CY, oY, FY, QY, bY, YY, 0)
        } else if (this.isMapShown()) {
          const YY = Math.exp(this.zoom * this.logLocalScale),
            QY = CY + (.5 - CY) * this.zoom - CY * YY,
            bY = oY + (.5 - oY) * this.zoom - oY * YY;
          this.minimap.write(CY, oY, FY, QY, bY, YY, this.zoom)
        }
      }
      toMapUnits(YY) {
        return (YY - this.map.area.origin) / el.f.ZZ
      }
    }
    const Qv = Pl / el.f.ZZ,
      bv = `matrix(-1 0 0 1 ${Qv} 0)`,
      lv = .08,
      Hv = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      vv = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      qv = {
        quarry: dl.mining,
        industry: dl.demolition,
        market: dl.market,
        lumberMill: dl.woodcutting,
        farm: dl.farming,
        dealership: "Light Blue Car"
      },
      Bv = {
        drillBay: dl.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: dl.demolition,
        farmField: dl.farming,
        woods: dl.woodcutting
      },
      Vv = jl.flatMap(((YY, QY) => YY.map(((YY, bY) => ({
        tile: YY,
        x: 1 + 3 * bY,
        z: 1 + 3 * QY
      }))))),
      yv = Vv.flatMap((YY => {
        let {
          tile: QY,
          x: bY,
          z: lY
        } = YY;
        return "residential" === QY.kind ? [] : [{
          tile: QY,
          x: bY,
          z: lY
        }]
      })),
      pv = Vv.flatMap((YY => {
        let {
          tile: QY,
          x: bY,
          z: lY
        } = YY;
        return "residential" === QY.kind ? [{
          name: QY.name,
          x: bY,
          z: lY
        }] : []
      })),
      Zv = [...jH.eastWest, ...jH.northSouth],
      fv = {
        "--greenville-sewers-fog": 32 / (2 * Pl) * 100 + "%"
      },
      Cv = {
        "--greenville-map-tile": 2 / Qv * 100 + "cqw"
      };

    function ov(YY, QY) {
      return {
        left: (Qv - YY) / Qv * 100 + "%",
        top: QY / Qv * 100 + "%"
      }
    }

    function Fv(YY) {
      let {
        axis: QY,
        line: bY
      } = YY;
      const lY = .3,
        HY = 3 * bY + lY,
        vY = Qv - .6;
      return "eastWest" === QY ? {
        x: lY,
        y: HY,
        width: vY,
        height: .4
      } : {
        x: HY,
        y: lY,
        width: .4,
        height: vY
      }
    }

    function xv(YY) {
      let {
        controller: QY,
        full: bY = !1
      } = YY;
      const lY = bY ? QY.fullMap : QY.minimap;
      (0, eY.f)(SH, null), (0, eY.f)(RH, null);
      const HY = QY.isInSewers(),
        {
          plots: vY,
          animate: qY
        } = QY.getPlots(),
        {
          city: BY
        } = QY.map;
      return (0, AY.jsxs)("div", {
        className: oY()("GreenvilleNavMap", {
          Full: bY,
          Sewers: HY
        }),
        style: bY ? Cv : void 0,
        children: [(0, AY.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: lY.mountWorld,
          children: (0, AY.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [BY && (0, AY.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Qv} ${Qv}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, AY.jsxs)("g", {
                transform: bv,
                children: [(0, AY.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Qv,
                  height: Qv
                }), Zv.map((YY => (0, AY.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Fv(YY)
                }, YY.name))), yv.map((YY => {
                  let {
                    tile: QY,
                    x: bY,
                    z: lY
                  } = YY;
                  return (0, AY.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": QY.district,
                    x: bY,
                    y: lY,
                    width: 2,
                    height: 2
                  }, QY.district)
                })), vY.map((YY => (0, AY.jsx)(Dv, {
                  plot: YY,
                  animate: qY
                }, YY.plotId)))]
              })
            }), (0, AY.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: lY.mountTerrain
            }), BY && (0, AY.jsxs)(AY.Fragment, {
              children: [(0, AY.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Qv} ${Qv}`,
                preserveAspectRatio: "none",
                children: (0, AY.jsx)("g", {
                  transform: bv,
                  children: vY.map((YY => (0, AY.jsx)("rect", {
                    className: oY()("GreenvilleNavLot", {
                      Vacant: "vacant" === YY.state,
                      Loading: "loading" === YY.state,
                      Mine: YY.mine
                    }),
                    x: YY.chunkX + lv,
                    y: YY.chunkZ + lv,
                    width: .84,
                    height: .84
                  }, YY.plotId)))
                })
              }), HY && (0, AY.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: tH,
                alt: "",
                draggable: !1
              }), yv.map((YY => {
                let {
                  tile: QY,
                  x: bY,
                  z: lY
                } = YY;
                const HY = qv[QY.district];
                return HY && (0, AY.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: ov(bY + 1, lY + 1),
                  children: (0, AY.jsx)(xY.d, {
                    itemName: HY,
                    amount: 0
                  })
                }, QY.district)
              })), bY && (0, AY.jsx)(Kv, {}), (0, AY.jsx)(ev, {
                controller: QY
              })]
            }), (0, AY.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: lY.mountArrow,
              children: [HY && (0, AY.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: fv
              }), (0, AY.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, AY.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, AY.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), vY.map((YY => YY.mine && (0, AY.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: ov(YY.chunkX + .5, YY.chunkZ + ("north" === YY.facing ? 0 : 1)),
              children: (0, AY.jsx)(AQ.e, {
                name: "house"
              })
            }, YY.plotId)))]
          })
        }), !bY && (0, AY.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: QY.minimap.mountGoal,
          children: (0, AY.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, AY.jsx)(AQ.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Kv() {
      return (0, AY.jsxs)(AY.Fragment, {
        children: [yv.map((YY => {
          let {
            tile: QY,
            x: bY,
            z: lY
          } = YY;
          return (0, AY.jsx)("span", {
            className: oY()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: QY.district in qv
            }),
            style: ov(bY + 1, lY + 1),
            children: cl[QY.district]
          }, QY.district)
        })), pv.map((YY => {
          let {
            name: QY,
            x: bY,
            z: lY
          } = YY;
          return (0, AY.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: ov(bY + 1, lY + 1),
            children: QY
          }, QY)
        }))]
      })
    }

    function ev(YY) {
      let {
        controller: QY
      } = YY;
      return (0, eY.f)(JH, null), (0, AY.jsx)(AY.Fragment, {
        children: QY.getMarkers().map(((YY, QY) => (0, AY.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: ov(YY.x, YY.z),
          children: ["npc" === YY.kind && (0, AY.jsx)(EH.b, {
            icon: YY.face
          }), "place" === YY.kind && (0, AY.jsx)(xY.d, {
            itemName: Bv[YY.place],
            amount: 0
          })]
        }, QY)))
      })
    }
    const Dv = (0, HY.memo)((function(YY) {
      let {
        plot: QY,
        animate: bY
      } = YY;
      const lY = (0, HY.useRef)(null),
        vY = (0, HY.useRef)(QY.state),
        qY = (0, HY.useRef)(null);
      return (0, HY.useLayoutEffect)((() => {
        var YY;
        const HY = vY.current;
        vY.current = QY.state, HY !== QY.state && (null === (YY = qY.current) || void 0 === YY || YY.cancel(), bY && !(0, pY.e)() && ("built" === QY.state ? qY.current = lY.current.animate(Hv, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === QY.state && (qY.current = lY.current.animate(vv, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [QY.state]), (0, HY.useEffect)((() => () => {
        var YY;
        null === (YY = qY.current) || void 0 === YY || YY.cancel()
      }), []), (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: QY.chunkX + lv,
          y: QY.chunkZ + lv,
          width: .84,
          height: .84
        }), (0, AY.jsx)("rect", {
          ref: lY,
          className: oY()("GreenvilleNavPlotRoof", {
            Loading: "loading" === QY.state,
            Built: "built" === QY.state,
            Mine: QY.mine
          }),
          x: QY.chunkX + lv,
          y: QY.chunkZ + lv,
          width: .84,
          height: .84
        })]
      })
    }));

    function Gv(YY) {
      let {
        controller: QY,
        nav: bY
      } = YY;
      const lY = (0, eY.f)(DH, QY.getView()),
        {
          t: vY
        } = (0, zY.B)(),
        qY = (0, HY.useRef)(null);
      return (0, AY.jsx)(wQ, {
        open: lY.open,
        onDismiss: QY.dismiss,
        title: vY("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, AY.jsxs)("div", {
          ref: qY,
          className: "GreenvilleMapFrame",
          children: [(0, AY.jsx)(xv, {
            controller: bY,
            full: !0
          }), (0, AY.jsx)(Av, {
            frame: qY,
            nav: bY
          })]
        })
      })
    }

    function Av(YY) {
      let {
        frame: QY,
        nav: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)(), vY = (0, mH.c)(QY, !0, "", 1);
      return (0, HY.useEffect)((() => {
        bY.setFullMapZoom(vY.view)
      }), [bY, vY.view]), (0, AY.jsx)(LH.e, {
        zoom: vY,
        zoomInLabel: lY("greenvilleGame:mapZoomIn"),
        zoomOutLabel: lY("greenvilleGame:mapZoomOut")
      })
    }
    var Lv = bY(1929);

    function mv(YY) {
      let {
        controller: QY,
        onOpen: bY
      } = YY;
      const [lY, vY] = (0, HY.useState)((() => QY.isMapShown()));
      (0, eY.e)(RH, (() => {
        vY(QY.isMapShown())
      }));
      const qY = (0, KY.b)(),
        {
          isTouchScreen: BY
        } = (0, dY.o)(["isTouchScreen"]),
        {
          t: VY
        } = (0, zY.B)(),
        [yY, pY] = (0, HY.useState)(null);
      return function(YY) {
        (0, HY.useLayoutEffect)((() => {
          if (!YY) return;
          const QY = YY.closest(".GreenvilleHudColumnStack"),
            bY = new ResizeObserver((() => {
              YY.offsetWidth > 0 && QY.style.setProperty("--greenville-map-width", `${YY.offsetWidth}px`)
            }));
          return bY.observe(YY), () => {
            bY.disconnect()
          }
        }), [YY])
      }(yY), (0, AY.jsx)("div", {
        className: oY()("GreenvilleNavRoom", {
          Hidden: qY || !lY
        }),
        children: (0, AY.jsxs)(bQ.c, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: pY,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": VY("greenvilleGame:map"),
          ...(0, Lv.i)(bY, "pointerup"),
          onMouseDown: YY => {
            YY.preventDefault()
          },
          children: [(0, AY.jsx)(xv, {
            controller: QY
          }), (0, AY.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [BY && (0, AY.jsx)(AQ.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !BY && (0, AY.jsx)(gY.b, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const Pv = bY.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      rv = bY.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      jv = {
        area: uH,
        imageUrl: Pv,
        city: !0
      },
      cv = {
        area: WH,
        imageUrl: rv,
        city: !1
      };

    function hv(YY) {
      return YY >= 75 ? "face-smile" : YY >= 50 ? "face-diagonal-mouth" : YY >= 25 ? "face-worried" : "face-dizzy"
    }

    function wv(YY) {
      const QY = Math.round(YY);
      return `${QY>0?"+":""}${QY}%`
    }

    function dv(YY) {
      let {
        controller: QY
      } = YY;
      (0, eY.f)(pl, null);
      const bY = QY.getMood();
      return bY ? (0, AY.jsx)(FY.g, {
        placement: "statBars",
        children: (0, AY.jsx)(gv, {
          mood: bY
        })
      }) : null
    }

    function gv(YY) {
      let {
        mood: QY
      } = YY;
      const {
        t: bY
      } = (0, zY.B)(), lY = function(YY) {
        const [, QY] = (0, HY.useState)(0);
        return (0, HY.useEffect)((() => {
          const bY = YY - performance.now();
          if (bY <= 0) return;
          const lY = window.setTimeout((() => {
            QY((YY => YY + 1))
          }), bY);
          return () => {
            window.clearTimeout(lY)
          }
        }), [YY]), YY > performance.now()
      }(QY.restedEndsAt), {
        energy: vY,
        breakEvenEnergy: qY,
        luckPercent: BY
      } = QY, VY = null !== BY && void 0 !== BY ? BY : QY.earningsPercent;
      return (0, AY.jsxs)("div", {
        className: oY()("GreenvilleMoodChip", {
          Exhausted: vY < 25,
          Rested: lY,
          Tired: !lY && vY < qY && vY >= 25,
          Drained: !lY && vY < 25
        }),
        role: "img",
        "aria-label": bY("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(vY)
        }),
        children: [(0, AY.jsx)(AQ.e, {
          name: hv(vY),
          className: "GreenvilleMoodChipFace"
        }), lY && (0, AY.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: bY("greenvilleGame:moodRestedGlyph")
        }), (0, AY.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${qY}%`
          },
          children: [(0, AY.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, AY.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,vY))/100})`
              }
            })
          }), (0, AY.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === BY && (0, AY.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, AY.jsx)(xY.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, AY.jsxs)("span", {
          className: oY()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(VY) > 0,
            Negative: Math.round(VY) < 0
          }),
          children: [null !== BY && (0, AY.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: bY("greenvilleGame:luck")
          }), wv(VY)]
        }), QY.adBoosted && (0, AY.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, AY.jsx)(AQ.e, {
            name: "bolt"
          })
        })]
      })
    }

    function zv(YY) {
      let {
        controller: QY
      } = YY;
      (0, eY.f)(yl, null);
      const bY = QY.getPlace();
      return "hudHome" !== (null === bY || void 0 === bY ? void 0 : bY.kind) || null === bY.runStartedAt ? null : (0, AY.jsx)(FY.g, {
        placement: "topCentre",
        children: (0, AY.jsx)(iv, {
          startedAt: bY.runStartedAt
        })
      })
    }

    function iv(YY) {
      let {
        startedAt: QY
      } = YY;
      const bY = Math.max(0, Math.floor(-(0, Jl.e)(QY)));
      return (0, AY.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, AY.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(bY / 60), ":", String(bY % 60).padStart(2, "0")]
        })
      })
    }
    const uv = "greenvilleSmugglerView",
      Ov = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class Wv extends KQ {
      constructor(YY, QY, bY, lY) {
        super(Ov, YY, QY), this.onBought = lY, this.purchases = void 0, this.day = 0, this.select = YY => {
          this.set({
            ...this.getView(),
            selected: YY
          })
        }, this.buy = YY => {
          const QY = this.getView();
          QY.open && this.purchases.isEmpty() && !QY.soldOutSlots.includes(YY) && this.purchases.push([this.day, YY])
        }, this.purchases = new FQ(((YY, QY) => {
          let [lY, HY] = YY;
          bY(lY, HY, QY)
        }), (() => {}))
      }
      eZ(YY) {
        if ("close" === YY[0]) return void this.close();
        const [QY, bY, lY, HY, vY, qY] = YY;
        null !== qY && this.purchases.takeAnswer(qY[0]);
        const BY = this.getView();
        if ("update" === QY && !BY.open) return;
        this.day = bY;
        const VY = lY.findIndex(((YY, QY) => !vY.includes(QY)));
        let yY = "update" === QY ? BY : Ov;
        if (null !== qY) {
          const [, YY, QY] = qY;
          yY = {
            statusKey: null === YY ? QY : "greenvilleGame:smugglerBought",
            boughtSlot: YY
          }
        }
        const pY = {
          open: !0,
          deals: lY,
          soldOutSlots: vY,
          selected: BY.open ? BY.selected : Math.max(0, VY),
          rotatesAtMs: Date.now() + HY,
          statusKey: yY.statusKey,
          boughtSlot: yY.boughtSlot
        };
        "open" === QY ? this.show(pY) : this.set(pY), null !== qY && null !== qY[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var tv = bY(66059);
    const Ev = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Uv(YY) {
      let {
        deal: QY
      } = YY;
      const {
        t: bY
      } = (0, zY.B)(), [lY, HY] = QY;
      return (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsx)(cQ, {
          item: lY
        }), HY > 1 && ` ${bY("greenvilleGame:smugglerAmount",{amount:HY})}`]
      })
    }

    function Nv(YY, QY) {
      return YY.boughtSlot === QY ? "bought" : YY.soldOutSlots.includes(QY) ? "soldOut" : "forSale"
    }

    function Iv(YY) {
      let [, , QY, bY] = YY;
      return QY < bY
    }

    function sv(YY) {
      let {
        state: QY,
        deal: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)();
      return (0, AY.jsxs)(AY.Fragment, {
        children: ["bought" === QY && (0, AY.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: lY("greenvilleGame:smugglerJustBought")
        }), "soldOut" === QY && (0, AY.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: lY("greenvilleGame:smugglerSoldOut")
        }), "forSale" === QY && Iv(bY) && (0, AY.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, AY.jsx)(AQ.e, {
            name: "cloud-fog"
          }), lY("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const nv = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Mv(YY) {
      let {
        view: QY,
        gold: bY,
        controller: lY
      } = YY;
      const {
        t: HY
      } = (0, zY.B)(), vY = QY.selected, qY = QY.deals[vY], [BY, , VY, yY] = qY, pY = Nv(QY, vY), ZY = VY > bY;
      return (0, AY.jsxs)(iQ, {
        icon: (0, AY.jsx)(hQ, {
          item: BY
        }),
        name: (0, AY.jsx)(Uv, {
          deal: qY
        }),
        badges: (0, AY.jsx)(sv, {
          state: pY,
          deal: qY
        }),
        children: [(0, AY.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, AY.jsxs)("div", {
            children: [(0, AY.jsx)("dt", {
              children: HY("greenvilleGame:smugglerPrice")
            }), (0, AY.jsx)("dd", {
              children: (0, AY.jsx)(bb, {
                amount: VY,
                fullAmount: "forSale" === pY ? yY : VY,
                held: "forSale" === pY ? bY : void 0
              })
            })]
          })
        }), (0, AY.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === pY && ZY && (0, AY.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: HY("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, AY.jsx)(LQ.n, {
            disabled: "forSale" !== pY || ZY,
            onClick: () => {
              lY.buy(vY)
            },
            children: HY(nv[pY])
          })]
        })]
      })
    }

    function av(YY) {
      var QY;
      let {
        controller: bY
      } = YY;
      const lY = (0, eY.f)(uv, bY.getView()),
        HY = qQ(),
        {
          t: vY
        } = (0, zY.B)(),
        qY = (0, tv.c)(Ev, lY.rotatesAtMs, lY.open);
      return 0 === lY.deals.length ? null : (0, AY.jsxs)(wQ, {
        open: lY.open,
        onDismiss: bY.dismiss,
        title: vY("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, AY.jsx)(Hb, {
          children: (0, AY.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: qY
          })
        }),
        status: {
          speaker: vY("greenvilleGame:smugglerName"),
          line: vY(null !== (QY = lY.statusKey) && void 0 !== QY ? QY : "greenvilleGame:smugglerIntro")
        },
        children: [(0, AY.jsx)(gQ, {
          roomy: !0,
          children: lY.deals.map(((YY, QY) => {
            const [vY, , qY] = YY, BY = Nv(lY, QY);
            return (0, AY.jsxs)(zQ, {
              icon: (0, AY.jsx)(hQ, {
                item: vY
              }),
              name: (0, AY.jsx)(Uv, {
                deal: YY
              }),
              selected: QY === lY.selected,
              locked: "soldOut" === BY,
              className: oY()("GreenvilleSmugglerPocket", {
                Bought: "bought" === BY
              }),
              onSelect: () => {
                bY.select(QY)
              },
              children: [(0, AY.jsx)(sv, {
                state: BY,
                deal: YY
              }), (0, AY.jsx)(bb, {
                amount: qY,
                held: "forSale" === BY ? HY : void 0,
                inTile: !0
              })]
            }, QY)
          }))
        }), (0, AY.jsx)(Mv, {
          view: lY,
          gold: HY,
          controller: bY
        })]
      })
    }
    var Xv = bY(38720);
    const Tv = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      Rv = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Sv(YY) {
      return YY ? `${YY.number}|${YY.street.name}` : ""
    }

    function Jv(YY) {
      let {
        address: QY,
        large: bY,
        rootRef: lY
      } = YY;
      const vY = function(YY) {
          switch (YY.kind) {
            case "junction":
              return [{
                street: YY.along,
                number: null
              }, {
                street: YY.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: YY.street,
                number: YY.number
              }, null];
            case "street":
              return [{
                street: YY.street,
                number: YY.block
              }, null]
          }
        }(QY),
        qY = bY && "plot" === QY.kind ? QY.neighbourhood : null,
        BY = (0, HY.useRef)(null),
        VY = (0, HY.useRef)(null),
        yY = (0, HY.useRef)(vY),
        ZY = (0, HY.useRef)({
          large: bY,
          top: 0,
          height: 0
        }),
        fY = (0, HY.useRef)([]),
        CY = (0, HY.useRef)(null);
      (0, HY.useLayoutEffect)((() => {
        const YY = yY.current;
        if (yY.current = vY, (0, pY.e)()) return;
        const QY = [];
        if (Sv(YY[0]) !== Sv(vY[0]) && QY.push(BY.current.animate(Tv, {
            duration: 180,
            easing: "ease-out"
          })), vY[1] && !YY[1] && QY.push(VY.current.animate(Rv, {
            duration: 220,
            easing: "ease-out"
          })), QY.length > 0) {
          for (const YY of fY.current) YY.cancel();
          fY.current = QY
        }
      }), [Sv(vY[0]), Sv(vY[1])]), (0, HY.useLayoutEffect)((() => {
        var YY;
        const QY = lY.current,
          HY = ZY.current;
        ZY.current = {
          large: bY,
          top: QY.offsetTop,
          height: QY.offsetHeight
        }, HY.large === bY || 0 === HY.height || 0 === QY.offsetHeight || (0, pY.e)() || (null === (YY = CY.current) || void 0 === YY || YY.cancel(), CY.current = QY.animate([{
          transform: `translateY(${HY.top-QY.offsetTop}px) scale(${HY.height/QY.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [bY, qY, Sv(vY[0]), Sv(vY[1])]), (0, HY.useEffect)((() => {
        const YY = lY.current,
          QY = new ResizeObserver((() => {
            ZY.current = {
              ...ZY.current,
              top: YY.offsetTop,
              height: YY.offsetHeight
            }
          }));
        return QY.observe(YY.parentElement), () => {
          var YY;
          QY.disconnect();
          for (const QY of fY.current) QY.cancel();
          null === (YY = CY.current) || void 0 === YY || YY.cancel()
        }
      }), [lY]);
      const [FY, xY] = vY;
      return (0, AY.jsxs)("div", {
        ref: lY,
        className: oY()("GreenvilleNavSign", {
          Large: bY
        }),
        children: [(0, AY.jsxs)(bQ.c, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== qY && (0, AY.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: qY
          }), (0, AY.jsx)(kv, {
            blade: FY,
            textRef: BY
          })]
        }), xY && (0, AY.jsx)(bQ.c, {
          level: 3,
          ref: VY,
          className: "GreenvilleNavBlade",
          children: (0, AY.jsx)(kv, {
            blade: xY
          })
        })]
      })
    }

    function kv(YY) {
      let {
        blade: QY,
        textRef: bY
      } = YY;
      return (0, AY.jsxs)("span", {
        ref: bY,
        className: "GreenvilleNavBladeText",
        children: [null !== QY.number && (0, AY.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: QY.number
        }), (0, AY.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [QY.street.shortName, " ", (0, AY.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: QY.street.suffix
          })]
        })]
      })
    }
    const Yq = "4rem",
      Qq = `translateY(${Yq}) scale(1.4)`,
      bq = [{
        transform: Qq,
        opacity: 0
      }, {
        transform: Qq,
        opacity: 1,
        offset: .12
      }, {
        transform: Qq,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      lq = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Hq(YY) {
      var QY;
      let {
        controller: bY,
        nav: lY
      } = YY;
      (0, eY.f)(yl, null), (0, eY.f)(RH, null);
      const {
        t: vY
      } = (0, zY.B)(), qY = (0, KY.b)(), BY = (0, HY.useRef)(null), VY = (0, HY.useRef)(null), yY = (0, HY.useRef)(null), ZY = (0, HY.useRef)(null), fY = (0, HY.useRef)(null), CY = (0, HY.useRef)(null), oY = (0, Qb.k)("hiddenPlayerNames"), [xY, DY] = (0, HY.useState)(null), {
        top: GY,
        bottom: LY,
        belowToasts: mY
      } = (0, Xv.N)(xY, xY, !1, !0), PY = bY.getPlace(), rY = lY.getAddress(), jY = lY.isInSewers(), cY = PY && function(YY, QY, bY, lY, HY) {
        if (lY) return {
          key: "sewers",
          name: YY("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (QY.kind) {
          case "hudTown":
            return "city" !== QY.place ? {
              key: QY.place,
              name: YY(`greenvilleGame:${QY.place}`),
              eyebrow: null
            } : "tile" === bY.kind ? {
              key: `place|${cl[bY.district]}`,
              name: cl[bY.district],
              eyebrow: null
            } : "outside" === bY.kind ? {
              key: "city|outside",
              name: YY("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const bY = zl(YY, QY.place);
            return {
              key: `place|${bY}`,
              name: bY,
              eyebrow: null
            }
          }
          case "hudHome": {
            const bY = QY.isOwner ? YY("greenvilleGame:placeYourHouse") : YY("greenvilleGame:homePlayersHouse", {
                player: (0, Kl.g)(QY.ownerName, HY)
              }),
              lY = `home|${QY.ownerName}|${QY.houseName}`;
            return null === QY.houseName ? {
              key: lY,
              name: bY,
              eyebrow: null
            } : {
              key: lY,
              name: QY.houseName,
              eyebrow: bY
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: YY("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(vY, PY, rY, jY, oY), hY = cY ? cY.key : null;
      (0, HY.useLayoutEffect)((() => {
        var YY, QY, bY, lY;
        if (null === hY) return null === (bY = ZY.current) || void 0 === bY || bY.cancel(), void(null === (lY = fY.current) || void 0 === lY || lY.cancel());
        if (BY.current === hY) return;
        if (BY.current = hY, qY) return;
        const HY = (0, pY.e)();
        null === (YY = ZY.current) || void 0 === YY || YY.cancel(), ZY.current = VY.current.animate(HY ? lq : bq, {
          duration: HY ? 400 : 2200
        }), null === (QY = fY.current) || void 0 === QY || QY.cancel(), !HY && yY.current && (fY.current = yY.current.animate(function(YY) {
          const QY = `0 calc(${Yq} + ${(1.4-1)*YY}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: QY,
            offset: .12
          }, {
            translate: QY,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(VY.current.offsetHeight), {
          duration: 2200
        }))
      }), [hY]), (0, HY.useLayoutEffect)((() => () => {
        var YY, QY;
        null === (YY = ZY.current) || void 0 === YY || YY.cancel(), null === (QY = fY.current) || void 0 === QY || QY.cancel(), FY.t.set(null)
      }), []);
      const wY = xY && LY;
      if ((0, HY.useLayoutEffect)((() => {
          FY.t.set(wY)
        }), [wY]), !PY) return null;
      let dY = "outside" === rY.kind || jY ? null : rY;
      return !cY || "plot" !== rY.kind && "tile" !== rY.kind ? cY && dY && (null === (QY = CY.current) || void 0 === QY ? void 0 : QY.key) === cY.key && (dY = CY.current.address) : CY.current = {
        key: cY.key,
        address: rY
      }, (0, AY.jsxs)("div", {
        ref: DY,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === GY ? void 0 : `${GY}px`,
          "--greenville-toasts-clearance": null === mY ? void 0 : `${mY}px`
        },
        children: [cY && (0, AY.jsx)(vq, {
          title: cY,
          tagRef: VY,
          job: jY || "hudJob" !== PY.kind ? null : PY,
          home: jY || "hudHome" !== PY.kind ? null : PY,
          sewers: jY
        }), dY && (0, AY.jsx)(Jv, {
          address: dY,
          large: !cY,
          rootRef: yY
        })]
      })
    }

    function vq(YY) {
      let {
        title: QY,
        tagRef: bY,
        job: lY,
        home: HY,
        sewers: vY
      } = YY;
      return (0, AY.jsxs)(bQ.c, {
        level: 3,
        surface: "hud",
        ref: bY,
        className: oY()("GreenvillePlaceTag", {
          Sewers: vY
        }),
        role: "status",
        children: [null !== QY.eyebrow && (0, AY.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: QY.eyebrow
        }), (0, AY.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: QY.name
        }), lY && (0, AY.jsx)(qq, {
          job: lY
        }), HY && (0, AY.jsx)(Vq, {
          home: HY
        })]
      })
    }

    function qq(YY) {
      let {
        job: QY
      } = YY;
      const {
        t: bY
      } = (0, zY.B)(), {
        level: lY,
        expInto: HY,
        expNeeded: vY
      } = QY, qY = 0 === vY;
      return (0, AY.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, AY.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, AY.jsx)(xY.d, {
            itemName: dl[QY.job],
            amount: 0
          })
        }), (0, AY.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: bY("greenvilleGame:levelShort", {
            level: lY
          })
        }), (0, AY.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": qY ? 100 : Math.round(HY / vY * 100),
          children: (0, AY.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${qY?1:Math.min(1,HY/vY)})`
            }
          })
        }), !qY && (0, AY.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, YQ.g)(HY), "/", (0, YQ.g)(vY)]
        }), qY && (0, AY.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: bY("greenvilleGame:levelMax")
        }), null !== QY.status && (0, AY.jsx)(Bq, {
          status: QY.status
        })]
      })
    }

    function Bq(YY) {
      let {
        status: QY
      } = YY;
      const {
        t: bY
      } = (0, zY.B)();
      switch (QY.kind) {
        case "hudTier":
          return (0, AY.jsxs)("span", {
            className: oY()("GreenvillePlaceChip", {
              Locked: QY.locked
            }),
            children: [QY.locked && (0, AY.jsx)(AQ.e, {
              name: "lock"
            }), bY(`greenvilleGame:${QY.tierKey}`)]
          });
        case "hudBay":
          return (0, AY.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [bY("greenvilleGame:demolitionBayObject", {
              material: bY(`greenvilleGame:${QY.materialKey}`),
              object: bY(`greenvilleGame:${QY.objectKey}`)
            }), (0, AY.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, AY.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${QY.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, AY.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: bY("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, AY.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: bY("greenvilleGame:farmGoldenChance", {
              percent: QY.goldenPercent
            })
          })
      }
    }

    function Vq(YY) {
      let {
        home: QY
      } = YY;
      const {
        t: bY
      } = (0, zY.B)();
      return QY.pvp || QY.parkour || !QY.visitorsAllowed ? (0, AY.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [QY.pvp && (0, AY.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: bY("greenvilleGame:houseChipPvp")
        }), QY.parkour && (0, AY.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: bY("greenvilleGame:houseChipParkour")
        }), !QY.visitorsAllowed && (0, AY.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, AY.jsx)(AQ.e, {
            name: "lock"
          }), bY("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const yq = "greenvilleTutorialView",
      pq = "target",
      Zq = "home",
      fq = CQ.c + 1e4,
      Cq = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function oq(YY) {
      return null === YY ? "" : "jobs" === YY.kind ? YY.kind : `${YY.owner}|${YY.lineKey}|${YY.action}`
    }
    class Fq {
      constructor(YY, QY, bY, lY, HY) {
        this.markers = YY, this.Rp = QY, this.send = bY, this.celebrate = lY, this.nav = HY, this.view = Cq, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = YY => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: YY
          })
        }, this.skip = YY => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: YY
          })
        }, this.Jf = YY => {
          const QY = this.view.picker;
          null === QY || QY.movingIn || YY === this.getLatestHouse() || (this.tries.push(YY), this.set({
            ...this.view,
            picker: {
              ...QY,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const YY = this.view.picker;
          null === YY || YY.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, fq), this.set({
            ...this.view,
            picker: {
              ...YY,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const YY = this.view.picker;
          null !== YY && this.set({
            ...this.view,
            picker: {
              ...YY,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const YY = this.view.picker;
          null !== YY && void 0 !== YY && YY.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...YY,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new FQ(((YY, QY) => {
          bY({
            tutorialAction: "try",
            tutorialHouse: YY,
            greenvilleHouseTryRequestId: QY
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      eZ(YY) {
        switch (YY[0]) {
          case "tutCard": {
            const [, QY, bY, lY, HY, vY, qY, BY, VY] = YY;
            this.setCard({
              kind: "step",
              owner: QY,
              lineKey: bY,
              byDevice: lY,
              count: HY,
              goal: vY,
              action: qY,
              target: BY && {
                x: BY[0],
                y: BY[1],
                z: BY[2],
                labelKey: BY[3]
              },
              skippable: VY
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: YY[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var QY;
            const [, bY, lY, HY] = YY, vY = this.view.picker;
            null !== HY && this.tries.takeAnswer(HY), this.confirmedHouse = lY, this.set({
              ...this.view,
              picker: {
                houses: bY.map((YY => {
                  let [QY, bY, lY] = YY;
                  return {
                    schemName: QY,
                    icon: bY,
                    titleKey: lY
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (QY = null === vY || void 0 === vY ? void 0 : vY.movingIn) && void 0 !== QY && QY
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
            this.celebrate(YY[1], YY[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: YY[1]
            })
        }
      }
      getTarget() {
        const YY = this.view.card;
        return "step" === (null === YY || void 0 === YY ? void 0 : YY.kind) ? YY.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const YY = this.nav.getHomeGate(),
          QY = this.getTarget();
        return null === YY || QY && Math.hypot(QY.x - YY[0], QY.z - YY[1]) < 12 ? null : YY
      }
      frame(YY, QY) {
        if (this.markers.setRender(YY), !this.markers.hasMarkers()) return;
        const bY = this.getTarget();
        bY && this.markers.update(pq, bY.x, bY.y + 1, bY.z, QY);
        const lY = QY && this.getShownHome();
        lY && this.markers.update(Zq, lY[0], 2, lY[1], QY)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(YY) {
        oq(YY) !== oq(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: YY
        });
        const QY = this.getTarget();
        this.nav.setGoal(QY && {
          x: QY.x,
          z: QY.z
        })
      }
      set(YY) {
        this.view = YY, this.Rp(YY)
      }
      press(YY) {
        const QY = JSON.stringify(YY);
        this.pressed.has(QY) || (this.pressed.set(QY, setTimeout((() => {
          this.pressed.delete(QY)
        }), 3e3)), this.send(YY))
      }
      forgetPresses() {
        for (const YY of this.pressed.values()) clearTimeout(YY);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var YY;
        return null !== (YY = this.tries.getPending().at(-1)) && void 0 !== YY ? YY : this.confirmedHouse
      }
    }
    const xq = "GreenvilleHousePickerTitle";

    function Kq() {}

    function eq(YY) {
      let {
        controller: QY
      } = YY;
      (0, eY.f)(yq, null);
      const bY = QY.getView().picker;
      return (0, AY.jsx)(jQ.c, {
        show: null !== bY,
        forcePointerUnlock: null !== bY,
        close: Kq,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== bY && (0, AY.jsx)(Dq, {
          picker: bY,
          controller: QY
        })
      })
    }

    function Dq(YY) {
      let {
        picker: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, zY.B)();
      return (0, AY.jsxs)(bQ.c, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": xq,
        children: [(0, AY.jsx)("h2", {
          id: xq,
          className: "GreenvilleHousePickerTitle",
          children: lY("greenvilleGame:tutPickerTitle")
        }), (0, AY.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: QY.houses.map((YY => {
            let {
              schemName: HY,
              icon: vY,
              titleKey: qY
            } = YY;
            const BY = HY === QY.selected;
            return (0, AY.jsxs)("button", {
              type: "button",
              className: oY()("GreenvilleHousePickerHouse", {
                Selected: BY
              }),
              "aria-pressed": BY,
              disabled: QY.movingIn,
              "data-pad-default-focus": BY || void 0,
              onClick: () => {
                bY.Jf(HY)
              },
              children: [(0, AY.jsx)("img", {
                src: `/textures/games/greenville/${vY}`,
                alt: "",
                draggable: !1
              }), (0, AY.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: lY(`greenvilleGame:${qY}`)
              })]
            }, HY)
          }))
        }), (0, AY.jsx)(LQ.n, {
          className: "GreenvilleHousePickerMoveIn",
          loading: QY.movingIn,
          onClick: bY.moveIn,
          children: lY("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Gq = bY(65726),
      Aq = bY(2092),
      Lq = bY(2916),
      mq = bY(6318);

    function Pq(YY, QY, bY, lY, vY) {
      const qY = vY ? null : lY,
        {
          isTouchScreen: BY
        } = (0, dY.o)(["isTouchScreen"]),
        VY = (0, KY.b)(),
        yY = (0, HY.useRef)(1 / 0),
        pY = QY => () => performance.now() >= yY.current && !(0, Aq.w)() && null === YY.getView().picker && (QY(), !0),
        ZY = !BY && !VY && (null !== bY || null !== qY),
        fY = (0, mq.d)("hudCard", ZY ? {
          yes: bY && pY(bY),
          no: qY && pY(qY)
        } : null);
      return (0, HY.useLayoutEffect)((() => {
        yY.current = fY ? performance.now() + Lq.q : 1 / 0
      }), [fY, QY]), fY
    }

    function rq(YY) {
      let {
        keyCode: QY
      } = YY;
      return (0, AY.jsx)(gY.b, {
        className: "GreenvilleTutorialCardKey",
        keyCode: QY,
        padHidesKey: !0
      })
    }
    const jq = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      cq = new xl.e;

    function hq() {
      const [YY, QY] = (0, HY.useState)(null);
      return (0, HY.useLayoutEffect)((() => YY ? cq.claim(YY) : void 0), [YY]), (0, AY.jsx)("div", {
        ref: QY,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function wq(YY) {
      let {
        controller: QY
      } = YY;
      (0, eY.f)(yq, null);
      const bY = (0, Fl.n)(ol.p),
        lY = (0, FY.x)("topCentre"),
        vY = (0, xl.h)(cq),
        qY = bY ? vY : lY,
        [BY] = (0, HY.useState)((() => {
          const YY = document.createElement("div");
          return YY.style.display = "contents", YY
        }));
      (0, HY.useLayoutEffect)((() => {
        if (qY) return qY.append(BY), () => {
          BY.remove()
        }
      }), [qY, BY]);
      const VY = QY.getView().card;
      return qY && (0, wY.createPortal)((0, AY.jsxs)(AY.Fragment, {
        children: ["step" === (null === VY || void 0 === VY ? void 0 : VY.kind) && (0, AY.jsx)(dq, {
          card: VY,
          controller: QY,
          wide: !bY
        }), "jobs" === (null === VY || void 0 === VY ? void 0 : VY.kind) && (0, AY.jsx)(gq, {
          card: VY,
          controller: QY,
          wide: !bY
        })]
      }), BY)
    }

    function dq(YY) {
      let {
        card: QY,
        controller: bY,
        wide: lY
      } = YY;
      const {
        t: HY
      } = (0, zY.B)(), {
        isTouchScreen: vY
      } = (0, dY.o)(["isTouchScreen"]), qY = HY(`greenvilleGame:${QY.lineKey}${QY.byDevice&&vY?"Touch":""}`, {
        count: (0, YQ.g)(QY.count),
        goal: (0, YQ.g)(QY.goal),
        target: QY.target && HY(QY.target.labelKey)
      }), BY = QY.goal > 0, VY = QY.skippable ? () => {
        bY.skip(QY.owner)
      } : null, yY = iq(), pY = Pq(bY, oq(QY), "go" === QY.action ? bY.go : null, VY, yY.compact), ZY = "go" === QY.action && (0, AY.jsxs)(LQ.n, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: bY.go,
        children: [HY("greenvilleGame:tutGo"), pY && (0, AY.jsx)(rq, {
          keyCode: "KeyY"
        })]
      });
      return (0, AY.jsx)(uq, {
        wide: lY,
        fold: yY,
        heading: (0, AY.jsxs)(AY.Fragment, {
          children: [(0, AY.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: qY
          }), BY && (0, AY.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, YQ.g)(Math.min(QY.count, QY.goal)), "/", (0, YQ.g)(QY.goal)]
          })]
        }),
        compactAction: ZY,
        body: BY && (0, AY.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, AY.jsx)("span", {
            style: {
              width: `${Math.min(100,100*QY.count/QY.goal)}%`
            }
          })
        }),
        actions: (ZY || VY) && (0, AY.jsxs)(AY.Fragment, {
          children: [ZY, VY && (0, AY.jsx)(zq, {
            owner: QY.owner,
            skip: VY,
            showKey: pY
          })]
        })
      })
    }

    function gq(YY) {
      let {
        card: QY,
        controller: bY,
        wide: lY
      } = YY;
      const {
        t: HY
      } = (0, zY.B)(), vY = () => {
        bY.skip("guide")
      }, qY = iq(), BY = Pq(bY, oq(QY), null, vY, qY.compact);
      return (0, AY.jsx)(uq, {
        wide: lY,
        fold: qY,
        jobs: !0,
        heading: (0, AY.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: HY("greenvilleGame:tutJobsTitle")
        }),
        body: (0, AY.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: QY.places.map((YY => (0, AY.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, AY.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, AY.jsx)(xY.d, {
                itemName: dl[jq[YY]],
                amount: 0
              })
            }), (0, AY.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: zl(HY, YY)
            }), (0, AY.jsx)(LQ.n, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                bY.goTo(YY)
              },
              children: HY("greenvilleGame:tutGo")
            })]
          }, YY)))
        }),
        actions: (0, AY.jsx)(zq, {
          owner: "guide",
          skip: vY,
          showKey: BY
        })
      })
    }

    function zq(YY) {
      let {
        owner: QY,
        skip: bY,
        showKey: lY
      } = YY;
      const {
        t: HY
      } = (0, zY.B)();
      return (0, AY.jsxs)(LQ.g, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: bY,
        children: [HY("guide" === QY ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), lY && (0, AY.jsx)(rq, {
          keyCode: "KeyX"
        })]
      })
    }

    function iq() {
      const YY = (0, Gq.e)(),
        [QY, bY] = (0, HY.useState)(!1);
      return {
        phone: YY,
        expanded: QY,
        setExpanded: bY,
        compact: YY && !QY
      }
    }

    function uq(YY) {
      let {
        wide: QY,
        fold: {
          phone: bY,
          expanded: lY,
          setExpanded: HY,
          compact: vY
        },
        jobs: qY = !1,
        heading: BY,
        compactAction: VY,
        body: yY,
        actions: pY
      } = YY;
      return (0, AY.jsxs)(bQ.c, {
        level: 3,
        surface: "hud",
        className: oY()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: QY,
          Jobs: qY,
          Compact: vY
        }),
        children: [(0, AY.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, AY.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [bY && (0, AY.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": lY,
              ...(0, Lv.i)((() => {
                HY(!lY)
              }), "pointerup"),
              children: [BY, (0, AY.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: lY ? "\u25b4" : "\u25be"
              })]
            }), !bY && BY, vY && VY]
          }), !vY && yY]
        }), !vY && pY && (0, AY.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: pY
        })]
      })
    }

    function Oq(YY) {
      let {
        controller: QY
      } = YY;
      (0, eY.f)(yq, null), (0, eY.f)(SH, null);
      const {
        isTouchScreen: bY
      } = (0, dY.o)(["isTouchScreen"]), {
        t: lY
      } = (0, zY.B)(), HY = QY.getTarget(), vY = QY.getShownHome();
      return null === HY && null === vY ? null : (0, AY.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== HY && (0, AY.jsx)(FH, {
          bind: QY.markers.bindMarker(pq),
          look: "house",
          label: lY(HY.labelKey),
          extra: bY && (0, AY.jsx)(AQ.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, AY.jsx)(AQ.e, {
            name: "flag"
          })
        }), null !== vY && (0, AY.jsx)(FH, {
          bind: QY.markers.bindMarker(Zq),
          look: "house",
          label: lY("greenvilleGame:tutMarkHome"),
          children: (0, AY.jsx)(AQ.e, {
            name: "house"
          })
        })]
      })
    }
    var Wq = bY(66068),
      tq = bY(66075);
    class Eq {
      constructor(YY, QY, bY) {
        this.api = YY, this.localPlayerId = QY, this.muffle = bY, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), YY.preloadSounds(["thunderRain"])
      }
      strike(YY, QY, bY) {
        const lY = this.api.getCameraPosition(),
          HY = Math.hypot(lY[0] - YY, lY[2] - QY);
        if (HY > 160) return;
        if ("underground" !== this.muffle()) {
          var vY;
          const YY = .55 * (1 - .6 * HY / 160) * (bY ? .35 : 1);
          null === (vY = this.flashAnimation) || void 0 === vY || vY.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: YY,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const qY = setTimeout((() => {
          this.thunders.delete(qY), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - HY / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), HY / 60 * 1e3);
        this.thunders.add(qY)
      }
      dispose() {
        var YY;
        null === (YY = this.flashAnimation) || void 0 === YY || YY.cancel(), this.flash.remove();
        for (const QY of this.thunders) clearTimeout(QY);
        this.thunders.clear()
      }
    }
    const Uq = {
        rain: {
          style: tq.c,
          rate: .6
        },
        storm: {
          style: tq.c,
          rate: 1
        },
        snow: {
          style: {
            ...tq.d,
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
      Nq = "greenvilleWeatherView";
    class Iq {
      constructor(YY, QY, bY) {
        this.api = YY, this.localPlayerId = QY, this.name = bY, this.sound = null, YY.preloadSounds([bY])
      }
      set(YY, QY) {
        0 === YY ? this.stop() : this.sound ? this.sound.setRelativeVolume(YY).setMuffle(QY) : this.sound = this.api.playSound(this.localPlayerId, this.name, YY, 1, void 0, !0).setMuffle(QY)
      }
      stop() {
        var YY;
        null === (YY = this.sound) || void 0 === YY || YY.stop(), this.sound = null
      }
    }
    class sq {
      constructor(YY, QY, bY) {
        this.api = YY, this.localPlayerId = QY, this.publishWeather = bY, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new Eq(YY, QY, (() => this.muffle())), this.rain = new Iq(YY, QY, "rainLoop"), this.roofPatter = new Iq(YY, QY, "rainOnRoofLoop"), YY.prepareSoundMuffle("underground")
      }
      eZ(YY) {
        if ("weather" === YY[0]) this.weather = YY[1], this.publishWeather(this.weather);
        else if ("lightning" === YY[0]) {
          var QY, bY;
          this.lightning.strike(YY[1], YY[2], null !== (QY = null === (bY = this.precipitation) || void 0 === bY ? void 0 : bY.isRoofed()) && void 0 !== QY && QY)
        } else this.inCabin = YY[1]
      }
      getWeather() {
        return this.weather
      }
      frame(YY, QY) {
        this.inSewers = QY;
        const bY = performance.now(),
          lY = 0 === this.lastMs ? 0 : Math.min(bY - this.lastMs, 250);
        if (this.lastMs = bY, this.shown !== this.weather && 0 === this.strength) {
          var HY, vY;
          this.shown = this.weather;
          const YY = null === (HY = Uq[this.shown]) || void 0 === HY ? void 0 : HY.style;
          var qY;
          if (YY && YY !== (null === (vY = this.precipitation) || void 0 === vY ? void 0 : vY.style)) null === (qY = this.precipitation) || void 0 === qY || qY.dispose(), this.precipitation = new Wq.e(this.api, YY)
        }
        const BY = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = BY > this.strength ? Math.min(BY, this.strength + lY / 2e4) : Math.max(BY, this.strength - lY / 2e4);
        const VY = Uq[this.shown];
        VY && this.precipitation.onAfterRender(YY, this.strength * VY.rate);
        const yY = (null === VY || void 0 === VY ? void 0 : VY.style) === tq.c ? this.strength * VY.rate : 0;
        this.rain.set(.35 * yY, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * yY : 0, null)
      }
      dispose() {
        var YY;
        null === (YY = this.precipitation) || void 0 === YY || YY.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const nq = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      Mq = {
        clear: nq,
        rain: {
          ...nq,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...nq,
          deliveryGold: 1.5
        },
        snow: {
          ...nq,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...nq,
          smugglerPrice: .75
        }
      },
      aq = {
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

    function Xq(YY) {
      let {
        controller: QY
      } = YY;
      (0, eY.f)(Nq, null);
      const {
        t: bY
      } = (0, zY.B)(), lY = QY ? QY.getWeather() : "clear";
      if ("clear" === lY) return null;
      const {
        modifier: HY,
        icon: vY,
        nameKey: qY,
        perkKey: BY,
        perk: VY
      } = aq[lY], yY = bY(BY, {
        percent: Math.round(100 * Math.abs(Mq[lY][VY] - 1))
      });
      return (0, AY.jsx)(FY.g, {
        placement: "statBars",
        children: (0, AY.jsxs)("div", {
          className: oY()("GreenvilleWeatherChip", HY),
          role: "img",
          "aria-label": `${bY(qY)}: ${yY}`,
          children: [(0, AY.jsx)(AQ.e, {
            name: vY,
            className: "GreenvilleWeatherChipIcon"
          }), (0, AY.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: yY
          })]
        })
      })
    }
    const Tq = function(YY, QY, bY, lY) {
      let pY, {
        localPlayerId: CY
      } = lY;
      const oY = new Ul((YY => {
          vY.n.Rp(El, YY)
        })),
        FY = new fY((YY => {
          vY.n.Rp(ZY, YY)
        }), oY.holdFor),
        xY = {
          onGain: () => {
            pY.playSound(CY, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (YY, QY) => {
            pY.playSound(CY, "pickUp", .3, 1 + .5 * YY / Math.max(1, QY - 1))
          }
        },
        KY = [],
        eY = {
          open: YY => {
            for (const QY of KY) QY !== YY && QY.onMenuClosed();
            (0, VY.J)()
          },
          close: VY.r,
          dismiss: VY.t
        },
        DY = new Ab((YY => {
          vY.n.Rp(Db, YY)
        }), eY, ((YY, QY) => {
          pY.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: YY,
            greenvilleOreSellRequestId: QY
          })
        })),
        GY = new GQ((YY => {
          vY.n.Rp(eQ, YY)
        }), eY, ((YY, QY) => {
          pY.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: YY,
            greenvilleDemolitionPickRequestId: QY
          })
        })),
        AY = new IQ((YY => {
          vY.n.Rp(UQ, YY)
        }), eY, ((YY, QY) => {
          pY.sendMessageToServer("greenvilleGaragePick", {
            garageCar: YY,
            greenvilleGaragePickRequestId: QY
          })
        })),
        LY = new Sl((YY => {
          vY.n.Rp(Xl, YY)
        })),
        mY = new Zl((YY => {
          vY.n.Rp(yl, YY)
        }), (YY => {
          vY.n.Rp(pl, YY)
        })),
        PY = new Yv(function(YY) {
          return "profIsland" === YY ? cv : jv
        }(bY), (YY => {
          vY.n.Rp(RH, YY)
        }), (YY => {
          vY.n.Rp(SH, YY)
        }), (YY => {
          vY.n.Rp(JH, YY)
        })),
        rY = new AH((YY => {
          vY.n.Rp(DH, YY)
        }), eY, PY);
      let jY = null,
        cY = null,
        hY = null,
        wY = null;
      const dY = new kQ((YY => {
          vY.n.Rp(SQ, YY)
        }), (YY => {
          vY.n.Rp(JQ, YY)
        }), eY, (YY => {
          pY.sendMessageToServer("greenvilleLumberAction", YY)
        })),
        gY = new Nb((YY => {
          vY.n.Rp(tb, YY)
        }), (YY => {
          vY.n.Rp(Eb, YY)
        }), eY, (YY => {
          pY.sendMessageToServer("greenvilleFarmAction", YY)
        })),
        zY = new Wv((YY => {
          vY.n.Rp(uv, YY)
        }), eY, ((YY, QY, bY) => {
          pY.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: YY,
            smugglerSlot: QY,
            greenvilleSmuggleRequestId: bY
          })
        }), (() => {
          (0, qY.c)(pY, CY)
        }));
      KY.push(DY, GY, AY, dY, gY, zY, rY);
      let iY = null,
        uY = null,
        OY = null;
      return {
        onCreate: YY => {
          pY = YY, PY.start(YY), jY = new eH(LY), cY = new pH(YY, LY), wY = bY ? null : new sq(YY, CY, (YY => {
            vY.n.Rp(Nq, YY)
          })), hY = new Fq(new yY.e(KH, "greenvilleGame:marketDistance"), (YY => {
            vY.n.Rp(yq, YY)
          }), (QY => {
            YY.sendMessageToServer("greenvilleTutorialAction", QY)
          }), oY.celebrate, PY), iY = (0, VY.X)((0, HY.createElement)(HY.Fragment, null, (0, HY.createElement)(Hq, {
            controller: mY,
            nav: PY
          }), (0, HY.createElement)(RY, {
            controller: FY
          }), (0, HY.createElement)(nl, {
            controller: oY
          }), (0, HY.createElement)(CH, {
            market: LY,
            markers: jY
          }), (0, HY.createElement)(Oq, {
            controller: hY
          }), (0, HY.createElement)(eq, {
            controller: hY
          }), (0, HY.createElement)(YH, {
            controller: LY
          }), (0, HY.createElement)(wq, {
            controller: hY
          }), (0, HY.createElement)(dv, {
            controller: mY
          }), (0, HY.createElement)(Xq, {
            controller: wY
          }), (0, HY.createElement)(il, {
            controller: mY
          }, (0, HY.createElement)(hq), (0, HY.createElement)(mv, {
            controller: PY,
            onOpen: rY.open
          }), (0, HY.createElement)(pQ, {
            sounds: xY
          }), (0, HY.createElement)(Vl, {
            controller: gY
          }), (0, HY.createElement)(bH, {
            controller: LY
          }), (0, HY.createElement)(eb, {
            controller: dY
          })), (0, HY.createElement)(zv, {
            controller: mY
          })), {
            content: (0, HY.createElement)(HY.Fragment, null, (0, HY.createElement)(rb, {
              controller: DY
            }), (0, HY.createElement)(EQ, {
              controller: GY
            }), (0, HY.createElement)(MQ, {
              controller: AY
            }), (0, HY.createElement)(Kb, {
              controller: dY
            }), (0, HY.createElement)(ql, {
              controller: gY
            }), (0, HY.createElement)(av, {
              controller: zY
            }), (0, HY.createElement)(Gv, {
              controller: rY,
              nav: PY
            })),
            onClose: () => {
              for (const YY of KY) YY.onMenuClosed()
            }
          }), uY = (0, VY.Q)(rY.open), OY = (0, BY.t)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: rY.open
          })
        },
        onClose: () => {
          var YY;
          iY(), uY(), OY(), PY.dispose(), oY.dispose(), FY.dispose(), DY.dropPresses(), GY.dropPresses(), AY.dropPresses(), jY.waypoints.dispose(), cY.dispose(), dY.dropPresses(), gY.dropPresses(), hY.dispose(), zY.dropPresses(), null === (YY = wY) || void 0 === YY || YY.dispose()
        },
        onAfterRender: (YY, QY) => {
          var bY;
          const lY = pY.getPositionView(CY);
          jY.frame(QY, lY), cY.frame(), hY.frame(QY, lY), PY.frame(QY, lY, pY.isLocalPlayerInVehicle()), null === (bY = wY) || void 0 === bY || bY.frame(QY.cameraPosition, PY.isInSewers())
        },
        onReceivedMessageFromServer: (YY, QY) => {
          "greenvilleBackpack" === YY ? FY.eZ(QY) : "greenvilleOreBuyer" === YY ? DY.eZ(QY) : "greenvilleLumberMill" === YY ? dY.eZ(QY) : "greenvilleDemolition" === YY ? GY.eZ(QY) : "greenvilleGarage" === YY ? AY.eZ(QY) : "greenvilleFarmBoard" === YY ? gY.eZ(QY) : "greenvilleSmuggler" === YY ? zY.eZ(QY) : "greenvilleMarket" === YY ? LY.eZ(QY) : "greenvilleHud" === YY ? mY.eZ(QY) : "greenvilleLevelUp" === YY ? oY.eZ(QY) : "greenvillePlots" === YY ? PY.eZ(QY) : "greenvilleMapMarkers" === YY ? PY.receiveMarkers(QY) : "greenvilleTutorial" === YY ? hY.eZ(QY) : "greenvilleWeather" === YY && wY.eZ(QY)
        }
      }
    }
  },
  66002: (YY, QY, bY) => {
    function lY(YY) {
      return document.querySelector(`.HotBar [data-inven-idx="${YY}"]`)
    }
    bY.d(QY, {
      c: () => lY
    })
  },
  65726: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      e: () => BY,
      f: () => qY
    });
    var lY = bY(1200);
    const HY = "(max-height: 420px), (max-width: 650px)";

    function vY() {
      return (0, lY.b)(HY)
    }

    function qY(YY) {
      return (0, lY.i)(HY, YY)
    }

    function BY() {
      return (0, lY.e)(HY)
    }
  },
  65734: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      h: () => vY
    });
    const lY = new WeakMap;

    function HY(YY) {
      let QY = lY.get(YY);
      return QY || (QY = {
        hidden: YY.hidden,
        x: NaN,
        y: NaN
      }, lY.set(YY, QY)), QY
    }

    function vY(YY, QY) {
      const bY = HY(YY);
      bY.hidden !== QY && (bY.hidden = QY, YY.hidden = QY)
    }

    function qY(YY, QY, bY) {
      const lY = HY(YY);
      lY.x === QY && lY.y === bY || (lY.x = QY, lY.y = bY, YY.style.translate = `${QY}vw ${bY}vh`)
    }
  },
  42396: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      c: () => qY
    });
    var lY = bY(12541);
    const HY = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      vY = [150, 150, 150],
      qY = -2147483648;
    class BY {
      constructor(YY) {
        this.averages = YY, this.byId = new Map
      }
      get(YY) {
        var QY, bY, qY, BY, VY;
        const yY = this.byId.get(YY);
        if (void 0 !== yY) return yY;
        const pY = null !== (QY = null === (bY = lY.f[YY]) || void 0 === bY ? void 0 : bY.name) && void 0 !== QY ? QY : "",
          ZY = pY.split("|")[0],
          fY = null !== (qY = this.averages[pY]) && void 0 !== qY ? qY : this.averages[ZY],
          CY = null !== (BY = null !== (VY = null === fY || void 0 === fY ? void 0 : fY[0]) && void 0 !== VY ? VY : HY[ZY]) && void 0 !== BY ? BY : 0 === (null === fY || void 0 === fY ? void 0 : fY.length) ? null : vY;
        return this.byId.set(YY, CY), CY
      }
      getDrawnIds() {
        const YY = new Uint8Array(65536);
        for (let QY = 1; QY < 65536; QY++) void 0 !== lY.f[QY] && null !== this.get(QY) && (YY[QY] = 1);
        return YY
      }
      drawPixel(YY, QY, bY, lY, HY, vY) {
        const BY = function(YY, QY, bY) {
            const lY = YY - QY + (YY - bY);
            return Math.max(.65, Math.min(1.2, .97 + .055 * lY))
          }(lY, HY === qY ? lY : HY, vY === qY ? lY : vY),
          VY = this.get(bY);
        YY[QY] = VY[0] * BY, YY[QY + 1] = VY[1] * BY, YY[QY + 2] = VY[2] * BY, YY[QY + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);