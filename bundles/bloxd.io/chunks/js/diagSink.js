export const id = 37;
export const ids = [37];
export const modules = {
  38589: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      DUMP_GAP_MS: () => vC,
      DiagSink: () => kC,
      ITEM_GAP_MS: () => aC,
      ITEM_METADATA_BYTES: () => LC,
      MAX_LINE_CHARS: () => AC,
      MAX_MESSAGE_BYTES: () => PC
    });
    const oC = "bloxdDiagSinkDays",
      aC = 4e4,
      PC = 2048,
      AC = 400,
      KC = 262144,
      LC = 1500,
      vC = 6e5,
      bC = new TextEncoder;

    function cC(CC) {
      return bC.encode(CC).length
    }

    function hC(CC) {
      return LC + cC(CC)
    }
    class kC {
      constructor(CC, DC) {
        this.claim = CC, this.deps = DC, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = DC.now()
      }
      start() {
        setInterval((() => {
          this.jc()
        }), aC), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(CC) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(CC) {
          const DC = CC.replace(/\n/g, " | ");
          if (DC.length <= AC) return DC;
          let lC = AC - 3;
          const oC = DC.charCodeAt(lC - 1);
          return oC >= 55296 && oC <= 56319 && lC--, `${DC.slice(0,lC)}...`
        }(CC)) : this.dropped = !0)
      }
      jc() {
        this.deps.now() - this.lastDumpMs >= vC && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < aC - 1e3) return;
        const CC = this.readDay(),
          DC = [];
        let lC = 0,
          oC = null;
        for (const aC of this.queue) {
          const AC = cC(aC) + (DC.length > 0 ? 1 : 0);
          if (lC + AC > PC) break;
          const vC = LC + lC + AC;
          if (this.pageBytes + vC > KC) {
            oC = "page";
            break
          }
          if (!this.dayFits(CC, DC.length + 1, vC)) {
            oC = "day";
            break
          }
          DC.push(aC), lC += AC
        }
        null === oC && this.dropped && DC.length === this.queue.length && (oC = "page"), this.queue.splice(0, DC.length), DC.length > 0 && !this.sendCharged(CC, DC.join("\n"), DC.length, "lines") || null !== oC && this.stopAt(oC, CC)
      }
      queueDumps() {
        for (const [CC, DC] of this.deps.dumps()) {
          const lC = DC.split("\n").slice(0, 20),
            oC = lC.join("\n");
          if (this.sentDumps.get(CC) !== oC) {
            this.sentDumps.set(CC, oC);
            for (const DC of lC) this.add(`[dump:${CC}] ${DC}`)
          }
        }
      }
      stopAt(CC, DC) {
        this.stopped = !0, this.queue.length = 0;
        const lC = "page" === CC ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === CC) {
          if (DC.capSent) return;
          DC.capSent = !0
        } else if (!this.dayFits(DC, 1, hC(lC))) return;
        this.sendCharged(DC, lC, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(CC, DC, lC) {
        return CC.lines + DC <= this.claim.perClientLines && CC.bytes + lC <= this.dayBytes()
      }
      readDays() {
        var CC;
        return null !== (CC = this.deps.storage.getItem(oC)) && void 0 !== CC ? CC : {}
      }
      readDay() {
        const CC = new Date(this.deps.now()).toISOString().slice(0, 10),
          DC = this.readDays()[this.claim.claimId];
        return (null === DC || void 0 === DC ? void 0 : DC.day) === CC ? DC : {
          day: CC,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(CC) {
        const DC = Object.fromEntries(Object.entries(this.readDays()).filter((DC => {
          let [, lC] = DC;
          return lC.day === CC.day
        })));
        return DC[this.claim.claimId] = CC, this.deps.storage.setItem(oC, DC)
      }
      sendCharged(CC, DC, lC, oC) {
        const aC = hC(DC);
        return CC.lines += lC, CC.bytes += aC, this.writeDay(CC) ? (this.pageLines += lC, this.pageBytes += aC, this.lastSentMs = this.deps.now(), this.deps.send(DC, {
          diag_kind: oC
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);