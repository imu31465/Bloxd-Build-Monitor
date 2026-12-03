export const id = 40;
export const ids = [40];
export const modules = {
  39756: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      DUMP_GAP_MS: () => dU,
      DiagSink: () => KU,
      ITEM_GAP_MS: () => aU,
      ITEM_METADATA_BYTES: () => NU,
      MAX_LINE_CHARS: () => pU,
      MAX_MESSAGE_BYTES: () => gU
    });
    const tU = "bloxdDiagSinkDays",
      aU = 4e4,
      gU = 2048,
      pU = 400,
      nU = 262144,
      NU = 1500,
      dU = 6e5,
      AU = new TextEncoder;

    function oU(UU) {
      return AU.encode(UU).length
    }

    function WU(UU) {
      return NU + oU(UU)
    }
    class KU {
      constructor(UU, uU) {
        this.claim = UU, this.deps = uU, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = uU.now()
      }
      start() {
        setInterval((() => {
          this.Bo()
        }), aU), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(UU) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(UU) {
          const uU = UU.replace(/\n/g, " | ");
          if (uU.length <= pU) return uU;
          let FU = pU - 3;
          const tU = uU.charCodeAt(FU - 1);
          return tU >= 55296 && tU <= 56319 && FU--, `${uU.slice(0,FU)}...`
        }(UU)) : this.dropped = !0)
      }
      Bo() {
        this.deps.now() - this.lastDumpMs >= dU && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < aU - 1e3) return;
        const UU = this.readDay(),
          uU = [];
        let FU = 0,
          tU = null;
        for (const aU of this.queue) {
          const pU = oU(aU) + (uU.length > 0 ? 1 : 0);
          if (FU + pU > gU) break;
          const dU = NU + FU + pU;
          if (this.pageBytes + dU > nU) {
            tU = "page";
            break
          }
          if (!this.dayFits(UU, uU.length + 1, dU)) {
            tU = "day";
            break
          }
          uU.push(aU), FU += pU
        }
        null === tU && this.dropped && uU.length === this.queue.length && (tU = "page"), this.queue.splice(0, uU.length), uU.length > 0 && !this.sendCharged(UU, uU.join("\n"), uU.length, "lines") || null !== tU && this.stopAt(tU, UU)
      }
      queueDumps() {
        for (const [UU, uU] of this.deps.dumps()) {
          const FU = uU.split("\n").slice(0, 20),
            tU = FU.join("\n");
          if (this.sentDumps.get(UU) !== tU) {
            this.sentDumps.set(UU, tU);
            for (const uU of FU) this.add(`[dump:${UU}] ${uU}`)
          }
        }
      }
      stopAt(UU, uU) {
        this.stopped = !0, this.queue.length = 0;
        const FU = "page" === UU ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === UU) {
          if (uU.capSent) return;
          uU.capSent = !0
        } else if (!this.dayFits(uU, 1, WU(FU))) return;
        this.sendCharged(uU, FU, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(UU, uU, FU) {
        return UU.lines + uU <= this.claim.perClientLines && UU.bytes + FU <= this.dayBytes()
      }
      readDays() {
        var UU;
        return null !== (UU = this.deps.storage.getItem(tU)) && void 0 !== UU ? UU : {}
      }
      readDay() {
        const UU = new Date(this.deps.now()).toISOString().slice(0, 10),
          uU = this.readDays()[this.claim.claimId];
        return (null === uU || void 0 === uU ? void 0 : uU.day) === UU ? uU : {
          day: UU,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(UU) {
        const uU = Object.fromEntries(Object.entries(this.readDays()).filter((uU => {
          let [, FU] = uU;
          return FU.day === UU.day
        })));
        return uU[this.claim.claimId] = UU, this.deps.storage.setItem(tU, uU)
      }
      sendCharged(UU, uU, FU, tU) {
        const aU = WU(uU);
        return UU.lines += FU, UU.bytes += aU, this.writeDay(UU) ? (this.pageLines += FU, this.pageBytes += aU, this.lastSentMs = this.deps.now(), this.deps.send(uU, {
          diag_kind: tU
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);