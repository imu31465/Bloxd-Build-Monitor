export const id = 239;
export const ids = [239];
export const modules = {
  12298: (pp, op) => {
    op.discordURLBuilder = function(pp) {
      var op;
      const gp = (null === (op = null === window || void 0 === window ? void 0 : window.location) || void 0 === op ? void 0 : op.hostname) || "localhost",
        Zp = pp.hostname.split("."),
        Tp = !pp.hostname.includes("trycloudflare.com") && !pp.hostname.includes("discordsays.com") && Zp.length > 2 ? `/${Zp[0]}` : "";
      return pp.pathname.startsWith("/.proxy") ? `${pp.protocol}//${gp}${Tp}${pp.pathname}${pp.search}` : `${pp.protocol}//${gp}/.proxy/colyseus${Tp}${pp.pathname}${pp.search}`
    }
  },
  12290: (pp, op, gp) => {
    var Zp, Tp, zp, Op, Dp = gp(12186),
      ap = gp(12296),
      Bp = gp(12243);
    Zp = new WeakMap, Tp = new WeakMap, zp = new WeakMap, Op = new WeakMap, op.Auth = class {
      constructor(pp) {
        this.http = pp, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, Zp.set(this, !1), Tp.set(this, void 0), zp.set(this, void 0), Op.set(this, Bp.createNanoEvents()), ap.getItem(this.settings.key, (pp => this.token = pp))
      }
      set token(pp) {
        this.http.authToken = pp
      }
      get token() {
        return this.http.authToken
      }
      onChange(pp) {
        const op = Dp.__classPrivateFieldGet(this, Op, "f").on("change", pp);
        return Dp.__classPrivateFieldGet(this, Zp, "f") || Dp.__classPrivateFieldSet(this, Tp, new Promise(((pp, op) => {
          this.getUserData().then((pp => {
            this.emitChange(Object.assign(Object.assign({}, pp), {
              token: this.token
            }))
          })).catch((pp => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            pp()
          }))
        })), "f"), Dp.__classPrivateFieldSet(this, Zp, !0, "f"), op
      }
      getUserData() {
        return Dp.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(pp, op, gp) {
        return Dp.__awaiter(this, void 0, void 0, (function*() {
          const Zp = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: pp,
              password: op,
              options: gp
            }
          })).data;
          return this.emitChange(Zp), Zp
        }))
      }
      signInWithEmailAndPassword(pp, op) {
        return Dp.__awaiter(this, void 0, void 0, (function*() {
          const gp = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: pp,
              password: op
            }
          })).data;
          return this.emitChange(gp), gp
        }))
      }
      signInAnonymously(pp) {
        return Dp.__awaiter(this, void 0, void 0, (function*() {
          const op = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: pp
            }
          })).data;
          return this.emitChange(op), op
        }))
      }
      sendPasswordResetEmail(pp) {
        return Dp.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: pp
            }
          })).data
        }))
      }
      signInWithProvider(pp) {
        return Dp.__awaiter(this, arguments, void 0, (function*(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((gp, Zp) => {
            const Tp = op.width || 480,
              Op = op.height || 768,
              ap = this.token ? `?token=${this.token}` : "",
              Bp = `Login with ${pp[0].toUpperCase()+pp.substring(1)}`,
              Ip = this.http.client.getHttpEndpoint(`${op.prefix||`${this.settings.path}/provider`}/${pp}${ap}`),
              lp = screen.width / 2 - Tp / 2,
              bp = screen.height / 2 - Op / 2;
            Dp.__classPrivateFieldSet(this, zp, window.open(Ip, Bp, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Tp + ", height=" + Op + ", top=" + bp + ", left=" + lp), "f");
            const jp = pp => {
                void 0 === pp.data.user && void 0 === pp.data.token || (clearInterval(qp), Dp.__classPrivateFieldGet(this, zp, "f").close(), Dp.__classPrivateFieldSet(this, zp, void 0, "f"), window.removeEventListener("message", jp), void 0 !== pp.data.error ? Zp(pp.data.error) : (gp(pp.data), this.emitChange(pp.data)))
              },
              qp = setInterval((() => {
                Dp.__classPrivateFieldGet(this, zp, "f") && !Dp.__classPrivateFieldGet(this, zp, "f").closed || (Dp.__classPrivateFieldSet(this, zp, void 0, "f"), Zp("Qo"), window.removeEventListener("message", jp))
              }), 200);
            window.addEventListener("message", jp)
          }))
        }))
      }
      signOut() {
        return Dp.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(pp) {
        void 0 !== pp.token && (this.token = pp.token, null === pp.token ? ap.removeItem(this.settings.key) : ap.setItem(this.settings.key, pp.token)), Dp.__classPrivateFieldGet(this, Op, "f").emit("change", pp)
      }
    }
  },
  12180: (pp, op, gp) => {
    var Zp, Tp = gp(12186),
      zp = gp(12192),
      Op = gp(12199),
      Dp = gp(12276),
      ap = gp(12290),
      Bp = gp(12298);
    class Ip extends Error {
      constructor(pp, op) {
        super(pp), this.code = op, this.name = "MatchMakeError", Object.setPrototypeOf(this, Ip.prototype)
      }
    }
    const lp = "undefined" !== typeof window && "undefined" !== typeof(null === (Zp = null === window || void 0 === window ? void 0 : window.location) || void 0 === Zp ? void 0 : Zp.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class bp {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lp,
          op = arguments.length > 1 ? arguments[1] : void 0;
        var gp, Zp;
        if ("string" === typeof pp) {
          const op = pp.startsWith("/") ? new URL(pp, lp) : new URL(pp),
            gp = "https:" === op.protocol || "wss:" === op.protocol,
            Zp = Number(op.port || (gp ? 443 : 80));
          this.settings = {
            hostname: op.hostname,
            pathname: op.pathname,
            port: Zp,
            secure: gp,
            searchParams: op.searchParams.toString() || void 0
          }
        } else void 0 === pp.port && (pp.port = pp.secure ? 443 : 80), void 0 === pp.pathname && (pp.pathname = ""), this.settings = pp;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Dp.HTTP(this, (null === op || void 0 === op ? void 0 : op.headers) || {}), this.auth = new ap.Auth(this.http), this.urlBuilder = null === op || void 0 === op ? void 0 : op.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (Zp = null === (gp = null === window || void 0 === window ? void 0 : window.location) || void 0 === gp ? void 0 : gp.hostname) || void 0 === Zp ? void 0 : Zp.includes("discordsays.com")) && (this.urlBuilder = Bp.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(pp) {
        return Tp.__awaiter(this, arguments, void 0, (function*(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            gp = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", pp, op, gp)
        }))
      }
      create(pp) {
        return Tp.__awaiter(this, arguments, void 0, (function*(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            gp = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", pp, op, gp)
        }))
      }
      join(pp) {
        return Tp.__awaiter(this, arguments, void 0, (function*(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            gp = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", pp, op, gp)
        }))
      }
      joinById(pp) {
        return Tp.__awaiter(this, arguments, void 0, (function*(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            gp = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", pp, op, gp)
        }))
      }
      reconnect(pp, op) {
        return Tp.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof pp && "string" === typeof op) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [gp, Zp] = pp.split(":");
          if (!gp || !Zp) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", gp, {
            reconnectionToken: Zp
          }, op)
        }))
      }
      consumeSeatReservation(pp, op, gp) {
        return Tp.__awaiter(this, void 0, void 0, (function*() {
          const Zp = this.createRoom(pp.room.name, op);
          Zp.roomId = pp.room.roomId, Zp.sessionId = pp.sessionId;
          const Op = {
            sessionId: Zp.sessionId
          };
          pp.reconnectionToken && (Op.reconnectionToken = pp.reconnectionToken);
          const Dp = gp || Zp;
          return Zp.connect(this.buildEndpoint(pp.room, Op, pp.protocol), pp.devMode && (() => Tp.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${Zp.roomId}'...`);
            let gp = 0;
            const zp = () => Tp.__awaiter(this, void 0, void 0, (function*() {
              gp++;
              try {
                yield this.consumeSeatReservation(pp, op, Dp), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${Zp.roomId}'`)
              } catch (Tp) {
                gp < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${gp} out of 8)`), setTimeout(zp, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(zp, 2e3)
          }))), Dp, pp, this.http.headers), new Promise(((pp, op) => {
            const gp = (pp, gp) => op(new zp.ServerError(pp, gp));
            Dp.onError.once(gp), Dp.onJoin.once((() => {
              Dp.onError.remove(gp), setTimeout((() => {
                try {
                  const pp = [248, 231, 238, 152, 242, 25, 102, 32, 117, 153, 68, 122, 209, 26, 46, 234, 47, 204, 186, 247];
                  pp && Dp.JR(128, new Uint8Array(pp))
                } catch {}
              }), 3e3), pp(Dp)
            }))
          }))
        }))
      }
      createMatchMakeRequest(pp, op) {
        return Tp.__awaiter(this, arguments, void 0, (function*(pp, op) {
          let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Zp = arguments.length > 3 ? arguments[3] : void 0,
            Tp = arguments.length > 4 ? arguments[4] : void 0;
          const zp = (yield this.http.post(`matchmake/${pp}/${op}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(gp)
          })).data;
          if (zp.error) throw new Ip(zp.error, zp.code);
          return "reconnect" === pp && (zp.reconnectionToken = gp.reconnectionToken), yield this.consumeSeatReservation(zp, Zp, Tp)
        }))
      }
      createRoom(pp, op) {
        return new Op.Qb(pp, op)
      }
      buildEndpoint(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          Zp = this.settings.searchParams || "";
        this.http.authToken && (op._authToken = this.http.authToken);
        for (const Op in op) op.hasOwnProperty(Op) && (Zp += (Zp ? "&" : "") + `${Op}=${op[Op]}`);
        "h3" === gp && (gp = "http");
        let Tp = this.settings.secure ? `${gp}s://` : `${gp}://`;
        pp.publicAddress ? Tp += `${pp.publicAddress}` : Tp += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const zp = `${Tp}/${pp.processId}/${pp.roomId}?${Zp}`;
        return this.urlBuilder ? this.urlBuilder(new URL(zp)) : zp
      }
      getHttpEndpoint() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const op = pp.startsWith("/") ? pp : `/${pp}`;
        let gp = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${op}`;
        return this.settings.searchParams && (gp += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(gp)) : gp
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    bp.VERSION = "0.16.22", op.Client = bp, op.MatchMakeError = Ip
  },
  12203: (pp, op, gp) => {
    var Zp = gp(12212),
      Tp = gp(12224);
    op.Connection = class {
      constructor(pp) {
        if (this.events = {}, "h3" === pp) this.transport = new Zp.H3TransportTransport(this.events);
        else this.transport = new Tp.WebSocketTransport(this.events)
      }
      connect(pp, op) {
        this.transport.connect.call(this.transport, pp, op)
      }
      send(pp) {
        this.transport.send(pp)
      }
      sendUnreliable(pp) {
        this.transport.sendUnreliable(pp)
      }
      close(pp, op) {
        this.transport.close(pp, op)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  12276: (pp, op, gp) => {
    var Zp = gp(12192);

    function Tp(pp) {
      var op = Object.create(null);
      return pp && Object.keys(pp).forEach((function(gp) {
        if ("default" !== gp) {
          var Zp = Object.getOwnPropertyDescriptor(pp, gp);
          Object.defineProperty(op, gp, Zp.get ? Zp : {
            enumerable: !0,
            get: function() {
              return pp[gp]
            }
          })
        }
      })), op.default = pp, Object.freeze(op)
    }
    var zp = Tp(gp(12282));
    op.HTTP = class {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = pp, this.headers = op
      }
      get(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", pp, op)
      }
      post(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", pp, op)
      }
      del(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", pp, op)
      }
      put(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", pp, op)
      }
      request(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return zp[pp](this.client.getHttpEndpoint(op), this.getOptions(gp)).catch((pp => {
          var op;
          if (pp.aborted) throw new Zp.AbortError("Request aborted");
          const gp = pp.statusCode,
            Tp = (null === (op = pp.data) || void 0 === op ? void 0 : op.error) || pp.statusMessage || pp.message;
          if (!gp && !Tp) throw pp;
          throw new Zp.ServerError(gp, Tp)
        }))
      }
      getOptions(pp) {
        return pp.headers = Object.assign({}, this.headers, pp.headers), this.authToken && (pp.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (pp.withCredentials = !0), pp
      }
    }
  },
  12228: (pp, op) => {
    var gp, Zp;
    op.Protocol = void 0, (gp = op.Protocol || (op.Protocol = {}))[gp.HANDSHAKE = 9] = "HANDSHAKE", gp[gp.JOIN_ROOM = 10] = "JOIN_ROOM", gp[gp.ERROR = 11] = "ERROR", gp[gp.LEAVE_ROOM = 12] = "LEAVE_ROOM", gp[gp.ROOM_DATA = 13] = "ROOM_DATA", gp[gp.ROOM_STATE = 14] = "ROOM_STATE", gp[gp.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", gp[gp.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", gp[gp.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", op.ErrorCode = void 0, (Zp = op.ErrorCode || (op.ErrorCode = {}))[Zp.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", Zp[Zp.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", Zp[Zp.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", Zp[Zp.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", Zp[Zp.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", Zp[Zp.AUTH_FAILED = 4215] = "AUTH_FAILED", Zp[Zp.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  12199: (pp, op, gp) => {
    var Zp = gp(12203),
      Tp = gp(12228),
      zp = gp(12235),
      Op = gp(12243),
      Dp = gp(12252),
      ap = gp(12221),
      Bp = gp(12260),
      Ip = gp(12192),
      lp = gp(12268);
    class bp {
      constructor(pp, op) {
        this.onStateChange = Dp.createSignal(), this.onError = Dp.createSignal(), this.oR = Dp.createSignal(), this.onJoin = Dp.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Op.createNanoEvents(), this.roomId = null, this.name = pp, this.packr = new lp.Packr, this.packr.encode(void 0), op && (this.rU = new(zp.getSerializer("schema")), this.rootSchema = op, this.rU.state = new op), this.onError(((pp, op) => {
          var gp;
          return null === (gp = console.warn) || void 0 === gp ? void 0 : gp.call(console, `colyseus.js - onError => (${pp}) ${op}`)
        })), this.oR((() => this.el()))
      }
      connect(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Tp = arguments.length > 3 ? arguments[3] : void 0,
          zp = arguments.length > 4 ? arguments[4] : void 0;
        const Op = new Zp.Connection(Tp.protocol);
        if (gp.connection = Op, Op.events.onmessage = bp.prototype.onMessageCallback.bind(gp), Op.events.onclose = function(pp) {
            var Zp;
            if (!gp.hasJoined) return null === (Zp = console.warn) || void 0 === Zp || Zp.call(console, `Room connection was closed unexpectedly (${pp.code}): ${pp.reason}`), void gp.onError.invoke(pp.code, pp.reason);
            pp.code === Ip.CloseCode.DEVMODE_RESTART && op ? op() : (gp.oR.invoke(pp.code, pp.reason), gp.destroy())
          }, Op.events.onerror = function(pp) {
            var op;
            null === (op = console.warn) || void 0 === op || op.call(console, `Room, onError (${pp.code}): ${pp.reason}`), gp.onError.invoke(pp.code, pp.reason)
          }, "h3" === Tp.protocol) {
          const op = new URL(pp);
          Op.connect(op.origin, Tp)
        } else Op.connect(pp, zp)
      }
      leave() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((op => {
          this.oR((pp => op(pp))), this.connection ? pp ? (this.packr.buffer[0] = Tp.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.oR.invoke(Ip.CloseCode.CONSENTED)
        }))
      }
      hl(pp, op) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(pp), op)
      }
      send(pp, op) {
        const gp = {
          offset: 1
        };
        this.packr.buffer[0] = Tp.Protocol.ROOM_DATA, "string" === typeof pp ? ap.encode.string(this.packr.buffer, pp, gp) : ap.encode.number(this.packr.buffer, pp, gp), this.packr.position = 0;
        const Zp = void 0 !== op ? this.packr.pack(op, 2048 + gp.offset) : this.packr.buffer.subarray(0, gp.offset);
        this.connection.send(Zp)
      }
      sendUnreliable(pp, op) {
        const gp = {
          offset: 1
        };
        this.packr.buffer[0] = Tp.Protocol.ROOM_DATA, "string" === typeof pp ? ap.encode.string(this.packr.buffer, pp, gp) : ap.encode.number(this.packr.buffer, pp, gp), this.packr.position = 0;
        const Zp = void 0 !== op ? this.packr.pack(op, 2048 + gp.offset) : this.packr.buffer.subarray(0, gp.offset);
        this.connection.sendUnreliable(Zp)
      }
      JR(pp, op) {
        const gp = {
          offset: 1
        };
        if (this.packr.buffer[0] = Tp.Protocol.ROOM_DATA_BYTES, "string" === typeof pp ? ap.encode.string(this.packr.buffer, pp, gp) : ap.encode.number(this.packr.buffer, pp, gp), op.byteLength + gp.offset > this.packr.buffer.byteLength) {
          const pp = new Uint8Array(gp.offset + op.byteLength);
          pp.set(this.packr.buffer), this.packr.useBuffer(pp)
        }
        this.packr.buffer.set(op, gp.offset), this.connection.send(this.packr.buffer.subarray(0, gp.offset + op.byteLength))
      }
      get state() {
        return this.rU.getState()
      }
      el() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.oR.clear(), this.onMessageHandlers.events = {}, this.rU instanceof Bp.zW && (this.rU.jl.root.callbacks = {})
      }
      onMessageCallback(pp) {
        const op = new Uint8Array(pp.data),
          gp = {
            offset: 1
          },
          Zp = op[0];
        if (Zp === Tp.Protocol.JOIN_ROOM) {
          const pp = ap.decode.utf8Read(op, gp, op[gp.offset++]);
          if (this.serializerId = ap.decode.utf8Read(op, gp, op[gp.offset++]), !this.rU) {
            const pp = zp.getSerializer(this.serializerId);
            this.rU = new pp
          }
          op.byteLength > gp.offset && this.rU.handshake && this.rU.handshake(op, gp), this.reconnectionToken = `${this.roomId}:${pp}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Tp.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (Zp === Tp.Protocol.ERROR) {
          const pp = ap.decode.number(op, gp),
            Zp = ap.decode.string(op, gp);
          this.onError.invoke(pp, Zp)
        } else if (Zp === Tp.Protocol.LEAVE_ROOM) this.leave();
        else if (Zp === Tp.Protocol.ROOM_STATE) this.rU.setState(op, gp), this.onStateChange.invoke(this.rU.getState());
        else if (Zp === Tp.Protocol.ROOM_STATE_PATCH) this.rU.patch(op, gp), this.onStateChange.invoke(this.rU.getState());
        else if (Zp === Tp.Protocol.ROOM_DATA) {
          const pp = ap.decode.stringCheck(op, gp) ? ap.decode.string(op, gp) : ap.decode.number(op, gp),
            Zp = op.byteLength > gp.offset ? lp.unpack(op, {
              start: gp.offset
            }) : void 0;
          this.dispatchMessage(pp, Zp)
        } else if (Zp === Tp.Protocol.ROOM_DATA_BYTES) {
          const pp = ap.decode.stringCheck(op, gp) ? ap.decode.string(op, gp) : ap.decode.number(op, gp);
          this.dispatchMessage(pp, op.subarray(gp.offset))
        }
      }
      dispatchMessage(pp, op) {
        var gp;
        const Zp = this.getMessageHandlerKey(pp);
        this.onMessageHandlers.events[Zp] ? this.onMessageHandlers.emit(Zp, op) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", pp, op) : null === (gp = console.warn) || void 0 === gp || gp.call(console, `colyseus.js: onMessage() not registered for type '${pp}'.`)
      }
      destroy() {
        this.rU && this.rU.teardown()
      }
      getMessageHandlerKey(pp) {
        switch (typeof pp) {
          case "string":
            return pp;
          case "number":
            return `i${pp}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    op.Qb = bp
  },
  12296: (pp, op, gp) => {
    var Zp = gp(12186);
    let Tp;

    function zp() {
      if (!Tp) try {
        Tp = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (pp) {}
      return Tp || "undefined" === typeof globalThis.indexedDB || (Tp = new Op), Tp || (Tp = {
        cache: {},
        setItem: function(pp, op) {
          this.cache[pp] = op
        },
        getItem: function(pp) {
          this.cache[pp]
        },
        removeItem: function(pp) {
          delete this.cache[pp]
        }
      }), Tp
    }
    class Op {
      constructor() {
        this.dbPromise = new Promise((pp => {
          const op = indexedDB.open("_colyseus_storage", 1);
          op.onupgradeneeded = () => op.result.createObjectStore("store"), op.onsuccess = () => pp(op.result)
        }))
      }
      tx(pp, op) {
        return Zp.__awaiter(this, void 0, void 0, (function*() {
          const gp = (yield this.dbPromise).transaction("store", pp).objectStore("store");
          return op(gp)
        }))
      }
      setItem(pp, op) {
        return this.tx("readwrite", (gp => gp.put(op, pp))).then()
      }
      getItem(pp) {
        return Zp.__awaiter(this, void 0, void 0, (function*() {
          const op = yield this.tx("readonly", (op => op.get(pp)));
          return new Promise((pp => {
            op.onsuccess = () => pp(op.result)
          }))
        }))
      }
      removeItem(pp) {
        return this.tx("readwrite", (op => op.delete(pp))).then()
      }
    }
    op.getItem = function(pp, op) {
      const gp = zp().getItem(pp);
      "undefined" !== typeof Promise && gp instanceof Promise ? gp.then((pp => op(pp))) : op(gp)
    }, op.removeItem = function(pp) {
      zp().removeItem(pp)
    }, op.setItem = function(pp, op) {
      zp().setItem(pp, op)
    }
  },
  12243: (pp, op) => {
    op.createNanoEvents = () => ({
      emit(pp) {
        let op = this.events[pp] || [];
        for (var gp = arguments.length, Zp = new Array(gp > 1 ? gp - 1 : 0), Tp = 1; Tp < gp; Tp++) Zp[Tp - 1] = arguments[Tp];
        for (let zp = 0, Op = op.length; zp < Op; zp++) op[zp](...Zp)
      },
      events: {},
      on(pp, op) {
        var gp;
        return (null === (gp = this.events[pp]) || void 0 === gp ? void 0 : gp.push(op)) || (this.events[pp] = [op]), () => {
          var gp;
          this.events[pp] = null === (gp = this.events[pp]) || void 0 === gp ? void 0 : gp.filter((pp => op !== pp))
        }
      }
    })
  },
  12252: (pp, op) => {
    class gp {
      constructor() {
        this.handlers = []
      }
      register(pp) {
        return this.handlers.push(pp), this
      }
      invoke() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        this.handlers.forEach((pp => pp.apply(this, op)))
      }
      invokeAsync() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        return Promise.all(this.handlers.map((pp => pp.apply(this, op))))
      }
      remove(pp) {
        const op = this.handlers.indexOf(pp);
        this.handlers[op] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    op.EventEmitter = gp, op.createSignal = function() {
      const pp = new gp;

      function op(op) {
        return pp.register(op, null === this)
      }
      return op.once = op => {
        const gp = function() {
          for (var Zp = arguments.length, Tp = new Array(Zp), zp = 0; zp < Zp; zp++) Tp[zp] = arguments[zp];
          op.apply(this, Tp), pp.remove(gp)
        };
        pp.register(gp)
      }, op.remove = op => pp.remove(op), op.invoke = function() {
        return pp.invoke(...arguments)
      }, op.invokeAsync = function() {
        return pp.invokeAsync(...arguments)
      }, op.clear = () => pp.clear(), op
    }
  },
  12192: (pp, op) => {
    var gp;
    op.CloseCode = void 0, (gp = op.CloseCode || (op.CloseCode = {}))[gp.CONSENTED = 4e3] = "CONSENTED", gp[gp.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class Zp extends Error {
      constructor(pp, op) {
        super(op), this.name = "ServerError", this.code = pp
      }
    }
    class Tp extends Error {
      constructor(pp) {
        super(pp), this.name = "AbortError"
      }
    }
    op.AbortError = Tp, op.ServerError = Zp
  },
  12170: (pp, op, gp) => {
    gp(12174);
    var Zp = gp(12180),
      Tp = gp(12228),
      zp = gp(12199),
      Op = gp(12290),
      Dp = gp(12192),
      ap = gp(12260),
      Bp = gp(12307),
      Ip = gp(12235);
    Ip.registerSerializer("schema", ap.zW), Ip.registerSerializer("none", Bp.NoneSerializer), op.Client = Zp.Client, op.MatchMakeError = Zp.MatchMakeError, Object.defineProperty(op, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Tp.ErrorCode
      }
    }), Object.defineProperty(op, "Protocol", {
      enumerable: !0,
      get: function() {
        return Tp.Protocol
      }
    }), op.Qb = zp.Qb, op.Auth = Op.Auth, op.ServerError = Dp.ServerError, op.zW = ap.zW, op.getStateCallbacks = ap.getStateCallbacks, op.registerSerializer = Ip.registerSerializer
  },
  12174: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = pp => null !== pp && "object" === typeof pp && pp.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  12307: (pp, op) => {
    op.NoneSerializer = class {
      setState(pp) {}
      getState() {
        return null
      }
      patch(pp) {}
      teardown() {}
      handshake(pp) {}
    }
  },
  12260: (pp, op, gp) => {
    var Zp = gp(12221);
    op.zW = class {
      setState(pp, op) {
        this.jl.decode(pp, op)
      }
      getState() {
        return this.state
      }
      patch(pp, op) {
        return this.jl.decode(pp, op)
      }
      teardown() {
        this.jl.root.clearRefs()
      }
      handshake(pp, op) {
        this.state ? (Zp.Reflection.decode(pp, op), this.jl = new Zp.Decoder(this.state)) : (this.jl = Zp.Reflection.decode(pp, op), this.state = this.jl.state)
      }
    }, op.getStateCallbacks = function(pp) {
      try {
        return Zp.getDecoderStateCallbacks(pp.rU.jl)
      } catch (op) {
        return
      }
    }
  },
  12235: (pp, op) => {
    const gp = {};
    op.getSerializer = function(pp) {
      const op = gp[pp];
      if (!op) throw new Error("missing serializer: " + pp);
      return op
    }, op.registerSerializer = function(pp, op) {
      gp[pp] = op
    }
  },
  12212: (pp, op, gp) => {
    var Zp = gp(12186),
      Tp = gp(12221);
    op.H3TransportTransport = class {
      constructor(pp) {
        this.events = pp, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gp = op.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(op.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(pp, gp), this.wt.ready.then((pp => {
          console.log("WebTransport ready!", pp), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((pp => {
            this.reader = pp.value.readable.getReader(), this.writer = pp.value.writable.getWriter(), this.sendSeatReservation(op.room.roomId, op.sessionId, op.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((pp => {
            console.error("failed to read incoming stream", pp), console.error("TODO: close the connection")
          }))
        })).catch((pp => {
          console.log("WebTransport not ready!", pp), this._close()
        })), this.wt.closed.then((pp => {
          console.log("WebTransport closed w/ success", pp), this.events.onclose({
            code: pp.closeCode,
            reason: pp.reason
          })
        })).catch((pp => {
          console.log("WebTransport closed w/ error", pp), this.events.onerror(pp), this.events.onclose({
            code: pp.closeCode,
            reason: pp.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(pp) {
        const op = Tp.encode.number(this.lengthPrefixBuffer, pp.length, {
            offset: 0
          }),
          gp = new Uint8Array(op + pp.length);
        gp.set(this.lengthPrefixBuffer.subarray(0, op), 0), gp.set(pp, op), this.writer.write(gp)
      }
      sendUnreliable(pp) {
        const op = Tp.encode.number(this.lengthPrefixBuffer, pp.length, {
            offset: 0
          }),
          gp = new Uint8Array(op + pp.length);
        gp.set(this.lengthPrefixBuffer.subarray(0, op), 0), gp.set(pp, op), this.unreliableWriter.write(gp)
      }
      close(pp, op) {
        try {
          this.wt.close({
            closeCode: pp,
            reason: op
          })
        } catch (gp) {
          console.error(gp)
        }
      }
      readIncomingData() {
        return Zp.__awaiter(this, void 0, void 0, (function*() {
          let pp;
          for (; this.isOpen;) {
            try {
              pp = yield this.reader.read();
              const op = pp.value,
                gp = {
                  offset: 0
                };
              do {
                const pp = Tp.decode.number(op, gp);
                this.events.onmessage({
                  data: op.subarray(gp.offset, gp.offset + pp)
                }), gp.offset += pp
              } while (gp.offset < op.length)
            } catch (op) {
              -1 === op.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", op);
              break
            }
            if (pp.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return Zp.__awaiter(this, void 0, void 0, (function*() {
          let pp;
          for (; this.isOpen;) {
            try {
              pp = yield this.unreliableReader.read();
              const op = pp.value,
                gp = {
                  offset: 0
                };
              do {
                const pp = Tp.decode.number(op, gp);
                this.events.onmessage({
                  data: op.subarray(gp.offset, gp.offset + pp)
                }), gp.offset += pp
              } while (gp.offset < op.length)
            } catch (op) {
              -1 === op.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", op);
              break
            }
            if (pp.done) break
          }
        }))
      }
      sendSeatReservation(pp, op, gp) {
        const Zp = {
            offset: 0
          },
          zp = [];
        Tp.encode.string(zp, pp, Zp), Tp.encode.string(zp, op, Zp), gp && Tp.encode.string(zp, gp, Zp), this.writer.write(new Uint8Array(zp).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  12224: (pp, op, gp) => {
    var Zp = gp(12226);
    const Tp = globalThis.WebSocket || Zp;
    op.WebSocketTransport = class {
      constructor(pp) {
        this.events = pp
      }
      send(pp) {
        this.ws.send(pp)
      }
      sendUnreliable(pp) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(pp, op) {
        try {
          this.ws = new Tp(pp, {
            headers: op,
            protocols: this.protocols
          })
        } catch (gp) {
          this.ws = new Tp(pp, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(pp, op) {
        this.ws.close(pp, op)
      }
      get isOpen() {
        return this.ws.readyState === Tp.OPEN
      }
    }
  },
  12226: pp => {
    pp.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  12282: (pp, op, gp) => {
    function Zp(pp, op) {
      op.headers = pp.headers || {}, op.statusMessage = pp.statusText, op.statusCode = pp.status, op.data = pp.response
    }

    function Tp(pp, op, gp) {
      return new Promise((function(Tp, zp) {
        gp = gp || {};
        var Op, Dp, ap, Bp = new XMLHttpRequest,
          Ip = gp.body,
          lp = gp.headers || {};
        for (Op in gp.timeout && (Bp.timeout = gp.timeout), Bp.ontimeout = Bp.onerror = function(pp) {
            pp.timeout = "timeout" == pp.type, zp(pp)
          }, Bp.onabort = function(pp) {
            pp.aborted = !0, zp(pp)
          }, Bp.open(pp, op.href || op), Bp.onload = function() {
            for (ap = Bp.getAllResponseHeaders().trim().split(/[\r\n]+/), Zp(Bp, Bp); Dp = ap.shift();) Dp = Dp.split(": "), Bp.headers[Dp.shift().toLowerCase()] = Dp.join(": ");
            if ((Dp = Bp.headers["content-type"]) && ~Dp.indexOf("application/json")) try {
              Bp.data = JSON.parse(Bp.data, gp.reviver)
            } catch (pp) {
              return Zp(Bp, pp), zp(pp)
            }(Bp.status >= 400 ? zp : Tp)(Bp)
          }, typeof FormData < "u" && Ip instanceof FormData || Ip && "object" == typeof Ip && (lp["content-type"] = "application/json", Ip = JSON.stringify(Ip)), Bp.withCredentials = !!gp.withCredentials, lp) Bp.setRequestHeader(Op, lp[Op]);
        Bp.send(Ip), gp.signal && gp.signal.addEventListener("abort", (function() {
          Bp.abort()
        }))
      }))
    }
    gp.r(op), gp.d(op, {
      del: () => ap,
      get: () => zp,
      patch: () => Dp,
      post: () => Op,
      put: () => Bp,
      send: () => Tp
    });
    var zp = Tp.bind(Tp, "GET"),
      Op = Tp.bind(Tp, "POST"),
      Dp = Tp.bind(Tp, "PATCH"),
      ap = Tp.bind(Tp, "DELETE"),
      Bp = Tp.bind(Tp, "PUT")
  },
  12268: (pp, op, gp) => {
    var Zp, Tp, zp;
    gp.r(op), gp.d(op, {
      ALWAYS: () => eo,
      C1: () => vp,
      DECIMAL_FIT: () => Ko,
      DECIMAL_ROUND: () => fo,
      Decoder: () => Bo,
      Encoder: () => ho,
      FLOAT32_OPTIONS: () => Co,
      NEVER: () => to,
      Packr: () => co,
      RESERVE_START_SPACE: () => og,
      RESET_BUFFER_MODE: () => pg,
      REUSE_BUFFER_MODE: () => No,
      Unpackr: () => sp,
      addExtension: () => uo,
      clearSource: () => Do,
      decode: () => qo,
      decodeIter: () => gg,
      encode: () => Eo,
      encodeIter: () => Zg,
      isNativeAccelerationEnabled: () => Pp,
      mapsAsObjects: () => zg,
      pack: () => Qo,
      roundFloat32: () => So,
      unpack: () => bo,
      unpackMultiple: () => jo,
      useRecords: () => Tg
    });
    try {
      Zp = new TextDecoder
    } catch (Og) {}
    var Op = 0;
    const Dp = [];
    var ap, Bp, Ip, lp, bp, jp = Dp,
      qp = 0,
      Cp = {},
      ip = 0,
      Up = 0,
      rp = [],
      dp = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class Vp {}
    const vp = new Vp;
    vp.name = "MessagePack 0xC1";
    var Sp, Rp, Fp, Ap = !1,
      yp = 2;
    try {
      new Function("")
    } catch (Og) {
      yp = 1 / 0
    }
    class sp {
      constructor(pp) {
        pp && (!1 === pp.useRecords && void 0 === pp.mapsAsObjects && (pp.mapsAsObjects = !0), pp.sequential && !1 !== pp.trusted && (pp.trusted = !0, pp.structures || 0 == pp.useRecords || (pp.structures = [], pp.maxSharedStructures || (pp.maxSharedStructures = 0))), pp.structures ? pp.structures.sharedLength = pp.structures.length : pp.getStructures && ((pp.structures = []).uninitialized = !0, pp.structures.sharedLength = 0), pp.int64AsNumber && (pp.int64AsType = "number")), Object.assign(this, pp)
      }
      unpack(pp, op) {
        if (Tp) return Oo((() => (Do(), this ? this.unpack(pp, op) : sp.prototype.unpack.call(dp, pp, op))));
        pp.buffer || pp.constructor !== ArrayBuffer || (pp = "undefined" !== typeof Buffer ? Buffer.from(pp) : new Uint8Array(pp)), "object" === typeof op ? (zp = op.end || pp.length, Op = op.start || 0) : (Op = 0, zp = op > -1 ? op : pp.length), qp = 0, Up = 0, Bp = null, jp = Dp, Ip = null, Tp = pp;
        try {
          bp = pp.dataView || (pp.dataView = new DataView(pp.buffer, pp.byteOffset, pp.byteLength))
        } catch (Og) {
          if (Tp = null, pp instanceof Uint8Array) throw Og;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (pp && "object" == typeof pp ? pp.constructor.name : typeof pp))
        }
        if (this instanceof sp) {
          if (Cp = this, this.structures) return ap = this.structures, Jp(op);
          (!ap || ap.length > 0) && (ap = [])
        } else Cp = dp, (!ap || ap.length > 0) && (ap = []);
        return Jp(op)
      }
      unpackMultiple(pp, op) {
        let gp, Zp = 0;
        try {
          Ap = !0;
          let Tp = pp.length,
            zp = this ? this.unpack(pp, Tp) : Io.unpack(pp, Tp);
          if (!op) {
            for (gp = [zp]; Op < Tp;) Zp = Op, gp.push(Jp());
            return gp
          }
          if (!1 === op(zp, Zp, Op)) return;
          for (; Op < Tp;)
            if (Zp = Op, !1 === op(Jp(), Zp, Op)) return
        } catch (Og) {
          throw Og.lastPosition = Zp, Og.values = gp, Og
        } finally {
          Ap = !1, Do()
        }
      }
      _mergeStructures(pp, op) {
        Rp && (pp = Rp.call(this, pp)), pp = pp || [], Object.isFrozen(pp) && (pp = pp.map((pp => pp.slice(0))));
        for (let gp = 0, Zp = pp.length; gp < Zp; gp++) {
          let op = pp[gp];
          op && (op.isShared = !0, gp >= 32 && (op.highByte = gp - 32 >> 5))
        }
        pp.sharedLength = pp.length;
        for (let gp in op || [])
          if (gp >= 0) {
            let Zp = pp[gp],
              Tp = op[gp];
            Tp && (Zp && ((pp.restoreStructures || (pp.restoreStructures = []))[gp] = Zp), pp[gp] = Tp)
          } return this.structures = pp
      }
      decode(pp, op) {
        return this.unpack(pp, op)
      }
    }

    function Jp(pp) {
      try {
        if (!Cp.trusted && !Ap) {
          let pp = ap.sharedLength || 0;
          pp < ap.length && (ap.length = pp)
        }
        let op;
        if (Cp.randomAccessStructure && Tp[Op] < 64 && Tp[Op] >= 32 && Sp ? (op = Sp(Tp, Op, zp, Cp), Tp = null, pp && pp.lazy || !op || (op = op.toJSON()), Op = zp) : op = kp(), Ip && (Op = Ip.postBundlePosition, Ip = null), Ap && (ap.restoreStructures = null), Op == zp) ap && ap.restoreStructures && Lp(), ap = null, Tp = null, lp && (lp = null);
        else {
          if (Op > zp) throw new Error("Unexpected end of MessagePack data");
          if (!Ap) {
            let pp;
            try {
              pp = JSON.stringify(op, ((pp, op) => "bigint" === typeof op ? `${op}n` : op)).slice(0, 100)
            } catch (Og) {
              pp = "(JSON view not available " + Og + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + pp)
          }
        }
        return op
      } catch (Og) {
        throw ap && ap.restoreStructures && Lp(), Do(), (Og instanceof RangeError || Og.message.startsWith("Unexpected end of buffer") || Op > zp) && (Og.incomplete = !0), Og
      }
    }

    function Lp() {
      for (let pp in ap.restoreStructures) ap[pp] = ap.restoreStructures[pp];
      ap.restoreStructures = null
    }

    function kp() {
      let pp = Tp[Op++];
      if (pp < 160) {
        if (pp < 128) {
          if (pp < 64) return pp;
          {
            let op = ap[63 & pp] || Cp.getStructures && mp()[63 & pp];
            return op ? (op.read || (op.read = np(op, 63 & pp)), op.read()) : pp
          }
        }
        if (pp < 144) {
          if (pp -= 128, Cp.mapsAsObjects) {
            let op = {};
            for (let gp = 0; gp < pp; gp++) {
              let pp = Np();
              "__proto__" === pp && (pp = "__proto_"), op[pp] = kp()
            }
            return op
          } {
            let op = new Map;
            for (let gp = 0; gp < pp; gp++) op.set(kp(), kp());
            return op
          }
        } {
          pp -= 144;
          let op = new Array(pp);
          for (let gp = 0; gp < pp; gp++) op[gp] = kp();
          return Cp.freezeData ? Object.freeze(op) : op
        }
      }
      if (pp < 192) {
        let op = pp - 160;
        if (Up >= Op) return Bp.slice(Op - ip, (Op += op) - ip);
        if (0 == Up && zp < 140) {
          let pp = op < 16 ? hp(op) : Ep(op);
          if (null != pp) return pp
        }
        return Wp(op)
      } {
        let op;
        switch (pp) {
          case 192:
            return null;
          case 193:
            return Ip ? (op = kp(), op > 0 ? Ip[1].slice(Ip.position1, Ip.position1 += op) : Ip[0].slice(Ip.position0, Ip.position0 -= op)) : vp;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (op = Tp[Op++], void 0 === op) throw new Error("Unexpected end of buffer");
            return ep(op);
          case 197:
            return op = bp.getUint16(Op), Op += 2, ep(op);
          case 198:
            return op = bp.getUint32(Op), Op += 4, ep(op);
          case 199:
            return fp(Tp[Op++]);
          case 200:
            return op = bp.getUint16(Op), Op += 2, fp(op);
          case 201:
            return op = bp.getUint32(Op), Op += 4, fp(op);
          case 202:
            if (op = bp.getFloat32(Op), Cp.useFloat32 > 2) {
              let pp = ao[(127 & Tp[Op]) << 1 | Tp[Op + 1] >> 7];
              return Op += 4, (pp * op + (op > 0 ? .5 : -.5) | 0) / pp
            }
            return Op += 4, op;
          case 203:
            return op = bp.getFloat64(Op), Op += 8, op;
          case 204:
            return Tp[Op++];
          case 205:
            return op = bp.getUint16(Op), Op += 2, op;
          case 206:
            return op = bp.getUint32(Op), Op += 4, op;
          case 207:
            return "number" === Cp.int64AsType ? (op = 4294967296 * bp.getUint32(Op), op += bp.getUint32(Op + 4)) : "string" === Cp.int64AsType ? op = bp.getBigUint64(Op).toString() : "auto" === Cp.int64AsType ? (op = bp.getBigUint64(Op), op <= BigInt(2) << BigInt(52) && (op = Number(op))) : op = bp.getBigUint64(Op), Op += 8, op;
          case 208:
            return bp.getInt8(Op++);
          case 209:
            return op = bp.getInt16(Op), Op += 2, op;
          case 210:
            return op = bp.getInt32(Op), Op += 4, op;
          case 211:
            return "number" === Cp.int64AsType ? (op = 4294967296 * bp.getInt32(Op), op += bp.getUint32(Op + 4)) : "string" === Cp.int64AsType ? op = bp.getBigInt64(Op).toString() : "auto" === Cp.int64AsType ? (op = bp.getBigInt64(Op), op >= BigInt(-2) << BigInt(52) && op <= BigInt(2) << BigInt(52) && (op = Number(op))) : op = bp.getBigInt64(Op), Op += 8, op;
          case 212:
            if (op = Tp[Op++], 114 == op) return oo(63 & Tp[Op++]);
            {
              let pp = rp[op];
              if (pp) return pp.read ? (Op++, pp.read(kp())) : pp.noBuffer ? (Op++, pp()) : pp(Tp.subarray(Op, ++Op));
              throw new Error("Unknown extension " + op)
            }
          case 213:
            return op = Tp[Op], 114 == op ? (Op++, oo(63 & Tp[Op++], Tp[Op++])) : fp(2);
          case 214:
            return fp(4);
          case 215:
            return fp(8);
          case 216:
            return fp(16);
          case 217:
            return op = Tp[Op++], Up >= Op ? Bp.slice(Op - ip, (Op += op) - ip) : cp(op);
          case 218:
            return op = bp.getUint16(Op), Up >= (Op += 2) ? Bp.slice(Op - ip, (Op += op) - ip) : Gp(op);
          case 219:
            return op = bp.getUint32(Op), Up >= (Op += 4) ? Bp.slice(Op - ip, (Op += op) - ip) : wp(op);
          case 220:
            return op = bp.getUint16(Op), Op += 2, Yp(op);
          case 221:
            return op = bp.getUint32(Op), Op += 4, Yp(op);
          case 222:
            return op = bp.getUint16(Op), Op += 2, xp(op);
          case 223:
            return op = bp.getUint32(Op), Op += 4, xp(op);
          default:
            if (pp >= 224) return pp - 256;
            if (void 0 === pp) {
              let pp = new Error("Unexpected end of MessagePack data");
              throw pp.incomplete = !0, pp
            }
            throw new Error("Unknown MessagePack token " + pp)
        }
      }
    }
    const Mp = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function np(pp, op) {
      function gp() {
        if (gp.count++ > yp) {
          let gp = pp.read = new Function("r", "return function(){return " + (Cp.freezeData ? "Object.freeze" : "") + "({" + pp.map((pp => "__proto__" === pp ? "__proto_:r()" : Mp.test(pp) ? pp + ":r()" : "[" + JSON.stringify(pp) + "]:r()")).join(",") + "})}")(kp);
          return 0 === pp.highByte && (pp.read = Xp(op, pp.read)), gp()
        }
        let Zp = {};
        for (let op = 0, gp = pp.length; op < gp; op++) {
          let gp = pp[op];
          "__proto__" === gp && (gp = "__proto_"), Zp[gp] = kp()
        }
        return Cp.freezeData ? Object.freeze(Zp) : Zp
      }
      return gp.count = 0, 0 === pp.highByte ? Xp(op, gp) : gp
    }
    const Xp = (pp, op) => function() {
      let gp = Tp[Op++];
      if (0 === gp) return op();
      let Zp = pp < 32 ? -(pp + (gp << 5)) : pp + (gp << 5),
        zp = ap[Zp] || mp()[Zp];
      if (!zp) throw new Error("Record id is not defined for " + Zp);
      return zp.read || (zp.read = np(zp, pp)), zp.read()
    };

    function mp() {
      let pp = Oo((() => (Tp = null, Cp.getStructures())));
      return ap = Cp._mergeStructures(pp, ap)
    }
    var Wp = Hp,
      cp = Hp,
      Gp = Hp,
      wp = Hp;
    let Pp = !1;

    function Hp(pp) {
      let op;
      if (pp < 16 && (op = hp(pp))) return op;
      if (pp > 64 && Zp) return Zp.decode(Tp.subarray(Op, Op += pp));
      const gp = Op + pp,
        zp = [];
      for (op = ""; Op < gp;) {
        const pp = Tp[Op++];
        if (0 === (128 & pp)) zp.push(pp);
        else if (192 === (224 & pp)) {
          const op = 63 & Tp[Op++];
          zp.push((31 & pp) << 6 | op)
        } else if (224 === (240 & pp)) {
          const op = 63 & Tp[Op++],
            gp = 63 & Tp[Op++];
          zp.push((31 & pp) << 12 | op << 6 | gp)
        } else if (240 === (248 & pp)) {
          let op = (7 & pp) << 18 | (63 & Tp[Op++]) << 12 | (63 & Tp[Op++]) << 6 | 63 & Tp[Op++];
          op > 65535 && (op -= 65536, zp.push(op >>> 10 & 1023 | 55296), op = 56320 | 1023 & op), zp.push(op)
        } else zp.push(pp);
        zp.length >= 4096 && (op += Qp.apply(String, zp), zp.length = 0)
      }
      return zp.length > 0 && (op += Qp.apply(String, zp)), op
    }

    function Yp(pp) {
      let op = new Array(pp);
      for (let gp = 0; gp < pp; gp++) op[gp] = kp();
      return Cp.freezeData ? Object.freeze(op) : op
    }

    function xp(pp) {
      if (Cp.mapsAsObjects) {
        let op = {};
        for (let gp = 0; gp < pp; gp++) {
          let pp = Np();
          "__proto__" === pp && (pp = "__proto_"), op[pp] = kp()
        }
        return op
      } {
        let op = new Map;
        for (let gp = 0; gp < pp; gp++) op.set(kp(), kp());
        return op
      }
    }
    var Qp = String.fromCharCode;

    function Ep(pp) {
      let op = Op,
        gp = new Array(pp);
      for (let Zp = 0; Zp < pp; Zp++) {
        const pp = Tp[Op++];
        if ((128 & pp) > 0) return void(Op = op);
        gp[Zp] = pp
      }
      return Qp.apply(String, gp)
    }

    function hp(pp) {
      if (pp < 4) {
        if (pp < 2) {
          if (0 === pp) return "";
          {
            let pp = Tp[Op++];
            return (128 & pp) > 1 ? void(Op -= 1) : Qp(pp)
          }
        } {
          let op = Tp[Op++],
            gp = Tp[Op++];
          if ((128 & op) > 0 || (128 & gp) > 0) return void(Op -= 2);
          if (pp < 3) return Qp(op, gp);
          let Zp = Tp[Op++];
          return (128 & Zp) > 0 ? void(Op -= 3) : Qp(op, gp, Zp)
        }
      } {
        let op = Tp[Op++],
          gp = Tp[Op++],
          Zp = Tp[Op++],
          zp = Tp[Op++];
        if ((128 & op) > 0 || (128 & gp) > 0 || (128 & Zp) > 0 || (128 & zp) > 0) return void(Op -= 4);
        if (pp < 6) {
          if (4 === pp) return Qp(op, gp, Zp, zp);
          {
            let pp = Tp[Op++];
            return (128 & pp) > 0 ? void(Op -= 5) : Qp(op, gp, Zp, zp, pp)
          }
        }
        if (pp < 8) {
          let Dp = Tp[Op++],
            ap = Tp[Op++];
          if ((128 & Dp) > 0 || (128 & ap) > 0) return void(Op -= 6);
          if (pp < 7) return Qp(op, gp, Zp, zp, Dp, ap);
          let Bp = Tp[Op++];
          return (128 & Bp) > 0 ? void(Op -= 7) : Qp(op, gp, Zp, zp, Dp, ap, Bp)
        } {
          let Dp = Tp[Op++],
            ap = Tp[Op++],
            Bp = Tp[Op++],
            Ip = Tp[Op++];
          if ((128 & Dp) > 0 || (128 & ap) > 0 || (128 & Bp) > 0 || (128 & Ip) > 0) return void(Op -= 8);
          if (pp < 10) {
            if (8 === pp) return Qp(op, gp, Zp, zp, Dp, ap, Bp, Ip);
            {
              let pp = Tp[Op++];
              return (128 & pp) > 0 ? void(Op -= 9) : Qp(op, gp, Zp, zp, Dp, ap, Bp, Ip, pp)
            }
          }
          if (pp < 12) {
            let lp = Tp[Op++],
              bp = Tp[Op++];
            if ((128 & lp) > 0 || (128 & bp) > 0) return void(Op -= 10);
            if (pp < 11) return Qp(op, gp, Zp, zp, Dp, ap, Bp, Ip, lp, bp);
            let jp = Tp[Op++];
            return (128 & jp) > 0 ? void(Op -= 11) : Qp(op, gp, Zp, zp, Dp, ap, Bp, Ip, lp, bp, jp)
          } {
            let lp = Tp[Op++],
              bp = Tp[Op++],
              jp = Tp[Op++],
              qp = Tp[Op++];
            if ((128 & lp) > 0 || (128 & bp) > 0 || (128 & jp) > 0 || (128 & qp) > 0) return void(Op -= 12);
            if (pp < 14) {
              if (12 === pp) return Qp(op, gp, Zp, zp, Dp, ap, Bp, Ip, lp, bp, jp, qp);
              {
                let pp = Tp[Op++];
                return (128 & pp) > 0 ? void(Op -= 13) : Qp(op, gp, Zp, zp, Dp, ap, Bp, Ip, lp, bp, jp, qp, pp)
              }
            } {
              let Cp = Tp[Op++],
                ip = Tp[Op++];
              if ((128 & Cp) > 0 || (128 & ip) > 0) return void(Op -= 14);
              if (pp < 15) return Qp(op, gp, Zp, zp, Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp, ip);
              let Up = Tp[Op++];
              return (128 & Up) > 0 ? void(Op -= 15) : Qp(op, gp, Zp, zp, Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp, ip, Up)
            }
          }
        }
      }
    }

    function tp() {
      let pp, op = Tp[Op++];
      if (op < 192) pp = op - 160;
      else switch (op) {
        case 217:
          pp = Tp[Op++];
          break;
        case 218:
          pp = bp.getUint16(Op), Op += 2;
          break;
        case 219:
          pp = bp.getUint32(Op), Op += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Hp(pp)
    }

    function ep(pp) {
      return Cp.copyBuffers ? Uint8Array.prototype.slice.call(Tp, Op, Op += pp) : Tp.subarray(Op, Op += pp)
    }

    function fp(pp) {
      let op = Tp[Op++];
      if (rp[op]) {
        let gp;
        return rp[op](Tp.subarray(Op, gp = Op += pp), (pp => {
          Op = pp;
          try {
            return kp()
          } finally {
            Op = gp
          }
        }))
      }
      throw new Error("Unknown extension type " + op)
    }
    var Kp = new Array(4096);

    function Np() {
      let pp = Tp[Op++];
      if (!(pp >= 160 && pp < 192)) return Op--, po(kp());
      if (pp -= 160, Up >= Op) return Bp.slice(Op - ip, (Op += pp) - ip);
      if (!(0 == Up && zp < 180)) return Wp(pp);
      let op, gp = 4095 & (pp << 5 ^ (pp > 1 ? bp.getUint16(Op) : pp > 0 ? Tp[Op] : 0)),
        Zp = Kp[gp],
        Dp = Op,
        ap = Op + pp - 3,
        Ip = 0;
      if (Zp && Zp.bytes == pp) {
        for (; Dp < ap;) {
          if (op = bp.getUint32(Dp), op != Zp[Ip++]) {
            Dp = 1879048192;
            break
          }
          Dp += 4
        }
        for (ap += 3; Dp < ap;)
          if (op = Tp[Dp++], op != Zp[Ip++]) {
            Dp = 1879048192;
            break
          } if (Dp === ap) return Op = Dp, Zp.string;
        ap -= 3, Dp = Op
      }
      for (Zp = [], Kp[gp] = Zp, Zp.bytes = pp; Dp < ap;) op = bp.getUint32(Dp), Zp.push(op), Dp += 4;
      for (ap += 3; Dp < ap;) op = Tp[Dp++], Zp.push(op);
      let lp = pp < 16 ? hp(pp) : Ep(pp);
      return Zp.string = null != lp ? lp : Wp(pp)
    }

    function po(pp) {
      if ("string" === typeof pp) return pp;
      if ("number" === typeof pp || "boolean" === typeof pp || "bigint" === typeof pp) return pp.toString();
      if (null == pp) return pp + "";
      if (Cp.allowArraysInMapKeys && Array.isArray(pp) && pp.flat().every((pp => ["string", "number", "boolean", "bigint"].includes(typeof pp)))) return pp.flat().toString();
      throw new Error("Invalid property type for record: " + typeof pp)
    }
    const oo = (pp, op) => {
      let gp = kp().map(po),
        Zp = pp;
      void 0 !== op && (pp = pp < 32 ? -((op << 5) + pp) : (op << 5) + pp, gp.highByte = op);
      let Tp = ap[pp];
      return Tp && (Tp.isShared || Ap) && ((ap.restoreStructures || (ap.restoreStructures = []))[pp] = Tp), ap[pp] = gp, gp.read = np(gp, Zp), gp.read()
    };
    rp[0] = () => {}, rp[0].noBuffer = !0, rp[66] = pp => {
      let op = pp.length,
        gp = BigInt(128 & pp[0] ? pp[0] - 256 : pp[0]);
      for (let Zp = 1; Zp < op; Zp++) gp <<= BigInt(8), gp += BigInt(pp[Zp]);
      return gp
    };
    let go = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    rp[101] = () => {
      let pp = kp();
      return (go[pp[0]] || Error)(pp[1], {
        cause: pp[2]
      })
    }, rp[105] = pp => {
      if (!1 === Cp.structuredClone) throw new Error("Structured clone extension is disabled");
      let op = bp.getUint32(Op - 4);
      lp || (lp = new Map);
      let gp, Zp = Tp[Op];
      gp = Zp >= 144 && Zp < 160 || 220 == Zp || 221 == Zp ? [] : {};
      let zp = {
        target: gp
      };
      lp.set(op, zp);
      let Dp = kp();
      return zp.used ? Object.assign(gp, Dp) : (zp.target = Dp, Dp)
    }, rp[112] = pp => {
      if (!1 === Cp.structuredClone) throw new Error("Structured clone extension is disabled");
      let op = bp.getUint32(Op - 4),
        gp = lp.get(op);
      return gp.used = !0, gp.target
    }, rp[115] = () => new Set(kp());
    const Zo = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((pp => pp + "Array"));
    let To = "object" === typeof globalThis ? globalThis : window;
    rp[116] = pp => {
      let op = pp[0],
        gp = Zo[op];
      if (!gp) {
        if (16 === op) {
          let op = new ArrayBuffer(pp.length - 1);
          return new Uint8Array(op).set(pp.subarray(1)), op
        }
        throw new Error("Could not find typed array for code " + op)
      }
      return new To[gp](Uint8Array.prototype.slice.call(pp, 1).buffer)
    }, rp[120] = () => {
      let pp = kp();
      return new RegExp(pp[0], pp[1])
    };
    const zo = [];

    function Oo(pp) {
      Fp && Fp();
      let op = zp,
        gp = Op,
        Zp = qp,
        Dp = ip,
        rp = Up,
        dp = Bp,
        Vp = jp,
        vp = lp,
        Sp = Ip,
        Rp = new Uint8Array(Tp.slice(0, zp)),
        yp = ap,
        sp = ap.slice(0, ap.length),
        Jp = Cp,
        Lp = Ap,
        kp = pp();
      return zp = op, Op = gp, qp = Zp, ip = Dp, Up = rp, Bp = dp, jp = Vp, lp = vp, Ip = Sp, Tp = Rp, Ap = Lp, (ap = yp).splice(0, ap.length, ...sp), Cp = Jp, bp = new DataView(Tp.buffer, Tp.byteOffset, Tp.byteLength), kp
    }

    function Do() {
      Tp = null, lp = null, ap = null
    }
    rp[98] = pp => {
      let op = (pp[0] << 24) + (pp[1] << 16) + (pp[2] << 8) + pp[3],
        gp = Op;
      return Op += op - pp.length, Ip = zo, (Ip = [tp(), tp()]).position0 = 0, Ip.position1 = 0, Ip.postBundlePosition = Op, Op = gp, kp()
    }, rp[255] = pp => 4 == pp.length ? new Date(1e3 * (16777216 * pp[0] + (pp[1] << 16) + (pp[2] << 8) + pp[3])) : 8 == pp.length ? new Date(((pp[0] << 22) + (pp[1] << 14) + (pp[2] << 6) + (pp[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & pp[3]) + 16777216 * pp[4] + (pp[5] << 16) + (pp[6] << 8) + pp[7])) : 12 == pp.length ? new Date(((pp[0] << 24) + (pp[1] << 16) + (pp[2] << 8) + pp[3]) / 1e6 + 1e3 * ((128 & pp[4] ? -281474976710656 : 0) + 1099511627776 * pp[6] + 4294967296 * pp[7] + 16777216 * pp[8] + (pp[9] << 16) + (pp[10] << 8) + pp[11])) : new Date("invalid");
    const ao = new Array(147);
    for (let Dg = 0; Dg < 256; Dg++) ao[Dg] = +("1e" + Math.floor(45.15 - .30103 * Dg));
    const Bo = sp;
    var Io = new sp({
      useRecords: !1
    });
    const bo = Io.unpack,
      jo = Io.unpackMultiple,
      qo = Io.unpack,
      Co = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let io, Uo, ro, Vo = new Float32Array(1),
      vo = new Uint8Array(Vo.buffer, 0, 4);

    function So(pp) {
      Vo[0] = pp;
      let op = ao[(127 & vo[3]) << 1 | vo[2] >> 7];
      return (op * pp + (pp > 0 ? .5 : -.5) | 0) / op
    }
    try {
      io = new TextEncoder
    } catch (Og) {}
    const Ro = "undefined" !== typeof Buffer,
      Fo = Ro ? function(pp) {
        return Buffer.allocUnsafeSlow(pp)
      } : Uint8Array,
      Ao = Ro ? Buffer : Uint8Array,
      yo = Ro ? 4294967296 : 2144337920;
    let so, Jo, Lo, ko, Mo, no = 0,
      Xo = null;
    const mo = /[\u0080-\uFFFF]/,
      Wo = Symbol("record-id");
    class co extends sp {
      constructor(pp) {
        let op, gp, Zp, Tp;
        super(pp), this.offset = 0;
        let zp = Ao.prototype.utf8Write ? function(pp, op) {
            return so.utf8Write(pp, op, so.byteLength - op)
          } : !(!io || !io.encodeInto) && function(pp, op) {
            return io.encodeInto(pp, so.subarray(op)).written
          },
          Op = this;
        pp || (pp = {});
        let Dp = pp && pp.sequential,
          ap = pp.structures || pp.saveStructures,
          Bp = pp.maxSharedStructures;
        if (null == Bp && (Bp = ap ? 32 : 0), Bp > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        pp.structuredClone && void 0 == pp.moreTypes && (this.moreTypes = !0);
        let Ip = pp.maxOwnStructures;
        null == Ip && (Ip = ap ? 32 : 64), this.structures || 0 == pp.useRecords || (this.structures = []);
        let lp = Bp > 32 || Ip + Bp > 64,
          bp = Bp + 64,
          jp = Bp + Ip + 64;
        if (jp > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let qp = [],
          Cp = 0,
          ip = 0;
        this.pack = this.encode = function(pp, zp) {
          if (so || (so = new Fo(8192), Lo = so.dataView || (so.dataView = new DataView(so.buffer, 0, 8192)), no = 0), ko = so.length - 10, ko - no < 2048 ? (so = new Fo(so.length), Lo = so.dataView || (so.dataView = new DataView(so.buffer, 0, so.length)), ko = so.length - 10, no = 0) : no = no + 7 & 2147483640, op = no, zp & og && (no += 255 & zp), Tp = Op.structuredClone ? new Map : null, Op.bundleStrings && "string" !== typeof pp ? (Xo = [], Xo.size = 1 / 0) : Xo = null, Zp = Op.structures, Zp) {
            Zp.uninitialized && (Zp = Op._mergeStructures(Op.getStructures()));
            let pp = Zp.sharedLength || 0;
            if (pp > Bp) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + Zp.sharedLength);
            if (!Zp.transitions) {
              Zp.transitions = Object.create(null);
              for (let op = 0; op < pp; op++) {
                let pp = Zp[op];
                if (!pp) continue;
                let gp, Tp = Zp.transitions;
                for (let op = 0, Zp = pp.length; op < Zp; op++) {
                  let Zp = pp[op];
                  gp = Tp[Zp], gp || (gp = Tp[Zp] = Object.create(null)), Tp = gp
                }
                Tp[Wo] = op + 64
              }
              this.lastNamedStructuresLength = pp
            }
            Dp || (Zp.nextId = pp + 64)
          }
          let ap;
          gp && (gp = !1);
          try {
            Op.randomAccessStructure && pp && pp.constructor && pp.constructor === Object ? sp(pp) : dp(pp);
            let gp = Xo;
            if (Xo && Ho(op, dp, 0), Tp && Tp.idsToInsert) {
              let pp = Tp.idsToInsert.sort(((pp, op) => pp.offset > op.offset ? 1 : -1)),
                Zp = pp.length,
                zp = -1;
              for (; gp && Zp > 0;) {
                let Tp = pp[--Zp].offset + op;
                Tp < gp.stringsPosition + op && -1 === zp && (zp = 0), Tp > gp.position + op ? zp >= 0 && (zp += 6) : (zp >= 0 && (Lo.setUint32(gp.position + op, Lo.getUint32(gp.position + op) + zp), zp = -1), gp = gp.previous, Zp++)
              }
              zp >= 0 && gp && Lo.setUint32(gp.position + op, Lo.getUint32(gp.position + op) + zp), no += 6 * pp.length, no > ko && Fp(no), Op.offset = no;
              let Dp = function(pp, op) {
                let gp, Zp = 6 * op.length,
                  Tp = pp.length - Zp;
                for (; gp = op.pop();) {
                  let op = gp.offset,
                    zp = gp.id;
                  pp.copyWithin(op + Zp, op, Tp), Zp -= 6;
                  let Op = op + Zp;
                  pp[Op++] = 214, pp[Op++] = 105, pp[Op++] = zp >> 24, pp[Op++] = zp >> 16 & 255, pp[Op++] = zp >> 8 & 255, pp[Op++] = 255 & zp, Tp = op
                }
                return pp
              }(so.subarray(op, no), pp);
              return Tp = null, Dp
            }
            return Op.offset = no, zp & No ? (so.start = op, so.end = no, so) : so.subarray(op, no)
          } catch (Og) {
            throw ap = Og, Og
          } finally {
            if (Zp && (Up(), gp && Op.saveStructures)) {
              let gp = Zp.sharedLength || 0,
                Tp = so.subarray(op, no),
                Dp = Yo(Zp, Op);
              if (!ap) return !1 === Op.saveStructures(Dp, Dp.isCompatible) ? Op.pack(pp, zp) : (Op.lastNamedStructuresLength = gp, so.length > 1073741824 && (so = null), Tp)
            }
            so.length > 1073741824 && (so = null), zp & pg && (no = op)
          }
        };
        const Up = () => {
            ip < 10 && ip++;
            let pp = Zp.sharedLength || 0;
            if (Zp.length > pp && !Dp && (Zp.length = pp), Cp > 1e4) Zp.transitions = null, ip = 0, Cp = 0, qp.length > 0 && (qp = []);
            else if (qp.length > 0 && !Dp) {
              for (let pp = 0, op = qp.length; pp < op; pp++) qp[pp][Wo] = 0;
              qp = []
            }
          },
          rp = pp => {
            var op = pp.length;
            op < 16 ? so[no++] = 144 | op : op < 65536 ? (so[no++] = 220, so[no++] = op >> 8, so[no++] = 255 & op) : (so[no++] = 221, Lo.setUint32(no, op), no += 4);
            for (let gp = 0; gp < op; gp++) dp(pp[gp])
          },
          dp = pp => {
            no > ko && (so = Fp(no));
            var gp, Zp = typeof pp;
            if ("string" === Zp) {
              let Zp, Tp = pp.length;
              if (Xo && Tp >= 4 && Tp < 4096) {
                if ((Xo.size += Tp) > 21760) {
                  let pp, gp, Zp = (Xo[0] ? 3 * Xo[0].length + Xo[1].length : 0) + 10;
                  no + Zp > ko && (so = Fp(no + Zp)), Xo.position ? (gp = Xo, so[no] = 200, no += 3, so[no++] = 98, pp = no - op, no += 4, Ho(op, dp, 0), Lo.setUint16(pp + op - 3, no - op - pp)) : (so[no++] = 214, so[no++] = 98, pp = no - op, no += 4), Xo = ["", ""], Xo.previous = gp, Xo.size = 0, Xo.position = pp
                }
                let gp = mo.test(pp);
                return Xo[gp ? 0 : 1] += pp, so[no++] = 193, void dp(gp ? -Tp : Tp)
              }
              Zp = Tp < 32 ? 1 : Tp < 256 ? 2 : Tp < 65536 ? 3 : 5;
              let Op = 3 * Tp;
              if (no + Op > ko && (so = Fp(no + Op)), Tp < 64 || !zp) {
                let op, zp, Op, Dp = no + Zp;
                for (op = 0; op < Tp; op++) zp = pp.charCodeAt(op), zp < 128 ? so[Dp++] = zp : zp < 2048 ? (so[Dp++] = zp >> 6 | 192, so[Dp++] = 63 & zp | 128) : 55296 === (64512 & zp) && 56320 === (64512 & (Op = pp.charCodeAt(op + 1))) ? (zp = 65536 + ((1023 & zp) << 10) + (1023 & Op), op++, so[Dp++] = zp >> 18 | 240, so[Dp++] = zp >> 12 & 63 | 128, so[Dp++] = zp >> 6 & 63 | 128, so[Dp++] = 63 & zp | 128) : (so[Dp++] = zp >> 12 | 224, so[Dp++] = zp >> 6 & 63 | 128, so[Dp++] = 63 & zp | 128);
                gp = Dp - no - Zp
              } else gp = zp(pp, no + Zp);
              gp < 32 ? so[no++] = 160 | gp : gp < 256 ? (Zp < 2 && so.copyWithin(no + 2, no + 1, no + 1 + gp), so[no++] = 217, so[no++] = gp) : gp < 65536 ? (Zp < 3 && so.copyWithin(no + 3, no + 2, no + 2 + gp), so[no++] = 218, so[no++] = gp >> 8, so[no++] = 255 & gp) : (Zp < 5 && so.copyWithin(no + 5, no + 3, no + 3 + gp), so[no++] = 219, Lo.setUint32(no, gp), no += 4), no += gp
            } else if ("number" === Zp)
              if (pp >>> 0 === pp) pp < 32 || pp < 128 && !1 === this.useRecords || pp < 64 && !this.randomAccessStructure ? so[no++] = pp : pp < 256 ? (so[no++] = 204, so[no++] = pp) : pp < 65536 ? (so[no++] = 205, so[no++] = pp >> 8, so[no++] = 255 & pp) : (so[no++] = 206, Lo.setUint32(no, pp), no += 4);
              else if ((pp | 0) === pp) pp >= -32 ? so[no++] = 256 + pp : pp >= -128 ? (so[no++] = 208, so[no++] = pp + 256) : pp >= -32768 ? (so[no++] = 209, Lo.setInt16(no, pp), no += 2) : (so[no++] = 210, Lo.setInt32(no, pp), no += 4);
            else {
              let op;
              if ((op = this.useFloat32) > 0 && pp < 4294967296 && pp >= -2147483648) {
                let gp;
                if (so[no++] = 202, Lo.setFloat32(no, pp), op < 4 || ((gp = pp * ao[(127 & so[no]) << 1 | so[no + 1] >> 7]) | 0) === gp) return void(no += 4);
                no--
              }
              so[no++] = 203, Lo.setFloat64(no, pp), no += 8
            } else if ("object" === Zp || "function" === Zp)
              if (pp) {
                if (Tp) {
                  let gp = Tp.get(pp);
                  if (gp) {
                    if (!gp.id) {
                      let pp = Tp.idsToInsert || (Tp.idsToInsert = []);
                      gp.id = pp.push(gp)
                    }
                    return so[no++] = 214, so[no++] = 112, Lo.setUint32(no, gp.id), void(no += 4)
                  }
                  Tp.set(pp, {
                    offset: no - op
                  })
                }
                let zp = pp.constructor;
                if (zp === Object) Rp(pp);
                else if (zp === Array) rp(pp);
                else if (zp === Map)
                  if (this.mapAsEmptyObject) so[no++] = 128;
                  else {
                    (gp = pp.size) < 16 ? so[no++] = 128 | gp : gp < 65536 ? (so[no++] = 222, so[no++] = gp >> 8, so[no++] = 255 & gp) : (so[no++] = 223, Lo.setUint32(no, gp), no += 4);
                    for (let [op, gp] of pp) dp(op), dp(gp)
                  }
                else {
                  for (let op = 0, gp = Uo.length; op < gp; op++) {
                    if (pp instanceof ro[op]) {
                      let gp = Uo[op];
                      if (gp.write) {
                        gp.type && (so[no++] = 212, so[no++] = gp.type, so[no++] = 0);
                        let op = gp.write.call(this, pp);
                        return void(op === pp ? Array.isArray(pp) ? rp(pp) : Rp(pp) : dp(op))
                      }
                      let Zp, Tp = so,
                        zp = Lo,
                        Op = no;
                      so = null;
                      try {
                        Zp = gp.pack.call(this, pp, (pp => (so = Tp, Tp = null, no += pp, no > ko && Fp(no), {
                          target: so,
                          targetView: Lo,
                          position: no - pp
                        })), dp)
                      } finally {
                        Tp && (so = Tp, Lo = zp, no = Op, ko = so.length - 10)
                      }
                      return void(Zp && (Zp.length + no > ko && Fp(Zp.length + no), no = Po(Zp, so, no, gp.type)))
                    }
                  }
                  if (Array.isArray(pp)) rp(pp);
                  else {
                    if (pp.toJSON) {
                      const op = pp.toJSON();
                      if (op !== pp) return dp(op)
                    }
                    if ("function" === Zp) return dp(this.writeFunction && this.writeFunction(pp));
                    Rp(pp)
                  }
                }
              } else so[no++] = 192;
            else if ("boolean" === Zp) so[no++] = pp ? 195 : 194;
            else if ("bigint" === Zp) {
              if (pp < BigInt(1) << BigInt(63) && pp >= -(BigInt(1) << BigInt(63))) so[no++] = 211, Lo.setBigInt64(no, pp);
              else if (pp < BigInt(1) << BigInt(64) && pp > 0) so[no++] = 207, Lo.setBigUint64(no, pp);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return dp(pp.toString());
                  if (this.useBigIntExtension && pp < BigInt(2) ** BigInt(1023) && pp > -(BigInt(2) ** BigInt(1023))) {
                    so[no++] = 199, no++, so[no++] = 66;
                    let op, gp = [];
                    do {
                      let Zp = pp & BigInt(255);
                      op = (Zp & BigInt(128)) === (pp < BigInt(0) ? BigInt(128) : BigInt(0)), gp.push(Zp), pp >>= BigInt(8)
                    } while (pp !== BigInt(0) && pp !== BigInt(-1) || !op);
                    so[no - 2] = gp.length;
                    for (let pp = gp.length; pp > 0;) so[no++] = Number(gp[--pp]);
                    return
                  }
                  throw new RangeError(pp + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                so[no++] = 203, Lo.setFloat64(no, Number(pp))
              }
              no += 8
            } else {
              if ("undefined" !== Zp) throw new Error("Unknown type: " + Zp);
              this.encodeUndefinedAsNil ? so[no++] = 192 : (so[no++] = 212, so[no++] = 0, so[no++] = 0)
            }
          },
          Vp = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? pp => {
            let op;
            if (this.skipValues) {
              op = [];
              for (let gp in pp) "function" === typeof pp.hasOwnProperty && !pp.hasOwnProperty(gp) || this.skipValues.includes(pp[gp]) || op.push(gp)
            } else op = Object.keys(pp);
            let gp, Zp = op.length;
            if (Zp < 16 ? so[no++] = 128 | Zp : Zp < 65536 ? (so[no++] = 222, so[no++] = Zp >> 8, so[no++] = 255 & Zp) : (so[no++] = 223, Lo.setUint32(no, Zp), no += 4), this.coercibleKeyAsNumber)
              for (let Tp = 0; Tp < Zp; Tp++) {
                gp = op[Tp];
                let Zp = Number(gp);
                dp(isNaN(Zp) ? gp : Zp), dp(pp[gp])
              } else
                for (let Tp = 0; Tp < Zp; Tp++) dp(gp = op[Tp]), dp(pp[gp])
          } : pp => {
            so[no++] = 222;
            let gp = no - op;
            no += 2;
            let Zp = 0;
            for (let op in pp)("function" !== typeof pp.hasOwnProperty || pp.hasOwnProperty(op)) && (dp(op), dp(pp[op]), Zp++);
            if (Zp > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            so[gp++ + op] = Zp >> 8, so[gp + op] = 255 & Zp
          },
          vp = !1 === this.useRecords ? Vp : pp.progressiveRecords && !lp ? pp => {
            let gp, Tp, zp = Zp.transitions || (Zp.transitions = Object.create(null)),
              Op = no++ - op;
            for (let Dp in pp)
              if ("function" !== typeof pp.hasOwnProperty || pp.hasOwnProperty(Dp)) {
                if (gp = zp[Dp], gp) zp = gp;
                else {
                  let ap = Object.keys(pp),
                    Bp = zp;
                  zp = Zp.transitions;
                  let Ip = 0;
                  for (let pp = 0, op = ap.length; pp < op; pp++) {
                    let op = ap[pp];
                    gp = zp[op], gp || (gp = zp[op] = Object.create(null), Ip++), zp = gp
                  }
                  Op + op + 1 == no ? (no--, Ap(zp, ap, Ip)) : yp(zp, ap, Op, Ip), Tp = !0, zp = Bp[Dp]
                }
                dp(pp[Dp])
              } if (!Tp) {
              let gp = zp[Wo];
              gp ? so[Op + op] = gp : yp(zp, Object.keys(pp), Op, 0)
            }
          } : pp => {
            let op, gp = Zp.transitions || (Zp.transitions = Object.create(null)),
              Tp = 0;
            for (let Zp in pp)("function" !== typeof pp.hasOwnProperty || pp.hasOwnProperty(Zp)) && (op = gp[Zp], op || (op = gp[Zp] = Object.create(null), Tp++), gp = op);
            let zp = gp[Wo];
            zp ? zp >= 96 && lp ? (so[no++] = 96 + (31 & (zp -= 96)), so[no++] = zp >> 5) : so[no++] = zp : Ap(gp, gp.__keys__ || Object.keys(pp), Tp);
            for (let Zp in pp)("function" !== typeof pp.hasOwnProperty || pp.hasOwnProperty(Zp)) && dp(pp[Zp])
          },
          Sp = "function" == typeof this.useRecords && this.useRecords,
          Rp = Sp ? pp => {
            Sp(pp) ? vp(pp) : Vp(pp)
          } : vp,
          Fp = pp => {
            let gp;
            if (pp > 16777216) {
              if (pp - op > yo) throw new Error("Packed buffer would be larger than maximum buffer size");
              gp = Math.min(yo, 4096 * Math.round(Math.max((pp - op) * (pp > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else gp = 1 + (Math.max(pp - op << 2, so.length - 1) >> 12) << 12;
            let Zp = new Fo(gp);
            return Lo = Zp.dataView || (Zp.dataView = new DataView(Zp.buffer, 0, gp)), pp = Math.min(pp, so.length), so.copy ? so.copy(Zp, 0, op, pp) : Zp.set(so.slice(op, pp)), no -= op, op = 0, ko = Zp.length - 10, so = Zp
          },
          Ap = (pp, op, Tp) => {
            let zp = Zp.nextId;
            zp || (zp = 64), zp < bp && this.shouldShareStructure && !this.shouldShareStructure(op) ? (zp = Zp.nextOwnId, zp < jp || (zp = bp), Zp.nextOwnId = zp + 1) : (zp >= jp && (zp = bp), Zp.nextId = zp + 1);
            let Op = op.highByte = zp >= 96 && lp ? zp - 96 >> 5 : -1;
            pp[Wo] = zp, pp.__keys__ = op, Zp[zp - 64] = op, zp < bp ? (op.isShared = !0, Zp.sharedLength = zp - 63, gp = !0, Op >= 0 ? (so[no++] = 96 + (31 & zp), so[no++] = Op) : so[no++] = zp) : (Op >= 0 ? (so[no++] = 213, so[no++] = 114, so[no++] = 96 + (31 & zp), so[no++] = Op) : (so[no++] = 212, so[no++] = 114, so[no++] = zp), Tp && (Cp += ip * Tp), qp.length >= Ip && (qp.shift()[Wo] = 0), qp.push(pp), dp(op))
          },
          yp = (pp, gp, Zp, Tp) => {
            let zp = so,
              Op = no,
              Dp = ko,
              ap = op;
            so = Jo, no = 0, op = 0, so || (Jo = so = new Fo(8192)), ko = so.length - 10, Ap(pp, gp, Tp), Jo = so;
            let Bp = no;
            if (so = zp, no = Op, ko = Dp, op = ap, Bp > 1) {
              let pp = no + Bp - 1;
              pp > ko && Fp(pp);
              let gp = Zp + op;
              so.copyWithin(gp + Bp, gp + 1, no), so.set(Jo.slice(0, Bp), gp), no = pp
            } else so[Zp + op] = Jo[0]
          },
          sp = pp => {
            let Tp = Mo(pp, so, op, no, Zp, Fp, ((pp, op, Zp) => {
              if (Zp) return gp = !0;
              no = op;
              let Tp = so;
              return dp(pp), Up(), Tp !== so ? {
                position: no,
                targetView: Lo,
                target: so
              } : no
            }), this);
            if (0 === Tp) return Rp(pp);
            no = Tp
          }
      }
      useBuffer(pp) {
        so = pp, Lo = so.dataView || (so.dataView = new DataView(so.buffer, so.byteOffset, so.byteLength)), no = 0
      }
      set position(pp) {
        no = pp
      }
      get position() {
        return no
      }
      set buffer(pp) {
        so = pp
      }
      get buffer() {
        return so
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Go(pp, op, gp, Zp) {
      let Tp = pp.byteLength;
      if (Tp + 1 < 256) {
        var {
          target: zp,
          position: Op
        } = gp(4 + Tp);
        zp[Op++] = 199, zp[Op++] = Tp + 1
      } else if (Tp + 1 < 65536) {
        var {
          target: zp,
          position: Op
        } = gp(5 + Tp);
        zp[Op++] = 200, zp[Op++] = Tp + 1 >> 8, zp[Op++] = Tp + 1 & 255
      } else {
        var {
          target: zp,
          position: Op,
          targetView: Dp
        } = gp(7 + Tp);
        zp[Op++] = 201, Dp.setUint32(Op, Tp + 1), Op += 4
      }
      zp[Op++] = 116, zp[Op++] = op, pp.buffer || (pp = new Uint8Array(pp)), zp.set(new Uint8Array(pp.buffer, pp.byteOffset, pp.byteLength), Op)
    }

    function wo(pp, op) {
      let gp = pp.byteLength;
      var Zp, Tp;
      if (gp < 256) {
        var {
          target: Zp,
          position: Tp
        } = op(gp + 2);
        Zp[Tp++] = 196, Zp[Tp++] = gp
      } else if (gp < 65536) {
        var {
          target: Zp,
          position: Tp
        } = op(gp + 3);
        Zp[Tp++] = 197, Zp[Tp++] = gp >> 8, Zp[Tp++] = 255 & gp
      } else {
        var {
          target: Zp,
          position: Tp,
          targetView: zp
        } = op(gp + 5);
        Zp[Tp++] = 198, zp.setUint32(Tp, gp), Tp += 4
      }
      Zp.set(pp, Tp)
    }

    function Po(pp, op, gp, Zp) {
      let Tp = pp.length;
      switch (Tp) {
        case 1:
          op[gp++] = 212;
          break;
        case 2:
          op[gp++] = 213;
          break;
        case 4:
          op[gp++] = 214;
          break;
        case 8:
          op[gp++] = 215;
          break;
        case 16:
          op[gp++] = 216;
          break;
        default:
          Tp < 256 ? (op[gp++] = 199, op[gp++] = Tp) : Tp < 65536 ? (op[gp++] = 200, op[gp++] = Tp >> 8, op[gp++] = 255 & Tp) : (op[gp++] = 201, op[gp++] = Tp >> 24, op[gp++] = Tp >> 16 & 255, op[gp++] = Tp >> 8 & 255, op[gp++] = 255 & Tp)
      }
      return op[gp++] = Zp, op.set(pp, gp), gp += Tp
    }

    function Ho(pp, op, gp) {
      if (Xo.length > 0) {
        Lo.setUint32(Xo.position + pp, no + gp - Xo.position - pp), Xo.stringsPosition = no - pp;
        let Zp = Xo;
        Xo = null, op(Zp[0]), op(Zp[1])
      }
    }

    function uo(pp) {
      if (pp.Class) {
        if (!pp.pack && !pp.write) throw new Error("Extension has no pack or write function");
        if (pp.pack && !pp.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        ro.unshift(pp.Class), Uo.unshift(pp)
      }! function(pp) {
        pp.unpack ? rp[pp.type] = pp.unpack : rp[pp.type] = pp
      }(pp)
    }

    function Yo(pp, op) {
      return pp.isCompatible = pp => {
        let gp = !pp || (op.lastNamedStructuresLength || 0) === pp.length;
        return gp || op._mergeStructures(pp), gp
      }, pp
    }
    ro = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, Vp], Uo = [{
      pack(pp, op, gp) {
        let Zp = pp.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === pp.getMilliseconds()) && Zp >= 0 && Zp < 4294967296) {
          let {
            target: pp,
            targetView: gp,
            position: Tp
          } = op(6);
          pp[Tp++] = 214, pp[Tp++] = 255, gp.setUint32(Tp, Zp)
        } else if (Zp > 0 && Zp < 4294967296) {
          let {
            target: gp,
            targetView: Tp,
            position: zp
          } = op(10);
          gp[zp++] = 215, gp[zp++] = 255, Tp.setUint32(zp, 4e6 * pp.getMilliseconds() + (Zp / 1e3 / 4294967296 | 0)), Tp.setUint32(zp + 4, Zp)
        } else if (isNaN(Zp)) {
          if (this.onInvalidDate) return op(0), gp(this.onInvalidDate());
          let {
            target: pp,
            targetView: Zp,
            position: Tp
          } = op(3);
          pp[Tp++] = 212, pp[Tp++] = 255, pp[Tp++] = 255
        } else {
          let {
            target: gp,
            targetView: Tp,
            position: zp
          } = op(15);
          gp[zp++] = 199, gp[zp++] = 12, gp[zp++] = 255, Tp.setUint32(zp, 1e6 * pp.getMilliseconds()), Tp.setBigInt64(zp + 4, BigInt(Math.floor(Zp)))
        }
      }
    }, {
      pack(pp, op, gp) {
        if (this.setAsEmptyObject) return op(0), gp({});
        let Zp = Array.from(pp),
          {
            target: Tp,
            position: zp
          } = op(this.moreTypes ? 3 : 0);
        this.moreTypes && (Tp[zp++] = 212, Tp[zp++] = 115, Tp[zp++] = 0), gp(Zp)
      }
    }, {
      pack(pp, op, gp) {
        let {
          target: Zp,
          position: Tp
        } = op(this.moreTypes ? 3 : 0);
        this.moreTypes && (Zp[Tp++] = 212, Zp[Tp++] = 101, Zp[Tp++] = 0), gp([pp.name, pp.message, pp.cause])
      }
    }, {
      pack(pp, op, gp) {
        let {
          target: Zp,
          position: Tp
        } = op(this.moreTypes ? 3 : 0);
        this.moreTypes && (Zp[Tp++] = 212, Zp[Tp++] = 120, Zp[Tp++] = 0), gp([pp.source, pp.flags])
      }
    }, {
      pack(pp, op) {
        this.moreTypes ? Go(pp, 16, op) : wo(Ro ? Buffer.from(pp) : new Uint8Array(pp), op)
      }
    }, {
      pack(pp, op) {
        let gp = pp.constructor;
        gp !== Ao && this.moreTypes ? Go(pp, Zo.indexOf(gp.name), op) : wo(pp, op)
      }
    }, {
      pack(pp, op) {
        let {
          target: gp,
          position: Zp
        } = op(1);
        gp[Zp] = 193
      }
    }];
    let xo = new co({
      useRecords: !1
    });
    const Qo = xo.pack,
      Eo = xo.pack,
      ho = co,
      {
        NEVER: to,
        ALWAYS: eo,
        DECIMAL_ROUND: fo,
        DECIMAL_FIT: Ko
      } = Co,
      No = 512,
      pg = 1024,
      og = 2048;
    const gg = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!pp || "object" !== typeof pp) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const gp = new sp(op);
        let Zp;
        const Tp = pp => {
          let op;
          Zp && (pp = Buffer.concat([Zp, pp]), Zp = void 0);
          try {
            op = gp.unpackMultiple(pp)
          } catch (Tp) {
            if (!Tp.incomplete) throw Tp;
            Zp = pp.slice(Tp.lastPosition), op = Tp.values
          }
          return op
        };
        return "function" === typeof pp[Symbol.iterator] ? function*() {
          for (const op of pp) yield* Tp(op)
        }() : "function" === typeof pp[Symbol.asyncIterator] ? async function*() {
          for await (const op of pp) yield* Tp(op)
        }(): void 0
      },
      Zg = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (pp && "object" === typeof pp) {
          if ("function" === typeof pp[Symbol.iterator]) return function*(pp, op) {
            const gp = new co(op);
            for (const Zp of pp) yield gp.pack(Zp)
          }(pp, op);
          if ("function" === typeof pp.then || "function" === typeof pp[Symbol.asyncIterator]) return async function*(pp, op) {
            const gp = new co(op);
            for await (const Zp of pp) yield gp.pack(Zp)
          }(pp, op);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Tg = !1,
      zg = !0
  },
  12221: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      $changes: () => Cp,
      $childType: () => ip,
      $decoder: () => Ip,
      $deleteByIndex: () => jp,
      $encoder: () => Bp,
      $filter: () => lp,
      $getByIndex: () => bp,
      $numFields: () => yp,
      $refId: () => Dp,
      $track: () => ap,
      $values: () => vp,
      ArraySchema: () => zZ,
      Callbacks: () => zT,
      ChangeTree: () => ng,
      CollectionSchema: () => aZ,
      Decoder: () => fZ,
      Encoder: () => EZ,
      FieldBuilder: () => lZ,
      MapSchema: () => DZ,
      Metadata: () => fo,
      OPERATION: () => Tp,
      Reflection: () => oT,
      ReflectionField: () => NZ,
      ReflectionType: () => pT,
      Root: () => XZ,
      Schema: () => MZ,
      SetSchema: () => BZ,
      StateCallbackStrategy: () => TT,
      StateView: () => wZ,
      StreamSchema: () => IZ,
      TypeContext: () => Yo,
      createPool: () => DT,
      decode: () => So,
      decodeKeyValueOperation: () => Ng,
      decodeSchemaOperation: () => Kg,
      defineCustomTypes: () => yo,
      defineTypes: () => JZ,
      deprecated: () => yZ,
      dumpChanges: () => kZ,
      encode: () => go,
      encodeArray: () => Hg,
      encodeIndexedEntry: () => wg,
      encodeKeyValueOperation: () => Pg,
      encodeMapEntry: () => Gg,
      encodeSchemaOperation: () => cg,
      fl: () => rZ,
      fullStateOnly: () => SZ,
      getDecoderStateCallbacks: () => gT,
      getEncodeDescriptor: () => Zg,
      getRawChangesCallback: () => ZT,
      isBuilder: () => bZ,
      patchOnly: () => vZ,
      registerType: () => Ao,
      schema: () => LZ,
      t: () => iZ,
      type: () => RZ,
      unreliable: () => VZ,
      view: () => dZ
    });
    const Zp = 255;
    var Tp;

    function zp(pp) {
      Object.defineProperty(pp, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(pp) {
      pp[pp.ADD = 128] = "ADD", pp[pp.REPLACE = 0] = "REPLACE", pp[pp.DELETE = 64] = "DELETE", pp[pp.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", pp[pp.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", pp[pp.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", pp[pp.CLEAR = 10] = "CLEAR", pp[pp.REVERSE = 15] = "REVERSE", pp[pp.MOVE = 32] = "MOVE", pp[pp.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", pp[pp.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Tp || (Tp = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Op = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const pp = "colyseus.symbolRegistry",
        op = Op[pp] || (Op[pp] = Object.create(null));
      Symbol.for = function(pp) {
        return op[pp] || (op[pp] = Symbol(pp))
      }, Symbol.keyFor = function(pp) {
        for (const gp in op)
          if (op[gp] === pp) return gp
      }
    }
    const Dp = Symbol.for("$refId"),
      ap = "~track",
      Bp = "~encoder",
      Ip = "~decoder",
      lp = "~filter",
      bp = "~getByIndex",
      jp = "~deleteByIndex",
      qp = "~resyncPrune",
      Cp = Symbol.for("$changes"),
      ip = Symbol.for("$childType"),
      Up = Symbol.for("$proxyTarget"),
      rp = "~onEncodeEnd",
      dp = "~reset",
      Vp = "~onDecodeEnd",
      vp = Symbol.for("$values"),
      Sp = "~builder",
      Rp = "~descriptors",
      Fp = "~__encodeDescriptor",
      Ap = "~encoders",
      yp = "~__numFields",
      sp = "~__refTypeFieldIndexes",
      Jp = "~__viewFieldIndexes",
      Lp = "$__fieldIndexesByViewTag",
      kp = "~__unreliableFieldIndexes",
      Mp = "~__patchOnlyFieldIndexes",
      np = "~__fullSyncSkipIndexes",
      Xp = "~__fullStateOnlyFieldIndexes",
      mp = "~__streamFieldIndexes",
      Wp = "~__streamPriorities";
    let cp;
    try {
      cp = new TextEncoder
    } catch (aT) {}
    const Gp = new ArrayBuffer(8),
      wp = new Int32Array(Gp),
      Pp = new Float32Array(Gp),
      Hp = new Float64Array(Gp),
      Yp = new BigInt64Array(Gp),
      xp = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(pp, op) {
        for (var gp = 0, Zp = 0, Tp = 0, zp = pp.length; Tp < zp; Tp++)(gp = pp.charCodeAt(Tp)) < 128 ? Zp += 1 : gp < 2048 ? Zp += 2 : gp < 55296 || gp >= 57344 ? Zp += 3 : (Tp++, Zp += 4);
        return Zp
      };

    function Qp(pp, op, gp) {
      for (var Zp = 0, Tp = 0, zp = op.length; Tp < zp; Tp++)(Zp = op.charCodeAt(Tp)) < 128 ? pp[gp.offset++] = Zp : Zp < 2048 ? (pp[gp.offset] = 192 | Zp >> 6, pp[gp.offset + 1] = 128 | 63 & Zp, gp.offset += 2) : Zp < 55296 || Zp >= 57344 ? (pp[gp.offset] = 224 | Zp >> 12, pp[gp.offset + 1] = 128 | Zp >> 6 & 63, pp[gp.offset + 2] = 128 | 63 & Zp, gp.offset += 3) : (Tp++, Zp = 65536 + ((1023 & Zp) << 10 | 1023 & op.charCodeAt(Tp)), pp[gp.offset] = 240 | Zp >> 18, pp[gp.offset + 1] = 128 | Zp >> 12 & 63, pp[gp.offset + 2] = 128 | Zp >> 6 & 63, pp[gp.offset + 3] = 128 | 63 & Zp, gp.offset += 4)
    }

    function Ep(pp, op, gp) {
      pp[gp.offset++] = 255 & op
    }

    function hp(pp, op, gp) {
      pp[gp.offset++] = 255 & op, pp[gp.offset++] = op >> 8 & 255
    }

    function tp(pp, op, gp) {
      pp[gp.offset++] = 255 & op, pp[gp.offset++] = op >> 8 & 255
    }

    function ep(pp, op, gp) {
      pp[gp.offset++] = 255 & op, pp[gp.offset++] = op >> 8 & 255, pp[gp.offset++] = op >> 16 & 255, pp[gp.offset++] = op >> 24 & 255
    }

    function fp(pp, op, gp) {
      const Zp = op >> 24,
        Tp = op >> 16,
        zp = op >> 8,
        Op = op;
      pp[gp.offset++] = 255 & Op, pp[gp.offset++] = 255 & zp, pp[gp.offset++] = 255 & Tp, pp[gp.offset++] = 255 & Zp
    }

    function Kp(pp, op, gp) {
      const Zp = Math.floor(op / Math.pow(2, 32));
      fp(pp, op >>> 0, gp), fp(pp, Zp, gp)
    }

    function Np(pp, op, gp) {
      const Zp = op / Math.pow(2, 32) | 0;
      fp(pp, op >>> 0, gp), fp(pp, Zp, gp)
    }

    function po(pp, op, gp) {
      Pp[0] = op, ep(pp, wp[0], gp)
    }

    function oo(pp, op, gp) {
      Hp[0] = op, ep(pp, wp[0], gp), ep(pp, wp[1], gp)
    }
    const go = {
        int8: Ep,
        uint8: function(pp, op, gp) {
          pp[gp.offset++] = 255 & op
        },
        int16: hp,
        uint16: tp,
        int32: ep,
        uint32: fp,
        int64: Kp,
        uint64: Np,
        bigint64: function(pp, op, gp) {
          Yp[0] = BigInt.asIntN(64, op), ep(pp, wp[0], gp), ep(pp, wp[1], gp)
        },
        biguint64: function(pp, op, gp) {
          Yp[0] = BigInt.asIntN(64, op), ep(pp, wp[0], gp), ep(pp, wp[1], gp)
        },
        float32: po,
        float64: oo,
        boolean: function(pp, op, gp) {
          pp[gp.offset++] = op ? 1 : 0
        },
        string: function(pp, op, gp) {
          op || (op = "");
          let Zp = xp(op, "utf8"),
            Tp = 0;
          if (Zp < 32) pp[gp.offset++] = 160 | Zp, Tp = 1;
          else if (Zp < 256) pp[gp.offset++] = 217, pp[gp.offset++] = Zp, Tp = 2;
          else if (Zp < 65536) pp[gp.offset++] = 218, tp(pp, Zp, gp), Tp = 3;
          else {
            if (!(Zp < 4294967296)) throw new Error("String too long");
            pp[gp.offset++] = 219, fp(pp, Zp, gp), Tp = 5
          }
          return Qp(pp, op, gp), Tp + Zp
        },
        number: function pp(op, gp, Zp) {
          return isNaN(gp) ? pp(op, 0, Zp) : isFinite(gp) ? gp !== (0 | gp) ? Math.abs(gp) <= 34028235e31 && (Pp[0] = gp, Math.abs(Math.abs(Pp[0]) - Math.abs(gp)) < 1e-4) ? (op[Zp.offset++] = 202, po(op, gp, Zp), 5) : (op[Zp.offset++] = 203, oo(op, gp, Zp), 9) : gp >= 0 ? gp < 128 ? (op[Zp.offset++] = 255 & gp, 1) : gp < 256 ? (op[Zp.offset++] = 204, op[Zp.offset++] = 255 & gp, 2) : gp < 65536 ? (op[Zp.offset++] = 205, tp(op, gp, Zp), 3) : gp < 4294967296 ? (op[Zp.offset++] = 206, fp(op, gp, Zp), 5) : (op[Zp.offset++] = 207, Np(op, gp, Zp), 9) : gp >= -32 ? (op[Zp.offset++] = 224 | gp + 32, 1) : gp >= -128 ? (op[Zp.offset++] = 208, Ep(op, gp, Zp), 2) : gp >= -32768 ? (op[Zp.offset++] = 209, hp(op, gp, Zp), 3) : gp >= -2147483648 ? (op[Zp.offset++] = 210, ep(op, gp, Zp), 5) : (op[Zp.offset++] = 211, Kp(op, gp, Zp), 9) : pp(op, gp > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, Zp)
        },
        utf8Write: Qp,
        utf8Length: xp
      },
      Zo = new ArrayBuffer(8),
      To = new Int32Array(Zo),
      zo = new Float32Array(Zo),
      Oo = new Float64Array(Zo),
      Do = new BigUint64Array(Zo),
      ao = new BigInt64Array(Zo);

    function Bo(pp, op, gp) {
      gp > pp.length - op.offset && (gp = pp.length - op.offset);
      for (var Zp = "", Tp = 0, zp = op.offset, Op = op.offset + gp; zp < Op; zp++) {
        var Dp = pp[zp];
        if (0 !== (128 & Dp))
          if (192 !== (224 & Dp))
            if (224 !== (240 & Dp)) {
              if (240 !== (248 & Dp)) {
                console.error("decode.utf8Read(): Invalid byte " + Dp + " at offset " + zp + ". Skip to end of string: " + (op.offset + gp));
                break
              }(Tp = (7 & Dp) << 18 | (63 & pp[++zp]) << 12 | (63 & pp[++zp]) << 6 | 63 & pp[++zp]) >= 65536 ? (Tp -= 65536, Zp += String.fromCharCode(55296 + (Tp >>> 10), 56320 + (1023 & Tp))) : Zp += String.fromCharCode(Tp)
            } else Zp += String.fromCharCode((15 & Dp) << 12 | (63 & pp[++zp]) << 6 | 63 & pp[++zp]);
        else Zp += String.fromCharCode((31 & Dp) << 6 | 63 & pp[++zp]);
        else Zp += String.fromCharCode(Dp)
      }
      return op.offset += gp, Zp
    }

    function Io(pp, op) {
      return bo(pp, op) << 24 >> 24
    }

    function bo(pp, op) {
      return pp[op.offset++]
    }

    function jo(pp, op) {
      return qo(pp, op) << 16 >> 16
    }

    function qo(pp, op) {
      return pp[op.offset++] | pp[op.offset++] << 8
    }

    function Co(pp, op) {
      return pp[op.offset++] | pp[op.offset++] << 8 | pp[op.offset++] << 16 | pp[op.offset++] << 24
    }

    function io(pp, op) {
      return Co(pp, op) >>> 0
    }

    function Uo(pp, op) {
      return To[0] = Co(pp, op), zo[0]
    }

    function ro(pp, op) {
      return To[0] = Co(pp, op), To[1] = Co(pp, op), Oo[0]
    }

    function Vo(pp, op) {
      const gp = io(pp, op);
      return Co(pp, op) * Math.pow(2, 32) + gp
    }

    function vo(pp, op) {
      const gp = io(pp, op);
      return io(pp, op) * Math.pow(2, 32) + gp
    }
    const So = {
        utf8Read: Bo,
        int8: Io,
        uint8: bo,
        int16: jo,
        uint16: qo,
        int32: Co,
        uint32: io,
        float32: Uo,
        float64: ro,
        int64: Vo,
        uint64: vo,
        bigint64: function(pp, op) {
          return To[0] = Co(pp, op), To[1] = Co(pp, op), ao[0]
        },
        biguint64: function(pp, op) {
          return To[0] = Co(pp, op), To[1] = Co(pp, op), Do[0]
        },
        boolean: function(pp, op) {
          return bo(pp, op) > 0
        },
        string: function(pp, op) {
          const gp = pp[op.offset++];
          let Zp;
          return gp < 192 ? Zp = 31 & gp : 217 === gp ? Zp = bo(pp, op) : 218 === gp ? Zp = qo(pp, op) : 219 === gp && (Zp = io(pp, op)), Bo(pp, op, Zp)
        },
        number: function(pp, op) {
          const gp = pp[op.offset++];
          return gp < 128 ? gp : 202 === gp ? Uo(pp, op) : 203 === gp ? ro(pp, op) : 204 === gp ? bo(pp, op) : 205 === gp ? qo(pp, op) : 206 === gp ? io(pp, op) : 207 === gp ? vo(pp, op) : 208 === gp ? Io(pp, op) : 209 === gp ? jo(pp, op) : 210 === gp ? Co(pp, op) : 211 === gp ? Vo(pp, op) : gp > 223 ? -1 * (255 - gp + 1) : void 0
        },
        stringCheck: function(pp, op) {
          const gp = pp[op.offset];
          return gp < 192 && gp > 160 || 217 === gp || 218 === gp || 219 === gp
        }
      },
      Ro = {},
      Fo = new Map;

    function Ao(pp, op) {
      op.constructor && (Object.prototype.hasOwnProperty.call(op, "constructor") && null == op.constructor[Symbol.metadata] && zp(op.constructor), Fo.set(op.constructor, pp), Ro[pp] = op), op.encode && (go[pp] = op.encode), op.decode && (So[pp] = op.decode)
    }

    function yo(pp) {
      for (const op in pp) Ao(op, pp[op]);
      return pp => RZ(pp)
    }
    const so = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function Jo() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Lo(pp) {
      return pp._stream ??= Jo()
    }

    function ko(pp, op, gp) {
      0 === op.activeViews.size && Lo(pp).broadcastPending.add(gp)
    }

    function Mo(pp, op, gp, Zp) {
      const zp = pp._stream;
      if (void 0 === zp) return !0;
      let Op = !1;
      return zp.broadcastPending.delete(Zp) ? Op = !0 : zp.sentBroadcast.delete(Zp) && zp.broadcastDeletes.add(Zp), op.forEachActiveView((pp => {
        const op = zp.pendingByView.get(pp.id);
        if (op?.has(Zp)) return op.delete(Zp), void(Op = !0);
        const Dp = zp.sentByView.get(pp.id);
        if (Dp?.has(Zp)) {
          Dp.delete(Zp);
          let op = pp.changes.get(gp);
          void 0 === op && (op = new Map, pp.changes.set(gp, op)), op.set(Zp, Tp.DELETE)
        }
      })), Op
    }

    function no(pp, op) {
      const gp = pp._stream?.pendingByView;
      if (void 0 === gp) return !1;
      for (const [Zp, Tp] of gp)
        if (Tp.size > 0 && void 0 !== op.activeViews.get(Zp)?.deref()) return !0;
      return !1
    }

    function Xo(pp) {
      const op = pp._stream;
      return void 0 !== op && (op.broadcastPending.size > 0 || op.broadcastDeletes.size > 0)
    }

    function mo(pp, op, gp) {
      const Zp = Lo(pp);
      let Tp = Zp.pendingByView.get(op);
      void 0 === Tp && (Tp = new Set, Zp.pendingByView.set(op, Tp)), Tp.add(gp)
    }

    function Wo(pp, op) {
      const gp = pp._stream;
      void 0 !== gp && (gp.pendingByView.delete(op), gp.sentByView.delete(op), gp.priorityByView?.delete(op))
    }
    const co = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Go(pp) {
      if (null == pp || "object" !== typeof pp) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: op,
        max: gp
      } = pp;
      if ("number" !== typeof op || "number" !== typeof gp || !(gp > op) || !Number.isFinite(op) || !Number.isFinite(gp)) throw new Error(`t.quantized(): require finite min < max (got min=${op}, max=${gp}).`);
      const Zp = pp.bits ?? 16;
      if (8 !== Zp && 16 !== Zp && 32 !== Zp) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${Zp}).`);
      const Tp = pp.mode ?? "clamp";
      if ("clamp" !== Tp && "wrap" !== Tp) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Tp)}).`);
      const zp = "wrap" === Tp,
        Op = Math.pow(2, Zp);
      return {
        min: op,
        max: gp,
        bits: Zp,
        wrap: zp,
        wire: co[Zp],
        range: gp - op,
        span: zp ? Op : op === -gp ? Op - 2 : Op - 1
      }
    }

    function wo(pp) {
      return null !== pp && "object" === typeof pp && void 0 !== pp.quantized
    }

    function Po(pp, op) {
      if (pp.wrap) {
        if (!Number.isFinite(op)) return 0;
        const gp = pp.range;
        let Zp = (op - pp.min) % gp;
        Zp < 0 && (Zp += gp);
        const Tp = pp.span;
        return Math.floor(Zp / gp * Tp + .5) % Tp
      }
      if (op !== op) return 0;
      const gp = op < pp.min ? pp.min : op > pp.max ? pp.max : op;
      return Math.floor((gp - pp.min) / pp.range * pp.span + .5)
    }

    function Ho(pp, op) {
      return pp.min + op / pp.span * pp.range
    }

    function uo(pp) {
      const op = go[pp.wire];
      return (gp, Zp, Tp) => op(gp, Po(pp, Zp), Tp)
    }
    class Yo {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(pp) {
        const op = Object.getPrototypeOf(pp);
        if (op !== MZ) {
          let gp = Yo.inheritedTypes.get(op);
          gp || (gp = new Set, Yo.inheritedTypes.set(op, gp)), gp.add(pp)
        }
      }
      static cache(pp) {
        let op = Yo.cachedContexts.get(pp);
        return op || (op = new Yo(pp), Yo.cachedContexts.set(pp, op)), op
      }
      constructor(pp) {
        pp && this.discoverTypes(pp)
      }
      has(pp) {
        return this.schemas.has(pp)
      }
      get(pp) {
        return this.types[pp]
      }
      add(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(pp) && (this.types[op] = pp, null == pp[Symbol.metadata] && fo.initialize(pp), this.schemas.set(pp, op), !0)
      }
      getTypeId(pp) {
        return this.schemas.get(pp)
      }
      discoverTypes(pp) {
        if (!this.add(pp)) return;
        Yo.inheritedTypes.get(pp)?.forEach((pp => {
          this.discoverTypes(pp)
        }));
        let op = pp;
        for (;
          (op = Object.getPrototypeOf(op)) && op !== MZ && op !== Function.prototype;) this.discoverTypes(op);
        const gp = pp[Symbol.metadata];
        (gp[Jp] || gp[mp]) && (this.hasFilters = !0);
        for (const Zp in gp) {
          const pp = gp[Zp].type;
          if ("string" !== typeof pp && !wo(pp))
            if ("function" === typeof pp) this.discoverTypes(pp);
            else {
              const op = Object.values(pp)[0];
              if ("string" === typeof op) continue;
              this.discoverTypes(op)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function xo(pp) {
      const op = Eo(pp);
      return op ? {
        complexTypeKlass: Ro[op],
        childType: pp[op]
      } : {
        complexTypeKlass: !1,
        childType: pp
      }
    }

    function Qo(pp, op) {
      const gp = ho(pp),
        Zp = Eo(gp),
        Tp = Zp && Eo(gp[Zp]);
      if (Tp) throw new Error(`${op?`${op}: `:""}@colyseus/schema: nested collections are not supported ("${Zp}" of "${Tp}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Tp} in a Schema class.`);
      return gp
    }

    function Eo(pp) {
      return "object" === typeof pp && null !== pp ? Object.keys(pp).find((pp => void 0 !== Ro[pp])) : void 0
    }

    function ho(pp) {
      if ("object" !== typeof pp || null === pp) return pp;
      if (Array.isArray(pp)) return {
        array: ho(pp[0])
      };
      const op = function(pp) {
        const op = Object.keys(pp),
          gp = op.filter((pp => /\d+/.test(pp)));
        if (gp.length > 0 && gp.length === op.length / 2 && pp[pp[gp[0]]] == gp[0]) return "number";
        if (op.length > 0 && op.every((op => pp[op] === op))) return "string"
      }(pp);
      if (op) return op;
      if (wo(pp)) return "string" === typeof pp.quantized.wire ? pp : {
        quantized: Go(pp.quantized)
      };
      if (void 0 !== pp.type) return ho(pp.type);
      const gp = Eo(pp);
      return gp && (pp[gp] = ho(pp[gp])), pp
    }
    const to = [sp, kp, Mp, np, Xp, mp, Ap];

    function eo(pp, op, gp) {
      pp[op] || Object.defineProperty(pp, op, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), pp[op].push(gp)
    }
    const fo = {
        addField(pp, op, gp, Zp, Tp) {
          if (op >= 63) throw new Error(`Can't define field '${gp}'.\nSchema instances may only have up to 63 fields.`);
          pp[op] = Object.assign(pp[op] || {}, {
            type: Zp,
            index: op,
            name: gp
          }), Object.defineProperty(pp, Rp, {
            value: pp[Rp] || {},
            enumerable: !1,
            configurable: !0
          }), pp[Rp][gp] = Tp || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(pp, yp, {
            value: op,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(pp, gp, {
            value: op,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof pp[op].type || wo(pp[op].type) || (void 0 === pp[sp] && Object.defineProperty(pp, sp, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), pp[sp].push(op));
          const zp = pp[op].type;
          if (zp && "object" === typeof zp && void 0 !== zp.stream) {
            if (void 0 !== zp.array) throw new Error(so);
            pp[op].stream = !0, pp[mp] || Object.defineProperty(pp, mp, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), pp[mp].includes(op) || pp[mp].push(op);
            const Tp = Zp?.priority;
            "function" === typeof Tp && fo.setStreamPriority(pp, gp, Tp)
          }
        },
        setTag(pp, op, gp) {
          const Zp = pp[op];
          if (pp[Zp].tag = gp, pp[Jp] || (Object.defineProperty(pp, Jp, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(pp, Lp, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), pp[Jp].push(Zp), gp < 0) pp[Lp][gp] || (pp[Lp][gp] = []), pp[Lp][gp].push(Zp);
          else
            for (let Tp = gp; Tp > 0; Tp &= Tp - 1) {
              const op = Tp & -Tp;
              pp[Lp][op] || (pp[Lp][op] = []), pp[Lp][op].push(Zp)
            }
        },
        setUnreliable(pp, op) {
          const gp = pp[op];
          if ("string" !== typeof pp[gp].type) throw new Error(`@unreliable cannot be applied to ref-type field "${op}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          pp[gp].unreliable = !0, pp[kp] || Object.defineProperty(pp, kp, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), pp[kp].push(gp)
        },
        setPatchOnly(pp, op) {
          const gp = pp[op];
          if (pp[gp].fullStateOnly) throw new Error(`field "${op}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          pp[gp].patchOnly = !0, eo(pp, Mp, gp), eo(pp, np, gp)
        },
        setDeprecated(pp, op) {
          const gp = pp[op];
          pp[gp].deprecated = !0, eo(pp, np, gp), Object.defineProperty(pp, gp, {
            value: pp[gp],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(pp, op) {
          const gp = pp[op];
          if (pp[gp].patchOnly) throw new Error(`field "${op}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          pp[gp].fullStateOnly = !0, eo(pp, Xp, gp)
        },
        setStream(pp, op) {
          const gp = pp[op];
          pp[gp].stream = !0, pp[mp] || Object.defineProperty(pp, mp, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), pp[mp].push(gp)
        },
        setStreamPriority(pp, op, gp) {
          const Zp = pp[op];
          pp[Wp] || Object.defineProperty(pp, Wp, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), pp[Wp][Zp] = gp
        },
        getStreamPriority: (pp, op) => pp?.[Wp]?.[op],
        defineField(pp, op, gp, Zp, Tp) {
          const zp = Qo(Tp, `${pp.name}.${Zp}`),
            {
              complexTypeKlass: Op,
              childType: Dp
            } = xo(zp);
          fo.addField(op, gp, Zp, zp, AZ(Zp, gp, Dp, Op)), op[Rp][Zp] && Object.defineProperty(pp.prototype, Zp, op[Rp][Zp]), ("string" === typeof zp || wo(zp)) && (op[Ap] || Object.defineProperty(op, Ap, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), op[Ap][gp] = "string" === typeof zp ? go[zp] : uo(zp.quantized))
        },
        setFields(pp, op) {
          const gp = pp.prototype.constructor;
          Yo.register(gp);
          const Zp = Object.getPrototypeOf(gp),
            Tp = Zp && Zp[Symbol.metadata],
            zp = fo.initialize(gp);
          gp[ap] || (gp[ap] = MZ[ap]), gp[Bp] || (gp[Bp] = MZ[Bp]), gp[Ip] || (gp[Ip] = MZ[Ip]), gp.prototype.toJSON || (gp.prototype.toJSON = MZ.prototype.toJSON);
          let Op = zp[yp] ?? (Tp && Tp[yp]) ?? -1;
          Op++, zp[Ap] || Object.defineProperty(zp, Ap, {
            value: Tp?.[Ap] ? [...Tp[Ap]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Dp in op) {
            if (void 0 !== zp[Dp]) throw new Error(`@colyseus/schema: Duplicate '${Dp}' definition on '${gp.name||"(anonymous)"}'.`);
            fo.defineField(gp, zp, Op, Dp, op[Dp]), Op++
          }
          return pp
        },
        isDeprecated: (pp, op) => !0 === pp[op].deprecated,
        initialize(pp) {
          const op = Object.getPrototypeOf(pp),
            gp = op[Symbol.metadata];
          let Zp = pp[Symbol.metadata] ?? Object.create(null);
          if (op !== MZ && Zp === gp && (Zp = Object.create(null), gp)) {
            Object.setPrototypeOf(Zp, gp), Object.defineProperty(Zp, yp, {
              value: gp[yp],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== gp[Jp] && (Object.defineProperty(Zp, Jp, {
              value: [...gp[Jp]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(Zp, Lp, {
              value: {
                ...gp[Lp]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const pp of to) {
              const op = gp[pp];
              void 0 !== op && Object.defineProperty(Zp, pp, {
                value: [...op],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(Zp, Rp, {
              value: {
                ...gp[Rp]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(pp, Symbol.metadata, {
            value: Zp,
            writable: !1,
            configurable: !0
          }), Zp
        },
        isValidInstance: pp => pp.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(pp.constructor[Symbol.metadata], yp),
        getFields(pp) {
          const op = pp[Symbol.metadata],
            gp = {};
          for (let Zp = 0; Zp <= op[yp]; Zp++) gp[op[Zp].name] = op[Zp].type;
          return gp
        },
        hasViewTagAtIndex: (pp, op) => pp?.[Jp]?.includes(op),
        hasUnreliableAtIndex: (pp, op) => pp?.[kp]?.includes(op),
        hasPatchOnlyAtIndex: (pp, op) => pp?.[Mp]?.includes(op),
        hasFullStateOnlyAtIndex: (pp, op) => pp?.[Xp]?.includes(op),
        hasStreamAtIndex: (pp, op) => pp?.[mp]?.includes(op)
      },
      Ko = (pp, op, gp) => pp(op, gp);
    class No {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(pp) {
        this.ops = new Uint8Array(Math.max(pp + 1, 1))
      }
      record(pp, op) {
        const gp = this.ops[pp];
        0 === gp ? this.ops[pp] = op : (gp === Tp.DELETE || gp === Tp.ADD && op === Tp.DELETE_AND_ADD) && (this.ops[pp] = Tp.DELETE_AND_ADD), pp < 32 ? this.dirtyLow |= 1 << pp : this.dirtyHigh |= 1 << pp - 32
      }
      recordDelete(pp, op) {
        this.ops[pp] = op, pp < 32 ? this.dirtyLow |= 1 << pp : this.dirtyHigh |= 1 << pp - 32
      }
      recordRaw(pp, op) {
        this.record(pp, op)
      }
      operationAt(pp) {
        const op = this.ops[pp];
        return 0 === op ? void 0 : op
      }
      setOperationAt(pp, op) {
        this.ops[pp] = op
      }
      forEach(pp) {
        this.forEachWithCtx(pp, Ko)
      }
      forEachWithCtx(pp, op) {
        let gp = this.dirtyLow,
          Zp = this.dirtyHigh;
        const Tp = this.ops;
        for (; 0 !== gp;) {
          const Zp = gp & -gp,
            zp = 31 - Math.clz32(Zp);
          gp ^= Zp, op(pp, zp, Tp[zp])
        }
        for (; 0 !== Zp;) {
          const gp = Zp & -Zp,
            zp = 31 - Math.clz32(gp) + 32;
          Zp ^= gp, op(pp, zp, Tp[zp])
        }
      }
      size() {
        return og(this.dirtyLow) + og(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class pg {
      pM = new Map;
      pureOps = [];
      record(pp, op) {
        const gp = this.pM.get(pp);
        void 0 === gp ? this.pM.set(pp, op) : (gp === Tp.DELETE || gp === Tp.ADD && op === Tp.DELETE_AND_ADD) && this.pM.set(pp, Tp.DELETE_AND_ADD)
      }
      recordDelete(pp, op) {
        this.pM.set(pp, op)
      }
      recordRaw(pp, op) {
        this.pM.set(pp, op)
      }
      recordPure(pp) {
        this.pureOps.push([this.pM.size, pp])
      }
      operationAt(pp) {
        return this.pM.get(pp)
      }
      setOperationAt(pp, op) {
        this.pM.has(pp) && this.pM.set(pp, op)
      }
      forEach(pp) {
        this.forEachWithCtx(pp, Ko)
      }
      forEachWithCtx(pp, op) {
        const gp = this.pureOps;
        if (gp.length > 0) {
          let Zp = 0,
            Tp = 0;
          for (const [zp, Op] of this.pM) {
            for (; Zp < gp.length && gp[Zp][0] <= Tp;) {
              const Tp = gp[Zp++][1];
              op(pp, -Tp, Tp)
            }
            op(pp, zp, Op), Tp++
          }
          for (; Zp < gp.length;) {
            const Tp = gp[Zp++][1];
            op(pp, -Tp, Tp)
          }
        } else
          for (const [Zp, Tp] of this.pM) op(pp, Zp, Tp)
      }
      size() {
        return this.pM.size + this.pureOps.length
      }
      has() {
        return this.pM.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.pM.clear(), this.pureOps.length = 0
      }
      shift(pp) {
        const op = new Map;
        for (const [gp, Zp] of this.pM) op.set(gp + pp, Zp);
        this.pM = op
      }
    }

    function og(pp) {
      return 16843009 * ((pp = (858993459 & (pp -= pp >>> 1 & 1431655765)) + (pp >>> 2 & 858993459)) + (pp >>> 4) & 252645135) >>> 24
    }

    function gg(pp) {
      if (void 0 === pp) return 0;
      let op = 0;
      for (let gp = 0, Zp = pp.length; gp < Zp; gp++) {
        const Zp = pp[gp];
        Zp < 32 && (op |= 1 << Zp)
      }
      return op
    }

    function Zg(pp) {
      const op = pp.constructor;
      if (Object.prototype.hasOwnProperty.call(op, Fp)) return op[Fp];
      const gp = op[Symbol.metadata],
        Zp = fo.isValidInstance(pp),
        Tp = (gp?.[Jp]?.length ?? 0) > 0,
        zp = function(pp) {
          const op = [],
            gp = [],
            Zp = [],
            Tp = [],
            zp = pp?.[yp];
          if (void 0 === zp) return {
            names: op,
            types: gp,
            tags: Zp,
            encoders: Tp
          };
          const Op = pp[Ap];
          for (let Dp = 0; Dp <= zp; Dp++) {
            const zp = pp[Dp];
            void 0 !== zp ? (op[Dp] = zp.name, gp[Dp] = zp.type, Zp[Dp] = zp.tag, Tp[Dp] = Op?.[Dp]) : (op[Dp] = void 0, gp[Dp] = void 0, Zp[Dp] = void 0, Tp[Dp] = void 0)
          }
          return {
            names: op,
            types: gp,
            tags: Zp,
            encoders: Tp
          }
        }(gp),
        Op = Zp && !Tp ? void 0 : op[lp],
        Dp = {
          encoder: op[Bp],
          filter: Op,
          metadata: gp,
          isSchema: Zp,
          filterBitmask: Zp ? gg(gp?.[Jp]) : 0,
          hasAnyFullStateOnly: (gp?.[Xp]?.length ?? 0) > 0,
          hasAnyUnreliable: (gp?.[kp]?.length ?? 0) > 0,
          hasAnyStream: (gp?.[mp]?.length ?? 0) > 0,
          hasAnyView: Tp,
          fullStateOnlyBitmask: gg(gp?.[Xp]),
          unreliableBitmask: gg(gp?.[kp]),
          streamBitmask: gg(gp?.[mp]),
          names: zp.names,
          types: zp.types,
          tags: zp.tags,
          encoders: zp.encoders
        };
      return Object.defineProperty(op, Fp, {
        value: Dp,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Dp
    }

    function Tg(pp, op) {
      if (void 0 !== pp.parentRef && op(pp.parentRef, pp._parentIndex)) return !0;
      for (let gp = pp.extraParents; void 0 !== gp; gp = gp.next)
        if (op(gp.ref, gp.index)) return !0;
      return !1
    }
    const zg = (pp, op) => {
        pp.isFieldUnreliable(op) ? pp.ensureUnreliableRecorder().record(op, Tp.ADD) : pp.record(op, Tp.ADD)
      },
      Og = (pp, op) => pp(op);

    function Dg(pp, op, gp) {
      const Zp = pp.refTarget;
      if (void 0 !== Zp[ip]) {
        if (pp.isPatchOnly) return;
        if (Array.isArray(Zp.items)) {
          const pp = Zp.items;
          for (let Zp = 0, Tp = pp.length; Zp < Tp; Zp++) void 0 !== pp[Zp] && gp(op, Zp)
        } else if (void 0 !== Zp.journal)
          for (const [pp, Tp] of Zp.journal.keyByIndex) Zp.$items.has(Tp) && gp(op, pp);
        else if (void 0 !== Zp.$items)
          for (const pp of Zp.$items.keys()) gp(op, pp)
      } else {
        const Tp = pp.metadata;
        if (!Tp) return;
        const zp = Tp[yp] ?? -1,
          Op = Tp[np],
          Dp = pp.encDescriptor.names;
        for (let pp = 0; pp <= zp; pp++) {
          const Tp = Dp[pp];
          if (void 0 === Tp) continue;
          if (Op && Op.includes(pp)) continue;
          const zp = Zp[Tp];
          void 0 !== zp && null !== zp && gp(op, pp)
        }
      }
    }

    function ag(pp, op, gp, Zp) {
      ! function(pp, op, gp) {
        if (!op) return;
        const Zp = op[Cp],
          Tp = !Zp._isSchema;
        let zp;
        Tp ? (op = Zp.parent, gp = Zp.parentIndex, zp = op?.[Cp].metadata) : zp = Zp.metadata;
        const Op = (zp?.[Mp]?.includes(gp) ? sg : 0) | (zp?.[Xp]?.includes(gp) ? Jg : 0),
          Dp = Zp.flags & Mg | Op,
          ap = pp.flags;
        pp.flags = ap | Dp;
        Dp & ~ap & Jg && (pp.reset(), pp.unreliableRecorder?.reset());
        const Bp = pp.root?.types;
        if (!Bp?.hasFilters) return;
        const Ip = zp?.[Jp]?.includes(gp) ?? !1,
          lp = zp?.[mp]?.includes(gp) ?? !1,
          bp = Zp.isFiltered || Ip || lp;
        if (pp.isFiltered = bp, lp && !Tp) {
          pp.isStreamCollection = !0;
          const op = Lo(pp.ref);
          if (void 0 === op.priority) {
            const pp = fo.getStreamPriority(zp, gp);
            void 0 !== pp && (op.priority = pp)
          }
          pp.root?.registerStream(pp.ref)
        }
        if (bp) {
          const op = Ig(pp);
          pp.isVisibilitySharedWithParent = Zp.isFiltered && op && !lp && (!Ip || Tp && zp[gp].tag !== UZ)
        }
      }(pp, op, gp), pp.isFullStateOnly || (pp.has() && pp.root?.enqueueChangeTree(pp), pp.unreliableRecorder?.has() && pp.root?.enqueueUnreliable(pp), pp.has() || pp.unreliableRecorder?.has() || pp.root?.enqueueChangeTree(pp))
    }

    function Bg(pp) {
      const op = pp.pendingFilterRefresh;
      for (let gp = 0; gp < op.length; gp++) {
        const pp = op[gp];
        0 !== (pp.flags & kg) && lg(pp)
      }
      op.length = 0
    }

    function Ig(pp) {
      return pp._isSchema || "string" !== typeof pp.refTarget[ip]
    }

    function lg(pp) {
      pp.flags &= ~kg;
      const op = pp.root;
      if (void 0 === op || void 0 === pp.parentRef) return;
      const gp = Ig(pp);
      let Zp = ig(pp, pp.parentRef, pp._parentIndex, gp);
      for (let zp = pp.extraParents; void 0 !== zp && Zp !== Cg; zp = zp.next) Zp |= ig(pp, zp.ref, zp.index, gp);
      if (0 === Zp) return;
      pp.isVisibilitySharedWithParent = 0 !== (Zp & qg);
      const Tp = 0 === (Zp & jg);
      Tp !== pp.isFiltered && (pp.isFiltered = Tp, Tp || pp.isFullStateOnly || (pp.forEachLiveWithCtx(pp, zg), pp.has() && op.enqueueChangeTree(pp), pp.unreliableRecorder?.has() && op.enqueueUnreliable(pp)), pp.forEachChildWithCtx(pp, Ug))
    }
    const bg = 1,
      jg = 2,
      qg = 4,
      Cg = bg | jg | qg;

    function ig(pp, op, gp, Zp) {
      const Tp = op[Cp];
      if (Tp.root !== pp.root || ! function(pp, op, gp) {
          const Zp = op.refTarget;
          if (op.isArray) {
            const op = Zp.items,
              Tp = op[gp];
            if (void 0 !== Tp && Tp[Cp] === pp) return !0;
            for (let gp = 0, Zp = op.length; gp < Zp; gp++) {
              const Zp = op[gp];
              if (void 0 !== Zp && Zp[Cp] === pp) return !0
            }
            return !1
          }
          const Tp = op.getValue(gp);
          return void 0 !== Tp && Tp[Cp] === pp
        }(pp, Tp, gp)) return 0;
      Tp.flags & kg && lg(Tp);
      let zp = bg;
      if (Tp._isSchema) {
        void 0 !== Tp.encDescriptor.tags[gp] || Tp.isFieldStream(gp) || (Tp.isFiltered ? Zp && (zp |= qg) : zp |= jg)
      } else if (Tp.isFiltered) {
        if (Zp && !Tp.isStreamCollection) {
          const pp = Tp.parent?.[Cp];
          (pp?._isSchema ? pp.encDescriptor.tags[Tp.parentIndex] : void 0) !== UZ && (zp |= qg)
        }
      } else zp |= jg;
      return zp
    }
    const Ug = (pp, op, gp) => {
      lg(op)
    };

    function rg(pp, op, gp, Zp) {
      if (pp.addParent(op, Zp), !gp) return;
      const Tp = gp.add(pp);
      gp !== pp.root && (pp.root = gp, ag(pp, op, Zp));
      const zp = op?.[Cp];
      if (void 0 !== zp && void 0 !== zp.subscribedViews && void 0 !== op[ip] && function(pp, op, gp, Zp) {
          const Tp = pp.subscribedViews;
          if (void 0 === Tp) return;
          const zp = pp.isStreamCollection,
            Op = zp ? pp.ref : void 0,
            Dp = zp ? void 0 : gp[Cp];
          for (let ap = 0, Bp = Tp.length; ap < Bp; ap++) {
            let pp = Tp[ap];
            for (; 0 !== pp;) {
              const gp = pp & -pp;
              pp ^= gp;
              const Bp = 32 * ap + (31 - Math.clz32(gp)),
                Ip = Zp.activeViews.get(Bp),
                lp = Ip?.deref();
              void 0 !== lp ? zp ? mo(Op, Bp, op) : void 0 !== Dp && lp.markVisible(Dp) : Tp[ap] &= ~gp
            }
          }
        }(zp, Zp, pp.ref, gp), Tp) {
        let op = Sg[Rg];
        void 0 === op && (op = {
          parentRef: void 0,
          root: void 0
        }, Sg[Rg] = op), op.parentRef = pp.ref, op.root = gp, Rg++, Vg(pp, op, Fg), Rg--
      }
    }

    function dg(pp, op, gp) {
      pp(op, gp)
    }

    function Vg(pp, op, gp) {
      const Zp = pp.refTarget;
      if (Zp[ip]) {
        if ("string" !== typeof Zp[ip]) {
          const pp = Zp.items;
          if (void 0 !== pp)
            for (let Zp = 0, Tp = pp.length; Zp < Tp; Zp++) {
              const Tp = pp[Zp];
              Tp && gp(op, Tp[Cp], Zp)
            } else {
              const pp = Zp.$items,
                Tp = Zp._collectionIndexes;
              for (const Zp of pp.keys()) {
                const zp = pp.get(Zp);
                zp && gp(op, zp[Cp], Tp?.[Zp] ?? Zp)
              }
            }
        }
      } else {
        const Tp = pp.metadata,
          zp = Tp?.[sp];
        if (!zp) return;
        const Op = pp.encDescriptor.names;
        for (let pp = 0, Dp = zp.length; pp < Dp; pp++) {
          const Tp = zp[pp],
            Dp = Zp[Op[Tp]];
          Dp && gp(op, Dp[Cp], Tp)
        }
      }
    }

    function vg(pp, op, gp) {
      op.root !== pp ? op.setRoot(pp) : pp.add(op)
    }
    const Sg = [];
    let Rg = 0;

    function Fg(pp, op, gp) {
      if (op.root === pp.root) return pp.root.add(op), void pp.root.moveNextToParent(op);
      op.setParent(pp.parentRef, pp.root, gp)
    }

    function Ag(pp, op, gp) {
      const Zp = (3 & gp) << 3;
      return gp < 4 ? pp >>> Zp & 255 : op >>> Zp & 255
    }
    const yg = (pp, op, gp) => pp(op, gp);
    const sg = 16,
      Jg = 32,
      Lg = 128,
      kg = 256,
      Mg = sg | Jg;
    class ng {
      ref;
      refTarget;
      get isArray() {
        return this.refTarget !== this.ref
      }
      metadata;
      encDescriptor;
      root;
      parentRef;
      _parentIndex;
      extraParents;
      flags = 4;
      refCount = 0;
      _fullSyncGen = 0;
      _isSchema = !1;
      dirtyLow = 0;
      dirtyHigh = 0;
      opsLow = 0;
      opsHigh = 0;
      ops;
      collDirty;
      collPureOps;
      unreliableRecorder;
      paused = !1;
      changesNode;
      unreliableChangesNode;
      visibleViews;
      tagViews;
      subscribedViews;
      get isFiltered() {
        return 0 !== (1 & this.flags)
      }
      set isFiltered(pp) {
        this.flags = pp ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(pp) {
        this.flags = pp ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(pp) {
        this.flags = pp ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(pp) {
        this.flags = pp ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & sg)
      }
      set isPatchOnly(pp) {
        this.flags = pp ? this.flags | sg : this.flags & ~sg
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Jg)
      }
      set isFullStateOnly(pp) {
        this.flags = pp ? this.flags | Jg : this.flags & ~Jg
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(pp) {
        this.flags = pp ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Lg)
      }
      set needsRestage(pp) {
        this.flags = pp ? this.flags | Lg : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new No(this.metadata?.[yp] ?? 0) : new pg), this.unreliableRecorder
      }
      isFieldUnreliable(pp) {
        const op = this.encDescriptor;
        return !!op.hasAnyUnreliable && (pp < 32 ? 0 !== (op.unreliableBitmask & 1 << pp) : fo.hasUnreliableAtIndex(this.metadata, pp))
      }
      isFieldFullStateOnly(pp) {
        if (this.isFullStateOnly) return !0;
        const op = this.encDescriptor;
        return !!op.hasAnyFullStateOnly && (pp < 32 ? 0 !== (op.fullStateOnlyBitmask & 1 << pp) : fo.hasFullStateOnlyAtIndex(this.metadata, pp))
      }
      isFieldStream(pp) {
        const op = this.encDescriptor;
        return !!op.hasAnyStream && (pp < 32 ? 0 !== (op.streamBitmask & 1 << pp) : fo.hasStreamAtIndex(this.metadata, pp))
      }
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp;
        this.ref = pp, this.refTarget = op;
        const gp = Zg(pp);
        this.encDescriptor = gp, this.metadata = gp.metadata;
        const Zp = gp.isSchema;
        if (this._isSchema = Zp, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, Zp) {
          const pp = this.metadata?.[yp] ?? 0;
          pp > 7 && (this.ops = new Uint8Array(pp + 1))
        } else this.collDirty = new Map
      }
      _opAt(pp) {
        const op = this.ops;
        if (void 0 !== op) return op[pp];
        const gp = (3 & pp) << 3;
        return pp < 4 ? this.opsLow >>> gp & 255 : this.opsHigh >>> gp & 255
      }
      _opPut(pp, op) {
        const gp = this.ops;
        if (void 0 !== gp) return void(gp[pp] = op);
        const Zp = (3 & pp) << 3,
          Tp = ~(255 << Zp);
        pp < 4 ? this.opsLow = this.opsLow & Tp | op << Zp : this.opsHigh = this.opsHigh & Tp | op << Zp
      }
      _markDirty(pp) {
        pp < 32 ? this.dirtyLow |= 1 << pp : this.dirtyHigh |= 1 << pp - 32
      }
      record(pp, op) {
        if (this._isSchema) {
          const gp = this._opAt(pp);
          0 === gp ? this._opPut(pp, op) : (gp === Tp.DELETE || gp === Tp.ADD && op === Tp.DELETE_AND_ADD) && this._opPut(pp, Tp.DELETE_AND_ADD), this._markDirty(pp)
        } else {
          const gp = this.collDirty,
            Zp = gp.get(pp);
          let zp;
          zp = void 0 === Zp ? op : Zp === Tp.DELETE || Zp === Tp.ADD && op === Tp.DELETE_AND_ADD ? Tp.DELETE_AND_ADD : Zp, gp.set(pp, zp)
        }
      }
      recordDelete(pp, op) {
        this._isSchema ? (this._opPut(pp, op), this._markDirty(pp)) : this.collDirty.set(pp, op)
      }
      recordRaw(pp, op) {
        this._isSchema ? (this._opPut(pp, op), this._markDirty(pp)) : this.collDirty.set(pp, op)
      }
      recordPure(pp) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, pp])
      }
      operationAt(pp) {
        if (this._isSchema) {
          const op = this._opAt(pp);
          return 0 === op ? void 0 : op
        }
        return this.collDirty.get(pp)
      }
      setOperationAt(pp, op) {
        if (this._isSchema) this._opPut(pp, op);
        else {
          const gp = this.collDirty;
          gp.has(pp) && gp.set(pp, op)
        }
      }
      forEach(pp) {
        this.forEachWithCtx(pp, yg)
      }
      forEachWithCtx(pp, op) {
        if (this._isSchema) {
          let gp = this.dirtyLow,
            Zp = this.dirtyHigh;
          const Tp = this.ops;
          if (void 0 !== Tp) {
            for (; 0 !== gp;) {
              const Zp = gp & -gp,
                zp = 31 - Math.clz32(Zp);
              gp ^= Zp, op(pp, zp, Tp[zp])
            }
            for (; 0 !== Zp;) {
              const gp = Zp & -Zp,
                zp = 31 - Math.clz32(gp) + 32;
              Zp ^= gp, op(pp, zp, Tp[zp])
            }
          } else {
            const Zp = this.opsLow,
              Tp = this.opsHigh;
            for (; 0 !== gp;) {
              const zp = gp & -gp,
                Op = 31 - Math.clz32(zp);
              gp ^= zp, op(pp, Op, Ag(Zp, Tp, Op))
            }
          }
          return
        }
        const gp = this.collDirty,
          Zp = this.collPureOps;
        if (void 0 !== Zp && Zp.length > 0) {
          let Tp = 0,
            zp = 0;
          for (const [Op, Dp] of gp) {
            for (; Tp < Zp.length && Zp[Tp][0] <= zp;) {
              const gp = Zp[Tp++][1];
              op(pp, -gp, gp)
            }
            op(pp, Op, Dp), zp++
          }
          for (; Tp < Zp.length;) {
            const gp = Zp[Tp++][1];
            op(pp, -gp, gp)
          }
        } else
          for (const [Tp, zp] of gp) op(pp, Tp, zp)
      }
      size() {
        return this._isSchema ? og(this.dirtyLow) + og(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
      }
      has() {
        return this._isSchema ? 0 !== (this.dirtyLow | this.dirtyHigh) : this.collDirty.size > 0 || void 0 !== this.collPureOps && this.collPureOps.length > 0
      }
      reset() {
        if (this._isSchema) return this.dirtyLow = 0, this.dirtyHigh = 0, void(void 0 !== this.ops ? this.ops.fill(0) : (this.opsLow = 0, this.opsHigh = 0));
        this.collDirty.clear(), void 0 !== this.collPureOps && (this.collPureOps.length = 0), this.flags &= -513
      }
      recycle() {
        if (void 0 !== this.root) throw new Error(`@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`);
        this.reset(), this.unreliableRecorder?.reset(), this.flags = 132, this._fullSyncGen = 0, this.parentRef = void 0, this._parentIndex = void 0, this.extraParents = void 0, this.changesNode = void 0, this.unreliableChangesNode = void 0, this.paused = !1, this.visibleViews = void 0, this.tagViews = void 0, this.subscribedViews = void 0
      }
      insertAt(pp, op) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const gp = this.collDirty,
          Zp = new Map,
          zp = !this.paused && !this.isFullStateOnly;
        if (pp > 0)
          for (const [Tp, Op] of gp) Tp < pp && Zp.set(Tp, Op);
        if (zp)
          for (let Op = 0; Op < op; Op++) Zp.set(pp + Op, Tp.ADD);
        for (const [Tp, Op] of gp) Tp >= pp && Zp.set(Tp + op, Op);
        this.collDirty = Zp, zp && this.root?.enqueueChangeTree(this)
      }
      removeAt(pp, op) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const gp = this.collDirty,
          Zp = pp + op;
        let Tp = !1;
        for (const Op of gp.keys())
          if (Op >= Zp) {
            Tp = !0;
            break
          } if (!Tp) {
          for (let op = pp; op < Zp; op++) gp.delete(op);
          return
        }
        const zp = new Map;
        for (const [Op, Dp] of gp) Op < pp ? zp.set(Op, Dp) : Op >= Zp && zp.set(Op - op, Dp);
        this.collDirty = zp
      }
      unshift(pp) {
        this.insertAt(0, pp)
      }
      setRoot(pp) {
        ! function(pp, op) {
          pp.root = op;
          const gp = op.add(pp);
          ag(pp, pp.parent, pp.parentIndex), gp && Vg(pp, op, vg)
        }(this, pp)
      }
      setParent(pp, op, gp) {
        rg(this, pp, op, gp)
      }
      forEachChild(pp) {
        Vg(this, pp, dg)
      }
      forEachChildWithCtx(pp, op) {
        Vg(this, pp, op)
      }
      forEachLive(pp) {
        Dg(this, pp, Og)
      }
      forEachLiveWithCtx(pp, op) {
        Dg(this, pp, op)
      }
      operation(pp) {
        this.paused || this.isFullStateOnly || (this.recordPure(pp), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(pp, op, gp) {
        if (!this.paused && !this.isFieldFullStateOnly(pp)) {
          if (this.isFieldUnreliable(pp) && !this.isNew) {
            const Zp = this.ensureUnreliableRecorder();
            return gp ? Zp.recordRaw(pp, op) : Zp.record(pp, op), void this.root?.enqueueUnreliable(this)
          }
          gp ? this.recordRaw(pp, op) : this.record(pp, op), this.root?.enqueueChangeTree(this)
        }
      }
      change(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tp.ADD;
        this._routeAndRecord(pp, op, !1)
      }
      indexedOperation(pp, op) {
        this._routeAndRecord(pp, op, !0)
      }
      getChange(pp) {
        return this.operationAt(pp)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(pp) {
        const op = this.paused;
        this.paused = !0;
        try {
          return pp()
        } finally {
          this.paused = op
        }
      }
      markDirty(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tp.ADD;
        const gp = this.paused;
        this.paused = !1;
        try {
          this.change(pp, op)
        } finally {
          this.paused = gp
        }
      }
      getValue(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[bp](pp, op)
      }
      delete(pp, op) {
        if (void 0 === pp) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${pp}'`)
          } catch (aT) {
            console.warn(aT)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(pp)) return this.getValue(pp);
        const gp = this.isFieldUnreliable(pp) && !this.isNew;
        gp ? this.ensureUnreliableRecorder().recordDelete(pp, op ?? Tp.DELETE) : this.recordDelete(pp, op ?? Tp.DELETE);
        const Zp = this.getValue(pp);
        return Zp && Zp[Cp] && this.root?.remove(Zp[Cp]), gp ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), Zp
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[rp]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[rp]?.()
      }
      discard() {
        this._isSchema || this.refTarget[rp]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const pp = pp => {
          if (pp < 0) return;
          const op = this.getValue(pp);
          op && op[Cp] && op[Cp].discardAll()
        };
        this.forEach(pp), this.unreliableRecorder?.forEach(pp), this.discard()
      }
      get changed() {
        return this.has() || (this.unreliableRecorder?.has() ?? !1)
      }
      get parent() {
        return this.parentRef
      }
      get parentIndex() {
        return this._parentIndex
      }
      addParent(pp, op) {
        ! function(pp, op, gp) {
          if (pp.parentRef) {
            if (pp.parentRef[Cp] === op[Cp]) return void(pp._parentIndex = gp);
            if (Tg(pp, ((pp, gp) => pp[Cp] === op[Cp]))) return void(pp._parentIndex = gp)
          }
          void 0 === pp.parentRef ? (pp.parentRef = op, pp._parentIndex = gp) : (pp.extraParents = {
            ref: pp.parentRef,
            index: pp._parentIndex,
            next: pp.extraParents
          }, pp.parentRef = op, pp._parentIndex = gp)
        }(this, pp, op)
      }
      setParentIndex(pp, op) {
        ! function(pp, op, gp) {
          if (void 0 !== pp.extraParents)
            if (pp.parentRef[Cp] !== op[Cp]) {
              for (let Zp = pp.extraParents; void 0 !== Zp; Zp = Zp.next)
                if (Zp.ref[Cp] === op[Cp]) return void(Zp.index = gp)
            } else pp._parentIndex = gp;
          else pp._parentIndex = gp
        }(this, pp, op)
      }
      removeParent() {
        return function(pp, op) {
          if (pp.parentRef && pp.parentRef[Cp] === op[Cp]) return pp.extraParents ? (pp.parentRef = pp.extraParents.ref, pp._parentIndex = pp.extraParents.index, pp.extraParents = pp.extraParents.next) : (pp.parentRef = void 0, pp._parentIndex = void 0), !0;
          let gp = pp.extraParents,
            Zp = null;
          for (; gp;) {
            if (gp.ref[Cp] === op[Cp]) return Zp ? Zp.next = gp.next : pp.extraParents = gp.next, !0;
            Zp = gp, gp = gp.next
          }
          return void 0 === pp.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(pp) {
        return function(pp, op) {
          if (void 0 !== pp.parentRef && op(pp.parentRef, pp._parentIndex)) return {
            ref: pp.parentRef,
            index: pp._parentIndex
          };
          for (let gp = pp.extraParents; void 0 !== gp; gp = gp.next)
            if (op(gp.ref, gp.index)) return {
              ref: gp.ref,
              index: gp.index
            }
        }(this, pp)
      }
      hasParent(pp) {
        return Tg(this, pp)
      }
      indexInParent(pp) {
        return function(pp, op) {
          if (pp.parentRef && pp.parentRef[Cp] === op[Cp]) return pp._parentIndex;
          for (let gp = pp.extraParents; void 0 !== gp; gp = gp.next)
            if (gp.ref[Cp] === op[Cp]) return gp.index
        }(this, pp)
      }
      getAllParents() {
        return function(pp) {
          const op = [];
          pp.parentRef && op.push({
            ref: pp.parentRef,
            index: pp._parentIndex
          });
          let gp = pp.extraParents;
          for (; gp;) op.push({
            ref: gp.ref,
            index: gp.index
          }), gp = gp.next;
          return op
        }(this)
      }
    }
    class Xg {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(pp) {
        this.ref = pp
      }
      change() {}
      delete() {}
      indexedOperation() {}
      operation() {}
      setParent() {}
      addParent() {}
      setParentIndex() {}
      removeParent() {
        return !1
      }
      getChange() {
        return 0
      }
      discard() {}
      discardAll() {}
      pause() {}
      resume() {}
      untracked(pp) {
        return pp()
      }
      markDirty() {}
      forEachChild(pp) {
        const op = this.ref;
        if (op[ip]) {
          if ("string" !== typeof op[ip])
            for (const [gp, Zp] of op.entries()) Zp && pp(Zp[Cp], op._collectionIndexes?.[gp] ?? gp);
          return
        }
        const gp = op.constructor,
          Zp = gp?.[Symbol.metadata];
        if (!Zp) return;
        const Tp = Zp[sp] ?? [];
        for (let zp = 0; zp < Tp.length; zp++) {
          const gp = Tp[zp],
            Op = op[Zp[gp].name];
          Op && pp(Op[Cp], gp)
        }
      }
      forEachChildWithCtx(pp, op) {
        this.forEachChild(((gp, Zp) => op(pp, gp, Zp)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function mg(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp;
      var gp;
      Object.defineProperty(pp, Cp, {
        value: (gp = op, new Xg(gp)),
        enumerable: !1,
        writable: !0
      })
    }

    function Wg(pp, op, gp, Zp, zp, Op, ap) {
      void 0 !== ap ? ap(op, Zp, Op) : "string" === typeof gp ? go[gp]?.(op, Zp, Op) : null != gp[Symbol.metadata] ? (go.number(op, Zp[Dp], Op), (zp & Tp.ADD) === Tp.ADD && pp.tryEncodeTypeId(op, gp, Zp.constructor, Op)) : go.number(op, Zp[Dp], Op)
    }
    const cg = function(pp, op, gp, Zp, zp, Op, Dp, ap) {
        if (op[Op.offset++] = 255 & (Zp | zp), zp === Tp.DELETE) return;
        const Bp = gp.encDescriptor,
          Ip = gp.ref,
          lp = Ip[vp][Zp] ?? Ip[Bp.names[Zp]];
        Wg(pp, op, Bp.types[Zp], lp, zp, Op, Bp.encoders[Zp])
      },
      Gg = function(pp, op, gp, Zp, zp, Op) {
        if (op[Op.offset++] = 255 & zp, go.number(op, Zp, Op), zp === Tp.DELETE) return;
        const Dp = gp.ref;
        if ((zp & Tp.ADD) === Tp.ADD) {
          const pp = Dp.$indexes.get(Zp);
          go.string(op, pp, Op)
        }
        Wg(pp, op, Dp[ip], Dp[bp](Zp), zp, Op)
      },
      wg = function(pp, op, gp, Zp, zp, Op) {
        if (op[Op.offset++] = 255 & zp, go.number(op, Zp, Op), zp === Tp.DELETE) return;
        const Dp = gp.ref;
        Wg(pp, op, Dp[ip], Dp[bp](Zp), zp, Op)
      },
      Pg = function(pp, op, gp, Zp, zp, Op) {
        const Dp = gp.ref;
        (zp & Tp.ADD) === Tp.ADD && "function" === typeof Dp.set ? Gg(pp, op, gp, Zp, zp, Op) : wg(pp, op, gp, Zp, zp, Op)
      },
      Hg = function(pp, op, gp, Zp, zp, Op, ap, Bp) {
        const Ip = gp.refTarget,
          lp = Ip[ip],
          jp = "string" !== typeof lp;
        let qp;
        if (Bp && gp.isFiltered && jp) {
          const pp = Ip.tmpItems[Zp];
          if (!pp) return;
          if (qp = pp[Dp], zp === Tp.DELETE) zp = Tp.DELETE_BY_REFID;
          else if ((zp & Tp.ADD) === Tp.ADD) zp = Tp.ADD_BY_REFID;
          else if ((zp & Tp.MOVE) === Tp.MOVE) return
        } else if (zp === Tp.DELETE && jp) {
          const pp = Ip.tmpItems[Zp];
          if (!pp) return;
          qp = pp[Dp], zp = Tp.DELETE_BY_REFID
        } else qp = Zp;
        if (op[Op.offset++] = 255 & zp, go.number(op, qp, Op), zp === Tp.DELETE || zp === Tp.DELETE_BY_REFID) return;
        Wg(pp, op, lp, Ip[bp](Zp, ap), zp, Op)
      };

    function ug(pp, op, gp, Zp, zp, Op, ap) {
      const Bp = pp.resyncVisited;
      let Ip = Bp.get(pp.currentRefId);
      if (void 0 === Ip && Bp.set(pp.currentRefId, Ip = new Set), Ip.add(Zp), void 0 !== zp && gp === Tp.ADD && zp !== Op) {
        const gp = zp[Dp];
        void 0 !== gp && (pp.root.removeRef(gp), ap?.push({
          ref: op,
          refId: pp.currentRefId,
          op: Tp.DELETE,
          dynamicIndex: Zp,
          value: void 0,
          previousValue: zp
        }))
      }
    }

    function Yg(pp, op, gp, Zp) {
      const Tp = op[Dp];
      if (void 0 === Tp || gp.has(Tp)) return;
      gp.add(Tp);
      const zp = op.constructor[Symbol.metadata],
        Op = zp?.[sp];
      if (void 0 === Op) return;
      const ap = zp[Mp];
      for (let Dp = 0; Dp < Op.length; Dp++) {
        const Tp = Op[Dp];
        if (void 0 !== ap && ap.includes(Tp)) continue;
        const Bp = zp[Tp],
          Ip = op[Bp.name];
        Ip && (MZ.is(Bp.type) ? Yg(pp, Ip, gp, Zp) : xg(pp, Ip, gp, Zp))
      }
    }

    function xg(pp, op, gp, Zp) {
      const zp = op[Up] ?? op,
        Op = zp[Dp];
      if (void 0 === Op || gp.has(Op)) return;
      gp.add(Op);
      const ap = pp.resyncVisited.get(Op);
      if (void 0 === ap) return;
      const Bp = pp.root;
      zp[qp](ap, ((pp, gp) => {
        Zp?.push({
          ref: op,
          refId: Op,
          op: Tp.DELETE,
          dynamicIndex: gp,
          value: void 0,
          previousValue: pp
        });
        const zp = pp?.[Dp];
        void 0 !== zp && Bp.removeRef(zp)
      }), (op => {
        MZ.isSchema(op) && Yg(pp, op, gp, Zp)
      }))
    }
    const Qg = 1,
      Eg = 2,
      hg = 3,
      tg = 4,
      eg = 5;

    function fg(pp, op, gp, Zp, zp, Op, ap, Bp, Ip) {
      const lp = pp.root;
      let bp;
      if ((op & Tp.DELETE) === Tp.DELETE) {
        const pp = zp?.[Dp];
        void 0 !== pp && lp.removeRef(pp), op !== Tp.DELETE_AND_ADD && gp[jp](Zp), bp = void 0
      }
      if (op === Tp.DELETE);
      else if ("string" === typeof Op) bp = So[Op](ap, Bp);
      else if (wo(Op)) bp = function(pp, op, gp) {
        return Ho(pp, (0, So[pp.wire])(op, gp))
      }(Op.quantized, ap, Bp);
      else if (MZ.is(Op)) {
        const gp = So.number(ap, Bp);
        if (bp = lp.refs.get(gp), (op & Tp.ADD) === Tp.ADD) {
          const Zp = pp.getInstanceType(ap, Bp, Op);
          bp || (bp = pp.createInstanceOfType(Zp)), lp.addRef(gp, bp, bp !== zp || op === Tp.DELETE_AND_ADD && bp === zp)
        }
      } else {
        const gp = (qp = Object.keys(Op)[0], Ro[qp]),
          Zp = So.number(ap, Bp);
        null !== pp.resyncVisited && function(pp, op) {
          const gp = pp.resyncVisited;
          gp.has(op) || gp.set(op, new Set)
        }(pp, Zp);
        const jp = lp.refs.has(Zp) ? zp || lp.refs.get(Zp) : gp.constructor.initializeForDecoder();
        if (bp = jp.clone(!0), bp[ip] = Object.values(Op)[0], zp) {
          let pp = zp[Dp];
          if (void 0 !== pp && Zp !== pp) {
            (op & Tp.DELETE) !== Tp.DELETE && lp.removeRef(pp);
            const gp = zp.entries();
            let Zp;
            for (;
              (Zp = gp.next()) && !Zp.done;) {
              const [op, gp] = Zp.value;
              "object" === typeof gp && (pp = gp[Dp]), Ip?.push({
                ref: zp,
                refId: pp,
                op: Tp.DELETE,
                field: op,
                value: void 0,
                previousValue: gp
              })
            }
          }
        }
        lp.addRef(Zp, bp, jp !== zp || op === Tp.DELETE_AND_ADD && jp === zp)
      }
      var qp;
      return bp
    }
    const Kg = function(pp, op, gp, Zp, Tp) {
        const zp = op[gp.offset++],
          Op = Zp.constructor[Symbol.metadata],
          Dp = zp >> 6 << 6,
          ap = zp % (Dp || 255),
          Bp = Op[ap];
        if (void 0 === Bp) return console.warn("@colyseus/schema: field not defined at", {
          index: ap,
          ref: Zp.constructor.name,
          metadata: Op
        }), -1;
        const Ip = !0 === Bp.deprecated,
          lp = Ip ? void 0 : Zp[bp](ap),
          jp = fg(pp, Dp, Zp, ap, lp, Bp.type, op, gp, Tp);
        Ip || (null !== jp && void 0 !== jp && (Zp[Bp.name] = jp), lp !== jp && Tp?.push({
          ref: Zp,
          refId: pp.currentRefId,
          op: Dp,
          field: Bp.name,
          value: jp,
          previousValue: lp
        }))
      },
      Ng = function(pp, op, gp, Zp, zp) {
        const Op = Zp[Up] ?? Zp,
          Dp = op[gp.offset++];
        if (Dp === Tp.CLEAR) return pp.removeChildRefs(Op, zp), void Op.clear();
        const ap = So.number(op, gp),
          Bp = Op[ip],
          Ip = Op.constructor.COLLECTION_KIND;
        let lp;
        (Dp & Tp.ADD) === Tp.ADD ? Ip === Qg ? (lp = So.string(op, gp), Op.setIndex(ap, lp)) : lp = ap : lp = Op.getIndex(ap);
        const jp = Op[bp](ap),
          qp = fg(pp, Dp, Zp, ap, jp, Bp, op, gp, zp);
        if (null !== pp.resyncVisited && ug(pp, Zp, Dp, lp, jp, qp, zp), null !== qp && void 0 !== qp) switch (Ip) {
          case Qg:
            Op.$items.set(lp, qp);
            break;
          case Eg:
            Op.$setAt(ap, qp, null !== pp.resyncVisited && Dp === Tp.ADD ? Tp.REPLACE : Dp);
            break;
          case hg:
          case tg:
          case eg:
            Op.$items.has(ap) || (Op.$items.set(ap, qp), "number" === typeof Op.$refId && ap >= Op.$refId && (Op.$refId = ap + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Op.constructor?.name} \u2014 item at index ${ap} was not stored.`)
        }
        jp !== qp && zp?.push({
          ref: Zp,
          refId: pp.currentRefId,
          op: Dp,
          dynamicIndex: lp,
          value: qp,
          previousValue: jp
        })
      },
      pZ = function(pp, op, gp, Zp, zp) {
        const Op = Zp[Up] ?? Zp;
        let Dp, ap = op[gp.offset++];
        if (ap === Tp.CLEAR) return pp.removeChildRefs(Op, zp), void Op.clear();
        if (ap === Tp.REVERSE) return void Op.items.reverse();
        if (ap === Tp.DELETE_BY_REFID) {
          const ap = So.number(op, gp),
            Bp = pp.root.refs.get(ap);
          if (void 0 === Bp) return;
          if (pp.root.removeRef(ap), Dp = Op.findIndex((pp => pp === Bp)), -1 === Dp) return;
          return Op[jp](Dp), void zp?.push({
            ref: Zp,
            refId: pp.currentRefId,
            op: Tp.DELETE,
            dynamicIndex: Dp,
            value: void 0,
            previousValue: Bp
          })
        }
        if (ap === Tp.ADD_BY_REFID) {
          const Zp = So.number(op, gp),
            Tp = pp.root.refs.get(Zp);
          Tp && (Dp = Op.findIndex((pp => pp === Tp))), -1 !== Dp && void 0 !== Dp || (Dp = Op.length)
        } else Dp = So.number(op, gp);
        const Bp = Op[ip];
        let Ip = Dp;
        const lp = Op.items[Dp],
          bp = fg(pp, ap, Zp, Dp, lp, Bp, op, gp, zp);
        null !== pp.resyncVisited && ug(pp, Zp, ap, Dp, lp, bp, zp), null !== bp && void 0 !== bp && bp !== lp && Op.$setAt(Dp, bp, null !== pp.resyncVisited && ap === Tp.ADD ? Tp.REPLACE : ap), lp !== bp && zp?.push({
          ref: Zp,
          refId: pp.currentRefId,
          op: ap,
          dynamicIndex: Ip,
          value: bp,
          previousValue: lp
        })
      };
    class oZ extends Error {}

    function gZ(pp, op, gp, Zp) {
      if (!(pp instanceof op)) throw new oZ(`a '${op.name}' was expected, but '${pp&&pp.constructor.name}' was provided in ${gp.constructor.name}#${Zp}`)
    }
    const ZZ = (pp, op) => {
        const gp = pp.toString(),
          Zp = op.toString();
        return gp < Zp ? -1 : gp > Zp ? 1 : 0
      },
      TZ = {
        get: (pp, op) => "symbol" === typeof op || isNaN(op) ? Reflect.get(pp, op) : pp.items[op],
        set: (pp, op, gp) => {
          if ("symbol" !== typeof op && !isNaN(op)) {
            if (void 0 === gp || null === gp) pp.$deleteAt(op);
            else {
              let Zp;
              if (gp[Cp]) {
                gZ(gp, pp[ip], pp, op);
                const zp = pp.items[op];
                pp.isMovingItems ? (Zp = pp.$wireIndex(Number(op)), void 0 !== zp ? gp[Cp].isNew ? pp[Cp].indexedOperation(Zp, Tp.MOVE_AND_ADD) : (pp[Cp].getChange(Zp) & Tp.DELETE) === Tp.DELETE ? pp[Cp].indexedOperation(Zp, Tp.DELETE_AND_MOVE) : pp[Cp].indexedOperation(Zp, Tp.MOVE) : gp[Cp].isNew && pp[Cp].indexedOperation(Zp, Tp.ADD), gp[Cp].setParent(pp, pp[Cp].root, Zp)) : Zp = pp.$changeAt(Number(op), gp), void 0 !== zp && zp[Cp].root?.remove(zp[Cp])
              } else Zp = pp.$changeAt(Number(op), gp);
              pp.items[op] = gp, void 0 !== Zp && (pp.tmpItems[Zp] = gp)
            }
            return !0
          }
          return Reflect.set(pp, op, gp)
        },
        deleteProperty: (pp, op) => ("number" === typeof op ? pp.$deleteAt(op) : delete pp[op], !0),
        has: (pp, op) => "symbol" === typeof op || isNaN(Number(op)) ? Reflect.has(pp, op) : Reflect.has(pp.items, op)
      };
    class zZ {
      [Cp];
      [Dp];
      [Up];
      [ip];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Bp] = Hg;
      static[Ip] = pZ;
      static COLLECTION_KIND = Eg;
      static[lp](pp, op, gp) {
        if (!gp) return !0;
        const Zp = pp[Up] ?? pp;
        return "string" === typeof Zp[ip] || gp.isChangeTreeVisible(Zp.tmpItems[op]?.[Cp])
      }
      static is(pp) {
        return Array.isArray(pp) || void 0 !== pp.array
      }
      static from(pp) {
        return new zZ(...Array.from(pp))
      }
      constructor() {
        this[ip] = void 0, this[Up] = this;
        const pp = new Proxy(this, TZ);
        return Object.defineProperty(this, Cp, {
          value: new ng(pp, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), pp
      }
      static initializeForDecoder() {
        const pp = Object.create(zZ.prototype);
        pp.items = [], pp.isMovingItems = !1, pp._needsCompaction = !1, pp[ip] = void 0, pp[Up] = pp;
        const op = new Proxy(pp, TZ);
        return mg(pp, op), op
      }
      set length(pp) {
        0 === pp ? this.clear() : pp < this.items.length ? this.splice(pp, this.length - pp) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Cp].pause()
      }
      resumeTracking() {
        this[Cp].resume()
      }
      untracked(pp) {
        return this[Cp].untracked(pp)
      }
      get isTrackingPaused() {
        return this[Cp].paused
      }
      push() {
        const pp = this[Up],
          op = pp.items,
          gp = pp.tmpItems,
          Zp = pp[Cp],
          zp = pp[ip];
        let Op = gp.length;
        for (let Dp = 0, ap = arguments.length; Dp < ap; Dp++, Op++) {
          const ap = Dp < 0 || arguments.length <= Dp ? void 0 : arguments[Dp];
          if (void 0 === ap || null === ap) return;
          "object" === typeof ap && zp && gZ(ap, zp, pp, Dp), Zp.indexedOperation(Op, Tp.ADD), op.push(ap), gp.push(ap), ap[Cp]?.setParent(this, Zp.root, Op)
        }
        return Op
      }
      pop() {
        const pp = this[Up],
          op = pp.tmpItems,
          gp = pp.deletedIndexes;
        let Zp = -1;
        for (let zp = op.length - 1; zp >= 0; zp--)
          if (!0 !== gp[zp]) {
            Zp = zp;
            break
          } if (Zp < 0) return;
        const Tp = pp.$isUnsentAdd(Zp);
        return pp[Cp].delete(Zp), Tp ? pp.$cancelAdd(Zp) : gp[Zp] = !0, pp.items.pop()
      }
      at(pp) {
        return pp < 0 && (pp += this.length), this.items[pp]
      }
      $wireIndex(pp) {
        const op = this.deletedIndexes;
        if (0 === op.length) return pp;
        const gp = this.tmpItems;
        let Zp = 0;
        for (let Tp = 0; Tp < gp.length; Tp++)
          if (!0 !== op[Tp]) {
            if (Zp === pp) return Tp;
            Zp++
          } return gp.length + (pp - Zp)
      }
      $isUnsentAdd(pp) {
        const op = this[Cp];
        return 0 === (576 & op.flags) && !op.paused && "string" !== typeof this[ip] && op.operationAt(pp) === Tp.ADD
      }
      $cancelAdd(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gp = this[Cp],
          Zp = this.tmpItems[pp];
        this.tmpItems.splice(pp, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(pp, 1), gp.removeAt(pp, 1);
        const Tp = Zp?.[Cp];
        void 0 !== Tp && void 0 === Tp.root && Tp.removeParent(this), op && this.$reindexChildren(pp)
      }
      $reindexChildren(pp, op) {
        if (!this[Cp].hasFilteredFields) return;
        if ("string" === typeof this[ip]) return;
        const gp = this.tmpItems,
          Zp = gp.length;
        if (void 0 !== op)
          for (; pp < Zp && gp[pp] === op[pp];) pp++;
        for (let Tp = pp; Tp < Zp; Tp++) gp[Tp]?.[Cp]?.setParentIndex(this, Tp)
      }
      $changeAt(pp, op) {
        if (void 0 === op || null === op) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[pp] === op) return;
        const gp = void 0 !== this.items[pp] ? "object" === typeof op ? Tp.DELETE_AND_ADD : Tp.REPLACE : Tp.ADD,
          Zp = this.$wireIndex(pp),
          zp = this[Cp];
        return zp.change(Zp, gp), op[Cp]?.setParent(this, zp.root, Zp), Zp
      }
      $deleteAt(pp, op) {
        this[Cp].delete(this.$wireIndex(pp), op)
      }
      $setAt(pp, op, gp) {
        gp === Tp.ADD && void 0 !== this.items[pp] ? this.items.splice(pp, 0, op) : gp === Tp.DELETE_AND_MOVE ? (this.items.splice(pp, 1), this.items[pp] = op) : (pp > this.items.length && (this._needsCompaction = !0), this.items[pp] = op)
      }
      clear() {
        const pp = this[Up];
        if (0 === pp.items.length) return;
        const op = pp[Cp];
        op.forEachChild(((pp, gp) => {
          op.root?.remove(pp)
        })), op.discard(), op.operation(Tp.CLEAR), pp.items.length = 0, pp.tmpItems.length = 0
      } [dp]() {
        const pp = this[Up] ?? this,
          op = pp[Cp];
        if (op.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const gp = pp.items;
        for (let Zp = 0; Zp < gp.length; Zp++) gp[Zp]?.[dp]?.();
        pp.items.length = 0, pp.tmpItems.length = 0, pp.deletedIndexes.length = 0, op.recycle(), pp[Dp] = void 0
      }
      concat() {
        return new zZ(...this.items.concat(...arguments))
      }
      join(pp) {
        return this.items.join(pp)
      }
      reverse() {
        const pp = this[Up],
          op = pp[Cp];
        if (op.has() || pp.deletedIndexes.length > 0) {
          const op = pp.items.slice().reverse();
          return this.clear(), this.push(...op), this
        }
        return op.operation(Tp.REVERSE), pp.items.reverse(), pp.tmpItems.reverse(), pp.$reindexChildren(0), this
      }
      shift() {
        const pp = this[Up],
          op = pp.items;
        if (0 === op.length) return;
        const gp = pp[Cp],
          Zp = pp.deletedIndexes;
        let zp = 0;
        for (; !0 === Zp[zp];) zp++;
        const Op = pp.$isUnsentAdd(zp);
        return gp.delete(zp, Tp.DELETE), Op ? pp.$cancelAdd(zp) : Zp[zp] = !0, op.shift()
      }
      slice(pp, op) {
        const gp = new zZ;
        return gp.push(...this.items.slice(pp, op)), gp
      }
      sort() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZZ;
        const op = this[Up];
        op.isMovingItems = !0;
        const gp = op[Cp];
        return op.items.sort(pp).forEach(((pp, op) => gp.change(op, Tp.REPLACE))), op.tmpItems.sort(pp), op.$reindexChildren(0), op.isMovingItems = !1, this
      }
      splice(pp, op) {
        const gp = this[Up],
          Zp = gp[Cp],
          zp = gp.items,
          Op = gp.tmpItems,
          Dp = gp.deletedIndexes,
          ap = zp.length,
          Bp = Op.length;
        for (var Ip = arguments.length, lp = new Array(Ip > 2 ? Ip - 2 : 0), bp = 2; bp < Ip; bp++) lp[bp - 2] = arguments[bp];
        const jp = lp.length,
          qp = [];
        for (let Tp = 0; Tp < Bp; Tp++) !0 !== Dp[Tp] && qp.push(Tp);
        let ip;
        if (ap > pp) {
          void 0 === op && (op = ap - pp);
          for (let zp = pp; zp < pp + op; zp++) {
            const pp = qp[zp],
              op = gp.$isUnsentAdd(pp);
            Zp.delete(pp, Tp.DELETE), op ? (ip ??= []).push(pp) : Dp[pp] = !0
          }
        } else op = 0;
        if (jp > 0) {
          const zp = qp[pp] ?? ap,
            Bp = Math.min(jp, op);
          for (let pp = 0; pp < Bp; pp++) {
            const op = zp + pp;
            let gp;
            const ap = void 0 !== ip ? ip.indexOf(op) : -1; - 1 !== ap ? (ip.splice(ap, 1), gp = Tp.ADD) : gp = Dp[op] ? Tp.DELETE_AND_ADD : Tp.ADD, Zp.indexedOperation(op, gp), Op[op] = lp[pp], Dp[op] = !1, lp[pp][Cp]?.setParent(this, Zp.root, op)
          }
          const Ip = jp - Bp;
          if (Ip > 0) {
            const pp = zp + Bp;
            Zp.insertAt(pp, Ip);
            for (let op = 0; op < Ip; op++) lp[Bp + op][Cp]?.setParent(this, Zp.root, pp + op);
            Dp.length > 0 && Dp.splice(pp, 0, ...new Array(Ip).fill(!1)), Op.splice(pp, 0, ...lp.slice(Bp)), gp.$reindexChildren(pp + Ip)
          }
        }
        if (void 0 !== ip && ip.length > 0) {
          for (let pp = ip.length - 1; pp >= 0; pp--) gp.$cancelAdd(ip[pp], !1);
          gp.$reindexChildren(ip[0])
        }
        return Zp.root?.enqueueChangeTree(Zp), zp.splice(pp, op, ...lp)
      }
      unshift() {
        const pp = this[Up],
          op = pp[Cp];
        op.unshift(arguments.length);
        for (let Zp = 0; Zp < arguments.length; Zp++)(Zp < 0 || arguments.length <= Zp ? void 0 : arguments[Zp])?.[Cp]?.setParent(this, op.root, Zp);
        const gp = pp.deletedIndexes;
        return gp.length > 0 && gp.unshift(...new Array(arguments.length).fill(!1)), pp.tmpItems.unshift(...arguments), pp.$reindexChildren(arguments.length), pp.items.unshift(...arguments)
      }
      indexOf(pp, op) {
        return this.items.indexOf(pp, op)
      }
      lastIndexOf(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(pp, op)
      }
      every(pp, op) {
        return this.items.every(pp, op)
      }
      some(pp, op) {
        return this.items.some(pp, op)
      }
      forEach(pp, op) {
        return this.items.forEach(pp, op)
      }
      map(pp, op) {
        return this.items.map(pp, op)
      }
      filter(pp, op) {
        return this.items.filter(pp, op)
      }
      reduce(pp, op) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(pp, op) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(pp, op) {
        return this.items.find(pp, op)
      }
      findIndex(pp, op) {
        return this.items.findIndex(pp, op)
      }
      fill(pp, op, gp) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(pp, op, gp) {
        throw new Error("ArraySchema#copyWithin() not implemented")
      }
      toString() {
        return this.items.toString()
      }
      toLocaleString() {
        return this.items.toLocaleString()
      } [Symbol.iterator]() {
        return this.items[Symbol.iterator]()
      }
      static get[Symbol.species]() {
        return zZ
      } [Symbol.unscopables];
      entries() {
        return this.items.entries()
      }
      keys() {
        return this.items.keys()
      }
      values() {
        return this.items.values()
      }
      includes(pp, op) {
        return this.items.includes(pp, op)
      }
      flatMap(pp, op) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(pp) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(pp, op) {
        const gp = this.items.slice();
        return pp < 0 && (pp += this.length), gp[pp] = op, new zZ(...gp)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(pp) {
        return this.items.slice().sort(pp)
      }
      toSpliced(pp, op) {
        for (var gp = arguments.length, Zp = new Array(gp > 2 ? gp - 2 : 0), Tp = 2; Tp < gp; Tp++) Zp[Tp - 2] = arguments[Tp];
        const zp = this.items.slice();
        return zp.splice.apply(zp, arguments), zp
      }
      shuffle() {
        return this.move((pp => {
          let op = this.items.length;
          for (; 0 != op;) {
            let pp = Math.floor(Math.random() * op);
            op--, [this[op], this[pp]] = [this[pp], this[op]]
          }
        }))
      }
      move(pp) {
        return this.isMovingItems = !0, pp(this), this.isMovingItems = !1, this
      } [bp](pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gp = this[Up] ?? this;
        return op || gp.deletedIndexes[pp] ? gp.items[pp] : gp.tmpItems[pp] || gp.items[pp]
      } [jp](pp) {
        const op = this[Up] ?? this;
        op.items[pp] = void 0, op._needsCompaction = !0
      } [rp]() {
        const pp = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, pp), this.deletedIndexes.length = 0)
      } [Vp]() {
        const pp = this[Up] ?? this;
        pp._needsCompaction && (pp._needsCompaction = !1, pp.items = pp.items.filter((pp => void 0 !== pp)))
      } [qp](pp, op, gp) {
        const Zp = this[Up] ?? this,
          Tp = Zp.items;
        let zp = !1;
        for (let Op = 0; Op < Tp.length; Op++) {
          const Dp = Tp[Op];
          pp.has(Op) ? gp(Dp) : (zp = !0, op(Dp, Op), Zp[jp](Op))
        }
        zp && Zp[Vp]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((pp => "function" === typeof pp.toJSON ? pp.toJSON() : pp))
      }
      clone(pp) {
        let op;
        return pp ? (op = new zZ, op.push(...this.items)) : op = new zZ(...this.map((pp => pp[Cp] ? pp.clone() : pp))), op
      }
    }
    Ao("array", {
      constructor: zZ
    });
    class OZ {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(pp) {
        const op = this.indexByKey[pp];
        return void 0 === op ? void 0 : op
      }
      assign(pp) {
        const op = this.nextIndex++;
        return this.indexByKey[pp] = op, this.keyByIndex.set(op, pp), op
      }
      snapshot(pp, op) {
        (this.snapshots ??= new Map).set(pp, op)
      }
      forgetSnapshot(pp) {
        this.snapshots?.delete(pp)
      }
      snapshotAt(pp) {
        return this.snapshots?.get(pp)
      }
      setIndex(pp, op) {
        this.keyByIndex.set(pp, op), this.indexByKey[op] = pp
      }
      keyOf(pp) {
        return this.keyByIndex.get(pp)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [pp] of this.snapshots) {
            const op = this.keyByIndex.get(pp);
            void 0 !== op && (delete this.indexByKey[op], this.keyByIndex.delete(pp))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class DZ {
      [Cp];
      [Dp];
      childType;
      [ip];
      $items = new Map;
      journal = new OZ;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(pp) {
        (this._stream ??= Jo()).maxPerTick = pp
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(pp) {
        (this._stream ??= Jo()).priority = pp
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Bp] = Gg;
      static[Ip] = Ng;
      static COLLECTION_KIND = Qg;
      static[lp](pp, op, gp) {
        if (!gp || "string" === typeof pp[ip]) return !0;
        const Zp = pp[bp](op) ?? pp.journal.snapshotAt(op);
        return gp.isChangeTreeVisible(Zp[Cp])
      }
      static is(pp) {
        return void 0 !== pp.map
      }
      constructor(pp) {
        if (Object.defineProperty(this, Cp, {
            value: new ng(this),
            enumerable: !1,
            writable: !0
          }), this[ip] = void 0, pp)
          if (pp instanceof Map || pp instanceof DZ) pp.forEach(((pp, op) => this.set(op, pp)));
          else
            for (const op in pp) this.set(op, pp[op])
      }
      static initializeForDecoder() {
        const pp = Object.create(DZ.prototype);
        return pp.$items = new Map, pp.journal = new OZ, pp[ip] = void 0, mg(pp), pp
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return DZ
      }
      set(pp, op) {
        if (void 0 === op || null === op) throw new Error(`MapSchema#set('${pp}', ${op}): trying to set ${op} value on '${pp}'.`);
        "object" === typeof op && this[ip] && gZ(op, this[ip], this, pp), pp = pp.toString();
        const gp = this[Cp],
          Zp = void 0 !== op[Cp],
          zp = this.journal;
        let Op, Dp = zp.indexOf(pp);
        if (void 0 !== Dp) {
          Op = Tp.REPLACE;
          const gp = this.$items.get(pp);
          if (gp === op) return;
          Zp && (Op = Tp.DELETE_AND_ADD, void 0 !== gp && gp[Cp].root?.remove(gp[Cp])), void 0 !== zp.snapshotAt(Dp) && zp.forgetSnapshot(Dp)
        } else Dp = zp.assign(pp), Op = Tp.ADD;
        return this.$items.set(pp, op), Op === Tp.ADD && gp.isStreamCollection ? void 0 !== gp.root && ko(this, gp.root, Dp) : gp.change(Dp, Op), Zp && op[Cp].setParent(this, gp.root, Dp), this
      }
      get(pp) {
        return this.$items.get(pp)
      }
      getOrInsert(pp, op) {
        return this.$items.has(pp) ? this.$items.get(pp) : (this.set(pp, op), op)
      }
      getOrInsertComputed(pp, op) {
        if (this.$items.has(pp)) return this.$items.get(pp);
        const gp = op(pp);
        return this.set(pp, gp), gp
      }
      delete(pp) {
        if (!this.$items.has(pp)) return !1;
        const op = this.journal.indexOf(pp),
          gp = this.$items.get(pp),
          Zp = this[Cp];
        if (Zp.isStreamCollection) {
          const Tp = Zp.root;
          let zp = !1;
          return void 0 !== Tp && (zp = Mo(this, Tp, this[Dp], op)), void 0 !== gp?.[Cp] && Tp?.remove(gp[Cp]), this.$items.delete(pp), zp || this.journal.snapshot(op, gp), !0
        }
        return this.journal.snapshot(op, gp), Zp.delete(op), this.$items.delete(pp)
      }
      clear() {
        const pp = this[Cp];
        pp.discard(), pp.forEachChild(((op, gp) => {
          pp.root?.remove(op)
        })), this.journal.reset(), this.$items.clear(), pp.operation(Tp.CLEAR)
      } [dp]() {
        const pp = this[Cp];
        if (pp.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((pp => pp?.[dp]?.())), this.$items.clear(), this.journal.reset(), pp.recycle(), this[Dp] = void 0
      }
      has(pp) {
        return this.$items.has(pp)
      }
      forEach(pp) {
        this.$items.forEach(pp)
      }
      entries() {
        return this.$items.entries()
      }
      keys() {
        return this.$items.keys()
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Cp].pause()
      }
      resumeTracking() {
        this[Cp].resume()
      }
      untracked(pp) {
        return this[Cp].untracked(pp)
      }
      get isTrackingPaused() {
        return this[Cp].paused
      }
      setIndex(pp, op) {
        this.journal.setIndex(pp, op)
      }
      getIndex(pp) {
        return this.journal.keyOf(pp)
      } [bp](pp) {
        const op = this.journal.keyOf(pp);
        return void 0 !== op ? this.$items.get(op) : void 0
      } [jp](pp) {
        const op = this.journal.keyOf(pp);
        void 0 !== op && (this.$items.delete(op), this.journal.keyByIndex.delete(pp))
      } [qp](pp, op, gp) {
        let Zp = null;
        if (this.$items.forEach(((Tp, zp) => {
            pp.has(zp) ? gp(Tp) : ((Zp ??= new Set).add(zp), op(Tp, zp))
          })), null !== Zp) {
          Zp.forEach((pp => {
            this.$items.delete(pp), delete this.journal.indexByKey[pp]
          }));
          const pp = [];
          this.journal.keyByIndex.forEach(((op, gp) => {
            Zp.has(op) && pp.push(gp)
          }));
          for (let op = 0; op < pp.length; op++) this.journal.keyByIndex.delete(pp[op])
        }
      } [rp]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(pp) {
        Wo(this, pp)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (pp => {
          let [op, gp] = pp;
          return [op, "function" === typeof gp.toJSON ? gp.toJSON() : gp]
        })))
      }
      clone(pp) {
        let op;
        return pp ? op = Object.assign(new DZ, this) : (op = new DZ, this.forEach(((pp, gp) => {
          pp[Cp] ? op.set(gp, pp.clone()) : op.set(gp, pp)
        }))), op
      }
    }
    Ao("map", {
      constructor: DZ
    });
    class aZ {
      [Cp];
      [Dp];
      [ip];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(pp) {
        (this._stream ??= Jo()).maxPerTick = pp
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(pp) {
        (this._stream ??= Jo()).priority = pp
      }
      static[Bp] = wg;
      static[Ip] = Ng;
      static COLLECTION_KIND = tg;
      static[lp](pp, op, gp) {
        return !gp || "string" === typeof pp[ip] || gp.isChangeTreeVisible((pp[bp](op) ?? pp.deletedItems[op])[Cp])
      }
      static is(pp) {
        return void 0 !== pp.collection
      }
      constructor(pp) {
        Object.defineProperty(this, Cp, {
          value: new ng(this),
          enumerable: !1,
          writable: !0
        }), this[ip] = void 0, pp && pp.forEach((pp => this.add(pp)))
      }
      static initializeForDecoder() {
        const pp = Object.create(aZ.prototype);
        return pp.$items = new Map, pp.deletedItems = {}, pp.$refId = 0, pp[ip] = void 0, mg(pp), pp
      }
      add(pp) {
        const op = this.$refId++,
          gp = this[Cp];
        return this.$items.set(op, pp), gp.isStreamCollection ? void 0 !== gp.root && ko(this, gp.root, op) : gp.change(op), void 0 !== pp[Cp] && pp[Cp].setParent(this, gp.root, op), op
      }
      at(pp) {
        const op = Array.from(this.$items.keys())[pp];
        return this.$items.get(op)
      }
      entries() {
        return this.$items.entries()
      }
      delete(pp) {
        const op = this.$items.entries();
        let gp, Zp;
        for (;
          (Zp = op.next()) && !Zp.done;)
          if (pp === Zp.value[1]) {
            gp = Zp.value[0];
            break
          } if (void 0 === gp) return !1;
        const Tp = this[Cp];
        if (Tp.isStreamCollection) {
          const pp = Tp.root,
            op = this.$items.get(gp);
          return void 0 !== pp && Mo(this, pp, this[Dp], gp), void 0 !== op?.[Cp] && pp?.remove(op[Cp]), this.deletedItems[gp] = op, this.$items.delete(gp)
        }
        return this.deletedItems[gp] = Tp.delete(gp), this.$items.delete(gp)
      }
      clear() {
        const pp = this[Cp];
        pp.discard(), pp.forEachChild(((op, gp) => {
          pp.root?.remove(op)
        })), this.$items.clear(), pp.operation(Tp.CLEAR)
      } [dp]() {
        const pp = this[Cp];
        if (pp.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((pp => pp?.[dp]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, pp.recycle(), this[Dp] = void 0
      }
      has(pp) {
        return Array.from(this.$items.values()).some((op => op === pp))
      }
      forEach(pp) {
        this.$items.forEach(((op, gp, Zp) => pp(op, gp, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Cp].pause()
      }
      resumeTracking() {
        this[Cp].resume()
      }
      untracked(pp) {
        return this[Cp].untracked(pp)
      }
      get isTrackingPaused() {
        return this[Cp].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(pp, op) {}
      getIndex(pp) {
        return pp
      } [bp](pp) {
        return this.$items.get(pp)
      } [jp](pp) {
        this.$items.delete(pp)
      } [qp](pp, op, gp) {
        let Zp = null;
        if (this.$items.forEach(((Tp, zp) => {
            pp.has(zp) ? gp(Tp) : ((Zp ??= []).push(zp), op(Tp, zp))
          })), null !== Zp)
          for (let Tp = 0; Tp < Zp.length; Tp++) this[jp](Zp[Tp])
      } [rp]() {
        for (const pp in this.deletedItems) delete this.deletedItems[pp]
      }
      _dropView(pp) {
        Wo(this, pp)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const pp = [];
        return this.forEach(((op, gp) => {
          pp.push("function" === typeof op.toJSON ? op.toJSON() : op)
        })), pp
      }
      clone(pp) {
        let op;
        return pp ? op = Object.assign(new aZ, this) : (op = new aZ, this.forEach((pp => {
          pp[Cp] ? op.add(pp.clone()) : op.add(pp)
        }))), op
      }
    }
    Ao("collection", {
      constructor: aZ
    });
    class BZ {
      [Cp];
      [Dp];
      [ip];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(pp) {
        (this._stream ??= Jo()).maxPerTick = pp
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(pp) {
        (this._stream ??= Jo()).priority = pp
      }
      static[Bp] = wg;
      static[Ip] = Ng;
      static COLLECTION_KIND = hg;
      static[lp](pp, op, gp) {
        return !gp || "string" === typeof pp[ip] || gp.isVisible((pp[bp](op) ?? pp.deletedItems[op])[Cp])
      }
      static is(pp) {
        return void 0 !== pp.set
      }
      constructor(pp) {
        Object.defineProperty(this, Cp, {
          value: new ng(this),
          enumerable: !1,
          writable: !0
        }), this[ip] = void 0, pp && pp.forEach((pp => this.add(pp)))
      }
      static initializeForDecoder() {
        const pp = Object.create(BZ.prototype);
        return pp.$items = new Map, pp.deletedItems = {}, pp.$refId = 0, pp[ip] = void 0, mg(pp), pp
      }
      add(pp) {
        if (this.has(pp)) return !1;
        const op = this.$refId++,
          gp = this[Cp];
        return this.$items.set(op, pp), gp.isStreamCollection ? void 0 !== gp.root && ko(this, gp.root, op) : gp.change(op, Tp.ADD), void 0 !== pp[Cp] && pp[Cp].setParent(this, gp.root, op), op
      }
      entries() {
        return this.$items.entries()
      }
      delete(pp) {
        const op = this.$items.entries();
        let gp, Zp;
        for (;
          (Zp = op.next()) && !Zp.done;)
          if (pp === Zp.value[1]) {
            gp = Zp.value[0];
            break
          } if (void 0 === gp) return !1;
        const Tp = this[Cp];
        if (Tp.isStreamCollection) {
          const pp = Tp.root,
            op = this.$items.get(gp);
          return void 0 !== pp && Mo(this, pp, this[Dp], gp), void 0 !== op?.[Cp] && pp?.remove(op[Cp]), this.deletedItems[gp] = op, this.$items.delete(gp)
        }
        return this.deletedItems[gp] = Tp.delete(gp), this.$items.delete(gp)
      }
      clear() {
        const pp = this[Cp];
        pp.discard(), this.$items.clear(), pp.operation(Tp.CLEAR)
      } [dp]() {
        const pp = this[Cp];
        if (pp.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((pp => pp?.[dp]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, pp.recycle(), this[Dp] = void 0
      }
      has(pp) {
        const op = this.$items.values();
        let gp, Zp = !1;
        for (;
          (gp = op.next()) && !gp.done;)
          if (pp === gp.value) {
            Zp = !0;
            break
          } return Zp
      }
      forEach(pp) {
        this.$items.forEach(((op, gp, Zp) => pp(op, gp, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Cp].pause()
      }
      resumeTracking() {
        this[Cp].resume()
      }
      untracked(pp) {
        return this[Cp].untracked(pp)
      }
      get isTrackingPaused() {
        return this[Cp].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(pp, op) {}
      getIndex(pp) {
        return pp
      } [bp](pp) {
        return this.$items.get(pp)
      } [jp](pp) {
        this.$items.delete(pp)
      } [qp](pp, op, gp) {
        let Zp = null;
        if (this.$items.forEach(((Tp, zp) => {
            pp.has(zp) ? gp(Tp) : ((Zp ??= []).push(zp), op(Tp, zp))
          })), null !== Zp)
          for (let Tp = 0; Tp < Zp.length; Tp++) this[jp](Zp[Tp])
      } [rp]() {
        for (const pp in this.deletedItems) delete this.deletedItems[pp]
      }
      _dropView(pp) {
        Wo(this, pp)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const pp = [];
        return this.forEach(((op, gp) => {
          pp.push("function" === typeof op.toJSON ? op.toJSON() : op)
        })), pp
      }
      clone(pp) {
        let op;
        return pp ? op = Object.assign(new BZ, this) : (op = new BZ, this.forEach((pp => {
          pp[Cp] ? op.add(pp.clone()) : op.add(pp)
        }))), op
      }
    }
    Ao("set", {
      constructor: BZ
    });
    class IZ {
      [Cp];
      [Dp];
      [ip];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(pp) {
        (this._stream ??= Jo()).maxPerTick = pp
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(pp) {
        (this._stream ??= Jo()).priority = pp
      }
      static $isStream = !0;
      static[Bp] = wg;
      static[Ip] = Ng;
      static COLLECTION_KIND = eg;
      static[lp](pp, op, gp) {
        if (!gp) return !0;
        const Zp = pp[bp](op);
        return void 0 !== Zp && gp.isVisible(Zp[Cp])
      }
      static is(pp) {
        return pp && void 0 !== pp.stream
      }
      constructor() {
        Object.defineProperty(this, Cp, {
          value: new ng(this),
          enumerable: !1,
          writable: !0
        }), this[ip] = void 0
      }
      static initializeForDecoder() {
        const pp = Object.create(IZ.prototype);
        return pp.$items = new Map, pp.$nextPosition = 0, pp._itemIndex = new Map, pp[ip] = void 0, mg(pp), pp
      }
      add(pp) {
        if (this._itemIndex.has(pp)) return -1;
        const op = this.$nextPosition++;
        this.$items.set(op, pp), this._itemIndex.set(pp, op);
        const gp = this[Cp].root;
        return void 0 !== pp[Cp] && pp[Cp].setParent(this, gp, op), void 0 !== gp && ko(this, gp, op), op
      }
      remove(pp) {
        const op = this._itemIndex.get(pp);
        if (void 0 === op) return !1;
        this._itemIndex.delete(pp), this.$items.delete(op);
        const gp = this[Cp].root;
        return void 0 !== gp && (Mo(this, gp, this[Dp], op), void 0 !== pp[Cp] && gp.remove(pp[Cp])), !0
      }
      has(pp) {
        return this._itemIndex.has(pp)
      }
      clear() {
        const pp = this[Cp].root;
        if (void 0 !== pp) {
          ! function(pp, op, gp) {
            const Zp = pp._stream;
            if (void 0 !== Zp) {
              Zp.broadcastPending.clear();
              for (const pp of Zp.sentBroadcast) Zp.broadcastDeletes.add(pp);
              Zp.sentBroadcast.clear(), op.forEachActiveView((pp => {
                Zp.pendingByView.get(pp.id)?.clear();
                const op = Zp.sentByView.get(pp.id);
                if (void 0 !== op && op.size > 0) {
                  let Zp = pp.changes.get(gp);
                  void 0 === Zp && (Zp = new Map, pp.changes.set(gp, Zp));
                  for (const pp of op) Zp.set(pp, Tp.DELETE);
                  op.clear()
                }
              }))
            }
          }(this, pp, this[Dp]);
          for (const op of this.$items.values()) void 0 !== op[Cp] && pp.remove(op[Cp])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(pp) {
        for (const [op, gp] of this.$items) pp(gp, op, this)
      }
      values() {
        return this.$items.values()
      }
      entries() {
        return this.$items.entries()
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      get length() {
        return this.$items.size
      }
      setIndex(pp, op) {}
      getIndex(pp) {
        return pp
      } [bp](pp) {
        return this.$items.get(pp)
      } [jp](pp) {
        const op = this.$items.get(pp);
        void 0 !== op && (this._itemIndex.delete(op), this.$items.delete(pp))
      } [qp]() {} [rp]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const pp = [];
        return this.forEach((op => {
          pp.push("function" === typeof op?.toJSON ? op.toJSON() : op)
        })), pp
      }
      clone(pp) {
        if (pp) {
          return Object.assign(new IZ, this)
        }
        const op = new IZ;
        return op.maxPerTick = this.maxPerTick, this.forEach((pp => {
          op.add("function" === typeof pp?.clone ? pp.clone() : pp)
        })), op
      }
      _dropView(pp) {
        Wo(this, pp)
      }
      _unregister() {}
    }
    Ao("stream", {
      constructor: IZ
    });
    class lZ {
      [Sp] = !0;
      _type;
      _default = void 0;
      _hasDefault = !1;
      _view = void 0;
      _unreliable = !1;
      _patchOnly = !1;
      _deprecated = !1;
      _deprecatedThrows = !0;
      _fullStateOnly = !1;
      _stream = !1;
      _optional = !1;
      _noSync = !1;
      _streamPriority = void 0;
      constructor(pp) {
        this._type = pp
      }
      default (pp) {
        return this._default = pp, this._hasDefault = !0, this
      }
      view(pp) {
        return this._view = pp ?? -1, this
      }
      unreliable() {
        return this._unreliable = !0, this
      }
      patchOnly() {
        return this._patchOnly = !0, this
      }
      fullStateOnly() {
        return this._fullStateOnly = !0, this
      }
      noSync() {
        return this._noSync = !0, this
      }
      stream() {
        const pp = this._type;
        if (pp && "object" === typeof pp && void 0 !== pp.array) throw new Error(so);
        return this._stream = !0, this
      }
      priority(pp) {
        return this._streamPriority = pp, this
      }
      deprecated() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = pp, this
      }
      optional() {
        return this._optional = !0, this
      }
      toDefinition() {
        return {
          type: this._type,
          default: this._default,
          hasDefault: this._hasDefault,
          view: this._view,
          unreliable: this._unreliable,
          patchOnly: this._patchOnly,
          deprecated: this._deprecated,
          deprecatedThrows: this._deprecatedThrows,
          fullStateOnly: this._fullStateOnly,
          stream: this._stream,
          optional: this._optional,
          noSync: this._noSync,
          streamPriority: this._streamPriority
        }
      }
    }

    function bZ(pp) {
      return null != pp && !0 === pp[Sp]
    }

    function jZ(pp) {
      return () => new lZ(pp)
    }

    function qZ(pp) {
      if (bZ(pp)) {
        const op = pp._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof op?`use the type name instead: t.array("${op}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return pp
    }

    function CZ(pp) {
      return new lZ({
        quantized: Go(pp)
      })
    }
    const iZ = Object.freeze({
        string: jZ("string"),
        number: jZ("number"),
        boolean: jZ("boolean"),
        int8: jZ("int8"),
        uint8: jZ("uint8"),
        int16: jZ("int16"),
        uint16: jZ("uint16"),
        int32: jZ("int32"),
        uint32: jZ("uint32"),
        int64: jZ("int64"),
        uint64: jZ("uint64"),
        float32: jZ("float32"),
        float64: jZ("float64"),
        bigint64: jZ("bigint64"),
        biguint64: jZ("biguint64"),
        ref: pp => new lZ(pp),
        array: pp => new lZ({
          array: qZ(pp)
        }),
        map: pp => new lZ({
          map: qZ(pp)
        }),
        set: pp => new lZ({
          set: qZ(pp)
        }),
        collection: pp => new lZ({
          collection: qZ(pp)
        }),
        stream: pp => {
          const op = new lZ({
            stream: qZ(pp)
          });
          return op._stream = !0, op
        },
        quantized: CZ,
        angle: pp => CZ({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: pp?.bits ?? 16
        })
      }),
      UZ = -1;

    function rZ(pp) {
      return Yo.register(pp), pp
    }

    function dZ() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UZ;
      return function(op, gp) {
        const Zp = fo.initialize(op.constructor);
        fo.setTag(Zp, gp, pp)
      }
    }

    function VZ(pp, op) {
      const gp = fo.initialize(pp.constructor);
      fo.setUnreliable(gp, op)
    }

    function vZ(pp, op) {
      const gp = fo.initialize(pp.constructor);
      fo.setPatchOnly(gp, op)
    }

    function SZ(pp, op) {
      const gp = fo.initialize(pp.constructor);
      fo.setFullStateOnly(gp, op)
    }

    function RZ(pp, op) {
      return function(gp, Zp) {
        const Tp = gp.constructor;
        if (!pp) throw new Error(`${Tp.name}: @type() reference provided for "${Zp}" is undefined. Make sure you don't have any circular dependencies.`);
        pp = Qo(pp, `${Tp.name}.${Zp}`), Yo.register(Tp);
        const zp = Object.getPrototypeOf(Tp)[Symbol.metadata],
          Op = fo.initialize(Tp);
        let Dp = Op[Zp];
        if (void 0 !== Op[Dp]) {
          if (Op[Dp].deprecated) return;
          if (void 0 !== Op[Dp].type) {
            const pp = new Error(`@colyseus/schema: Duplicate '${Zp}' definition on '${Tp.name}'.\nCheck @type() annotation`);
            throw new Error(`${pp.message} ${pp.stack.split("\n")[4].trim()}`)
          }
        } else Dp = Op[yp] ?? (zp && zp[yp]) ?? -1, Dp++;
        if (op && op.manual) fo.addField(Op, Dp, Zp, pp, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: op,
            childType: gp
          } = xo(pp);
          fo.addField(Op, Dp, Zp, pp, AZ(Zp, Dp, gp, op))
        }
        Op[Rp][Zp] && Object.defineProperty(gp, Zp, Op[Rp][Zp]), ("string" === typeof pp || wo(pp)) && (Op[Ap] || Object.defineProperty(Op, Ap, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Op[Ap][Dp] = "string" === typeof pp ? go[pp] : uo(pp.quantized))
      }
    }
    const FZ = {
      number: "number",
      int8: "number",
      uint8: "number",
      int16: "number",
      uint16: "number",
      int32: "number",
      uint32: "number",
      int64: "number",
      uint64: "number",
      float32: "number",
      float64: "number",
      bigint64: "bigint",
      biguint64: "bigint",
      string: "string",
      boolean: "boolean"
    };

    function AZ(pp, op, gp, Zp) {
      let zp;
      return zp = Zp ? function(pp, op, gp, Zp) {
        const zp = Zp.constructor === zZ,
          Op = Zp.constructor === DZ;
        return function(pp) {
          const Zp = this[vp],
            Dp = Zp[op];
          if (pp !== Dp) {
            if (void 0 !== pp && null !== pp) {
              if (!zp || pp instanceof zZ)
                if (!Op || pp instanceof DZ) pp[ip] = gp;
                else {
                  const op = new DZ;
                  if (op[ip] = gp, pp instanceof Map) pp.forEach(((pp, gp) => op.set(gp, pp)));
                  else
                    for (const gp in pp) op.set(gp, pp[gp]);
                  pp = op
                }
              else {
                const op = new zZ;
                op[ip] = gp, op.push(...pp), pp = op
              }
              const Zp = this[Cp],
                Bp = this.constructor;
              void 0 !== Dp && null !== Dp && Dp[Cp] ? (Zp.root?.remove(Dp[Cp]), Bp[ap](Zp, op, Tp.DELETE_AND_ADD)) : Bp[ap](Zp, op, Tp.ADD), pp[Cp]?.setParent(this, Zp.root, op)
            } else void 0 !== Dp && null !== Dp && this[Cp].delete(op);
            Zp[op] = pp
          }
        }
      }(0, op, gp, Zp) : "string" === typeof gp ? function(pp, op, gp) {
        const Zp = FZ[gp],
          zp = "string" === gp,
          Op = "boolean" === gp;
        return function(gp) {
          const Dp = this[vp],
            Bp = Dp[op];
          if (gp !== Bp) {
            if (void 0 !== gp && null !== gp) {
              if (!Op && void 0 !== Zp && typeof gp !== Zp && (!zp || null !== gp)) {
                const op = gp && gp.constructor ? ` (${gp.constructor.name})` : "";
                throw new oZ(`a '${Zp}' was expected, but '${JSON.stringify(gp)}'${op} was provided in ${this.constructor.name}#${pp}`)
              }
              this.constructor[ap](this[Cp], op, Tp.ADD)
            } else void 0 !== Bp && null !== Bp && this[Cp].delete(op);
            Dp[op] = gp
          }
        }
      }(pp, op, gp) : wo(gp) ? function(pp, op, gp) {
        return function(Zp) {
          const zp = this[vp],
            Op = zp[op];
          if (void 0 !== Zp && null !== Zp) {
            if ("number" !== typeof Zp) throw new oZ(`a 'number' was expected, but '${JSON.stringify(Zp)}' was provided in ${this.constructor.name}#${pp}`);
            if ((Zp = Ho(gp, Po(gp, Zp))) === Op) return;
            this.constructor[ap](this[Cp], op, Tp.ADD)
          } else {
            if (Zp === Op) return;
            void 0 !== Op && null !== Op && this[Cp].delete(op)
          }
          zp[op] = Zp
        }
      }(pp, op, gp.quantized) : function(pp, op, gp) {
        return function(Zp) {
          const zp = this[vp],
            Op = zp[op];
          if (Zp !== Op) {
            if (void 0 !== Zp && null !== Zp) {
              gZ(Zp, gp, this, pp);
              const zp = this[Cp],
                Dp = this.constructor;
              void 0 !== Op && null !== Op && Op[Cp] ? (zp.root?.remove(Op[Cp]), Dp[ap](zp, op, Tp.DELETE_AND_ADD)) : Dp[ap](zp, op, Tp.ADD), Zp[Cp]?.setParent(this, zp.root, op)
            } else void 0 !== Op && null !== Op && this[Cp].delete(op);
            zp[op] = Zp
          }
        }
      }(pp, op, gp), {
        get: function() {
          return this[vp][op]
        },
        set: zp,
        enumerable: !0,
        configurable: !0
      }
    }

    function yZ() {
      let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(op, gp) {
        const Zp = fo.initialize(op.constructor);
        fo.setDeprecated(Zp, gp), pp && (Zp[Rp] ??= {}, Zp[Rp][gp] = {
          get: function() {
            throw new Error(`${gp} is deprecated.`)
          },
          set: function(pp) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(op, gp, Zp[Rp][gp]))
      }
    }
    let sZ = !1;

    function JZ(pp, op, gp) {
      sZ || (sZ = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let Zp in op) RZ(op[Zp], gp)(pp.prototype, Zp);
      return pp
    }

    function LZ(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MZ;
      if (null == pp || "object" !== typeof pp) throw new Error(`schema(): first argument must be a fields object (got ${typeof pp}).`);
      const Zp = {},
        Tp = {},
        zp = {},
        Op = {},
        Dp = (pp, op) => {
          if (op.hasDefault)((pp, op) => {
            "function" === typeof op ? Op[pp] = op : op && "function" === typeof op.clone ? Op[pp] = () => op.clone() : zp[pp] = op
          })(pp, op.default);
          else if (!op.optional) {
            const gp = function(pp) {
              if (pp && "object" === typeof pp) {
                if (void 0 !== pp.array) return () => new zZ;
                if (void 0 !== pp.map) return () => new DZ;
                if (void 0 !== pp.set) return () => new BZ;
                if (void 0 !== pp.collection) return () => new aZ;
                if (void 0 !== pp.stream) return () => new IZ
              } else if ("function" === typeof pp && MZ.is(pp) && (!pp.prototype.initialize || 0 === pp.prototype.initialize.length)) return () => new pp
            }(op.type);
            gp && (Op[pp] = gp)
          }
        },
        ap = {},
        Bp = [],
        Ip = [],
        lp = {},
        bp = [],
        jp = [],
        qp = {},
        Cp = [];
      for (const vp in pp) {
        const gp = pp[vp],
          zp = `schema(${op?`'${op}'`:""}): field '${vp}'`;
        if (bZ(gp)) {
          const pp = gp.toDefinition();
          if (pp.noSync) {
            if (void 0 !== pp.view || pp.unreliable || pp.patchOnly || pp.fullStateOnly || pp.stream) throw new Error(`${zp} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Dp(vp, pp);
            continue
          }
          if (pp.patchOnly && pp.fullStateOnly) throw new Error(`${zp} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const op = Qo(pp.type, zp);
          if ("function" === typeof op && !MZ.is(op)) throw new Error(`${zp} is a synced ref to non-Schema class '${op.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          Zp[vp] = op, void 0 !== pp.view && (ap[vp] = pp.view), pp.unreliable && Bp.push(vp), pp.patchOnly && Ip.push(vp), pp.deprecated && (lp[vp] = pp.deprecatedThrows), pp.fullStateOnly && bp.push(vp), pp.stream && jp.push(vp), void 0 !== pp.streamPriority && (qp[vp] = pp.streamPriority), pp.optional && Cp.push(vp), Dp(vp, pp)
        } else {
          if ("function" !== typeof gp) throw new Error(`${zp} must be a t.* builder, Schema subclass, or method (got ${typeof gp}).`);
          MZ.is(gp) ? (Zp[vp] = gp, gp.prototype.initialize && 0 !== gp.prototype.initialize.length || (Op[vp] = () => new gp)) : Tp[vp] = gp
        }
      }
      const ip = pp => {
          for (const op in zp) pp[op] = zp[op];
          for (const op in Op) pp[op] = Op[op]()
        },
        Up = () => {
          const pp = {};
          return ip(pp), pp
        },
        rp = "function" === typeof Tp.initialize,
        dp = Tp.initialize ?? gp._initialize,
        Vp = class extends gp {
          constructor() {
            for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
            const Tp = op[0];
            void 0 === Tp ? (super(), ip(this)) : super(Object.assign(Up(), rp ? (pp => {
              const op = Object.keys(Zp),
                gp = {};
              for (const Zp in pp) op.includes(Zp) || (gp[Zp] = pp[Zp]);
              return gp
            })(Tp) : Tp)), dp && new.target === Vp && dp.apply(this, op)
          }
        };
      op && Object.defineProperty(Vp, "name", {
        value: op
      }), fo.setFields(Vp, Zp), Vp._getDefaultValues = Up, Vp._initialize = dp, Object.assign(Vp.prototype, Tp);
      for (const vp in ap) dZ(ap[vp])(Vp.prototype, vp);
      for (const vp of Bp) VZ(Vp.prototype, vp);
      for (const vp of Ip) vZ(Vp.prototype, vp);
      for (const vp in lp) yZ(lp[vp])(Vp.prototype, vp);
      if (bp.length > 0 || jp.length > 0) {
        const pp = Vp[Symbol.metadata];
        for (const op of bp) fo.setFullStateOnly(pp, op);
        for (const op of jp) fo.setStream(pp, op);
        for (const op in qp) fo.setStreamPriority(pp, op, qp[op])
      }
      if (Cp.length > 0) {
        const pp = Vp[Symbol.metadata];
        for (const op of Cp) pp[pp[op]].optional = !0
      }
      return Vp.extend = (pp, op) => LZ(pp, op, Vp), Vp
    }

    function kZ(pp) {
      const op = pp[Cp].root,
        gp = {
          ops: {},
          refs: []
        };
      let Zp = op.changes.next;
      for (; Zp;) {
        const pp = Zp.changeTree;
        void 0 !== pp ? (gp.refs.push(`refId#${pp.ref[Dp]}`), pp.forEach(((pp, op) => {
          if (pp < 0 || !op) return;
          const Zp = Tp[op];
          gp.ops[Zp] || (gp.ops[Zp] = 0), gp.ops[Zp]++
        })), Zp = Zp.next) : Zp = Zp.next
      }
      return gp
    }
    class MZ {
      static[Bp] = cg;
      static[Ip] = Kg;
      [Dp];
      [vp];
      static initialize(pp) {
        Object.defineProperty(pp, Cp, {
          value: new ng(pp),
          enumerable: !1,
          writable: !0
        }), pp[vp] = []
      }
      static initializeForDecoder() {
        const pp = Object.create(this.prototype);
        return mg(pp), pp[vp] = [], pp
      }
      static reset(pp) {
        const op = pp?.[Cp];
        if (void 0 === op || "function" !== typeof op.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== op.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${pp.constructor.name}) with multiple parents.`);
        pp[dp]()
      } [dp]() {
        const pp = this.constructor[Symbol.metadata],
          op = pp?.[sp] ?? [],
          gp = this[vp];
        for (let Zp = 0; Zp < op.length; Zp++) {
          const pp = gp[op[Zp]];
          pp?.[dp]?.()
        }
        this[Cp].recycle(), this[Dp] = void 0
      }
      static is(pp) {
        const op = pp[Symbol.metadata];
        return "object" === typeof op && null !== op
      }
      static isSchema(pp) {
        return "function" === typeof pp?.assign
      }
      static[ap](pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tp.ADD;
        pp.change(op, gp)
      }
      static[lp](pp, op, gp) {
        const Zp = pp.constructor[Symbol.metadata],
          Tp = Zp[op]?.tag;
        return void 0 === gp ? void 0 === Tp : void 0 === Tp || (Tp === UZ ? gp.isChangeTreeVisible(pp[Cp]) : gp.hasTagOnTree(pp[Cp], Tp))
      }
      constructor(pp) {
        MZ.initialize(this), pp && MZ.assignProps(this, pp)
      }
      assign(pp) {
        return MZ.assignProps(this, pp), this
      }
      static assignProps(pp, op) {
        const gp = pp.constructor[Symbol.metadata];
        if (gp && void 0 !== gp[yp])
          for (let Tp = 0; Tp <= gp[yp]; Tp++) {
            const Zp = gp[Tp];
            if (!Zp) continue;
            const zp = op[Zp.name];
            void 0 !== zp && (pp[Zp.name] = zp)
          }
        const Zp = Object.keys(op);
        for (let Tp = 0; Tp < Zp.length; Tp++) {
          const zp = Zp[Tp];
          gp && void 0 !== gp[zp] || (pp[zp] = op[zp])
        }
      }
      restore(pp) {
        const op = this.constructor[Symbol.metadata];
        for (const gp in op) {
          const Zp = op[gp],
            Tp = Zp.name,
            zp = Zp.type,
            Op = pp[Tp];
          if (void 0 !== Op && null !== Op)
            if ("string" === typeof zp) this[Tp] = Op;
            else if (MZ.is(zp)) {
            const pp = new zp;
            pp.restore(Op), this[Tp] = pp
          } else if ("object" === typeof zp) {
            const pp = Object.keys(zp)[0],
              op = zp[pp];
            if ("map" === pp) {
              const pp = this[Tp];
              for (const gp in Op)
                if (MZ.is(op)) {
                  const Zp = new op;
                  Zp.restore(Op[gp]), pp.set(gp, Zp)
                } else pp.set(gp, Op[gp])
            } else if ("array" === pp) {
              const pp = this[Tp];
              for (let gp = 0; gp < Op.length; gp++)
                if (MZ.is(op)) {
                  const Zp = new op;
                  Zp.restore(Op[gp]), pp.push(Zp)
                } else pp.push(Op[gp])
            }
          }
        }
        return this
      }
      setDirty(pp, op) {
        const gp = this.constructor[Symbol.metadata];
        this[Cp].change(gp[gp[pp]].index, op)
      }
      pauseTracking() {
        this[Cp].pause()
      }
      resumeTracking() {
        this[Cp].resume()
      }
      untracked(pp) {
        return this[Cp].untracked(pp)
      }
      get isTrackingPaused() {
        return this[Cp].paused
      }
      clone() {
        const pp = Object.create(this.constructor.prototype);
        MZ.initialize(pp);
        const op = this.constructor[Symbol.metadata];
        for (const gp in op) {
          const Zp = op[gp].name;
          "object" === typeof this[Zp] && "function" === typeof this[Zp]?.clone ? pp[Zp] = this[Zp].clone() : pp[Zp] = this[Zp]
        }
        return pp
      }
      toJSON() {
        const pp = {},
          op = this.constructor[Symbol.metadata];
        for (const gp in op) {
          const Zp = op[gp],
            Tp = Zp.name;
          Zp.deprecated || null === this[Tp] || "undefined" === typeof this[Tp] || (pp[Tp] = "function" === typeof this[Tp].toJSON ? this[Tp].toJSON() : this[Tp])
        }
        return pp
      }
      discardAllChanges() {
        this[Cp].discardAll()
      } [bp](pp) {
        return this[this.constructor[Symbol.metadata][pp].name]
      } [jp](pp) {
        this[this.constructor[Symbol.metadata][pp].name] = void 0
      }
      static debugRefIds(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zp = arguments.length > 3 ? arguments[3] : void 0,
          Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const zp = op ? ` - ${JSON.stringify(pp.toJSON())}` : "",
          Op = pp[Cp],
          ap = pp[Dp],
          Bp = Zp ? Zp.root.refCount[ap] : Op.refCount,
          Ip = Bp > 1 ? ` [\xd7${Bp}]` : "";
        let lp = `${function(pp){return new Array(pp).fill(0).map(((op,gp)=>gp===pp-1?"\u2514\u2500 ":"   ")).join("")}(gp)}${Tp}${pp.constructor.name} (refId: ${ap})${Ip}${zp}\n`;
        return Op.forEachChild(((Tp, zp) => {
          let Op = zp;
          "number" === typeof zp && pp.$indexes && (Op = pp.$indexes.get(zp) ?? zp);
          const Dp = void 0 !== pp.forEach && void 0 !== Op ? `["${Op}"]: ` : "";
          lp += this.debugRefIds(Tp.ref, op, gp + 1, Zp, Dp)
        })), lp
      }
      static debugRefIdEncodingOrder(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const gp = [],
          Zp = pp[Cp];
        if ("changes" === op) {
          let pp = Zp.root.changes?.next;
          for (; pp;) pp.changeTree && gp.push(pp.changeTree.ref[Dp]), pp = pp.next;
          return gp
        }
        const Tp = "allFilteredChanges" === op,
          zp = new Set,
          Op = pp => {
            zp.has(pp) || (zp.add(pp), pp.isFiltered === Tp && gp.push(pp.ref[Dp]), pp.forEachChild(((pp, op) => Op(pp))))
          };
        return Op(Zp), gp
      }
      static debugRefIdsFromDecoder(pp) {
        return this.debugRefIds(pp.state, !1, 0, pp)
      }
      static debugChanges(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gp = pp[Cp],
          Zp = op ? "allChanges" : "changes";
        let zp = `${pp.constructor.name} (${pp[Dp]}) -> .${Zp}:\n`;
        return op ? gp.forEachLive((pp => {
          zp += `- [${pp}]: ADD (${JSON.stringify(gp.getValue(Number(pp),!0))})\n`
        })) : gp.forEach(((pp, op) => {
          pp < 0 || !op || (zp += `- [${pp}]: ${Tp[op]} (${JSON.stringify(gp.getValue(Number(pp),!1))})\n`)
        })), zp
      }
    }
    zp(MZ);
    const nZ = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class XZ {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const pp = {};
        for (const op in this.changeTrees) pp[op] = this.changeTrees[op].refCount;
        return pp
      }
      changes = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      unreliableChanges = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      pendingFilterRefresh = [];
      enqueueFilterRefresh(pp) {
        this.types.hasFilters && (pp.flags & kg || (pp.flags |= kg, this.pendingFilterRefresh.push(pp)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(pp) {
        this._freeViewIds.push(pp)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(pp) {
        this.activeViews.set(pp.id, new WeakRef(pp))
      }
      unregisterView(pp) {
        this.activeViews.delete(pp.id);
        const op = pp.id;
        for (const gp of this.streamTrees) gp._dropView(op)
      }
      forEachActiveView(pp) {
        for (const [op, gp] of this.activeViews) {
          const Zp = gp.deref();
          if (void 0 !== Zp) pp(Zp);
          else {
            this.activeViews.delete(op);
            for (const pp of this.streamTrees) pp._dropView(op)
          }
        }
      }
      registerStream(pp) {
        this.streamTrees.add(pp)
      }
      unregisterStream(pp) {
        this.streamTrees.delete(pp)
      }
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = pp, this.nextUniqueId = op
      }
      add(pp) {
        const op = pp.ref;
        void 0 === op[Dp] && (nZ.value = this.nextUniqueId++, Object.defineProperty(op, Dp, nZ));
        const gp = op[Dp],
          Zp = void 0 === this.changeTrees[gp];
        Zp && (this.changeTrees[gp] = pp), pp.needsRestage && (pp.needsRestage = !1, pp.forEachLiveWithCtx(pp, zg));
        const Tp = Zp ? 0 : pp.refCount;
        return pp.refCount = Tp + 1, Tp > 0 && this.enqueueFilterRefresh(pp), Zp
      }
      remove(pp) {
        const op = pp.refCount - 1;
        if (op <= 0) {
          if (pp.root = void 0, delete this.changeTrees[pp.ref[Dp]], pp.isStreamCollection) {
            const op = pp.ref;
            op._unregister?.(), this.unregisterStream(op)
          }
          this.removeFromQueue(pp), this.removeFromUnreliableQueue(pp), pp.refCount = 0, pp.needsRestage = !0, pp.forEachChild(((op, gp) => {
            op.removeParent(pp.ref) && (void 0 === op.parentRef || op.refCount > 0 ? this.remove(op) : this.moveNextToParent(op))
          }))
        } else pp.refCount = op, this.enqueueFilterRefresh(pp), this.recursivelyMoveNextToParent(pp);
        return op
      }
      recursivelyMoveNextToParent(pp) {
        this.moveNextToParent(pp), pp.forEachChild(((pp, op) => this.recursivelyMoveNextToParent(pp)))
      }
      moveNextToParent(pp) {
        pp.changesNode && this._moveNextToParentInList(this.changes, pp, pp.changesNode, "changesNode"), pp.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, pp, pp.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(pp, op, gp, Zp) {
        const Tp = op.parent;
        if (!Tp || !Tp[Cp]) return;
        const zp = Tp[Cp][Zp];
        zp && zp !== gp && (gp.position > zp.position || (gp.prev ? gp.prev.next = gp.next : pp.next = gp.next, gp.next ? gp.next.prev = gp.prev : pp.tail = gp.prev, gp.prev = pp.tail, gp.next = void 0, pp.tail.next = gp, pp.tail = gp, gp.position = pp.nextPosition++))
      }
      enqueueChangeTree(pp) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp.changesNode) || (pp.changesNode = this._appendToList(this.changes, pp))
      }
      enqueueUnreliable(pp) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp.unreliableChangesNode) || (pp.unreliableChangesNode = this._appendToList(this.unreliableChanges, pp))
      }
      _appendToList(pp, op) {
        const gp = this._nodePool;
        let Zp;
        return gp.length > 0 ? (Zp = gp.pop(), Zp.changeTree = op, Zp.next = void 0, Zp.prev = void 0) : Zp = {
          changeTree: op,
          next: void 0,
          prev: void 0,
          position: 0
        }, pp.next ? (Zp.prev = pp.tail, pp.tail.next = Zp, pp.tail = Zp) : (pp.nextPosition = 0, pp.next = Zp, pp.tail = Zp), Zp.position = pp.nextPosition++, Zp
      }
      releaseNode(pp) {
        pp.changeTree = void 0, pp.prev = void 0, pp.next = void 0, this._nodePool.push(pp)
      }
      removeFromQueue(pp) {
        return this._removeNode(this.changes, pp, pp.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(pp) {
        return this._removeNode(this.unreliableChanges, pp, pp.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(pp, op, gp, Zp) {
        return !(!gp || gp.changeTree !== op) && (gp.prev ? gp.prev.next = gp.next : pp.next = gp.next, gp.next ? gp.next.prev = gp.prev : pp.tail = gp.prev, op[Zp] = void 0, this.releaseNode(gp), !0)
      }
    }

    function mZ(pp, op) {
      if (-1 === op || op >= pp.length) return !1;
      const gp = pp.length - 1;
      for (let Zp = op; Zp < gp; Zp++) pp[Zp] = pp[Zp + 1];
      return pp.length = gp, !0
    }

    function WZ(pp, op, gp) {
      const Zp = ~gp,
        Tp = pp.changeTrees;
      for (const zp in Tp) {
        const pp = Tp[zp],
          gp = pp.visibleViews;
        void 0 !== gp && op < gp.length && (gp[op] &= Zp);
        const Op = pp.subscribedViews;
        void 0 !== Op && op < Op.length && (Op[op] &= Zp);
        const Dp = pp.tagViews;
        void 0 !== Dp && Dp.forEach((pp => {
          op < pp.length && (pp[op] &= Zp)
        }))
      }
    }
    const cZ = new FinalizationRegistry((pp => {
      let {
        root: op,
        id: gp,
        slot: Zp,
        bit: Tp
      } = pp;
      WZ(op, Zp, Tp), op.activeViews.delete(gp);
      for (const zp of op.streamTrees) zp._dropView(gp);
      op.releaseViewId(gp)
    }));

    function GZ(pp) {
      if (void 0 === pp) return "undefined";
      if (null === pp) return "null";
      const op = typeof pp;
      return "string" === op ? JSON.stringify(pp.length > 30 ? `${pp.slice(0,30)}\u2026` : pp) : "object" !== op && "function" !== op ? `${op} ${String(pp)}` : Array.isArray(pp) ? `Array(${pp.length})` : pp.constructor?.name ?? "Object"
    }
    class wZ {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = pp, pp && (this.items = [])
      }
      _bindRoot(pp) {
        void 0 === this._root && (this._root = pp, this.id = pp.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), pp.registerView(this), cZ.register(this, {
          root: pp,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), WZ(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), cZ.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(pp) {
        const op = pp.visibleViews,
          gp = this._slot;
        return void 0 !== op && gp < op.length && 0 !== (op[gp] & this._bit)
      }
      markVisible(pp) {
        const op = this._slot;
        let gp = pp.visibleViews;
        for (void 0 === gp && (gp = pp.visibleViews = []); gp.length <= op;) gp.push(0);
        gp[op] |= this._bit
      }
      unmarkVisible(pp) {
        const op = pp.visibleViews;
        if (void 0 === op) return;
        const gp = this._slot;
        gp < op.length && (op[gp] &= ~this._bit)
      }
      isSubscribed(pp) {
        const op = pp.subscribedViews,
          gp = this._slot;
        return void 0 !== op && gp < op.length && 0 !== (op[gp] & this._bit)
      }
      _setSubscribed(pp) {
        const op = this._slot;
        let gp = pp.subscribedViews;
        for (void 0 === gp && (gp = pp.subscribedViews = []); gp.length <= op;) gp.push(0);
        gp[op] |= this._bit
      }
      _clearSubscribed(pp) {
        const op = pp.subscribedViews;
        if (void 0 === op) return;
        const gp = this._slot;
        gp < op.length && (op[gp] &= ~this._bit)
      }
      hasTagOnTree(pp, op) {
        const gp = pp.tagViews;
        if (void 0 === gp) return !1;
        const Zp = this._slot,
          Tp = this._bit;
        for (let zp = op; 0 !== zp; zp &= zp - 1) {
          const pp = gp.get(zp & -zp);
          if (void 0 !== pp && Zp < pp.length && 0 !== (pp[Zp] & Tp)) return !0
        }
        return !1
      }
      addTag(pp, op) {
        if (op === UZ) return;
        let gp = pp.tagViews;
        void 0 === gp && (gp = pp.tagViews = new Map);
        const Zp = this._slot,
          Tp = this._bit;
        for (let zp = op; zp > 0; zp &= zp - 1) {
          const pp = zp & -zp;
          let op = gp.get(pp);
          for (void 0 === op && (op = [], gp.set(pp, op)); op.length <= Zp;) op.push(0);
          op[Zp] |= Tp
        }
      }
      removeTag(pp, op) {
        if (op === UZ) return;
        const gp = pp.tagViews;
        if (void 0 === gp) return;
        const Zp = this._slot,
          Tp = ~this._bit;
        for (let zp = op; zp > 0; zp &= zp - 1) {
          const pp = gp.get(zp & -zp);
          void 0 !== pp && Zp < pp.length && (pp[Zp] &= Tp)
        }
      }
      removeAllTagsOnTree(pp) {
        const op = pp.tagViews;
        if (void 0 === op) return;
        const gp = this._slot,
          Zp = ~this._bit;
        op.forEach((pp => {
          gp < pp.length && (pp[gp] &= Zp)
        }))
      }
      add(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UZ,
          gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(pp, op, gp, !1)
      }
      _addImmediate(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UZ;
        this._add(pp, op, !0, !0)
      }
      _add(pp, op, gp, Zp) {
        const zp = pp?.[Cp];
        if (!zp) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${GZ(pp)}`), !1;
        const Op = zp.parent;
        if (!Op && 0 !== pp[Dp]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${zp.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== zp.root && this._bindRoot(zp.root);
        const ap = Op?.[Cp];
        if (!Zp && ap?.isStreamCollection) return mo(Op, this.id, zp.parentIndex), !0;
        const Bp = pp.constructor[Symbol.metadata],
          Ip = this.isVisible(zp);
        if (!this.iterable || !gp || Ip && -1 !== this.items.indexOf(pp) || this.items.push(pp), this.markVisible(zp), gp && Op && this.addParentOf(zp, op), !Zp && zp.isStreamCollection) return !0;
        if (op === UZ && zp.isNew) return this._markSubtreeVisible(zp, op), !1;
        let lp = this.changes.get(pp[Dp]);
        void 0 === lp && (lp = new Map, this.changes.set(pp[Dp], lp));
        let bp = !1;
        const jp = zp.encDescriptor.tags;
        if (zp.forEachChild(((pp, gp) => {
            const Zp = jp[gp];
            if (void 0 !== Zp) {
              if (!(Zp === UZ || op !== UZ && 0 !== (Zp & op))) return
            }
            this.add(pp.ref, op, !1) && (bp = !0)
          })), op !== UZ) {
          this.addTag(zp, op);
          const pp = Bp?.[Lp];
          if (void 0 !== pp)
            for (let gp = op; gp > 0; gp &= gp - 1) pp[gp & -gp]?.forEach((pp => {
              zp.getChange(pp) !== Tp.DELETE && lp.set(pp, Tp.ADD)
            }))
        }
        if ((op === UZ || !Ip) && (!zp.isNew || bp))
          if (zp.isArray && "string" !== typeof zp.refTarget[ip]) zp.refTarget.items.length > 0 && (lp.set(-1, Tp.ADD), bp = !0);
          else {
            const pp = zp.encDescriptor.tags;
            zp.forEachLive((gp => {
              const Zp = pp[gp];
              (void 0 === Zp || Zp === UZ || op !== UZ && 0 !== (Zp & op)) && (lp.set(gp, Tp.ADD), bp = !0)
            }))
          } return bp
      }
      _markSubtreeVisible(pp, op) {
        const gp = pp.encDescriptor.tags;
        pp.forEachChild(((pp, Zp) => {
          const Tp = gp[Zp];
          if (void 0 !== Tp) {
            if (!(Tp === UZ || op !== UZ && 0 !== (Tp & op))) return
          }
          pp.isNew ? (this.markVisible(pp), this._markSubtreeVisible(pp, op)) : this._add(pp.ref, op, !1, !1)
        }))
      }
      addParentOf(pp, op) {
        const gp = pp.parent[Cp],
          Zp = pp.parentIndex;
        this.isVisible(gp) || this.markVisible(gp);
        const zp = gp.parent?.[Cp];
        if (zp && this.addParentOf(gp, op), gp.hasFilteredFields && gp.getChange(Zp) !== Tp.DELETE) {
          let zp = this.changes.get(gp.ref[Dp]);
          void 0 === zp && (zp = new Map, this.changes.set(gp.ref[Dp], zp));
          const Op = gp.encDescriptor.tags[Zp];
          void 0 !== Op && Op !== UZ && 0 !== (Op & op) && this.addTag(gp, op), zp.set(gp.isArray ? pp : Zp, Tp.ADD)
        }
      }
      _touchAncestorsOf(pp) {
        let op = pp.parent?.[Cp];
        if (void 0 === op) return;
        const gp = [];
        for (; void 0 !== op;) {
          if (op.hasFilteredFields) {
            const pp = op.ref[Dp];
            if (this.changes.has(pp)) break;
            gp.push(op)
          }
          op = op.parent?.[Cp]
        }
        for (let Zp = gp.length - 1; Zp >= 0; Zp--) this.changes.set(gp[Zp].ref[Dp], new Map)
      }
      remove(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UZ,
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zp = pp?.[Cp];
        if (!Zp) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${GZ(pp)}`), this;
        const zp = Zp.parent?.[Cp];
        if (zp?.isStreamCollection) return this.unmarkVisible(Zp), this.iterable && !gp && mZ(this.items, this.items.indexOf(pp)),
          function(pp, op, gp, Zp, zp) {
            const Op = pp._stream;
            if (void 0 === Op) return !1;
            const Dp = Op.pendingByView.get(op);
            if (Dp?.has(Zp)) return Dp.delete(Zp), !1;
            const ap = Op.sentByView.get(op);
            if (ap?.has(Zp)) {
              ap.delete(Zp);
              let pp = zp.get(gp);
              return void 0 === pp && (pp = new Map, zp.set(gp, pp)), pp.set(Zp, Tp.DELETE), !0
            }
          }(Zp.parent, this.id, Zp.parent[Dp], Zp.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(Zp), this;
        if (Zp.isStreamCollection) {
          this.unmarkVisible(Zp), this.iterable && !gp && mZ(this.items, this.items.indexOf(pp));
          const op = Zp.ref,
            zp = op._stream;
          if (void 0 !== zp) {
            zp.pendingByView.get(this.id)?.clear();
            const pp = zp.sentByView.get(this.id);
            if (void 0 !== pp && pp.size > 0) {
              const gp = op[Dp];
              let Zp = this.changes.get(gp);
              void 0 === Zp && (Zp = new Map, this.changes.set(gp, Zp));
              for (const op of pp) Zp.set(op, Tp.DELETE);
              pp.clear()
            }
          }
          return this
        }
        this.unmarkVisible(Zp), this.iterable && !gp && mZ(this.items, this.items.indexOf(pp));
        const Op = Zp.ref,
          ap = Op.constructor[Symbol.metadata],
          Bp = Op[Dp];
        this._touchAncestorsOf(Zp);
        let Ip = this.changes.get(Bp);
        if (void 0 === Ip && (Ip = new Map, this.changes.set(Bp, Ip)), op === UZ) {
          const pp = Zp.parent;
          if (pp && !fo.isValidInstance(pp) && Zp.isFiltered) {
            const op = zp.isArray ? Zp : Zp.parentIndex,
              gp = pp[Dp];
            let Op = this.changes.get(gp);
            void 0 === Op ? (Op = new Map, this.changes.set(gp, Op)) : Op.get(op) === Tp.ADD && this._dropPendingEntries(Zp), Op.set(op, Tp.DELETE), this._recursiveDeleteVisibleChangeTree(Zp)
          } else ap?.[Jp]?.forEach((pp => this._removeViewField(Zp, Ip, pp)))
        } else {
          const pp = ap?.[Lp];
          if (void 0 !== pp)
            for (let gp = op; gp > 0; gp &= gp - 1) pp[gp & -gp]?.forEach((pp => this._removeViewField(Zp, Ip, pp)))
        }
        return void 0 === op ? this.removeAllTagsOnTree(Zp) : this.removeTag(Zp, op), this
      }
      has(pp) {
        return this.isVisible(pp[Cp])
      }
      hasTag(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UZ;
        return this.hasTagOnTree(pp[Cp], op)
      }
      subscribe(pp, op) {
        const gp = pp?.[Cp];
        if (!gp) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${GZ(pp)}`), this;
        if (void 0 === this._root && void 0 !== gp.root && this._bindRoot(gp.root), void 0 !== op)
          if (gp.isStreamCollection) {
            const gp = Lo(pp);
            null === op ? gp.priorityByView?.delete(this.id) : (gp.priorityByView ??= new Map).set(this.id, op)
          } else {
            const op = pp?.constructor?.name ?? "collection",
              Zp = gp.parent;
            if (void 0 === Zp) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${op} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const pp = Zp?.constructor?.[Symbol.metadata]?.[gp.parentIndex]?.name,
                Tp = pp ? `${Zp.constructor.name}#${pp}` : op;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Tp} is a ${op}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(gp)) return this;
        const Zp = void 0 !== gp.parent && !this.isVisible(gp);
        if (Zp ? (this.addParentOf(gp, UZ), this._add(pp, UZ, !1, !1)) : this.markVisible(gp), this._setSubscribed(gp), gp.isStreamCollection) {
          const op = pp;
          gp.forEachChild(((pp, gp) => {
            mo(op, this.id, gp)
          }))
        } else Zp || gp.forEachChild((pp => {
          this.markVisible(pp)
        }));
        return this
      }
      unsubscribe(pp) {
        const op = pp?.[Cp];
        if (!op) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${GZ(pp)}`), this;
        if (!this.isSubscribed(op)) return this;
        this._clearSubscribed(op);
        const gp = op.ref[Dp];
        if (op.isStreamCollection) {
          const op = pp._stream;
          if (void 0 !== op) {
            op.pendingByView.get(this.id)?.clear();
            const pp = op.sentByView.get(this.id);
            if (void 0 !== pp && pp.size > 0) {
              let op = this.changes.get(gp);
              void 0 === op && (op = new Map, this.changes.set(gp, op));
              for (const gp of pp) op.set(gp, Tp.DELETE);
              pp.clear()
            }
          }
        } else {
          const pp = op.isArray;
          let Zp = this.changes.get(gp);
          op.forEachChild(((op, zp) => {
            void 0 === Zp && (Zp = new Map, this.changes.set(gp, Zp)), Zp.set(pp ? op : zp, Tp.DELETE), this.unmarkVisible(op)
          }))
        }
        return this.unmarkVisible(op), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let pp = 0, op = this.items.length; pp < op; pp++) this.remove(this.items[pp], UZ, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(pp) {
        let op = this.isVisible(pp);
        if (!op && pp.isVisibilitySharedWithParent)
          if (this.isVisible(pp.parent[Cp])) this.markVisible(pp), op = !0;
          else
            for (let gp = pp.extraParents; void 0 !== gp; gp = gp.next) {
              const Zp = gp.ref[Cp];
              if (Zp.isFiltered && this.isVisible(Zp)) {
                this.markVisible(pp), op = !0;
                break
              }
            }
        return op
      }
      _recursiveDeleteVisibleChangeTree(pp) {
        pp.forEachChild((pp => {
          this.unmarkVisible(pp), this._recursiveDeleteVisibleChangeTree(pp)
        }))
      }
      _dropPendingEntries(pp) {
        this.changes.delete(pp.ref[Dp]), pp.forEachChild((pp => this._dropPendingEntries(pp)))
      }
      _removeViewField(pp, op, gp) {
        const Zp = op.get(gp) === Tp.ADD;
        op.set(gp, Tp.DELETE);
        const zp = pp.ref[pp.encDescriptor.names[gp]],
          Op = zp?.[Cp];
        Op && (this.unmarkVisible(Op), this._recursiveDeleteVisibleChangeTree(Op), Zp && this._dropPendingEntries(Op))
      }
    }

    function PZ(pp) {
      pp.structSwitchEmitted || (pp.shouldEmitSwitch && (pp.buffer[pp.it.offset++] = 255, go.number(pp.buffer, pp.ref[Dp], pp.it)), pp.structSwitchEmitted = !0)
    }

    function HZ(pp, op) {
      xZ(pp, op, Tp.ADD)
    }

    function uZ(pp, op) {
      if (op._fullSyncGen === pp.gen) return;
      op._fullSyncGen = pp.gen;
      if (!pp.hasView || pp.view.isChangeTreeVisible(op)) {
        const gp = op.encDescriptor;
        pp.changeTree = op, pp.ref = op.ref, pp.encoder = gp.encoder, pp.filter = gp.filter, pp.metadata = gp.metadata, pp.treeIsFiltered = op.isFiltered, pp.isSchema = gp.isSchema, pp.filterBitmask = gp.filterBitmask, pp.tags = gp.tags, pp.structSwitchEmitted = !1, pp.shouldEmitSwitch = pp.hasView || pp.it.offset > pp.initialOffset || op !== pp.rootChangeTree, op.isArray && op.collDirty.size > 0 && (op.flags |= 512), Dg(op, pp, HZ)
      }
      Vg(op, pp, YZ)
    }

    function YZ(pp, op, gp) {
      uZ(pp, op)
    }

    function xZ(pp, op, gp) {
      if (op < 0) {
        if (pp.treeIsFiltered !== pp.emitFiltered) return;
        return PZ(pp), void(pp.buffer[pp.it.offset++] = 255 & Math.abs(op))
      }
      if ((pp.isSchema ? pp.treeIsFiltered || (op < 32 ? 0 !== (pp.filterBitmask & 1 << op) : void 0 !== pp.tags[op]) : pp.treeIsFiltered) !== pp.emitFiltered) return;
      const Zp = pp.isEncodeAll ? Tp.ADD : gp;
      void 0 !== Zp && (void 0 === pp.filter || pp.filter(pp.ref, op, pp.view)) && (PZ(pp), pp.encoder(pp.self, pp.buffer, pp.changeTree, op, Zp, pp.it, pp.isEncodeAll, pp.hasView, pp.metadata))
    }

    function QZ(pp, op) {
      const gp = new Uint8Array(pp.length + op.length);
      return gp.set(pp, 0), gp.set(op, pp.length), gp
    }
    class EZ {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(EZ.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(pp, op) {
        this.context = Yo.cache(pp.constructor), this.root = op ?? new XZ(this.context), this.setState(pp)
      }
      setState(pp) {
        this.state = pp, this.state[Cp].setRoot(this.root)
      }
      _encodeCtx = {
        self: void 0,
        buffer: void 0,
        it: void 0,
        changeTree: void 0,
        ref: void 0,
        encoder: void 0,
        filter: void 0,
        metadata: void 0,
        view: void 0,
        isEncodeAll: !1,
        hasView: !1,
        treeIsFiltered: !1,
        isSchema: !1,
        emitFiltered: !1,
        filterBitmask: 0,
        tags: void 0,
        structSwitchEmitted: !1,
        isRootTree: !1,
        shouldEmitSwitch: !1,
        gen: 0,
        initialOffset: 0,
        rootChangeTree: void 0
      };
      _fullSyncGen = 0;
      encode() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          op = arguments.length > 1 ? arguments[1] : void 0,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp.offset;
        return this._encodeChannel(pp, op, gp, Zp, !1)
      }
      encodeUnreliable() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          op = arguments.length > 1 ? arguments[1] : void 0,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp.offset;
        return this._encodeChannel(pp, op, gp, Zp, !0)
      }
      _encodeChannel(pp, op, gp, Zp, Tp) {
        this.root.pendingFilterRefresh.length > 0 && Bg(this.root);
        const zp = void 0 !== op,
          Op = this.state[Cp],
          Dp = this._encodeCtx;
        Dp.self = this, Dp.buffer = gp, Dp.it = pp, Dp.view = op, Dp.isEncodeAll = !1, Dp.hasView = zp, Dp.emitFiltered = zp;
        let ap = Tp ? this.root.unreliableChanges : this.root.changes;
        for (; ap = ap.next;) {
          const gp = ap.changeTree;
          if (zp && !op.isChangeTreeVisible(gp)) continue;
          const Bp = Tp ? gp.unreliableRecorder : gp;
          if (!Bp || !Bp.has()) continue;
          const Ip = gp.encDescriptor;
          Dp.changeTree = gp, Dp.ref = gp.ref, Dp.encoder = Ip.encoder, Dp.filter = Ip.filter, Dp.metadata = Ip.metadata, Dp.treeIsFiltered = gp.isFiltered, Dp.isSchema = Ip.isSchema, Dp.filterBitmask = Ip.filterBitmask, Dp.tags = Ip.tags, Dp.structSwitchEmitted = !1, Dp.isRootTree = gp === Op, Dp.shouldEmitSwitch = zp || pp.offset > Zp || !Dp.isRootTree, Bp.forEachWithCtx(Dp, xZ)
        }
        return Tp || zp || !this._isStreamBroadcastMode || this._emitStreamBroadcast(gp, pp), pp.offset > gp.byteLength ? (gp = this._resizeBuffer(gp, pp.offset), pp.offset = Zp, this._encodeChannel(pp, op, gp, Zp, Tp)) : gp.subarray(0, pp.offset)
      }
      encodeFullSync(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pp.offset;
        this.root.pendingFilterRefresh.length > 0 && Bg(this.root);
        const zp = void 0 !== Zp,
          Op = this.state[Cp],
          Dp = this._encodeCtx;
        return Dp.self = this, Dp.buffer = op, Dp.it = pp, Dp.view = Zp, Dp.isEncodeAll = !0, Dp.hasView = zp, Dp.emitFiltered = gp, Dp.gen = ++this._fullSyncGen, Dp.initialOffset = Tp, Dp.rootChangeTree = Op, uZ(Dp, Op), pp.offset > op.byteLength ? (op = this._resizeBuffer(op, pp.offset), pp.offset = Tp, this.encodeFullSync(pp, op, gp, Zp, Tp)) : op.subarray(0, pp.offset)
      }
      _resizeBuffer(pp, op) {
        const gp = Math.ceil(op / EZ.BUFFER_SIZE) * EZ.BUFFER_SIZE,
          Zp = new Uint8Array(gp);
        return Zp.set(pp), pp === this.sharedBuffer && (this.sharedBuffer = Zp), Zp
      }
      encodeAll() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(pp, op, !1)
      }
      encodeAllView(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Tp = gp.offset;
        return Zp = this.encodeFullSync(gp, Zp, !0, pp, Tp), QZ(Zp.subarray(0, op), Zp.subarray(Tp, gp.offset))
      }
      ensureCapacity(pp, op) {
        if (op + EZ.BUFFER_SIZE <= pp.byteLength) return pp;
        const gp = Math.ceil((op + EZ.BUFFER_SIZE) / EZ.BUFFER_SIZE) * EZ.BUFFER_SIZE,
          Zp = new Uint8Array(gp);
        return Zp.set(pp.subarray(0, op)), pp === this.sharedBuffer && (this.sharedBuffer = Zp), Zp
      }
      encodeView(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          zp = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Op = gp.offset;
        this._emitStreamPriority(pp);
        for (const ap of pp.changes.keys()) {
          const op = pp.changes.get(ap),
            zp = this.root.changeTrees[ap];
          if (void 0 === zp) {
            pp.changes.delete(ap);
            continue
          }
          if (0 === op.size) continue;
          const Op = zp.encDescriptor,
            Bp = Op.encoder,
            Ip = Op.metadata,
            lp = zp.ref,
            jp = zp.refTarget;
          Zp = this.ensureCapacity(Zp, gp.offset), Zp[gp.offset++] = 255, go.number(Zp, lp[Dp], gp);
          for (const [ap, qp] of op) {
            let op;
            if (-1 === ap) {
              const pp = jp.tmpItems,
                op = jp.deletedIndexes;
              for (let Op = 0; Op < pp.length; Op++) void 0 !== pp[Op] && !0 !== op[Op] && Bp(this, Zp, zp, Op, Tp.ADD, gp, !1, !0, Ip);
              continue
            }
            if ("number" === typeof ap) op = ap;
            else {
              const gp = ap.indexInParent(lp);
              if (void 0 === gp) continue;
              if (op = gp, qp === Tp.ADD && zp.getChange(op) === Tp.DELETE) {
                pp.changes.delete(ap.ref[Dp]);
                continue
              }
            }
            Bp(this, Zp, zp, op, void 0 !== jp[bp](op) && qp || Tp.DELETE, gp, !1, !0, Ip)
          }
        }
        return pp.changes.clear(), Zp = this.encode(gp, pp, Zp), zp ? QZ(Zp.subarray(0, op), Zp.subarray(Op, gp.offset)) : Zp.subarray(Op, gp.offset)
      }
      encodeUnreliableView(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Tp = gp.offset;
        return Zp = this.encodeUnreliable(gp, pp, Zp, Tp), QZ(Zp.subarray(0, op), Zp.subarray(Tp, gp.offset))
      }
      _emitStreamBroadcast(pp, op) {
        const gp = this.root.streamTrees;
        for (const Zp of gp) {
          const gp = Zp,
            zp = gp[Cp],
            Op = gp[Dp];
          if (void 0 === Op) continue;
          const ap = gp._stream,
            Bp = ap.broadcastDeletes,
            Ip = ap.broadcastPending,
            lp = ap.sentBroadcast,
            jp = Bp.size > 0,
            qp = Ip.size > 0,
            ip = zp.encDescriptor,
            Up = ip.encoder,
            rp = ip.metadata;
          if (jp || qp) {
            if (pp[op.offset++] = 255, go.number(pp, Op, op), jp) {
              for (const gp of Bp) Up(this, pp, zp, gp, Tp.DELETE, op, !1, !1, rp);
              Bp.clear()
            }
            const Zp = ap.maxPerTick,
              qp = [];
            let ip = 0;
            const dp = [];
            for (const Op of Ip) {
              if (ip >= Zp) break;
              const Dp = gp[bp](Op);
              void 0 !== Dp ? (Up(this, pp, zp, Op, Tp.ADD, op, !1, !1, rp), lp.add(Op), qp.push(Dp), dp.push(Op), ip++) : dp.push(Op)
            }
            for (const pp of dp) Ip.delete(pp);
            for (const gp of qp) {
              const Zp = gp[Cp];
              if (void 0 === Zp) continue;
              const zp = gp[Dp];
              if (void 0 === zp) continue;
              pp[op.offset++] = 255, go.number(pp, zp, op);
              const Op = Zp.encDescriptor,
                ap = Op.encoder,
                Bp = Op.metadata;
              Zp.forEachLive((gp => {
                fo.hasUnreliableAtIndex(Bp, gp) || ap(this, pp, Zp, gp, Tp.ADD, op, !1, !1, Bp)
              }))
            }
          }
          for (const Zp of lp) {
            const Tp = gp[bp](Zp);
            if (void 0 === Tp) continue;
            const zp = Tp[Cp];
            if (void 0 === zp || !zp.has()) continue;
            const Op = Tp[Dp];
            if (void 0 === Op) continue;
            pp[op.offset++] = 255, go.number(pp, Op, op);
            const ap = zp.encDescriptor,
              Bp = ap.encoder,
              Ip = ap.metadata;
            zp.forEach(((gp, Zp) => {
              gp < 0 || fo.hasUnreliableAtIndex(Ip, gp) || Bp(this, pp, zp, gp, Zp, op, !1, !1, Ip)
            }))
          }
        }
      }
      _emitStreamPriority(pp) {
        const op = this.root.streamTrees;
        if (0 === op.size) return;
        const gp = pp.id;
        for (const Zp of op) {
          const op = Zp,
            zp = op._stream,
            Op = zp.pendingByView.get(gp);
          if (void 0 === Op || 0 === Op.size) continue;
          const ap = zp.priorityByView?.get(gp),
            Bp = void 0 !== ap,
            Ip = zp.priority,
            lp = zp.maxPerTick,
            jp = [],
            qp = [];
          if (Bp || void 0 !== Ip) {
            const gp = [],
              Zp = [];
            let Tp = 0;
            for (const zp of Op) {
              const Op = op[bp](zp);
              if (void 0 === Op) {
                qp.push(zp);
                continue
              }
              const Dp = Bp ? ap(Op) : Ip(pp, Op);
              if (Tp < lp) {
                let pp = Tp++;
                for (; pp > 0 && Zp[pp - 1] < Dp;) Zp[pp] = Zp[pp - 1], gp[pp] = gp[pp - 1], pp--;
                Zp[pp] = Dp, gp[pp] = zp
              } else if (Dp > Zp[lp - 1]) {
                let pp = lp - 1;
                for (; pp > 0 && Zp[pp - 1] < Dp;) Zp[pp] = Zp[pp - 1], gp[pp] = gp[pp - 1], pp--;
                Zp[pp] = Dp, gp[pp] = zp
              }
            }
            for (let pp = 0; pp < Tp; pp++) jp.push(gp[pp])
          } else
            for (const pp of Op) {
              if (jp.length >= lp) break;
              jp.push(pp)
            }
          for (const pp of qp) Op.delete(pp);
          const ip = jp.length;
          let Up = zp.sentByView.get(gp);
          void 0 === Up && (Up = new Set, zp.sentByView.set(gp, Up));
          for (let gp = 0; gp < ip; gp++) {
            const Zp = jp[gp],
              zp = op[bp](Zp);
            if (void 0 === zp) {
              Op.delete(Zp);
              continue
            }
            pp._addImmediate(zp);
            const ap = zp[Cp];
            if (void 0 !== ap) {
              const op = zp[Dp];
              let gp = pp.changes.get(op);
              void 0 === gp && (gp = new Map, pp.changes.set(op, gp));
              const Zp = ap.metadata;
              ap.forEachLive((pp => {
                fo.hasUnreliableAtIndex(Zp, pp) || gp.set(pp, Tp.ADD)
              }))
            }
            Op.delete(Zp), Up.add(Zp)
          }
        }
      }
      discardChanges() {
        const pp = this.root.changes;
        let op = pp.next;
        const gp = this.root;
        for (; op;) {
          const pp = op.next;
          op.changeTree.endEncode(), gp.releaseNode(op), op = pp
        }
        pp.next = void 0, pp.tail = void 0
      }
      discardUnreliableChanges() {
        const pp = this.root.unreliableChanges;
        let op = pp.next;
        const gp = this.root;
        for (; op;) {
          const pp = op.next;
          op.changeTree.endEncodeUnreliable(), gp.releaseNode(op), op = pp
        }
        pp.next = void 0, pp.tail = void 0
      }
      tryEncodeTypeId(pp, op, gp, Zp) {
        const Tp = this.context.getTypeId(op),
          zp = this.context.getTypeId(gp);
        void 0 !== zp ? Tp !== zp && (pp[Zp.offset++] = 213, go.number(pp, zp, Zp)) : console.warn(`@colyseus/schema WARNING: Class "${gp.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const pp = this.root;
        if (0 === pp.streamTrees.size) return !1;
        const op = 0 === pp.activeViews.size;
        for (const gp of pp.streamTrees)
          if (op ? Xo(gp) : no(gp, pp)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class hZ extends Error {
      constructor(pp) {
        super(pp), this.name = "DecodingWarning"
      }
    }
    const tZ = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class eZ {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(pp, op) {
        let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(pp, op), void 0 === op[Dp] ? (tZ.value = pp, Object.defineProperty(op, Dp, tZ)) : op[Dp] !== pp && (op[Dp] = pp), gp && (this.refCount[pp] = (this.refCount[pp] || 0) + 1), this.deletedRefs.has(pp) && this.deletedRefs.delete(pp)
      }
      removeRef(pp) {
        const op = this.refCount[pp];
        if (void 0 !== op)
          if (0 !== op)(this.refCount[pp] = op - 1) <= 0 && this.deletedRefs.add(pp);
          else try {
            const op = this.refs.get(pp);
            throw new hZ(`trying to remove refId '${pp}' with 0 refCount (${op.constructor.name}: ${JSON.stringify(op)})`)
          } catch (aT) {
            console.warn(aT)
          } else try {
            throw new hZ("trying to remove refId that doesn't exist: " + pp)
          } catch (aT) {
            console.warn(aT)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((pp => {
          if (this.refCount[pp] > 0) return;
          const op = this.refs.get(pp),
            gp = op.constructor[Symbol.metadata];
          if (null != gp)
            for (const Zp in gp) {
              const pp = op[gp[Zp].name];
              if ("object" === typeof pp && pp) {
                const op = pp[Dp];
                void 0 === op || this.deletedRefs.has(op) || this.removeRef(op)
              }
            } else "function" === typeof op[ip] && Array.from(op.values()).forEach((pp => {
              const op = pp[Dp];
              void 0 === op || this.deletedRefs.has(op) || this.removeRef(op)
            }));
          this.refs.delete(pp), delete this.refCount[pp], delete this.callbacks[pp]
        })), this.deletedRefs.clear()
      }
      addCallback(pp, op, gp) {
        if (void 0 === pp) {
          const pp = "number" === typeof op ? Tp[op] : op;
          throw new Error(`Can't addCallback on '${pp}' (refId is undefined)`)
        }
        return this.callbacks[pp] || (this.callbacks[pp] = {}), this.callbacks[pp][op] || (this.callbacks[pp][op] = []), this.callbacks[pp][op].push(gp), () => this.removeCallback(pp, op, gp)
      }
      removeCallback(pp, op, gp) {
        const Zp = this.callbacks?.[pp]?.[op]?.indexOf(gp);
        void 0 !== Zp && -1 !== Zp && mZ(this.callbacks[pp][op], Zp)
      }
    }
    class fZ {
      context;
      state;
      root;
      currentRefId = 0;
      DW;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(pp, op) {
        this.setState(pp), this.context = op || new Yo(pp.constructor)
      }
      setState(pp) {
        this.state = pp, this.root = new eZ, this.root.addRef(0, pp)
      }
      decode(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Tp = void 0 !== this.DW ? [] : null,
          zp = this.root,
          Op = pp.byteLength;
        let Dp = gp.constructor[Ip];
        for (this.currentRefId = 0; op.offset < Op;) {
          if (pp[op.offset] == Zp) {
            op.offset++, gp[Vp]?.();
            const Zp = So.number(pp, op),
              Tp = zp.refs.get(Zp);
            Tp ? (gp = Tp, Dp = gp.constructor[Ip], this.currentRefId = Zp) : (console.error(`"refId" not found: ${Zp}`, {
              previousRef: gp,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(pp, op, Op));
            continue
          } - 1 !== Dp(this, pp, op, gp, Tp) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(pp, op, Op))
        }
        return gp[Vp]?.(), null !== this.resyncVisited && function(pp, op) {
          pp.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Yg(pp, pp.state, new Set, op)
        }(this, Tp), null !== Tp && this.DW?.(Tp), zp.garbageCollectDeletedRefs(), Tp
      }
      decodeResync(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(pp, op)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(pp, op, gp) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Tp = {
          offset: op.offset
        };
        for (; op.offset < gp && (pp[op.offset] !== Zp || (Tp.offset = op.offset + 1, !this.root.refs.has(So.number(pp, Tp))));) op.offset++
      }
      getInstanceType(pp, op, gp) {
        let Zp;
        if (213 === pp[op.offset]) {
          op.offset++;
          const gp = So.number(pp, op);
          Zp = this.context.get(gp)
        }
        return Zp || gp
      }
      createInstanceOfType(pp) {
        return pp.initializeForDecoder()
      }
      removeChildRefs(pp, op) {
        const gp = "string" !== typeof pp[ip],
          Zp = pp[Dp];
        pp.forEach(((zp, Op) => {
          op?.push({
            ref: pp,
            refId: Zp,
            op: Tp.DELETE,
            field: Op,
            value: void 0,
            previousValue: zp
          }), gp && this.root.removeRef(zp[Dp])
        }))
      }
    }
    const KZ = LZ({
        min: iZ.float64(),
        max: iZ.float64(),
        bits: iZ.uint8(),
        mode: iZ.uint8()
      }, "QuantizedDescriptor"),
      NZ = LZ({
        name: iZ.string(),
        type: iZ.string(),
        referencedType: iZ.number(),
        childPrimitive: iZ.string(),
        quantized: iZ.ref(KZ).optional()
      }, "ReflectionField"),
      pT = LZ({
        id: iZ.number(),
        extendsId: iZ.number(),
        fields: iZ.array(NZ)
      }, "ReflectionType"),
      oT = LZ({
        types: iZ.array(pT),
        rootType: iZ.number()
      }, "Reflection");

    function gT(pp) {
      const op = pp.root,
        gp = op.callbacks,
        Zp = new WeakMap;
      let zp;

      function Op(pp, gp) {
        let Bp = gp.instance?.constructor[Symbol.metadata] || pp,
          Ip = gp.instance && "function" === typeof gp.instance.forEach || pp && !MZ.is(pp);
        if (Bp && !Ip) {
          const pp = function(pp, Tp, Op, ap) {
            return ap && void 0 !== gp.instance[Tp] && !Zp.has(zp) && Op(gp.instance[Tp], void 0), op.addCallback(pp[Dp], Tp, Op)
          };
          return new Proxy({
            listen: function(op, Tp) {
              let Op = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (gp.instance) return pp(gp.instance, op, Tp, Op);
              {
                let Dp = () => {};
                return gp.onInstanceAvailable(((gp, ap) => {
                  Dp = pp(gp, op, Tp, Op && ap && !Zp.has(zp))
                })), () => Dp()
              }
            },
            onChange: function(pp) {
              return op.addCallback(gp.instance[Dp], Tp.REPLACE, pp)
            },
            bindTo: function(pp, Zp) {
              return Zp || (Zp = Object.keys(Bp).map((pp => Bp[pp].name))), op.addCallback(gp.instance[Dp], Tp.REPLACE, (() => {
                Zp.forEach((op => pp[op] = gp.instance[op]))
              }))
            }
          }, {
            get(pp, op) {
              const Zp = Bp[Bp[op]];
              if (Zp) {
                const pp = gp.instance?.[op],
                  Tp = Zp => {
                    const Tp = ap(gp.instance).listen(op, ((pp, op) => {
                      Zp(pp, !1), Tp?.()
                    }), !1);
                    void 0 !== pp?.[Dp] && Zp(pp, !0)
                  };
                return Op(Zp.type, {
                  instance: void 0 !== pp?.[Dp] && pp,
                  parentInstance: gp.instance,
                  onInstanceAvailable: Tp
                })
              }
              return pp[op]
            },
            has: (pp, op) => void 0 !== Bp[op],
            set(pp, op, gp) {
              throw new Error("not allowed")
            },
            deleteProperty(pp, op) {
              throw new Error("not allowed")
            }
          })
        } {
          const pp = function(pp, gp, Op) {
              return Op && pp.forEach(((pp, op) => gp(pp, op))), op.addCallback(pp[Dp], Tp.ADD, ((pp, op) => {
                Zp.set(gp, !0), zp = gp, gp(pp, op), Zp.delete(gp), zp = void 0
              }))
            },
            Op = function(pp, gp) {
              return op.addCallback(pp[Dp], Tp.DELETE, gp)
            },
            ap = function(pp, gp) {
              return op.addCallback(pp[Dp], Tp.REPLACE, gp)
            };
          return new Proxy({
            Qy: function(op) {
              let Tp = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (gp.instance) return pp(gp.instance, op, Tp && !Zp.has(zp));
              if (gp.onInstanceAvailable) {
                let Op = () => {};
                return gp.onInstanceAvailable(((gp, Dp) => {
                  Op = pp(gp, op, Tp && Dp && !Zp.has(zp))
                })), () => Op()
              }
            },
            BX: function(pp) {
              if (gp.instance) return Op(gp.instance, pp);
              if (gp.onInstanceAvailable) {
                let op = () => {};
                return gp.onInstanceAvailable((gp => {
                  op = Op(gp, pp)
                })), () => op()
              }
            },
            onChange: function(pp) {
              if (gp.instance) return ap(gp.instance, pp);
              if (gp.onInstanceAvailable) {
                let op = () => {};
                return gp.onInstanceAvailable((gp => {
                  op = ap(gp, pp)
                })), () => op()
              }
            }
          }, {
            get(pp, op) {
              if (!pp[op]) throw new Error(`Can't access '${op}' through callback proxy. access the instance directly.`);
              return pp[op]
            },
            has: (pp, op) => void 0 !== pp[op],
            set(pp, op, gp) {
              throw new Error("not allowed")
            },
            deleteProperty(pp, op) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function ap(pp) {
        return Op(void 0, {
          instance: pp
        })
      }
      return pp.DW = function(pp) {
        const op = new Set;
        for (let Zp = 0, zp = pp.length; Zp < zp; Zp++) {
          const zp = pp[Zp],
            Op = zp.refId,
            ap = zp.ref,
            Bp = gp[Op];
          if (Bp) {
            if ((zp.op & Tp.DELETE) === Tp.DELETE && MZ.isSchema(zp.previousValue)) {
              const pp = gp[zp.previousValue[Dp]]?.[Tp.DELETE];
              for (let op = pp?.length - 1; op >= 0; op--) pp[op]()
            }
            if (MZ.isSchema(ap)) {
              if (!op.has(Op)) {
                const pp = Bp?.[Tp.REPLACE];
                for (let op = pp?.length - 1; op >= 0; op--) pp[op]()
              }
              if (Bp.hasOwnProperty(zp.field)) {
                const pp = Bp[zp.field];
                for (let op = pp?.length - 1; op >= 0; op--) pp[op](zp.value, zp.previousValue)
              }
            } else {
              if ((zp.op & Tp.DELETE) === Tp.DELETE) {
                if (void 0 !== zp.previousValue) {
                  const pp = Bp[Tp.DELETE];
                  for (let op = pp?.length - 1; op >= 0; op--) pp[op](zp.previousValue, zp.dynamicIndex ?? zp.field)
                }
                if ((zp.op & Tp.ADD) === Tp.ADD) {
                  const pp = Bp[Tp.ADD];
                  for (let op = pp?.length - 1; op >= 0; op--) pp[op](zp.value, zp.dynamicIndex ?? zp.field)
                }
              } else if ((zp.op & Tp.ADD) === Tp.ADD && zp.previousValue !== zp.value) {
                const pp = Bp[Tp.ADD];
                for (let op = pp?.length - 1; op >= 0; op--) pp[op](zp.value, zp.dynamicIndex ?? zp.field)
              }
              if (zp.value !== zp.previousValue && (void 0 !== zp.value || void 0 !== zp.previousValue)) {
                const pp = Bp[Tp.REPLACE];
                for (let op = pp?.length - 1; op >= 0; op--) pp[op](zp.value, zp.dynamicIndex ?? zp.field)
              }
            }
            op.add(Op)
          }
        }
      }, ap
    }

    function ZT(pp, op) {
      pp.DW = op
    }
    oT.encode = function(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const gp = pp.context,
        Zp = new oT,
        Tp = new EZ(Zp),
        zp = gp.schemas.get(pp.state.constructor);
      zp > 0 && (Zp.rootType = zp);
      const Op = new Set,
        Dp = {},
        ap = pp => {
          if (void 0 === pp.extendsId || Op.has(pp.extendsId)) {
            Op.add(pp.id), Zp.types.push(pp);
            const op = Dp[pp.id];
            void 0 !== op && (delete Dp[pp.id], op.forEach((pp => ap(pp))))
          } else void 0 === Dp[pp.extendsId] && (Dp[pp.extendsId] = []), Dp[pp.extendsId].push(pp)
        };
      gp.schemas.forEach(((pp, op) => {
        const Zp = new pT;
        Zp.id = Number(pp);
        const Tp = Object.getPrototypeOf(op);
        Tp !== MZ && (Zp.extendsId = gp.schemas.get(Tp));
        const zp = op[Symbol.metadata];
        if (zp !== Tp[Symbol.metadata]) {
          const pp = zp[yp] ?? -1;
          for (let op = 0; op <= pp; op++) {
            const pp = zp[op];
            if (void 0 === pp) continue;
            const Tp = pp.name;
            if (!Object.prototype.hasOwnProperty.call(zp, Tp)) continue;
            const Op = new NZ;
            let Dp;
            if (Op.name = Tp, "string" === typeof pp.type) Dp = pp.type;
            else if (wo(pp.type)) {
              const op = pp.type.quantized;
              Dp = "quantized";
              const gp = new KZ;
              gp.min = op.min, gp.max = op.max, gp.bits = op.bits, gp.mode = op.wrap ? 1 : 0, Op.quantized = gp
            } else {
              let op;
              MZ.is(pp.type) ? (Dp = "ref", op = pp.type) : (Dp = Object.keys(pp.type)[0], "string" === typeof pp.type[Dp] ? Op.childPrimitive = pp.type[Dp] : op = pp.type[Dp]), Op.referencedType = op ? gp.getTypeId(op) : -1
            }
            Op.type = Dp, Zp.fields.push(Op)
          }
        }
        ap(Zp)
      }));
      for (const Bp in Dp) Dp[Bp].forEach((pp => Zp.types.push(pp)));
      return Tp.encodeAll(op).slice(0, op.offset)
    }, oT.decode = function(pp, op) {
      const gp = new oT;
      new fZ(gp).decode(pp, op);
      const Zp = new Yo;
      gp.types.forEach((pp => {
        const op = Zp.get(pp.extendsId) ?? MZ,
          gp = class extends op {};
        Yo.register(gp), Zp.add(gp, pp.id)
      }), {});
      gp.types.forEach((pp => {
        const op = Zp.get(pp.id),
          Tp = fo.initialize(op),
          zp = [];
        let Op = pp;
        do {
          zp.push(Op), Op = gp.types.find((pp => pp.id === Op.extendsId))
        } while (Op);
        let Dp = 0;
        zp.reverse().forEach((pp => {
          ((pp, op, gp) => {
            op.fields.forEach(((op, Tp) => {
              const zp = gp + Tp;
              if (void 0 !== op.quantized) {
                const gp = op.quantized;
                fo.addField(pp, zp, op.name, {
                  quantized: Go({
                    min: gp.min,
                    max: gp.max,
                    bits: gp.bits,
                    mode: 1 === gp.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== op.referencedType) {
                const gp = op.type,
                  Tp = Zp.get(op.referencedType) ?? op.childPrimitive;
                "ref" === gp ? fo.addField(pp, zp, op.name, Tp) : fo.addField(pp, zp, op.name, {
                  [gp]: Tp
                })
              } else fo.addField(pp, zp, op.name, op.type)
            }))
          })(Tp, pp, Dp), Dp += pp.fields.length
        }))
      }));
      const Tp = new(Zp.get(gp.rootType || 0));
      return new fZ(Tp, Zp)
    }, oT.makeEncodable = function(pp) {
      const op = pp[Symbol.metadata];
      if (!op) return pp;
      const gp = op[yp];
      if (void 0 === gp) return pp;
      for (let Zp = 0; Zp <= gp; Zp++) {
        const gp = op[Zp];
        gp && fo.defineField(pp, op, Zp, gp.name, gp.type)
      }
      return Object.prototype.hasOwnProperty.call(pp, Fp) && delete pp[Fp], pp
    };
    class TT {
      jl;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(pp) {
        this.jl = pp, this.jl.DW = this.DW.bind(this)
      }
      get callbacks() {
        return this.jl.root.callbacks
      }
      get state() {
        return this.jl.state
      }
      addCallback(pp, op, gp) {
        return this.jl.root.addCallback(pp, op, gp)
      }
      addCallbackOrWaitCollectionAvailable(pp, op, gp, Zp) {
        let zp = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Op = () => {};
        const ap = () => Op(),
          Bp = pp[op];
        if (Bp && void 0 !== Bp[Dp]) return zp = zp && !1 === this.isTriggering, gp === Tp.ADD && zp && Bp.forEach(((pp, op) => {
          Zp(pp, op)
        })), this.addCallback(Bp[Dp], gp, Zp);
        {
          let Tp;
          return Tp = this.addCallback(pp[Dp], op, ((pp, op) => {
            null !== pp && void 0 !== pp && (Tp(), Op = this.addCallback(pp[Dp], gp, Zp))
          })), Op = Tp, ap
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(pp, op, gp) {
        let Zp = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        Zp = Zp && !1 === this.isTriggering;
        const Tp = pp[op];
        return Zp && null !== Tp && void 0 !== Tp && gp(Tp, void 0), this.addCallback(pp[Dp], op, gp)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const pp = arguments.length <= 0 ? void 0 : arguments[0],
            op = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(pp[Dp], Tp.REPLACE, op)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Tp.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Tp.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      Qy() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Tp.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Tp.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      BX() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Tp.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Tp.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(pp, op, gp) {
        let Zp = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const zp = pp.constructor[Symbol.metadata];
        gp || (gp = Object.keys(zp).filter((pp => !isNaN(Number(pp)))).map((pp => zp[pp].name)));
        const Op = () => {
          for (const Zp of gp) {
            const gp = pp[Zp];
            void 0 !== gp && (op[Zp] = gp)
          }
        };
        return Zp && Op(), this.addCallback(pp[Dp], Tp.REPLACE, Op)
      }
      DW(pp) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let op = 0, gp = pp.length; op < gp; op++) {
          const gp = pp[op],
            Zp = gp.refId,
            zp = gp.ref,
            Op = this.callbacks[Zp];
          if (Op) {
            if ((gp.op & Tp.DELETE) === Tp.DELETE && MZ.isSchema(gp.previousValue)) {
              const pp = gp.previousValue[Dp],
                op = this.callbacks[pp]?.[Tp.DELETE];
              if (op)
                for (let gp = op.length - 1; gp >= 0; gp--) try {
                  op[gp]()
                } catch (aT) {
                  console.error(aT)
                }
            }
            if (MZ.isSchema(zp)) {
              if (!this.uniqueRefIds.has(Zp)) {
                const pp = Op[Tp.REPLACE];
                if (pp)
                  for (let op = pp.length - 1; op >= 0; op--) try {
                    pp[op]()
                  } catch (aT) {
                    console.error(aT)
                  }
              }
              const pp = Op[gp.field];
              if (pp)
                for (let op = pp.length - 1; op >= 0; op--) try {
                  pp[op](gp.value, gp.previousValue)
                } catch (aT) {
                  console.error(aT)
                }
            } else {
              const pp = gp.dynamicIndex ?? gp.field;
              if ((gp.op & Tp.DELETE) === Tp.DELETE) {
                if (void 0 !== gp.previousValue) {
                  const op = Op[Tp.DELETE];
                  if (op)
                    for (let Zp = op.length - 1; Zp >= 0; Zp--) try {
                      op[Zp](gp.previousValue, pp)
                    } catch (aT) {
                      console.error(aT)
                    }
                }
                if ((gp.op & Tp.ADD) === Tp.ADD) {
                  const op = Op[Tp.ADD];
                  if (op)
                    for (let Zp = op.length - 1; Zp >= 0; Zp--) try {
                      op[Zp](gp.value, pp)
                    } catch (aT) {
                      console.error(aT)
                    }
                }
              } else if ((gp.op & Tp.ADD) === Tp.ADD && gp.previousValue !== gp.value) {
                const op = Op[Tp.ADD];
                if (op)
                  for (let Zp = op.length - 1; Zp >= 0; Zp--) try {
                    op[Zp](gp.value, pp)
                  } catch (aT) {
                    console.error(aT)
                  }
              }
              if (gp.value !== gp.previousValue) {
                const op = Op[Tp.REPLACE];
                if (op)
                  for (let Zp = op.length - 1; Zp >= 0; Zp--) try {
                    op[Zp](pp, gp.value)
                  } catch (aT) {
                    console.error(aT)
                  }
              }
            }
            this.uniqueRefIds.add(Zp)
          }
        }
        this.isTriggering = !1
      }
    }
    const zT = {
      get(pp) {
        if (pp instanceof fZ) return new TT(pp);
        if ("jl" in pp.rU) return new TT(pp.rU.jl);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(pp) {
        if (pp instanceof fZ) return gT(pp);
        if ("jl" in pp.rU) return gT(pp.rU.jl);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (pp, op) => ZT(pp, op)
    };
    class OT {
      _free = [];
      _factory;
      _maxSize;
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = pp, this._maxSize = op.maxSize ?? 1 / 0;
        const gp = op.preallocate ?? 0;
        for (let Zp = 0; Zp < gp; Zp++) this._free.push(pp())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(pp) {
        MZ.reset(pp), this._free.length < this._maxSize && this._free.push(pp)
      }
      get size() {
        return this._free.length
      }
    }

    function DT(pp) {
      return new OT((() => new pp), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Ao("map", {
      constructor: DZ
    }), Ao("array", {
      constructor: zZ
    }), Ao("set", {
      constructor: BZ
    }), Ao("collection", {
      constructor: aZ
    })
  },
  12186: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      __addDisposableResource: () => Wp,
      __assign: () => zp,
      __asyncDelegator: () => Ap,
      __asyncGenerator: () => Fp,
      __asyncValues: () => yp,
      __await: () => Rp,
      __awaiter: () => qp,
      __classPrivateFieldGet: () => np,
      __classPrivateFieldIn: () => mp,
      __classPrivateFieldSet: () => Xp,
      __createBinding: () => ip,
      __decorate: () => Dp,
      __disposeResources: () => Gp,
      __esDecorate: () => Bp,
      __exportStar: () => Up,
      __extends: () => Tp,
      __generator: () => Cp,
      __importDefault: () => Mp,
      __importStar: () => kp,
      __makeTemplateObject: () => sp,
      __metadata: () => jp,
      __param: () => ap,
      __propKey: () => lp,
      __read: () => dp,
      __rest: () => Op,
      __rewriteRelativeImportExtension: () => wp,
      __runInitializers: () => Ip,
      __setFunctionName: () => bp,
      __spread: () => Vp,
      __spreadArray: () => Sp,
      __spreadArrays: () => vp,
      __values: () => rp,
      default: () => Pp
    });
    var Zp = function(pp, op) {
      return Zp = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(pp, op) {
        pp.__proto__ = op
      } || function(pp, op) {
        for (var gp in op) Object.prototype.hasOwnProperty.call(op, gp) && (pp[gp] = op[gp])
      }, Zp(pp, op)
    };

    function Tp(pp, op) {
      if ("function" !== typeof op && null !== op) throw new TypeError("Class extends value " + String(op) + " is not a constructor or null");

      function gp() {
        this.constructor = pp
      }
      Zp(pp, op), pp.prototype = null === op ? Object.create(op) : (gp.prototype = op.prototype, new gp)
    }
    var zp = function() {
      return zp = Object.assign || function(pp) {
        for (var op, gp = 1, Zp = arguments.length; gp < Zp; gp++)
          for (var Tp in op = arguments[gp]) Object.prototype.hasOwnProperty.call(op, Tp) && (pp[Tp] = op[Tp]);
        return pp
      }, zp.apply(this, arguments)
    };

    function Op(pp, op) {
      var gp = {};
      for (var Zp in pp) Object.prototype.hasOwnProperty.call(pp, Zp) && op.indexOf(Zp) < 0 && (gp[Zp] = pp[Zp]);
      if (null != pp && "function" === typeof Object.getOwnPropertySymbols) {
        var Tp = 0;
        for (Zp = Object.getOwnPropertySymbols(pp); Tp < Zp.length; Tp++) op.indexOf(Zp[Tp]) < 0 && Object.prototype.propertyIsEnumerable.call(pp, Zp[Tp]) && (gp[Zp[Tp]] = pp[Zp[Tp]])
      }
      return gp
    }

    function Dp(pp, op, gp, Zp) {
      var Tp, zp = arguments.length,
        Op = zp < 3 ? op : null === Zp ? Zp = Object.getOwnPropertyDescriptor(op, gp) : Zp;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Op = Reflect.decorate(pp, op, gp, Zp);
      else
        for (var Dp = pp.length - 1; Dp >= 0; Dp--)(Tp = pp[Dp]) && (Op = (zp < 3 ? Tp(Op) : zp > 3 ? Tp(op, gp, Op) : Tp(op, gp)) || Op);
      return zp > 3 && Op && Object.defineProperty(op, gp, Op), Op
    }

    function ap(pp, op) {
      return function(gp, Zp) {
        op(gp, Zp, pp)
      }
    }

    function Bp(pp, op, gp, Zp, Tp, zp) {
      function Op(pp) {
        if (void 0 !== pp && "function" !== typeof pp) throw new TypeError("Function expected");
        return pp
      }
      for (var Dp, ap = Zp.kind, Bp = "getter" === ap ? "get" : "setter" === ap ? "set" : "value", Ip = !op && pp ? Zp.static ? pp : pp.prototype : null, lp = op || (Ip ? Object.getOwnPropertyDescriptor(Ip, Zp.name) : {}), bp = !1, jp = gp.length - 1; jp >= 0; jp--) {
        var qp = {};
        for (var Cp in Zp) qp[Cp] = "access" === Cp ? {} : Zp[Cp];
        for (var Cp in Zp.access) qp.access[Cp] = Zp.access[Cp];
        qp.addInitializer = function(pp) {
          if (bp) throw new TypeError("Cannot add initializers after decoration has completed");
          zp.push(Op(pp || null))
        };
        var ip = (0, gp[jp])("accessor" === ap ? {
          get: lp.get,
          set: lp.set
        } : lp[Bp], qp);
        if ("accessor" === ap) {
          if (void 0 === ip) continue;
          if (null === ip || "object" !== typeof ip) throw new TypeError("Object expected");
          (Dp = Op(ip.get)) && (lp.get = Dp), (Dp = Op(ip.set)) && (lp.set = Dp), (Dp = Op(ip.init)) && Tp.unshift(Dp)
        } else(Dp = Op(ip)) && ("field" === ap ? Tp.unshift(Dp) : lp[Bp] = Dp)
      }
      Ip && Object.defineProperty(Ip, Zp.name, lp), bp = !0
    }

    function Ip(pp, op, gp) {
      for (var Zp = arguments.length > 2, Tp = 0; Tp < op.length; Tp++) gp = Zp ? op[Tp].call(pp, gp) : op[Tp].call(pp);
      return Zp ? gp : void 0
    }

    function lp(pp) {
      return "symbol" === typeof pp ? pp : "".concat(pp)
    }

    function bp(pp, op, gp) {
      return "symbol" === typeof op && (op = op.description ? "[".concat(op.description, "]") : ""), Object.defineProperty(pp, "name", {
        configurable: !0,
        value: gp ? "".concat(gp, " ", op) : op
      })
    }

    function jp(pp, op) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(pp, op)
    }

    function qp(pp, op, gp, Zp) {
      return new(gp || (gp = Promise))((function(Tp, zp) {
        function Op(pp) {
          try {
            ap(Zp.next(pp))
          } catch (op) {
            zp(op)
          }
        }

        function Dp(pp) {
          try {
            ap(Zp.throw(pp))
          } catch (op) {
            zp(op)
          }
        }

        function ap(pp) {
          var op;
          pp.done ? Tp(pp.value) : (op = pp.value, op instanceof gp ? op : new gp((function(pp) {
            pp(op)
          }))).then(Op, Dp)
        }
        ap((Zp = Zp.apply(pp, op || [])).next())
      }))
    }

    function Cp(pp, op) {
      var gp, Zp, Tp, zp = {
          label: 0,
          sent: function() {
            if (1 & Tp[0]) throw Tp[1];
            return Tp[1]
          },
          trys: [],
          ops: []
        },
        Op = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Op.next = Dp(0), Op.throw = Dp(1), Op.return = Dp(2), "function" === typeof Symbol && (Op[Symbol.iterator] = function() {
        return this
      }), Op;

      function Dp(Dp) {
        return function(ap) {
          return function(Dp) {
            if (gp) throw new TypeError("Generator is already executing.");
            for (; Op && (Op = 0, Dp[0] && (zp = 0)), zp;) try {
              if (gp = 1, Zp && (Tp = 2 & Dp[0] ? Zp.return : Dp[0] ? Zp.throw || ((Tp = Zp.return) && Tp.call(Zp), 0) : Zp.next) && !(Tp = Tp.call(Zp, Dp[1])).done) return Tp;
              switch (Zp = 0, Tp && (Dp = [2 & Dp[0], Tp.value]), Dp[0]) {
                case 0:
                case 1:
                  Tp = Dp;
                  break;
                case 4:
                  return zp.label++, {
                    value: Dp[1],
                    done: !1
                  };
                case 5:
                  zp.label++, Zp = Dp[1], Dp = [0];
                  continue;
                case 7:
                  Dp = zp.ops.pop(), zp.trys.pop();
                  continue;
                default:
                  if (!(Tp = (Tp = zp.trys).length > 0 && Tp[Tp.length - 1]) && (6 === Dp[0] || 2 === Dp[0])) {
                    zp = 0;
                    continue
                  }
                  if (3 === Dp[0] && (!Tp || Dp[1] > Tp[0] && Dp[1] < Tp[3])) {
                    zp.label = Dp[1];
                    break
                  }
                  if (6 === Dp[0] && zp.label < Tp[1]) {
                    zp.label = Tp[1], Tp = Dp;
                    break
                  }
                  if (Tp && zp.label < Tp[2]) {
                    zp.label = Tp[2], zp.ops.push(Dp);
                    break
                  }
                  Tp[2] && zp.ops.pop(), zp.trys.pop();
                  continue
              }
              Dp = op.call(pp, zp)
            } catch (ap) {
              Dp = [6, ap], Zp = 0
            } finally {
              gp = Tp = 0
            }
            if (5 & Dp[0]) throw Dp[1];
            return {
              value: Dp[0] ? Dp[1] : void 0,
              done: !0
            }
          }([Dp, ap])
        }
      }
    }
    var ip = Object.create ? function(pp, op, gp, Zp) {
      void 0 === Zp && (Zp = gp);
      var Tp = Object.getOwnPropertyDescriptor(op, gp);
      Tp && !("get" in Tp ? !op.__esModule : Tp.writable || Tp.configurable) || (Tp = {
        enumerable: !0,
        get: function() {
          return op[gp]
        }
      }), Object.defineProperty(pp, Zp, Tp)
    } : function(pp, op, gp, Zp) {
      void 0 === Zp && (Zp = gp), pp[Zp] = op[gp]
    };

    function Up(pp, op) {
      for (var gp in pp) "default" === gp || Object.prototype.hasOwnProperty.call(op, gp) || ip(op, pp, gp)
    }

    function rp(pp) {
      var op = "function" === typeof Symbol && Symbol.iterator,
        gp = op && pp[op],
        Zp = 0;
      if (gp) return gp.call(pp);
      if (pp && "number" === typeof pp.length) return {
        next: function() {
          return pp && Zp >= pp.length && (pp = void 0), {
            value: pp && pp[Zp++],
            done: !pp
          }
        }
      };
      throw new TypeError(op ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function dp(pp, op) {
      var gp = "function" === typeof Symbol && pp[Symbol.iterator];
      if (!gp) return pp;
      var Zp, Tp, zp = gp.call(pp),
        Op = [];
      try {
        for (;
          (void 0 === op || op-- > 0) && !(Zp = zp.next()).done;) Op.push(Zp.value)
      } catch (Dp) {
        Tp = {
          error: Dp
        }
      } finally {
        try {
          Zp && !Zp.done && (gp = zp.return) && gp.call(zp)
        } finally {
          if (Tp) throw Tp.error
        }
      }
      return Op
    }

    function Vp() {
      for (var pp = [], op = 0; op < arguments.length; op++) pp = pp.concat(dp(arguments[op]));
      return pp
    }

    function vp() {
      for (var pp = 0, op = 0, gp = arguments.length; op < gp; op++) pp += arguments[op].length;
      var Zp = Array(pp),
        Tp = 0;
      for (op = 0; op < gp; op++)
        for (var zp = arguments[op], Op = 0, Dp = zp.length; Op < Dp; Op++, Tp++) Zp[Tp] = zp[Op];
      return Zp
    }

    function Sp(pp, op, gp) {
      if (gp || 2 === arguments.length)
        for (var Zp, Tp = 0, zp = op.length; Tp < zp; Tp++) !Zp && Tp in op || (Zp || (Zp = Array.prototype.slice.call(op, 0, Tp)), Zp[Tp] = op[Tp]);
      return pp.concat(Zp || Array.prototype.slice.call(op))
    }

    function Rp(pp) {
      return this instanceof Rp ? (this.v = pp, this) : new Rp(pp)
    }

    function Fp(pp, op, gp) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Zp, Tp = gp.apply(pp, op || []),
        zp = [];
      return Zp = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Op("next"), Op("throw"), Op("return", (function(pp) {
        return function(op) {
          return Promise.resolve(op).then(pp, Bp)
        }
      })), Zp[Symbol.asyncIterator] = function() {
        return this
      }, Zp;

      function Op(pp, op) {
        Tp[pp] && (Zp[pp] = function(op) {
          return new Promise((function(gp, Zp) {
            zp.push([pp, op, gp, Zp]) > 1 || Dp(pp, op)
          }))
        }, op && (Zp[pp] = op(Zp[pp])))
      }

      function Dp(pp, op) {
        try {
          (gp = Tp[pp](op)).value instanceof Rp ? Promise.resolve(gp.value.v).then(ap, Bp) : Ip(zp[0][2], gp)
        } catch (Zp) {
          Ip(zp[0][3], Zp)
        }
        var gp
      }

      function ap(pp) {
        Dp("next", pp)
      }

      function Bp(pp) {
        Dp("throw", pp)
      }

      function Ip(pp, op) {
        pp(op), zp.shift(), zp.length && Dp(zp[0][0], zp[0][1])
      }
    }

    function Ap(pp) {
      var op, gp;
      return op = {}, Zp("next"), Zp("throw", (function(pp) {
        throw pp
      })), Zp("return"), op[Symbol.iterator] = function() {
        return this
      }, op;

      function Zp(Zp, Tp) {
        op[Zp] = pp[Zp] ? function(op) {
          return (gp = !gp) ? {
            value: Rp(pp[Zp](op)),
            done: !1
          } : Tp ? Tp(op) : op
        } : Tp
      }
    }

    function yp(pp) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var op, gp = pp[Symbol.asyncIterator];
      return gp ? gp.call(pp) : (pp = rp(pp), op = {}, Zp("next"), Zp("throw"), Zp("return"), op[Symbol.asyncIterator] = function() {
        return this
      }, op);

      function Zp(gp) {
        op[gp] = pp[gp] && function(op) {
          return new Promise((function(Zp, Tp) {
            (function(pp, op, gp, Zp) {
              Promise.resolve(Zp).then((function(op) {
                pp({
                  value: op,
                  done: gp
                })
              }), op)
            })(Zp, Tp, (op = pp[gp](op)).done, op.value)
          }))
        }
      }
    }

    function sp(pp, op) {
      return Object.defineProperty ? Object.defineProperty(pp, "raw", {
        value: op
      }) : pp.raw = op, pp
    }
    var Jp = Object.create ? function(pp, op) {
        Object.defineProperty(pp, "default", {
          enumerable: !0,
          value: op
        })
      } : function(pp, op) {
        pp.default = op
      },
      Lp = function(pp) {
        return Lp = Object.getOwnPropertyNames || function(pp) {
          var op = [];
          for (var gp in pp) Object.prototype.hasOwnProperty.call(pp, gp) && (op[op.length] = gp);
          return op
        }, Lp(pp)
      };

    function kp(pp) {
      if (pp && pp.__esModule) return pp;
      var op = {};
      if (null != pp)
        for (var gp = Lp(pp), Zp = 0; Zp < gp.length; Zp++) "default" !== gp[Zp] && ip(op, pp, gp[Zp]);
      return Jp(op, pp), op
    }

    function Mp(pp) {
      return pp && pp.__esModule ? pp : {
        default: pp
      }
    }

    function np(pp, op, gp, Zp) {
      if ("a" === gp && !Zp) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof op ? pp !== op || !Zp : !op.has(pp)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === gp ? Zp : "a" === gp ? Zp.call(pp) : Zp ? Zp.value : op.get(pp)
    }

    function Xp(pp, op, gp, Zp, Tp) {
      if ("m" === Zp) throw new TypeError("Private method is not writable");
      if ("a" === Zp && !Tp) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof op ? pp !== op || !Tp : !op.has(pp)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Zp ? Tp.call(pp, gp) : Tp ? Tp.value = gp : op.set(pp, gp), gp
    }

    function mp(pp, op) {
      if (null === op || "object" !== typeof op && "function" !== typeof op) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof pp ? op === pp : pp.has(op)
    }

    function Wp(pp, op, gp) {
      if (null !== op && void 0 !== op) {
        if ("object" !== typeof op && "function" !== typeof op) throw new TypeError("Object expected.");
        var Zp, Tp;
        if (gp) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          Zp = op[Symbol.asyncDispose]
        }
        if (void 0 === Zp) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          Zp = op[Symbol.dispose], gp && (Tp = Zp)
        }
        if ("function" !== typeof Zp) throw new TypeError("Object not disposable.");
        Tp && (Zp = function() {
          try {
            Tp.call(this)
          } catch (pp) {
            return Promise.reject(pp)
          }
        }), pp.stack.push({
          value: op,
          dispose: Zp,
          async: gp
        })
      } else gp && pp.stack.push({
        async: !0
      });
      return op
    }
    var cp = "function" === typeof SuppressedError ? SuppressedError : function(pp, op, gp) {
      var Zp = new Error(gp);
      return Zp.name = "SuppressedError", Zp.error = pp, Zp.suppressed = op, Zp
    };

    function Gp(pp) {
      function op(op) {
        pp.error = pp.hasError ? new cp(op, pp.error, "An error was suppressed during disposal.") : op, pp.hasError = !0
      }
      var gp, Zp = 0;
      return function Tp() {
        for (; gp = pp.stack.pop();) try {
          if (!gp.async && 1 === Zp) return Zp = 0, pp.stack.push(gp), Promise.resolve().then(Tp);
          if (gp.dispose) {
            var zp = gp.dispose.call(gp.value);
            if (gp.async) return Zp |= 2, Promise.resolve(zp).then(Tp, (function(pp) {
              return op(pp), Tp()
            }))
          } else Zp |= 1
        } catch (Op) {
          op(Op)
        }
        if (1 === Zp) return pp.hasError ? Promise.reject(pp.error) : Promise.resolve();
        if (pp.hasError) throw pp.error
      }()
    }

    function wp(pp, op) {
      return "string" === typeof pp && /^\.\.?\//.test(pp) ? pp.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(pp, gp, Zp, Tp, zp) {
        return gp ? op ? ".jsx" : ".js" : !Zp || Tp && zp ? Zp + Tp + "." + zp.toLowerCase() + "js" : pp
      })) : pp
    }
    const Pp = {
      __extends: Tp,
      __assign: zp,
      __rest: Op,
      __decorate: Dp,
      __param: ap,
      __esDecorate: Bp,
      __runInitializers: Ip,
      __propKey: lp,
      __setFunctionName: bp,
      __metadata: jp,
      __awaiter: qp,
      __generator: Cp,
      __createBinding: ip,
      __exportStar: Up,
      __values: rp,
      __read: dp,
      __spread: Vp,
      __spreadArrays: vp,
      __spreadArray: Sp,
      __await: Rp,
      __asyncGenerator: Fp,
      __asyncDelegator: Ap,
      __asyncValues: yp,
      __makeTemplateObject: sp,
      __importStar: kp,
      __importDefault: Mp,
      __classPrivateFieldGet: np,
      __classPrivateFieldSet: Xp,
      __classPrivateFieldIn: mp,
      __addDisposableResource: Wp,
      __disposeResources: Gp,
      __rewriteRelativeImportExtension: wp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);