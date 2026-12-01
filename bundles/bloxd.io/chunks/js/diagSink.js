export const id = 39;
export const ids = [39];
export const modules = {
  38950: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      DUMP_GAP_MS: () => ge,
      DiagSink: () => ie,
      ITEM_GAP_MS: () => fe,
      ITEM_METADATA_BYTES: () => Fe,
      MAX_LINE_CHARS: () => Ne,
      MAX_MESSAGE_BYTES: () => Ee
    });
    const Be = "bloxdDiagSinkDays",
      fe = 4e4,
      Ee = 2048,
      Ne = 400,
      Qe = 262144,
      Fe = 1500,
      ge = 6e5,
      Ue = new TextEncoder;

    function Ke(ee) {
      return Ue.encode(ee).length
    }

    function ke(ee) {
      return Fe + Ke(ee)
    }
    class ie {
      constructor(ee, Me) {
        this.claim = ee, this.deps = Me, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Me.now()
      }
      start() {
        setInterval((() => {
          this.IK()
        }), fe), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ee) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(ee) {
          const Me = ee.replace(/\n/g, " | ");
          if (Me.length <= Ne) return Me;
          let Pe = Ne - 3;
          const Be = Me.charCodeAt(Pe - 1);
          return Be >= 55296 && Be <= 56319 && Pe--, `${Me.slice(0,Pe)}...`
        }(ee)) : this.dropped = !0)
      }
      IK() {
        this.deps.now() - this.lastDumpMs >= ge && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < fe - 1e3) return;
        const ee = this.readDay(),
          Me = [];
        let Pe = 0,
          Be = null;
        for (const fe of this.queue) {
          const Ne = Ke(fe) + (Me.length > 0 ? 1 : 0);
          if (Pe + Ne > Ee) break;
          const ge = Fe + Pe + Ne;
          if (this.pageBytes + ge > Qe) {
            Be = "page";
            break
          }
          if (!this.dayFits(ee, Me.length + 1, ge)) {
            Be = "day";
            break
          }
          Me.push(fe), Pe += Ne
        }
        null === Be && this.dropped && Me.length === this.queue.length && (Be = "page"), this.queue.splice(0, Me.length), Me.length > 0 && !this.sendCharged(ee, Me.join("\n"), Me.length, "lines") || null !== Be && this.stopAt(Be, ee)
      }
      queueDumps() {
        for (const [ee, Me] of this.deps.dumps()) {
          const Pe = Me.split("\n").slice(0, 20),
            Be = Pe.join("\n");
          if (this.sentDumps.get(ee) !== Be) {
            this.sentDumps.set(ee, Be);
            for (const Me of Pe) this.add(`[dump:${ee}] ${Me}`)
          }
        }
      }
      stopAt(ee, Me) {
        this.stopped = !0, this.queue.length = 0;
        const Pe = "page" === ee ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ee) {
          if (Me.capSent) return;
          Me.capSent = !0
        } else if (!this.dayFits(Me, 1, ke(Pe))) return;
        this.sendCharged(Me, Pe, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ee, Me, Pe) {
        return ee.lines + Me <= this.claim.perClientLines && ee.bytes + Pe <= this.dayBytes()
      }
      readDays() {
        var ee;
        return null !== (ee = this.deps.storage.getItem(Be)) && void 0 !== ee ? ee : {}
      }
      readDay() {
        const ee = new Date(this.deps.now()).toISOString().slice(0, 10),
          Me = this.readDays()[this.claim.claimId];
        return (null === Me || void 0 === Me ? void 0 : Me.day) === ee ? Me : {
          day: ee,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ee) {
        const Me = Object.fromEntries(Object.entries(this.readDays()).filter((Me => {
          let [, Pe] = Me;
          return Pe.day === ee.day
        })));
        return Me[this.claim.claimId] = ee, this.deps.storage.setItem(Be, Me)
      }
      sendCharged(ee, Me, Pe, Be) {
        const fe = ke(Me);
        return ee.lines += Pe, ee.bytes += fe, this.writeDay(ee) ? (this.pageLines += Pe, this.pageBytes += fe, this.lastSentMs = this.deps.now(), this.deps.send(Me, {
          diag_kind: Be
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);