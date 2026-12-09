export const id = 40;
export const ids = [40];
export const modules = {
  40100: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      DUMP_GAP_MS: () => re,
      DiagSink: () => Ae,
      ITEM_GAP_MS: () => Me,
      ITEM_METADATA_BYTES: () => Ye,
      MAX_LINE_CHARS: () => Re,
      MAX_MESSAGE_BYTES: () => ae
    });
    const le = "bloxdDiagSinkDays",
      Me = 4e4,
      ae = 2048,
      Re = 400,
      ne = 262144,
      Ye = 1500,
      re = 6e5,
      oe = new TextEncoder;

    function Ke(ee) {
      return oe.encode(ee).length
    }

    function ie(ee) {
      return Ye + Ke(ee)
    }
    class Ae {
      constructor(ee, Qe) {
        this.claim = ee, this.deps = Qe, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Qe.now()
      }
      start() {
        setInterval((() => {
          this.IK()
        }), Me), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ee) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(ee) {
          const Qe = ee.replace(/\n/g, " | ");
          if (Qe.length <= Re) return Qe;
          let je = Re - 3;
          const le = Qe.charCodeAt(je - 1);
          return le >= 55296 && le <= 56319 && je--, `${Qe.slice(0,je)}...`
        }(ee)) : this.dropped = !0)
      }
      IK() {
        this.deps.now() - this.lastDumpMs >= re && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Me - 1e3) return;
        const ee = this.readDay(),
          Qe = [];
        let je = 0,
          le = null;
        for (const Me of this.queue) {
          const Re = Ke(Me) + (Qe.length > 0 ? 1 : 0);
          if (je + Re > ae) break;
          const re = Ye + je + Re;
          if (this.pageBytes + re > ne) {
            le = "page";
            break
          }
          if (!this.dayFits(ee, Qe.length + 1, re)) {
            le = "day";
            break
          }
          Qe.push(Me), je += Re
        }
        null === le && this.dropped && Qe.length === this.queue.length && (le = "page"), this.queue.splice(0, Qe.length), Qe.length > 0 && !this.sendCharged(ee, Qe.join("\n"), Qe.length, "lines") || null !== le && this.stopAt(le, ee)
      }
      queueDumps() {
        for (const [ee, Qe] of this.deps.dumps()) {
          const je = Qe.split("\n").slice(0, 20),
            le = je.join("\n");
          if (this.sentDumps.get(ee) !== le) {
            this.sentDumps.set(ee, le);
            for (const Qe of je) this.add(`[dump:${ee}] ${Qe}`)
          }
        }
      }
      stopAt(ee, Qe) {
        this.stopped = !0, this.queue.length = 0;
        const je = "page" === ee ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ee) {
          if (Qe.capSent) return;
          Qe.capSent = !0
        } else if (!this.dayFits(Qe, 1, ie(je))) return;
        this.sendCharged(Qe, je, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ee, Qe, je) {
        return ee.lines + Qe <= this.claim.perClientLines && ee.bytes + je <= this.dayBytes()
      }
      readDays() {
        var ee;
        return null !== (ee = this.deps.storage.getItem(le)) && void 0 !== ee ? ee : {}
      }
      readDay() {
        const ee = new Date(this.deps.now()).toISOString().slice(0, 10),
          Qe = this.readDays()[this.claim.claimId];
        return (null === Qe || void 0 === Qe ? void 0 : Qe.day) === ee ? Qe : {
          day: ee,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ee) {
        const Qe = Object.fromEntries(Object.entries(this.readDays()).filter((Qe => {
          let [, je] = Qe;
          return je.day === ee.day
        })));
        return Qe[this.claim.claimId] = ee, this.deps.storage.setItem(le, Qe)
      }
      sendCharged(ee, Qe, je, le) {
        const Me = ie(Qe);
        return ee.lines += je, ee.bytes += Me, this.writeDay(ee) ? (this.pageLines += je, this.pageBytes += Me, this.lastSentMs = this.deps.now(), this.deps.send(Qe, {
          diag_kind: le
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);