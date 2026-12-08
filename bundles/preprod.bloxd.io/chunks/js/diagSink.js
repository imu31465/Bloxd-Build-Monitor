export const id = 40;
export const ids = [40];
export const modules = {
  40122: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      DUMP_GAP_MS: () => wP,
      DiagSink: () => vP,
      ITEM_GAP_MS: () => fP,
      ITEM_METADATA_BYTES: () => lP,
      MAX_LINE_CHARS: () => SP,
      MAX_MESSAGE_BYTES: () => sP
    });
    const AP = "bloxdDiagSinkDays",
      fP = 4e4,
      sP = 2048,
      SP = 400,
      GP = 262144,
      lP = 1500,
      wP = 6e5,
      IP = new TextEncoder;

    function gP(PP) {
      return IP.encode(PP).length
    }

    function jP(PP) {
      return lP + gP(PP)
    }
    class vP {
      constructor(PP, JP) {
        this.claim = PP, this.deps = JP, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = JP.now()
      }
      start() {
        setInterval((() => {
          this.cg()
        }), fP), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(PP) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(PP) {
          const JP = PP.replace(/\n/g, " | ");
          if (JP.length <= SP) return JP;
          let RP = SP - 3;
          const AP = JP.charCodeAt(RP - 1);
          return AP >= 55296 && AP <= 56319 && RP--, `${JP.slice(0,RP)}...`
        }(PP)) : this.dropped = !0)
      }
      cg() {
        this.deps.now() - this.lastDumpMs >= wP && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < fP - 1e3) return;
        const PP = this.readDay(),
          JP = [];
        let RP = 0,
          AP = null;
        for (const fP of this.queue) {
          const SP = gP(fP) + (JP.length > 0 ? 1 : 0);
          if (RP + SP > sP) break;
          const wP = lP + RP + SP;
          if (this.pageBytes + wP > GP) {
            AP = "page";
            break
          }
          if (!this.dayFits(PP, JP.length + 1, wP)) {
            AP = "day";
            break
          }
          JP.push(fP), RP += SP
        }
        null === AP && this.dropped && JP.length === this.queue.length && (AP = "page"), this.queue.splice(0, JP.length), JP.length > 0 && !this.sendCharged(PP, JP.join("\n"), JP.length, "lines") || null !== AP && this.stopAt(AP, PP)
      }
      queueDumps() {
        for (const [PP, JP] of this.deps.dumps()) {
          const RP = JP.split("\n").slice(0, 20),
            AP = RP.join("\n");
          if (this.sentDumps.get(PP) !== AP) {
            this.sentDumps.set(PP, AP);
            for (const JP of RP) this.add(`[dump:${PP}] ${JP}`)
          }
        }
      }
      stopAt(PP, JP) {
        this.stopped = !0, this.queue.length = 0;
        const RP = "page" === PP ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === PP) {
          if (JP.capSent) return;
          JP.capSent = !0
        } else if (!this.dayFits(JP, 1, jP(RP))) return;
        this.sendCharged(JP, RP, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(PP, JP, RP) {
        return PP.lines + JP <= this.claim.perClientLines && PP.bytes + RP <= this.dayBytes()
      }
      readDays() {
        var PP;
        return null !== (PP = this.deps.storage.getItem(AP)) && void 0 !== PP ? PP : {}
      }
      readDay() {
        const PP = new Date(this.deps.now()).toISOString().slice(0, 10),
          JP = this.readDays()[this.claim.claimId];
        return (null === JP || void 0 === JP ? void 0 : JP.day) === PP ? JP : {
          day: PP,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(PP) {
        const JP = Object.fromEntries(Object.entries(this.readDays()).filter((JP => {
          let [, RP] = JP;
          return RP.day === PP.day
        })));
        return JP[this.claim.claimId] = PP, this.deps.storage.setItem(AP, JP)
      }
      sendCharged(PP, JP, RP, AP) {
        const fP = jP(JP);
        return PP.lines += RP, PP.bytes += fP, this.writeDay(PP) ? (this.pageLines += RP, this.pageBytes += fP, this.lastSentMs = this.deps.now(), this.deps.send(JP, {
          diag_kind: AP
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);