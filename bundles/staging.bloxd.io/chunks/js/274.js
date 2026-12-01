export const id = 274;
export const ids = [274];
export const modules = {
  39287: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => pr,
      f: () => sr
    });
    const pr = 1 / 2.2,
      sr = 2.2;
    Math.sqrt(5);
    let Kr = .001
  },
  39319: (rr, Lr, tr) => {
    function pr(rr) {
      return parseInt(rr.toString().replace(/\W/g, ""))
    }

    function sr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(rr - Lr) <= tr
    }

    function Kr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return rr < Lr - pr || rr > tr + pr
    }

    function Cr(rr, Lr) {
      return rr === Lr ? rr : Math.random() * (Lr - rr) + rr
    }

    function br(rr, Lr, tr) {
      return rr + (Lr - rr) * tr
    }

    function kr(rr, Lr, tr) {
      let pr = er(Lr - rr, 360);
      return pr > 180 && (pr -= 360), rr + pr * yr(tr)
    }

    function Sr(rr, Lr, tr) {
      let pr;
      return pr = rr != Lr ? yr((tr - rr) / (Lr - rr)) : 0, pr
    }

    function Rr(rr, Lr, tr, pr, sr) {
      const Kr = sr * sr,
        Cr = sr * Kr;
      return rr * (2 * Cr - 3 * Kr + 1) + tr * (-2 * Cr + 3 * Kr) + Lr * (Cr - 2 * Kr + sr) + pr * (Cr - Kr)
    }

    function Nr(rr, Lr, tr, pr, sr) {
      const Kr = sr * sr;
      return 6 * (Kr - sr) * rr + (3 * Kr - 4 * sr + 1) * Lr + 6 * (-Kr + sr) * tr + (3 * Kr - 2 * sr) * pr
    }

    function yr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(tr, Math.max(Lr, rr))
    }

    function qr(rr) {
      return rr -= 2 * Math.PI * Math.floor((rr + Math.PI) / (2 * Math.PI))
    }

    function Br(rr) {
      const Lr = rr.toString(16);
      return rr <= 15 ? ("0" + Lr).toUpperCase() : Lr.toUpperCase()
    }

    function ar(rr) {
      if (Math.log2) return Math.floor(Math.log2(rr));
      if (rr < 0) return NaN;
      if (0 === rr) return -1 / 0;
      let Lr = 0;
      if (rr < 1) {
        for (; rr < 1;) Lr++, rr *= 2;
        Lr = -Lr
      } else if (rr > 1)
        for (; rr > 1;) Lr++, rr = Math.floor(rr / 2);
      return Lr
    }

    function er(rr, Lr) {
      return rr - Math.floor(rr / Lr) * Lr
    }

    function Zr(rr, Lr, tr) {
      return (rr - Lr) / (tr - Lr)
    }

    function vr(rr, Lr, tr) {
      return rr * (tr - Lr) + Lr
    }

    function wr(rr, Lr) {
      let tr = er(Lr - rr, 360);
      return tr > 180 && (tr -= 360), tr
    }

    function xr(rr, Lr) {
      const tr = er(rr, 2 * Lr);
      return Lr - Math.abs(tr - Lr)
    }

    function jr(rr, Lr, tr) {
      let pr = yr(tr);
      return pr = -2 * pr * pr * pr + 3 * pr * pr, Lr * pr + rr * (1 - pr)
    }

    function gr(rr, Lr, tr) {
      let pr;
      return pr = Math.abs(Lr - rr) <= tr ? Lr : rr + Math.sign(Lr - rr) * tr, pr
    }

    function cr(rr, Lr, tr) {
      const pr = wr(rr, Lr);
      let sr;
      return sr = -tr < pr && pr < tr ? Lr : gr(rr, Lr = rr + pr, tr), sr
    }

    function lr(rr, Lr, tr) {
      return (rr - Lr) / (tr - Lr)
    }

    function fr(rr, Lr, tr) {
      return (tr - Lr) * rr + Lr
    }

    function ur(rr, Lr) {
      const tr = rr % Lr;
      return 0 === tr ? Lr : ur(Lr, tr)
    }
    tr.r(Lr), tr.d(Lr, {
      Clamp: () => yr,
      DeltaAngle: () => wr,
      Denormalize: () => vr,
      ExtractAsInt: () => pr,
      Hermite: () => Rr,
      Hermite1stDerivative: () => Nr,
      HighestCommonFactor: () => ur,
      ILog2: () => ar,
      InverseLerp: () => Sr,
      Lerp: () => br,
      LerpAngle: () => kr,
      MoveTowards: () => gr,
      MoveTowardsAngle: () => cr,
      Normalize: () => Zr,
      NormalizeRadians: () => qr,
      OutsideRange: () => Kr,
      PercentToRange: () => fr,
      PingPong: () => xr,
      RandomRange: () => Cr,
      RangeToPercent: () => lr,
      Repeat: () => er,
      SmoothStep: () => jr,
      ToHex: () => Br,
      WithinEpsilon: () => sr
    })
  },
  39277: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      Matrix: () => pr.c,
      Quaternion: () => pr.e,
      RegisterMathVector: () => pr.h,
      TmpVectors: () => pr.k,
      Vector2: () => pr.n,
      ra: () => pr.r,
      Vector4: () => pr.u
    });
    var pr = tr(39282);
    (0, pr.h)()
  },
  39296: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      const tr = [];
      for (let pr = 0; pr < rr; ++pr) tr.push(Lr());
      return tr
    }

    function sr(rr, Lr) {
      return pr(rr, Lr)
    }
    tr.d(Lr, {
      d: () => pr,
      e: () => sr,
      i: () => Cr
    });
    const Kr = ["push", "splice", "pop", "shift", "unshift"];

    function Cr(rr, Lr) {
      const tr = Kr.map((tr => function(rr, Lr, tr) {
        const pr = rr[Lr];
        if ("function" !== typeof pr) return null;
        const sr = function() {
          const pr = rr.length,
            Kr = sr.previous.apply(rr, arguments);
          return tr(Lr, pr), Kr
        };
        return pr.next = sr, sr.previous = pr, rr[Lr] = sr, () => {
          const tr = sr.previous;
          if (!tr) return;
          const pr = sr.next;
          pr ? (tr.next = pr, pr.previous = tr) : (tr.next = void 0, rr[Lr] = tr), sr.next = void 0, sr.previous = void 0
        }
      }(rr, tr, Lr)));
      return () => {
        for (const rr of tr) rr?.()
      }
    }
  },
  39332: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      h: () => sr
    });
    const pr = {};

    function sr(rr, Lr) {
      pr[rr] = Lr
    }

    function Kr(rr) {
      return pr[rr]
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);