export const id = 83;
export const ids = [83];
export const modules = {
  10377: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Qk,
      h: () => yk,
      j: () => xk,
      l: () => ck,
      n: () => Pk
    });
    var Xk = Ck(10393),
      Sk = Ck(1788),
      Tk = Ck(34),
      wk = Ck(814),
      ik = Ck(1541),
      Gk = Ck(2453),
      Vk = Ck(10385),
      Yk = Ck(2560),
      dk = Ck(1777),
      uk = Ck(1753);
    const Kk = 216e5,
      Qk = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      Jk = "gameServerRoute";

    function Pk(kk, ek) {
      return kk.replace(/\/\/[^/:?]+/, `//${ek}`)
    }

    function xk(kk) {
      return new URL(kk).hostname
    }
    async function ck(kk, ek) {
      const Ck = performance.now(),
        Xk = await (0, ik.u)(kk, {
          cache: "no-store"
        }, ek, (async kk => {
          const ek = Math.round(performance.now() - Ck);
          return {
            answer: await Ak(kk),
            ms: ek
          }
        }));
      return null !== Xk && void 0 !== Xk ? Xk : {
        answer: "none",
        ms: 0
      }
    }
    async function Ak(kk) {
      if (!kk.ok) {
        const ek = await kk.text().catch((() => ""));
        return 403 === kk.status && ek === Xk.e ? "ipv6Refused" : "other"
      }
      const ek = await kk.json().catch((() => null));
      return "object" === typeof ek && null !== ek && Number.isFinite(ek.version) ? "ours" : "other"
    }
    const yk = new class {
      constructor(kk) {
        this.deps = kk, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(kk) {
        return (0, Xk.q)(kk) && this.holdsAlias() ? (0, Xk.i)(kk) : kk
      }
      async afterJoinFailed(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const Sk = xk(kk);
        return (0, Xk.m)(Sk) ? await this.afterAliasJoinFailed(Sk, ek, Ck) : void 0 !== ek.gameServerUnreachable && this.checksJoinsTo(Sk) && this.settle(await this.check(Sk)) ? "reroute" : null
      }
      afterAttemptFailed(kk, ek) {
        let {
          joinFailure: Ck
        } = ek;
        this.deps.enabled && void 0 !== Ck && "refused" !== Ck.at && (0, Xk.q)(xk(kk)) && this.deps.report("game_server_route", `direct_join_failed:${Ck.at}`, Ck.code)
      }
      async afterEarlySilence(kk, ek) {
        const Ck = xk(kk),
          Sk = this.stored();
        if ((0, Xk.m)(Ck) && "cloudflare" === (null === Sk || void 0 === Sk ? void 0 : Sk.route) && Sk.until - this.deps.now() <= Kk && this.deps.storage.removeItem(Jk), !this.deps.enabled || !(0, Xk.q)(Ck)) return null;
        const Tk = (0, Xk.i)(Ck),
          wk = this.probeHost(Tk, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: ik
        } = await wk;
        return "ours" !== ik ? "none" === ik ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", ek), Pk(kk, Tk))
      }
      afterCarried(kk) {
        this.deps.report("game_server_route", "early_silence_carried", kk), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + Kk
        })
      }
      holdsAlias() {
        return this.deps.enabled && "cloudflare" === this.heldRoute()
      }
      aliasFailurePending() {
        return null !== this.aliasFailedAt
      }
      hasAutoRetry() {
        return this.autoRetriesLeft > 0
      }
      takeAutoRetry() {
        return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
      }
      async waitToRetry(kk) {
        const ek = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(ek, kk).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(kk) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", kk)
      }
      afterAutoRetryFailed(kk) {
        if (!this.deps.enabled) return;
        if (null === kk) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: ek
        } = kk;
        void 0 === ek ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === ek.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", ek.code) : this.deps.report("game_server_route", `cf_retry_failed:${ek.at}`, ek.code)
      }
      afterMatchmade(kk) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const ek = (0, Xk.m)(xk(kk));
        this.deps.report("game_server_route", ek ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(kk, ek, Ck) {
        const Xk = xk(kk);
        if (!this.deps.enabled || !this.checksJoinsTo(Xk) || !await this.deps.seatLegs.whenSlow(ek)) return null;
        const Sk = this.deps.seatLegs.answered,
          Tk = await this.check(Xk);
        return Ck() ? this.settle(Tk) ? "blocked" : "reported" : "blocked" !== Tk.outcome || ek.aborted || this.deps.seatLegs.answered !== Sk ? null : (this.settle(Tk), "blocked")
      }
      afterAliasJoinLeft(kk) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", kk)
      }
      afterJoined(kk) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const ek = xk(kk),
          Ck = (0, Xk.m)(ek);
        if (!Ck && !(0, Xk.q)(ek)) return;
        Ck && this.deps.report("game_server_route", "cf_join", 0);
        const Sk = Ck || this.deps.random() < .01,
          Tk = this.deps.sampledPage && !this.directRttTimed;
        if (!Sk && !Tk) return;
        this.directRttTimed = !0;
        const wk = Ck ? (0, Xk.j)(ek) : ek;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(wk, "direct", "direct_failed"), Sk && await this.reportRtt((0, Xk.i)(wk), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(kk, ek, Ck) {
        var Xk;
        let {
          gameServerUnreachable: Sk,
          joinFailure: Tk
        } = ek;
        return void 0 === Tk ? null : "refused" === Tk.at ? (this.deps.report("game_server_route", "cf_join_refused", Tk.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Tk.at}`, Tk.code), null !== Ck && this.deps.report("game_server_route", "cf_failed_since_route", Ck), this.aliasFailedAt = this.deps.now(), void 0 === Sk ? null : "cloudflare" === (null === (Xk = this.stored()) || void 0 === Xk ? void 0 : Xk.route) && "ours" === (await this.probeHost(kk)).answer ? "cloudflare" === this.heldRoute() && Qk.has(Tk.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(kk) {
        return (0, Xk.q)(kk) && "direct" !== this.heldRoute()
      }
      settle(kk) {
        let {
          outcome: ek,
          cfMs: Ck
        } = kk;
        return this.deps.report("game_server_route", ek, Ck), "blocked" === ek && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(kk) {
        const ek = this.probeHost((0, Xk.i)(kk));
        if ("none" !== (await this.probeHost(kk)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Ck,
          ms: Sk
        } = await ek;
        return "ours" !== Ck && "ipv6Refused" !== Ck ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(kk)).answer ? {
          outcome: "direct_reachable",
          cfMs: Sk
        } : {
          outcome: "ipv6Refused" === Ck ? "blocked_ipv6" : "blocked",
          cfMs: Sk
        }
      }
      async reportRtt(kk, ek, Ck) {
        const Xk = "ours" === (await this.probeHost(kk)).answer ? await this.probeHost(kk) : null;
        "ours" === (null === Xk || void 0 === Xk ? void 0 : Xk.answer) ? this.deps.report("game_server_rtt", ek, Xk.ms): this.deps.report("game_server_rtt", Ck, 0)
      }
      probeHost(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${kk}/version`, ek)
      }
      stored() {
        return function(kk) {
          if ("object" !== typeof kk || null === kk) return null;
          const {
            route: ek,
            until: Ck
          } = kk;
          return "cloudflare" !== ek && "direct" !== ek || "number" !== typeof Ck ? null : {
            route: ek,
            until: Ck
          }
        }(this.deps.storage.getItem(Jk))
      }
      heldRoute() {
        const kk = this.stored();
        return null !== kk && kk.until > this.deps.now() ? kk.route : null
      }
      store(kk) {
        this.deps.storage.setItem(Jk, kk)
      }
    }({
      storage: Tk.f,
      silenceSwitchOff: () => (0, uk.e)(Sk.o, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: ck,
      report: Yk.M,
      sampledPage: dk.b,
      enabled: !(0, wk.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: kk => new Promise((ek => {
        setTimeout(ek, kk)
      })),
      sleep: Gk.c,
      seatLegs: Vk.h
    })
  },
  44672: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      f: () => Yk
    });
    const Xk = new TextDecoder;

    function Sk(kk) {
      const ek = new Tk(kk),
        Ck = ek.value();
      if (ek.at !== kk.length) throw new Error(`msgpack: ${kk.length-ek.at} bytes after the value`);
      return Ck
    }
    class Tk {
      constructor(kk) {
        this.bytes = kk, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(kk.buffer, kk.byteOffset, kk.byteLength)
      }
      value() {
        const kk = this.u8();
        if (kk <= 127) return kk;
        if (kk >= 224) return kk - 256;
        if (kk >= 128 && kk <= 143) return this.map(15 & kk);
        if (kk >= 144 && kk <= 159) return this.array(15 & kk);
        if (kk >= 160 && kk <= 191) return this.str(31 & kk);
        switch (kk) {
          case 192:
            return null;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            return this.bin(this.u8());
          case 197:
            return this.bin(this.u16());
          case 198:
            return this.bin(this.u32());
          case 199:
            return this.ext(this.u8());
          case 200:
            return this.ext(this.u16());
          case 201:
            return this.ext(this.u32());
          case 202:
            return this.view.getFloat32(this.take(4), !1);
          case 203:
            return this.view.getFloat64(this.take(8), !1);
          case 204:
            return this.u8();
          case 205:
            return this.u16();
          case 206:
            return this.u32();
          case 207:
            return this.int64(!1);
          case 208:
            return this.view.getInt8(this.take(1));
          case 209:
            return this.view.getInt16(this.take(2), !1);
          case 210:
            return this.view.getInt32(this.take(4), !1);
          case 211:
            return this.int64(!0);
          case 212:
            return this.ext(1);
          case 213:
            return this.ext(2);
          case 214:
            return this.ext(4);
          case 215:
            return this.ext(8);
          case 216:
            return this.ext(16);
          case 217:
            return this.str(this.u8());
          case 218:
            return this.str(this.u16());
          case 219:
            return this.str(this.u32());
          case 220:
            return this.array(this.u16());
          case 221:
            return this.array(this.u32());
          case 222:
            return this.map(this.u16());
          case 223:
            return this.map(this.u32());
          default:
            throw new Error(`msgpack: unknown byte 0x${kk.toString(16)} at ${this.at-1}`)
        }
      }
      take(kk) {
        const ek = this.at;
        if (ek + kk > this.bytes.length) throw new Error(`msgpack: ${kk} bytes past the end at ${ek}`);
        return this.at = ek + kk, ek
      }
      u8() {
        return this.view.getUint8(this.take(1))
      }
      u16() {
        return this.view.getUint16(this.take(2), !1)
      }
      u32() {
        return this.view.getUint32(this.take(4), !1)
      }
      int64(kk) {
        const ek = this.take(8);
        return kk ? this.view.getBigInt64(ek, !1) : this.view.getBigUint64(ek, !1)
      }
      str(kk) {
        const ek = this.take(kk),
          Ck = this.bytes;
        if (kk < 16) {
          let Sk = "";
          for (let Tk = ek; Tk < ek + kk; Tk++) {
            const wk = Ck[Tk];
            if (wk >= 128) return Xk.decode(Ck.subarray(ek, ek + kk));
            Sk += String.fromCharCode(wk)
          }
          return Sk
        }
        return Xk.decode(Ck.subarray(ek, ek + kk))
      }
      bin(kk) {
        const ek = this.take(kk);
        return this.bytes.subarray(ek, ek + kk)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(kk) {
        this.enter();
        const ek = [];
        for (let Ck = 0; Ck < kk; Ck++) ek.push(this.value());
        return this.depth--, ek
      }
      map(kk) {
        this.enter();
        const ek = {};
        for (let Ck = 0; Ck < kk; Ck++) {
          const kk = this.value(),
            Ck = this.value();
          ek["__proto__" === kk ? "__proto_" : String(kk)] = Ck
        }
        return this.depth--, ek
      }
      ext(kk) {
        const ek = this.view.getInt8(this.take(1)),
          Ck = this.take(kk);
        if (0 !== ek) {
          if (-1 === ek) {
            if (1 === kk) return new Date(NaN);
            if (4 === kk) return new Date(1e3 * this.view.getUint32(Ck, !1));
            if (8 === kk) {
              const kk = this.view.getUint32(Ck, !1),
                ek = kk >>> 2,
                Xk = 4294967296 * (3 & kk) + this.view.getUint32(Ck + 4, !1);
              return new Date(1e3 * Xk + ek / 1e6)
            }
            if (12 === kk) {
              const kk = this.view.getUint32(Ck, !1),
                ek = 4294967296 * this.view.getInt32(Ck + 4, !1) + this.view.getUint32(Ck + 8, !1);
              return new Date(1e3 * ek + kk / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${ek} of ${kk} bytes`)
        }
      }
    }
    const wk = new TextEncoder,
      ik = -(2n ** 63n),
      Gk = 2n ** 63n - 1n,
      Vk = 2n ** 64n - 1n;

    function Yk(kk) {
      const ek = new dk;
      return ek.value(kk, 0), ek.bytes()
    }
    class dk {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(kk, ek) {
        if (ek > 512) throw new Error("msgpack: nested too deep");
        switch (typeof kk) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(kk ? 195 : 194);
          case "number":
            return void this.number(kk);
          case "bigint":
            return void this.bigint(kk);
          case "string":
            return void this.string(kk);
          case "object":
            if (null === kk) this.u8(192);
            else if (kk instanceof Uint8Array) this.head(kk.length, 196, -1, 197, 198), this.room(kk.length), this.buf.set(kk, this.at), this.at += kk.length;
            else if (Array.isArray(kk)) {
              this.head(kk.length, 220, 144, 220, 221);
              for (const Ck of kk) this.value(Ck, ek + 1)
            } else {
              var Ck, Xk;
              if (Object.getPrototypeOf(kk) !== Object.prototype && null !== Object.getPrototypeOf(kk)) throw new Error(`msgpack: can't encode a ${null!==(Ck=null===(Xk=kk.constructor)||void 0===Xk?void 0:Xk.name)&&void 0!==Ck?Ck:"object"}`);
              {
                const Ck = Object.keys(kk);
                this.head(Ck.length, 222, 128, 222, 223);
                for (const Xk of Ck) this.string(Xk), this.value(kk[Xk], ek + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof kk)
        }
      }
      number(kk) {
        Number.isInteger(kk) && kk >= -2147483648 && kk <= 4294967295 ? kk >= 0 ? kk < 128 ? this.u8(kk) : kk < 256 ? (this.u8(204), this.u8(kk)) : kk < 65536 ? (this.u8(205), this.u16(kk)) : (this.u8(206), this.u32(kk)) : kk >= -32 ? this.u8(kk + 256) : kk >= -128 ? (this.u8(208), this.u8(kk + 256)) : kk >= -32768 ? (this.u8(209), this.u16(kk + 65536)) : (this.u8(210), this.u32(kk >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, kk, !1), this.at += 8)
      }
      bigint(kk) {
        const ek = kk >= ik && kk <= Gk;
        if (!ek && (kk < 0n || kk > Vk)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(ek ? 211 : 207), this.room(8), ek ? this.view.setBigInt64(this.at, kk, !1) : this.view.setBigUint64(this.at, kk, !1), this.at += 8
      }
      string(kk) {
        const ek = wk.encode(kk);
        this.head(ek.length, 217, 160, 218, 219), this.room(ek.length), this.buf.set(ek, this.at), this.at += ek.length
      }
      head(kk, ek, Ck, Xk, Sk) {
        Ck >= 0 && kk < (160 === Ck ? 32 : 16) ? this.u8(Ck | kk) : ek !== Xk && kk < 256 ? (this.u8(ek), this.u8(kk)) : kk < 65536 ? (this.u8(Xk), this.u16(kk)) : (this.u8(Sk), this.u32(kk))
      }
      room(kk) {
        if (this.at + kk <= this.buf.length) return;
        let ek = 2 * this.buf.length;
        for (; ek < this.at + kk;) ek *= 2;
        const Ck = new Uint8Array(ek);
        Ck.set(this.buf.subarray(0, this.at)), this.buf = Ck, this.view = new DataView(Ck.buffer)
      }
      u8(kk) {
        this.room(1), this.buf[this.at++] = kk
      }
      u16(kk) {
        this.room(2), this.view.setUint16(this.at, kk, !1), this.at += 2
      }
      u32(kk) {
        this.room(4), this.view.setUint32(this.at, kk, !1), this.at += 4
      }
    }
  },
  56159: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      gameServerRoute: () => Ak.h,
      joinRoom: () => uk,
      leaveHeldSeat: () => ck,
      reconnectBothWays: () => Zk,
      resumeRoom: () => Qk
    });
    var Xk = Ck(417),
      Sk = Ck(1635),
      Tk = Ck(1541),
      wk = Ck(10385),
      ik = Ck(44672),
      Gk = Ck(8610),
      Vk = Ck(42615),
      Yk = Ck(44892);
    const dk = Uint8Array.of(13, ...(0, ik.f)(Xk.d));
    async function uk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await Kk(kk, ek, Ck)
      } catch (Sk) {
        var Xk;
        const Tk = await (null === (Xk = ek.optionsAfterRefusal) || void 0 === Xk ? void 0 : Xk.call(ek, Sk));
        if (!Tk) throw Sk;
        return Kk(kk, {
          ...ek,
          joinOptions: Tk
        }, {
          ...Ck,
          early: void 0
        })
      }
    }
    async function Kk(kk, ek, Ck) {
      var Xk, Sk;
      const {
        signal: wk
      } = Ck, ik = () => (0, Yk.l)(ek.endpoint, ek.roomName, ek.joinOptions, Ck), {
        early: Gk
      } = Ck, Vk = Gk ? null !== (Xk = await Gk.take(wk)) && void 0 !== Xk ? Xk : await Gk.reserveInstead(ik, wk) : await ik();
      return (0, Tk.x)(wk), null === (Sk = kk.seatTaken) || void 0 === Sk || Sk.call(kk, Vk), xk(kk, ek.endpoint, Vk, Ck, !1)
    }
    async function Qk(kk, ek, Ck, Xk) {
      let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const wk = await (0, Yk.h)(ek, Ck, Xk, Sk);
      return (0, Tk.x)(Sk.signal), xk(kk, ek, wk, Sk, !0)
    }

    function Jk(kk, ek, Ck) {
      const Xk = (0, Yk.p)(kk, ek);
      return Ck.createSocket ? Ck.createSocket(Xk) : new WebSocket(Xk)
    }

    function Pk(kk, ek, Ck) {
      var Xk;
      let Sk = !1;
      return (null !== (Xk = kk.setTimer) && void 0 !== Xk ? Xk : (kk, ek) => {
        setTimeout(kk, ek)
      })((() => {
        Sk || ek()
      }), Ck), () => {
        Sk = !0
      }
    }
    async function xk(kk, ek, Ck, Xk, ik) {
      const {
        signal: Yk
      } = Xk;
      ik || (0, Sk.cb)("wasm_socket_asked", performance.now());
      const uk = Jk(ek, Ck, Xk);
      let Kk = !1,
        Qk = null,
        xk = null;
      const ck = [];
      let Ak = !1,
        yk = !1;
      const Uk = kk => {
        var ek;
        yk = !0, null === (ek = xk) || void 0 === ek || ek.reject(new Vk.d("the room socket closed before the resume", "closed", kk.code))
      };
      ik && uk.addEventListener("close", Uk);
      const Rk = (kk, ek) => {
          var Ck;
          if (kk === (ik ? Gk._.Resumed : Gk._.Activated)) Ak = !0, null === (Ck = xk) || void 0 === Ck || Ck.resolve();
          else if (!ik || kk !== Gk._.ResumeRefused && kk !== Gk._.Activated)
            if (kk === Gk._.Error) {
              var Xk;
              null === (Xk = xk) || void 0 === Xk || Xk.reject(new Vk.d(`the room refused the join (code ${ek})`, "roomError", ek))
            } else {
              var Sk;
              null === (Sk = xk) || void 0 === Sk || Sk.reject(new Vk.d("the room socket closed before the join", "closed", ek, null, Kk))
            }
          else {
            var Tk;
            null === (Tk = xk) || void 0 === Tk || Tk.reject(new Vk.l("the core refused the resume: it held no game"))
          }
        },
        lk = kk.onConnection(((kk, ek, Ck) => {
          null === Qk ? ck.push([kk, ek, Ck]) : kk === Qk && Rk(ek, Ck)
        })),
        pk = kk.attachSocket(uk);
      if (null === pk) throw lk(), new Vk.d("the core could not take the room socket", "attach");
      var nk;
      (Qk = pk, ik) && (null === (nk = Xk.onAttached) || void 0 === nk || nk.call(Xk));
      const fk = ik ? null : new wk.b((() => {
        var ek, Ck;
        null === (ek = kk.flushNet) || void 0 === ek || ek.call(kk), null === (Ck = xk) || void 0 === Ck || Ck.reject(new wk.e(Kk ? "socket" : "socket_unopened"))
      }));
      uk.addEventListener("open", (() => {
        Kk = !0, null === fk || void 0 === fk || fk.socketOpened()
      }), {
        once: !0
      });
      let Zk = !1;
      const ak = () => {
        if (Zk) return;
        if (Zk = !0, lk(), ik && (uk.removeEventListener("close", Uk), !Ak && !(null !== Yk && void 0 !== Yk && Yk.aborted && (0, Tk.h)(Yk) instanceof Vk.p))) return void(yk || kk.closeSocket(pk));
        Ak && kk.leaveRoom(pk) || kk.sendRaw(pk, Vk.i) ? Pk(Xk, (() => {
          kk.closeSocket(pk)
        }), Vk.e) : kk.closeSocket(pk)
      };
      try {
        await new Promise(((ek, Ck) => {
          const Xk = () => {
            var ek;
            ik && (null === (ek = kk.flushNet) || void 0 === ek || ek.call(kk));
            Ck((0, Tk.h)(Yk))
          };
          null === Yk || void 0 === Yk || Yk.addEventListener("abort", Xk, {
            once: !0
          }), xk = {
            resolve: () => {
              null === Yk || void 0 === Yk || Yk.removeEventListener("abort", Xk), ek()
            },
            reject: kk => {
              null === Yk || void 0 === Yk || Yk.removeEventListener("abort", Xk), Ck(kk)
            }
          };
          for (const [kk, Sk, Tk] of ck.splice(0)) kk === Qk && Rk(Sk, Tk)
        })), null === fk || void 0 === fk || fk.answered()
      } catch (qk) {
        throw ak(), qk
      } finally {
        null === fk || void 0 === fk || fk.stop()
      }
      ik && uk.removeEventListener("close", Uk);
      return {
        conn: pk,
        seat: Ck,
        leave: ak,
        detach: () => {
          Zk = !0, lk()
        },
        endJoinAd: () => !Zk && kk.sendRaw(pk, dk)
      }
    }
    async function ck(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Sk = Jk(kk, await (0, Yk.h)(kk, ek, Ck, Xk), Xk);
        Sk.binaryType = "arraybuffer", await new Promise((kk => {
          const ek = Pk(Xk, (() => {
            Sk.close(), kk()
          }), Vk.e);
          Sk.addEventListener("open", (() => {
            Sk.send(Vk.i)
          })), Sk.addEventListener("close", (() => {
            ek(), kk()
          }))
        }))
      } catch (Sk) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Sk)
      }
    }
    var Ak = Ck(10377),
      yk = Ck(10393),
      Uk = Ck(1788),
      Rk = Ck(2560),
      lk = Ck(2453),
      pk = Ck(814),
      nk = Ck(795),
      fk = Ck(1753);
    const Zk = new class {
      constructor(kk) {
        this.deps = kk
      }
      onDropped(kk) {
        null !== this.bucketFor(kk) && this.deps.markExposed()
      }
      report(kk, ek, Ck) {
        null !== this.bucketFor(kk) && this.deps.report("game_server_route", ek, Ck)
      }
      async firstToAnswer(kk, ek, Ck) {
        var Xk, Sk;
        if ("both" !== this.bucketFor(kk)) return "off";
        const wk = {
            own: kk,
            cf: (0, Ak.n)(kk, (0, yk.i)((0, Ak.j)(kk)))
          },
          ik = new Tk.d(Ck),
          Gk = new Set,
          Vk = async kk => {
            Gk.add(kk);
            const ek = `https://${(0,Ak.j)(wk[kk])}/version`;
            if ("own" === kk) {
              const Ck = this.deps.sleep(4e3).then((() => null)),
                Xk = await Promise.race([this.deps.probe(ek, 2e4), Ck]);
              return "ours" === (null === Xk || void 0 === Xk ? void 0 : Xk.answer) ? kk : null
            }
            const Ck = this.deps.probe(ek, 4e3);
            return await this.deps.isOnNow() ? "ours" === (await Ck).answer ? kk : null : "off"
          }, Yk = null !== (Xk = null === ek || void 0 === ek ? void 0 : ek.way) && void 0 !== Xk ? Xk : "own", dk = "headStart" === (null === ek || void 0 === ek ? void 0 : ek.by), uk = Vk(Yk), Kk = (async () => {
            const kk = this.deps.sleep((dk ? 2e3 : 0) + 1e3 * this.deps.random(), ik.signal).then((() => !0));
            return await Promise.race(dk ? [kk, uk.then((() => !1))] : [kk]) ? await Vk("own" === Yk ? "cf" : "own") : null
          })().catch((() => null)), Qk = "preference" === (null === ek || void 0 === ek ? void 0 : ek.by) ? null !== (Sk = await uk) && void 0 !== Sk ? Sk : await Kk : await (Jk = [uk, Kk], new Promise((kk => {
            let ek = Jk.length;
            for (const Ck of Jk) Ck.then((Ck => {
              ek--, null === Ck && 0 !== ek || kk(Ck)
            }))
          })));
        var Jk;
        if (ik.unfollow(), ik.controller.abort(), null === Qk || "off" === Qk) return "unanswered";
        const Pk = ("own" === Yk ? uk : Kk).then((kk => Gk.has("own") && null === kk));
        return {
          way: Qk,
          endpoint: wk[Qk],
          ownFailed: Pk
        }
      }
      bucketFor(kk) {
        return this.deps.enabled && (0, yk.q)((0, Ak.j)(kk)) ? this.deps.bucket() : null
      }
    }({
      enabled: !(0, pk.isDiscordClient)(),
      bucket: () => !0 === (0, fk.h)(Uk.pb) ? nk.c.reconnect_both_ways_v1 : null,
      isOnNow: async () => !0 === await (0, fk.r)(Uk.pb, {
        maxAgeMs: 3e4,
        timeoutMs: 1e3
      }),
      markExposed: () => {
        (0, nk.m)("reconnect_both_ways_v1")
      },
      probe: Ak.l,
      report: Rk.M,
      sleep: lk.c,
      random: Math.random
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);