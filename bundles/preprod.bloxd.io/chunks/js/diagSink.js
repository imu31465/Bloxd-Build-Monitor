export const id = 40;
export const ids = [40];
export const modules = {
  39444: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      DUMP_GAP_MS: () => oF,
      DiagSink: () => QF,
      ITEM_GAP_MS: () => sF,
      ITEM_METADATA_BYTES: () => bF,
      MAX_LINE_CHARS: () => uF,
      MAX_MESSAGE_BYTES: () => AF
    });
    const KF = "bloxdDiagSinkDays",
      sF = 4e4,
      AF = 2048,
      uF = 400,
      iF = 262144,
      bF = 1500,
      oF = 6e5,
      rF = new TextEncoder;

    function GF(FF) {
      return rF.encode(FF).length
    }

    function kF(FF) {
      return bF + GF(FF)
    }
    class QF {
      constructor(FF, cF) {
        this.claim = FF, this.deps = cF, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = cF.now()
      }
      start() {
        setInterval((() => {
          this.mG()
        }), sF), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(FF) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(FF) {
          const cF = FF.replace(/\n/g, " | ");
          if (cF.length <= uF) return cF;
          let IF = uF - 3;
          const KF = cF.charCodeAt(IF - 1);
          return KF >= 55296 && KF <= 56319 && IF--, `${cF.slice(0,IF)}...`
        }(FF)) : this.dropped = !0)
      }
      mG() {
        this.deps.now() - this.lastDumpMs >= oF && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < sF - 1e3) return;
        const FF = this.readDay(),
          cF = [];
        let IF = 0,
          KF = null;
        for (const sF of this.queue) {
          const uF = GF(sF) + (cF.length > 0 ? 1 : 0);
          if (IF + uF > AF) break;
          const oF = bF + IF + uF;
          if (this.pageBytes + oF > iF) {
            KF = "page";
            break
          }
          if (!this.dayFits(FF, cF.length + 1, oF)) {
            KF = "day";
            break
          }
          cF.push(sF), IF += uF
        }
        null === KF && this.dropped && cF.length === this.queue.length && (KF = "page"), this.queue.splice(0, cF.length), cF.length > 0 && !this.sendCharged(FF, cF.join("\n"), cF.length, "lines") || null !== KF && this.stopAt(KF, FF)
      }
      queueDumps() {
        for (const [FF, cF] of this.deps.dumps()) {
          const IF = cF.split("\n").slice(0, 20),
            KF = IF.join("\n");
          if (this.sentDumps.get(FF) !== KF) {
            this.sentDumps.set(FF, KF);
            for (const cF of IF) this.add(`[dump:${FF}] ${cF}`)
          }
        }
      }
      stopAt(FF, cF) {
        this.stopped = !0, this.queue.length = 0;
        const IF = "page" === FF ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === FF) {
          if (cF.capSent) return;
          cF.capSent = !0
        } else if (!this.dayFits(cF, 1, kF(IF))) return;
        this.sendCharged(cF, IF, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(FF, cF, IF) {
        return FF.lines + cF <= this.claim.perClientLines && FF.bytes + IF <= this.dayBytes()
      }
      readDays() {
        var FF;
        return null !== (FF = this.deps.storage.getItem(KF)) && void 0 !== FF ? FF : {}
      }
      readDay() {
        const FF = new Date(this.deps.now()).toISOString().slice(0, 10),
          cF = this.readDays()[this.claim.claimId];
        return (null === cF || void 0 === cF ? void 0 : cF.day) === FF ? cF : {
          day: FF,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(FF) {
        const cF = Object.fromEntries(Object.entries(this.readDays()).filter((cF => {
          let [, IF] = cF;
          return IF.day === FF.day
        })));
        return cF[this.claim.claimId] = FF, this.deps.storage.setItem(KF, cF)
      }
      sendCharged(FF, cF, IF, KF) {
        const sF = kF(cF);
        return FF.lines += IF, FF.bytes += sF, this.writeDay(FF) ? (this.pageLines += IF, this.pageBytes += sF, this.lastSentMs = this.deps.now(), this.deps.send(cF, {
          diag_kind: KF
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);