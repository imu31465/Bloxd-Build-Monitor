export const id = 305;
export const ids = [305];
export const modules = {
  41193: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Us,
      e: () => Ps,
      i: () => ks,
      m: () => xs
    });
    var us = Gs(41101),
      ns = Gs(41096),
      cs = Gs(41124),
      Es = Gs(41135);

    function Ks(ss) {
      return Math.pow(ss, ns.j)
    }

    function bs(ss) {
      return ss <= .04045 ? .0773993808 * ss : Math.pow(.947867299 * (ss + .055), 2.4)
    }

    function os(ss) {
      return Math.pow(ss, ns.g)
    }

    function Zs(ss) {
      return ss <= .0031308 ? 12.92 * ss : 1.055 * Math.pow(ss, .41666) - .055
    }
    class Us {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = ss, this.g = ws, this.b = Gs
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let ss = 255 * this.r | 0;
        return ss = 397 * ss ^ 255 * this.g, ss = 397 * ss ^ 255 * this.b, ss
      }
      toArray(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[ws] = this.r, ss[ws + 1] = this.g, ss[ws + 2] = this.b, this
      }
      Zo(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Us.FromArrayToRef(ss, ws, this), this
      }
      toColor4() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new Ps(this.r, this.g, this.b, ss)
      }
      MJs() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(ss) {
        return new Us(this.r * ss.r, this.g * ss.g, this.b * ss.b)
      }
      multiplyToRef(ss, ws) {
        return ws.r = this.r * ss.r, ws.g = this.g * ss.g, ws.b = this.b * ss.b, ws
      }
      multiplyInPlace(ss) {
        return this.r *= ss.r, this.g *= ss.g, this.b *= ss.b, this
      }
      multiplyByFloats(ss, ws, Gs) {
        return new Us(this.r * ss, this.g * ws, this.b * Gs)
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ss, ws) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(ss) {
        return this.minimizeInPlaceFromFloats(ss.r, ss.g, ss.b)
      }
      maximizeInPlace(ss) {
        return this.maximizeInPlaceFromFloats(ss.r, ss.g, ss.b)
      }
      minimizeInPlaceFromFloats(ss, ws, Gs) {
        return this.r = Math.min(ss, this.r), this.g = Math.min(ws, this.g), this.b = Math.min(Gs, this.b), this
      }
      maximizeInPlaceFromFloats(ss, ws, Gs) {
        return this.r = Math.max(ss, this.r), this.g = Math.max(ws, this.g), this.b = Math.max(Gs, this.b), this
      }
      floorToRef(ss) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(ss) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(ss) {
        return ss && this.r === ss.r && this.g === ss.g && this.b === ss.b
      }
      equalsFloats(ss, ws, Gs) {
        return this.Eos(ss, ws, Gs)
      }
      Eos(ss, ws, Gs) {
        return this.r === ss && this.g === ws && this.b === Gs
      }
      equalsWithEpsilon(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns.d;
        return (0, cs.WithinEpsilon)(this.r, ss.r, ws) && (0, cs.WithinEpsilon)(this.g, ss.g, ws) && (0, cs.WithinEpsilon)(this.b, ss.b, ws)
      }
      Dq() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ss) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(ss) {
        return new Us(this.r * ss, this.g * ss, this.b * ss)
      }
      scaleInPlace(ss) {
        return this.r *= ss, this.g *= ss, this.b *= ss, this
      }
      scaleToRef(ss, ws) {
        return ws.r = this.r * ss, ws.g = this.g * ss, ws.b = this.b * ss, ws
      }
      scaleAndAddToRef(ss, ws) {
        return ws.r += this.r * ss, ws.g += this.g * ss, ws.b += this.b * ss, ws
      }
      clampToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        return Gs.r = (0, cs.Clamp)(this.r, ss, ws), Gs.g = (0, cs.Clamp)(this.g, ss, ws), Gs.b = (0, cs.Clamp)(this.b, ss, ws), Gs
      }
      add(ss) {
        return new Us(this.r + ss.r, this.g + ss.g, this.b + ss.b)
      }
      addInPlace(ss) {
        return this.r += ss.r, this.g += ss.g, this.b += ss.b, this
      }
      addInPlaceFromFloats(ss, ws, Gs) {
        return this.r += ss, this.g += ws, this.b += Gs, this
      }
      addToRef(ss, ws) {
        return ws.r = this.r + ss.r, ws.g = this.g + ss.g, ws.b = this.b + ss.b, ws
      }
      subtract(ss) {
        return new Us(this.r - ss.r, this.g - ss.g, this.b - ss.b)
      }
      subtractToRef(ss, ws) {
        return ws.r = this.r - ss.r, ws.g = this.g - ss.g, ws.b = this.b - ss.b, ws
      }
      Cbs(ss) {
        return this.r -= ss.r, this.g -= ss.g, this.b -= ss.b, this
      }
      subtractFromFloats(ss, ws, Gs) {
        return new Us(this.r - ss, this.g - ws, this.b - Gs)
      }
      subtractFromFloatsToRef(ss, ws, Gs, us) {
        return us.r = this.r - ss, us.g = this.g - ws, us.b = this.b - Gs, us
      }
      clone() {
        return new Us(this.r, this.g, this.b)
      }
      iW(ss) {
        return this.r = ss.r, this.g = ss.g, this.b = ss.b, this
      }
      Hus(ss, ws, Gs) {
        return this.r = ss, this.g = ws, this.b = Gs, this
      }
      set(ss, ws, Gs) {
        return this.Hus(ss, ws, Gs)
      }
      wus(ss) {
        return this.r = this.g = this.b = ss, this
      }
      toHexString() {
        const ss = Math.round(255 * this.r),
          ws = Math.round(255 * this.g),
          Gs = Math.round(255 * this.b);
        return "#" + (0, cs.ToHex)(ss) + (0, cs.ToHex)(ws) + (0, cs.ToHex)(Gs)
      }
      fromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 7 !== ss.length || (this.r = parseInt(ss.substring(1, 3), 16) / 255, this.g = parseInt(ss.substring(3, 5), 16) / 255, this.b = parseInt(ss.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new Us)
      }
      toHSVToRef(ss) {
        const ws = this.r,
          Gs = this.g,
          us = this.b,
          ns = Math.max(ws, Gs, us),
          cs = Math.min(ws, Gs, us);
        let Es = 0,
          Ks = 0;
        const bs = ns,
          os = ns - cs;
        return 0 !== ns && (Ks = os / ns), ns != cs && (ns == ws ? (Es = (Gs - us) / os, Gs < us && (Es += 6)) : ns == Gs ? Es = (us - ws) / os + 2 : ns == us && (Es = (ws - Gs) / os + 4), Es *= 60), ss.r = Es, ss.g = Ks, ss.b = bs, ss
      }
      toLinearSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = new Us;
        return this.toLinearSpaceToRef(ws, ss), ws
      }
      toLinearSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = bs(this.r), ss.g = bs(this.g), ss.b = bs(this.b)) : (ss.r = Ks(this.r), ss.g = Ks(this.g), ss.b = Ks(this.b)), this
      }
      toGammaSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = new Us;
        return this.toGammaSpaceToRef(ws, ss), ws
      }
      toGammaSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = Zs(this.r), ss.g = Zs(this.g), ss.b = Zs(this.b)) : (ss.r = os(this.r), ss.g = os(this.g), ss.b = os(this.b)), this
      }
      static HSVtoRGBToRef(ss, ws, Gs, us) {
        const ns = Gs * ws,
          cs = ss / 60,
          Es = ns * (1 - Math.abs(cs % 2 - 1));
        let Ks = 0,
          bs = 0,
          os = 0;
        cs >= 0 && cs <= 1 ? (Ks = ns, bs = Es) : cs >= 1 && cs <= 2 ? (Ks = Es, bs = ns) : cs >= 2 && cs <= 3 ? (bs = ns, os = Es) : cs >= 3 && cs <= 4 ? (bs = Es, os = ns) : cs >= 4 && cs <= 5 ? (Ks = Es, os = ns) : cs >= 5 && cs <= 6 && (Ks = ns, os = Es);
        const Zs = Gs - ns;
        return us.r = Ks + Zs, us.g = bs + Zs, us.b = os + Zs, us
      }
      static FromHSV(ss, ws, Gs) {
        const us = new Us(0, 0, 0);
        return Us.HSVtoRGBToRef(ss, ws, Gs, us), us
      }
      static FromHexString(ss) {
        return new Us(0, 0, 0).fromHexString(ss)
      }
      static FromArray(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Us(ss[ws], ss[ws + 1], ss[ws + 2])
      }
      static FromArrayToRef(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        Gs.r = ss[ws], Gs.g = ss[ws + 1], Gs.b = ss[ws + 2]
      }
      static FromInts(ss, ws, Gs) {
        return new Us(ss / 255, ws / 255, Gs / 255)
      }
      static Lerp(ss, ws, Gs) {
        const us = new Us(0, 0, 0);
        return Us.LerpToRef(ss, ws, Gs, us), us
      }
      static LerpToRef(ss, ws, Gs, us) {
        us.r = ss.r + (ws.r - ss.r) * Gs, us.g = ss.g + (ws.g - ss.g) * Gs, us.b = ss.b + (ws.b - ss.b) * Gs
      }
      static Hermite(ss, ws, Gs, us, ns) {
        const cs = ns * ns,
          Es = ns * cs,
          Ks = 2 * Es - 3 * cs + 1,
          bs = -2 * Es + 3 * cs,
          os = Es - 2 * cs + ns,
          Zs = Es - cs,
          Ps = ss.r * Ks + Gs.r * bs + ws.r * os + us.r * Zs,
          xs = ss.g * Ks + Gs.g * bs + ws.g * os + us.g * Zs,
          qs = ss.b * Ks + Gs.b * bs + ws.b * os + us.b * Zs;
        return new Us(Ps, xs, qs)
      }
      static Hermite1stDerivative(ss, ws, Gs, us, ns) {
        const cs = Us.Black();
        return this.Hermite1stDerivativeToRef(ss, ws, Gs, us, ns, cs), cs
      }
      static Hermite1stDerivativeToRef(ss, ws, Gs, us, ns, cs) {
        const Es = ns * ns;
        cs.r = 6 * (Es - ns) * ss.r + (3 * Es - 4 * ns + 1) * ws.r + 6 * (-Es + ns) * Gs.r + (3 * Es - 2 * ns) * us.r, cs.g = 6 * (Es - ns) * ss.g + (3 * Es - 4 * ns + 1) * ws.g + 6 * (-Es + ns) * Gs.g + (3 * Es - 2 * ns) * us.g, cs.b = 6 * (Es - ns) * ss.b + (3 * Es - 4 * ns + 1) * ws.b + 6 * (-Es + ns) * Gs.b + (3 * Es - 2 * ns) * us.b
      }
      static Red() {
        return new Us(1, 0, 0)
      }
      static Green() {
        return new Us(0, 1, 0)
      }
      static Blue() {
        return new Us(0, 0, 1)
      }
      static Black() {
        return new Us(0, 0, 0)
      }
      static get BlackReadOnly() {
        return Us._BlackReadOnly
      }
      static White() {
        return new Us(1, 1, 1)
      }
      static Purple() {
        return new Us(.5, 0, .5)
      }
      static Magenta() {
        return new Us(1, 0, 1)
      }
      static Yellow() {
        return new Us(1, 1, 0)
      }
      static Gray() {
        return new Us(.5, .5, .5)
      }
      static Teal() {
        return new Us(0, 1, 1)
      }
      static Random() {
        return new Us(Math.random(), Math.random(), Math.random())
      }
    }
    Us._V8PerformanceHack = new Us(.5, .5, .5), Us._BlackReadOnly = Us.Black();
    class Ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = ss, this.g = ws, this.b = Gs, this.a = us
      }
      MJs() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[ws] = this.r, ss[ws + 1] = this.g, ss[ws + 2] = this.b, ss[ws + 3] = this.a, this
      }
      Zo(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = ss[ws], this.g = ss[ws + 1], this.b = ss[ws + 2], this.a = ss[ws + 3], this
      }
      equals(ss) {
        return ss && this.r === ss.r && this.g === ss.g && this.b === ss.b && this.a === ss.a
      }
      add(ss) {
        return new Ps(this.r + ss.r, this.g + ss.g, this.b + ss.b, this.a + ss.a)
      }
      addToRef(ss, ws) {
        return ws.r = this.r + ss.r, ws.g = this.g + ss.g, ws.b = this.b + ss.b, ws.a = this.a + ss.a, ws
      }
      addInPlace(ss) {
        return this.r += ss.r, this.g += ss.g, this.b += ss.b, this.a += ss.a, this
      }
      addInPlaceFromFloats(ss, ws, Gs, us) {
        return this.r += ss, this.g += ws, this.b += Gs, this.a += us, this
      }
      subtract(ss) {
        return new Ps(this.r - ss.r, this.g - ss.g, this.b - ss.b, this.a - ss.a)
      }
      subtractToRef(ss, ws) {
        return ws.r = this.r - ss.r, ws.g = this.g - ss.g, ws.b = this.b - ss.b, ws.a = this.a - ss.a, ws
      }
      Cbs(ss) {
        return this.r -= ss.r, this.g -= ss.g, this.b -= ss.b, this.a -= ss.a, this
      }
      subtractFromFloats(ss, ws, Gs, us) {
        return new Ps(this.r - ss, this.g - ws, this.b - Gs, this.a - us)
      }
      subtractFromFloatsToRef(ss, ws, Gs, us, ns) {
        return ns.r = this.r - ss, ns.g = this.g - ws, ns.b = this.b - Gs, ns.a = this.a - us, ns
      }
      scale(ss) {
        return new Ps(this.r * ss, this.g * ss, this.b * ss, this.a * ss)
      }
      scaleInPlace(ss) {
        return this.r *= ss, this.g *= ss, this.b *= ss, this.a *= ss, this
      }
      scaleToRef(ss, ws) {
        return ws.r = this.r * ss, ws.g = this.g * ss, ws.b = this.b * ss, ws.a = this.a * ss, ws
      }
      scaleAndAddToRef(ss, ws) {
        return ws.r += this.r * ss, ws.g += this.g * ss, ws.b += this.b * ss, ws.a += this.a * ss, ws
      }
      clampToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        return Gs.r = (0, cs.Clamp)(this.r, ss, ws), Gs.g = (0, cs.Clamp)(this.g, ss, ws), Gs.b = (0, cs.Clamp)(this.b, ss, ws), Gs.a = (0, cs.Clamp)(this.a, ss, ws), Gs
      }
      multiply(ss) {
        return new Ps(this.r * ss.r, this.g * ss.g, this.b * ss.b, this.a * ss.a)
      }
      multiplyToRef(ss, ws) {
        return ws.r = this.r * ss.r, ws.g = this.g * ss.g, ws.b = this.b * ss.b, ws.a = this.a * ss.a, ws
      }
      multiplyInPlace(ss) {
        return this.r *= ss.r, this.g *= ss.g, this.b *= ss.b, this.a *= ss.a, this
      }
      multiplyByFloats(ss, ws, Gs, us) {
        return new Ps(this.r * ss, this.g * ws, this.b * Gs, this.a * us)
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ss, ws) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(ss) {
        return this.r = Math.min(this.r, ss.r), this.g = Math.min(this.g, ss.g), this.b = Math.min(this.b, ss.b), this.a = Math.min(this.a, ss.a), this
      }
      maximizeInPlace(ss) {
        return this.r = Math.max(this.r, ss.r), this.g = Math.max(this.g, ss.g), this.b = Math.max(this.b, ss.b), this.a = Math.max(this.a, ss.a), this
      }
      minimizeInPlaceFromFloats(ss, ws, Gs, us) {
        return this.r = Math.min(ss, this.r), this.g = Math.min(ws, this.g), this.b = Math.min(Gs, this.b), this.a = Math.min(us, this.a), this
      }
      maximizeInPlaceFromFloats(ss, ws, Gs, us) {
        return this.r = Math.max(ss, this.r), this.g = Math.max(ws, this.g), this.b = Math.max(Gs, this.b), this.a = Math.max(us, this.a), this
      }
      floorToRef(ss) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(ss) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      Dq() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ss) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns.d;
        return (0, cs.WithinEpsilon)(this.r, ss.r, ws) && (0, cs.WithinEpsilon)(this.g, ss.g, ws) && (0, cs.WithinEpsilon)(this.b, ss.b, ws) && (0, cs.WithinEpsilon)(this.a, ss.a, ws)
      }
      Eos(ss, ws, Gs, us) {
        return this.r === ss && this.g === ws && this.b === Gs && this.a === us
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let ss = 255 * this.r | 0;
        return ss = 397 * ss ^ 255 * this.g, ss = 397 * ss ^ 255 * this.b, ss = 397 * ss ^ 255 * this.a, ss
      }
      clone() {
        return (new Ps).iW(this)
      }
      iW(ss) {
        return this.r = ss.r, this.g = ss.g, this.b = ss.b, this.a = ss.a, this
      }
      Hus(ss, ws, Gs, us) {
        return this.r = ss, this.g = ws, this.b = Gs, this.a = us, this
      }
      set(ss, ws, Gs, us) {
        return this.Hus(ss, ws, Gs, us)
      }
      wus(ss) {
        return this.r = this.g = this.b = this.a = ss, this
      }
      toHexString() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = Math.round(255 * this.r),
          Gs = Math.round(255 * this.g),
          us = Math.round(255 * this.b);
        if (ss) return "#" + (0, cs.ToHex)(ws) + (0, cs.ToHex)(Gs) + (0, cs.ToHex)(us);
        const ns = Math.round(255 * this.a);
        return "#" + (0, cs.ToHex)(ws) + (0, cs.ToHex)(Gs) + (0, cs.ToHex)(us) + (0, cs.ToHex)(ns)
      }
      fromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 9 !== ss.length && 7 !== ss.length || (this.r = parseInt(ss.substring(1, 3), 16) / 255, this.g = parseInt(ss.substring(3, 5), 16) / 255, this.b = parseInt(ss.substring(5, 7), 16) / 255, 9 === ss.length && (this.a = parseInt(ss.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = new Ps;
        return this.toLinearSpaceToRef(ws, ss), ws
      }
      toLinearSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = bs(this.r), ss.g = bs(this.g), ss.b = bs(this.b)) : (ss.r = Ks(this.r), ss.g = Ks(this.g), ss.b = Ks(this.b)), ss.a = this.a, this
      }
      toGammaSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = new Ps;
        return this.toGammaSpaceToRef(ws, ss), ws
      }
      toGammaSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = Zs(this.r), ss.g = Zs(this.g), ss.b = Zs(this.b)) : (ss.r = os(this.r), ss.g = os(this.g), ss.b = os(this.b)), ss.a = this.a, this
      }
      static FromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 9 !== ss.length && 7 !== ss.length ? new Ps(0, 0, 0, 0) : new Ps(0, 0, 0, 1).fromHexString(ss)
      }
      static Lerp(ss, ws, Gs) {
        return Ps.LerpToRef(ss, ws, Gs, new Ps)
      }
      static LerpToRef(ss, ws, Gs, us) {
        return us.r = ss.r + (ws.r - ss.r) * Gs, us.g = ss.g + (ws.g - ss.g) * Gs, us.b = ss.b + (ws.b - ss.b) * Gs, us.a = ss.a + (ws.a - ss.a) * Gs, us
      }
      static Hermite(ss, ws, Gs, us, ns) {
        const cs = ns * ns,
          Es = ns * cs,
          Ks = 2 * Es - 3 * cs + 1,
          bs = -2 * Es + 3 * cs,
          os = Es - 2 * cs + ns,
          Zs = Es - cs,
          Us = ss.r * Ks + Gs.r * bs + ws.r * os + us.r * Zs,
          xs = ss.g * Ks + Gs.g * bs + ws.g * os + us.g * Zs,
          qs = ss.b * Ks + Gs.b * bs + ws.b * os + us.b * Zs,
          ks = ss.a * Ks + Gs.a * bs + ws.a * os + us.a * Zs;
        return new Ps(Us, xs, qs, ks)
      }
      static Hermite1stDerivative(ss, ws, Gs, us, ns) {
        const cs = new Ps;
        return this.Hermite1stDerivativeToRef(ss, ws, Gs, us, ns, cs), cs
      }
      static Hermite1stDerivativeToRef(ss, ws, Gs, us, ns, cs) {
        const Es = ns * ns;
        cs.r = 6 * (Es - ns) * ss.r + (3 * Es - 4 * ns + 1) * ws.r + 6 * (-Es + ns) * Gs.r + (3 * Es - 2 * ns) * us.r, cs.g = 6 * (Es - ns) * ss.g + (3 * Es - 4 * ns + 1) * ws.g + 6 * (-Es + ns) * Gs.g + (3 * Es - 2 * ns) * us.g, cs.b = 6 * (Es - ns) * ss.b + (3 * Es - 4 * ns + 1) * ws.b + 6 * (-Es + ns) * Gs.b + (3 * Es - 2 * ns) * us.b, cs.a = 6 * (Es - ns) * ss.a + (3 * Es - 4 * ns + 1) * ws.a + 6 * (-Es + ns) * Gs.a + (3 * Es - 2 * ns) * us.a
      }
      static FromColor3(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ps(ss.r, ss.g, ss.b, ws)
      }
      static FromArray(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ps(ss[ws], ss[ws + 1], ss[ws + 2], ss[ws + 3])
      }
      static FromArrayToRef(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        Gs.r = ss[ws], Gs.g = ss[ws + 1], Gs.b = ss[ws + 2], Gs.a = ss[ws + 3]
      }
      static FromInts(ss, ws, Gs, us) {
        return new Ps(ss / 255, ws / 255, Gs / 255, us / 255)
      }
      static CheckColors4(ss, ws) {
        if (ss.length === 3 * ws) {
          const ws = [];
          for (let Gs = 0; Gs < ss.length; Gs += 3) {
            const us = Gs / 3 * 4;
            ws[us] = ss[Gs], ws[us + 1] = ss[Gs + 1], ws[us + 2] = ss[Gs + 2], ws[us + 3] = 1
          }
          return ws
        }
        return ss
      }
    }
    Ps._V8PerformanceHack = new Ps(.5, .5, .5, .5);
    class xs {}
    xs.Color3 = (0, us.b)(3, Us.Black), xs.Color4 = (0, us.b)(3, (() => new Ps(0, 0, 0, 0)));
    let qs = !1;

    function ks() {
      qs || (qs = !0, Object.defineProperties(Us.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Ps.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, Es.c)("BABYLON.Color3", Us), (0, Es.c)("BABYLON.Color4", Ps))
    }
  },
  41096: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      g: () => us,
      j: () => ns
    });
    const us = 1 / 2.2,
      ns = 2.2;
    Math.sqrt(5);
    let cs = .001
  },
  41124: (ss, ws, Gs) => {
    function us(ss) {
      return parseInt(ss.toString().replace(/\W/g, ""))
    }

    function ns(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ss - ws) <= Gs
    }

    function cs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ss < ws - us || ss > Gs + us
    }

    function Es(ss, ws) {
      return ss === ws ? ss : Math.random() * (ws - ss) + ss
    }

    function Ks(ss, ws, Gs) {
      return ss + (ws - ss) * Gs
    }

    function bs(ss, ws, Gs) {
      let us = Qs(ws - ss, 360);
      return us > 180 && (us -= 360), ss + us * Ps(Gs)
    }

    function os(ss, ws, Gs) {
      let us;
      return us = ss != ws ? Ps((Gs - ss) / (ws - ss)) : 0, us
    }

    function Zs(ss, ws, Gs, us, ns) {
      const cs = ns * ns,
        Es = ns * cs;
      return ss * (2 * Es - 3 * cs + 1) + Gs * (-2 * Es + 3 * cs) + ws * (Es - 2 * cs + ns) + us * (Es - cs)
    }

    function Us(ss, ws, Gs, us, ns) {
      const cs = ns * ns;
      return 6 * (cs - ns) * ss + (3 * cs - 4 * ns + 1) * ws + 6 * (-cs + ns) * Gs + (3 * cs - 2 * ns) * us
    }

    function Ps(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(Gs, Math.max(ws, ss))
    }

    function xs(ss) {
      return ss -= 2 * Math.PI * Math.floor((ss + Math.PI) / (2 * Math.PI))
    }

    function qs(ss) {
      const ws = ss.toString(16);
      return ss <= 15 ? ("0" + ws).toUpperCase() : ws.toUpperCase()
    }

    function ks(ss) {
      if (Math.log2) return Math.floor(Math.log2(ss));
      if (ss < 0) return NaN;
      if (0 === ss) return -1 / 0;
      let ws = 0;
      if (ss < 1) {
        for (; ss < 1;) ws++, ss *= 2;
        ws = -ws
      } else if (ss > 1)
        for (; ss > 1;) ws++, ss = Math.floor(ss / 2);
      return ws
    }

    function Qs(ss, ws) {
      return ss - Math.floor(ss / ws) * ws
    }

    function Ms(ss, ws, Gs) {
      return (ss - ws) / (Gs - ws)
    }

    function ls(ss, ws, Gs) {
      return ss * (Gs - ws) + ws
    }

    function Cs(ss, ws) {
      let Gs = Qs(ws - ss, 360);
      return Gs > 180 && (Gs -= 360), Gs
    }

    function ms(ss, ws) {
      const Gs = Qs(ss, 2 * ws);
      return ws - Math.abs(Gs - ws)
    }

    function gs(ss, ws, Gs) {
      let us = Ps(Gs);
      return us = -2 * us * us * us + 3 * us * us, ws * us + ss * (1 - us)
    }

    function rs(ss, ws, Gs) {
      let us;
      return us = Math.abs(ws - ss) <= Gs ? ws : ss + Math.sign(ws - ss) * Gs, us
    }

    function Ds(ss, ws, Gs) {
      const us = Cs(ss, ws);
      let ns;
      return ns = -Gs < us && us < Gs ? ws : rs(ss, ws = ss + us, Gs), ns
    }

    function ys(ss, ws, Gs) {
      return (ss - ws) / (Gs - ws)
    }

    function Fs(ss, ws, Gs) {
      return (Gs - ws) * ss + ws
    }

    function zs(ss, ws) {
      const Gs = ss % ws;
      return 0 === Gs ? ws : zs(ws, Gs)
    }
    Gs.r(ws), Gs.d(ws, {
      Clamp: () => Ps,
      DeltaAngle: () => Cs,
      Denormalize: () => ls,
      ExtractAsInt: () => us,
      Hermite: () => Zs,
      Hermite1stDerivative: () => Us,
      HighestCommonFactor: () => zs,
      ILog2: () => ks,
      InverseLerp: () => os,
      Lerp: () => Ks,
      LerpAngle: () => bs,
      MoveTowards: () => rs,
      MoveTowardsAngle: () => Ds,
      Normalize: () => Ms,
      NormalizeRadians: () => xs,
      OutsideRange: () => cs,
      PercentToRange: () => Fs,
      PingPong: () => ms,
      RandomRange: () => Es,
      RangeToPercent: () => ys,
      Repeat: () => Qs,
      SmoothStep: () => gs,
      ToHex: () => qs,
      WithinEpsilon: () => ns
    })
  },
  41101: (ss, ws, Gs) => {
    function us(ss, ws) {
      const Gs = [];
      for (let us = 0; us < ss; ++us) Gs.push(ws());
      return Gs
    }

    function ns(ss, ws) {
      return us(ss, ws)
    }
    Gs.d(ws, {
      b: () => us,
      f: () => ns,
      h: () => Es
    });
    const cs = ["push", "splice", "pop", "shift", "unshift"];

    function Es(ss, ws) {
      const Gs = cs.map((Gs => function(ss, ws, Gs) {
        const us = ss[ws];
        if ("function" !== typeof us) return null;
        const ns = function() {
          const us = ss.length,
            cs = ns.previous.apply(ss, arguments);
          return Gs(ws, us), cs
        };
        return us.next = ns, ns.previous = us, ss[ws] = ns, () => {
          const Gs = ns.previous;
          if (!Gs) return;
          const us = ns.next;
          us ? (Gs.next = us, us.previous = Gs) : (Gs.next = void 0, ss[ws] = Gs), ns.next = void 0, ns.previous = void 0
        }
      }(ss, Gs, ws)));
      return () => {
        for (const ss of Gs) ss?.()
      }
    }
  },
  41135: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => ns
    });
    const us = {};

    function ns(ss, ws) {
      us[ss] = ws
    }

    function cs(ss) {
      return us[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);