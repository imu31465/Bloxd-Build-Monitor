export const id = 223;
export const ids = [223];
export const modules = {
  11481: (bb, Lb) => {
    Lb.discordURLBuilder = function(bb) {
      var Lb;
      const Qb = (null === (Lb = null === window || void 0 === window ? void 0 : window.location) || void 0 === Lb ? void 0 : Lb.hostname) || "localhost",
        Yb = bb.hostname.split("."),
        Vb = !bb.hostname.includes("trycloudflare.com") && !bb.hostname.includes("discordsays.com") && Yb.length > 2 ? `/${Yb[0]}` : "";
      return bb.pathname.startsWith("/.proxy") ? `${bb.protocol}//${Qb}${Vb}${bb.pathname}${bb.search}` : `${bb.protocol}//${Qb}/.proxy/colyseus${Vb}${bb.pathname}${bb.search}`
    }
  },
  11465: (bb, Lb, Qb) => {
    var Yb, Vb, Hb, Sb, rb = Qb(11374),
      fb = Qb(11474),
      mb = Qb(11425);
    Yb = new WeakMap, Vb = new WeakMap, Hb = new WeakMap, Sb = new WeakMap, Lb.Auth = class {
      constructor(bb) {
        this.http = bb, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, Yb.set(this, !1), Vb.set(this, void 0), Hb.set(this, void 0), Sb.set(this, mb.createNanoEvents()), fb.getItem(this.settings.key, (bb => this.token = bb))
      }
      set token(bb) {
        this.http.authToken = bb
      }
      get token() {
        return this.http.authToken
      }
      onChange(bb) {
        const Lb = rb.__classPrivateFieldGet(this, Sb, "f").on("change", bb);
        return rb.__classPrivateFieldGet(this, Yb, "f") || rb.__classPrivateFieldSet(this, Vb, new Promise(((bb, Lb) => {
          this.getUserData().then((bb => {
            this.emitChange(Object.assign(Object.assign({}, bb), {
              token: this.token
            }))
          })).catch((bb => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            bb()
          }))
        })), "f"), rb.__classPrivateFieldSet(this, Yb, !0, "f"), Lb
      }
      getUserData() {
        return rb.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(bb, Lb, Qb) {
        return rb.__awaiter(this, void 0, void 0, (function*() {
          const Yb = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: bb,
              password: Lb,
              options: Qb
            }
          })).data;
          return this.emitChange(Yb), Yb
        }))
      }
      signInWithEmailAndPassword(bb, Lb) {
        return rb.__awaiter(this, void 0, void 0, (function*() {
          const Qb = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: bb,
              password: Lb
            }
          })).data;
          return this.emitChange(Qb), Qb
        }))
      }
      signInAnonymously(bb) {
        return rb.__awaiter(this, void 0, void 0, (function*() {
          const Lb = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: bb
            }
          })).data;
          return this.emitChange(Lb), Lb
        }))
      }
      sendPasswordResetEmail(bb) {
        return rb.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: bb
            }
          })).data
        }))
      }
      signInWithProvider(bb) {
        return rb.__awaiter(this, arguments, void 0, (function*(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Qb, Yb) => {
            const Vb = Lb.width || 480,
              Sb = Lb.height || 768,
              fb = this.token ? `?token=${this.token}` : "",
              mb = `Login with ${bb[0].toUpperCase()+bb.substring(1)}`,
              Ab = this.http.client.getHttpEndpoint(`${Lb.prefix||`${this.settings.path}/provider`}/${bb}${fb}`),
              Fb = screen.width / 2 - Vb / 2,
              wb = screen.height / 2 - Sb / 2;
            rb.__classPrivateFieldSet(this, Hb, window.open(Ab, mb, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Vb + ", height=" + Sb + ", top=" + wb + ", left=" + Fb), "f");
            const Xb = bb => {
                void 0 === bb.data.user && void 0 === bb.data.token || (clearInterval(Gb), rb.__classPrivateFieldGet(this, Hb, "f").close(), rb.__classPrivateFieldSet(this, Hb, void 0, "f"), window.removeEventListener("message", Xb), void 0 !== bb.data.error ? Yb(bb.data.error) : (Qb(bb.data), this.emitChange(bb.data)))
              },
              Gb = setInterval((() => {
                rb.__classPrivateFieldGet(this, Hb, "f") && !rb.__classPrivateFieldGet(this, Hb, "f").closed || (rb.__classPrivateFieldSet(this, Hb, void 0, "f"), Yb("Hb"), window.removeEventListener("message", Xb))
              }), 200);
            window.addEventListener("message", Xb)
          }))
        }))
      }
      signOut() {
        return rb.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(bb) {
        void 0 !== bb.token && (this.token = bb.token, null === bb.token ? fb.removeItem(this.settings.key) : fb.setItem(this.settings.key, bb.token)), rb.__classPrivateFieldGet(this, Sb, "f").emit("change", bb)
      }
    }
  },
  11372: (bb, Lb, Qb) => {
    var Yb, Vb = Qb(11374),
      Hb = Qb(11376),
      Sb = Qb(11383),
      rb = Qb(11455),
      fb = Qb(11465),
      mb = Qb(11481);
    class Ab extends Error {
      constructor(bb, Lb) {
        super(bb), this.code = Lb, this.name = "MatchMakeError", Object.setPrototypeOf(this, Ab.prototype)
      }
    }
    const Fb = "undefined" !== typeof window && "undefined" !== typeof(null === (Yb = null === window || void 0 === window ? void 0 : window.location) || void 0 === Yb ? void 0 : Yb.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class wb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fb,
          Lb = arguments.length > 1 ? arguments[1] : void 0;
        var Qb, Yb;
        if ("string" === typeof bb) {
          const Lb = bb.startsWith("/") ? new URL(bb, Fb) : new URL(bb),
            Qb = "https:" === Lb.protocol || "wss:" === Lb.protocol,
            Yb = Number(Lb.port || (Qb ? 443 : 80));
          this.settings = {
            hostname: Lb.hostname,
            pathname: Lb.pathname,
            port: Yb,
            secure: Qb,
            searchParams: Lb.searchParams.toString() || void 0
          }
        } else void 0 === bb.port && (bb.port = bb.secure ? 443 : 80), void 0 === bb.pathname && (bb.pathname = ""), this.settings = bb;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new rb.HTTP(this, (null === Lb || void 0 === Lb ? void 0 : Lb.headers) || {}), this.auth = new fb.Auth(this.http), this.urlBuilder = null === Lb || void 0 === Lb ? void 0 : Lb.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (Yb = null === (Qb = null === window || void 0 === window ? void 0 : window.location) || void 0 === Qb ? void 0 : Qb.hostname) || void 0 === Yb ? void 0 : Yb.includes("discordsays.com")) && (this.urlBuilder = mb.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(bb) {
        return Vb.__awaiter(this, arguments, void 0, (function*(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", bb, Lb, Qb)
        }))
      }
      create(bb) {
        return Vb.__awaiter(this, arguments, void 0, (function*(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", bb, Lb, Qb)
        }))
      }
      join(bb) {
        return Vb.__awaiter(this, arguments, void 0, (function*(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", bb, Lb, Qb)
        }))
      }
      joinById(bb) {
        return Vb.__awaiter(this, arguments, void 0, (function*(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", bb, Lb, Qb)
        }))
      }
      reconnect(bb, Lb) {
        return Vb.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof bb && "string" === typeof Lb) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Qb, Yb] = bb.split(":");
          if (!Qb || !Yb) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Qb, {
            reconnectionToken: Yb
          }, Lb)
        }))
      }
      consumeSeatReservation(bb, Lb, Qb) {
        return Vb.__awaiter(this, void 0, void 0, (function*() {
          const Yb = this.createRoom(bb.room.name, Lb);
          Yb.roomId = bb.room.roomId, Yb.sessionId = bb.sessionId;
          const Sb = {
            sessionId: Yb.sessionId
          };
          bb.reconnectionToken && (Sb.reconnectionToken = bb.reconnectionToken);
          const rb = Qb || Yb;
          return Yb.connect(this.buildEndpoint(bb.room, Sb, bb.protocol), bb.devMode && (() => Vb.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${Yb.roomId}'...`);
            let Qb = 0;
            const Hb = () => Vb.__awaiter(this, void 0, void 0, (function*() {
              Qb++;
              try {
                yield this.consumeSeatReservation(bb, Lb, rb), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${Yb.roomId}'`)
              } catch (Vb) {
                Qb < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Qb} out of 8)`), setTimeout(Hb, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Hb, 2e3)
          }))), rb, bb, this.http.headers), new Promise(((bb, Lb) => {
            const Qb = (bb, Qb) => Lb(new Hb.ServerError(bb, Qb));
            rb.onError.once(Qb), rb.onJoin.once((() => {
              rb.onError.remove(Qb), setTimeout((() => {
                try {
                  const bb = [87, 70, 223, 61, 169, 56, 52, 99, 227, 120, 239, 198, 10, 1, 36, 115, 163, 215, 216, 8];
                  bb && rb.YM(128, new Uint8Array(bb))
                } catch {}
              }), 3e3), bb(rb)
            }))
          }))
        }))
      }
      createMatchMakeRequest(bb, Lb) {
        return Vb.__awaiter(this, arguments, void 0, (function*(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Yb = arguments.length > 3 ? arguments[3] : void 0,
            Vb = arguments.length > 4 ? arguments[4] : void 0;
          const Hb = (yield this.http.post(`matchmake/${bb}/${Lb}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Qb)
          })).data;
          if (Hb.error) throw new Ab(Hb.error, Hb.code);
          return "reconnect" === bb && (Hb.reconnectionToken = Qb.reconnectionToken), yield this.consumeSeatReservation(Hb, Yb, Vb)
        }))
      }
      createRoom(bb, Lb) {
        return new Sb.Fw(bb, Lb)
      }
      buildEndpoint(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          Yb = this.settings.searchParams || "";
        this.http.authToken && (Lb._authToken = this.http.authToken);
        for (const Sb in Lb) Lb.hasOwnProperty(Sb) && (Yb += (Yb ? "&" : "") + `${Sb}=${Lb[Sb]}`);
        "h3" === Qb && (Qb = "http");
        let Vb = this.settings.secure ? `${Qb}s://` : `${Qb}://`;
        bb.publicAddress ? Vb += `${bb.publicAddress}` : Vb += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Hb = `${Vb}/${bb.processId}/${bb.roomId}?${Yb}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Hb)) : Hb
      }
      getHttpEndpoint() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Lb = bb.startsWith("/") ? bb : `/${bb}`;
        let Qb = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Lb}`;
        return this.settings.searchParams && (Qb += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Qb)) : Qb
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    wb.VERSION = "0.16.22", Lb.Client = wb, Lb.MatchMakeError = Ab
  },
  11387: (bb, Lb, Qb) => {
    var Yb = Qb(11394),
      Vb = Qb(11403);
    Lb.Connection = class {
      constructor(bb) {
        if (this.events = {}, "h3" === bb) this.transport = new Yb.H3TransportTransport(this.events);
        else this.transport = new Vb.WebSocketTransport(this.events)
      }
      connect(bb, Lb) {
        this.transport.connect.call(this.transport, bb, Lb)
      }
      send(bb) {
        this.transport.send(bb)
      }
      sendUnreliable(bb) {
        this.transport.sendUnreliable(bb)
      }
      close(bb, Lb) {
        this.transport.close(bb, Lb)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11455: (bb, Lb, Qb) => {
    var Yb = Qb(11376);

    function Vb(bb) {
      var Lb = Object.create(null);
      return bb && Object.keys(bb).forEach((function(Qb) {
        if ("default" !== Qb) {
          var Yb = Object.getOwnPropertyDescriptor(bb, Qb);
          Object.defineProperty(Lb, Qb, Yb.get ? Yb : {
            enumerable: !0,
            get: function() {
              return bb[Qb]
            }
          })
        }
      })), Lb.default = bb, Object.freeze(Lb)
    }
    var Hb = Vb(Qb(11459));
    Lb.HTTP = class {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = bb, this.headers = Lb
      }
      get(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", bb, Lb)
      }
      post(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", bb, Lb)
      }
      del(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", bb, Lb)
      }
      put(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", bb, Lb)
      }
      request(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Hb[bb](this.client.getHttpEndpoint(Lb), this.getOptions(Qb)).catch((bb => {
          var Lb;
          if (bb.aborted) throw new Yb.AbortError("Request aborted");
          const Qb = bb.statusCode,
            Vb = (null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.error) || bb.statusMessage || bb.message;
          if (!Qb && !Vb) throw bb;
          throw new Yb.ServerError(Qb, Vb)
        }))
      }
      getOptions(bb) {
        return bb.headers = Object.assign({}, this.headers, bb.headers), this.authToken && (bb.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (bb.withCredentials = !0), bb
      }
    }
  },
  11414: (bb, Lb) => {
    var Qb, Yb;
    Lb.Protocol = void 0, (Qb = Lb.Protocol || (Lb.Protocol = {}))[Qb.HANDSHAKE = 9] = "HANDSHAKE", Qb[Qb.JOIN_ROOM = 10] = "JOIN_ROOM", Qb[Qb.ERROR = 11] = "ERROR", Qb[Qb.LEAVE_ROOM = 12] = "LEAVE_ROOM", Qb[Qb.ROOM_DATA = 13] = "ROOM_DATA", Qb[Qb.ROOM_STATE = 14] = "ROOM_STATE", Qb[Qb.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Qb[Qb.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Qb[Qb.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Lb.ErrorCode = void 0, (Yb = Lb.ErrorCode || (Lb.ErrorCode = {}))[Yb.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", Yb[Yb.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", Yb[Yb.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", Yb[Yb.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", Yb[Yb.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", Yb[Yb.AUTH_FAILED = 4215] = "AUTH_FAILED", Yb[Yb.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11383: (bb, Lb, Qb) => {
    var Yb = Qb(11387),
      Vb = Qb(11414),
      Hb = Qb(11420),
      Sb = Qb(11425),
      rb = Qb(11431),
      fb = Qb(11399),
      mb = Qb(11440),
      Ab = Qb(11376),
      Fb = Qb(11446);
    class wb {
      constructor(bb, Lb) {
        this.onStateChange = rb.createSignal(), this.onError = rb.createSignal(), this.qJ = rb.createSignal(), this.onJoin = rb.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Sb.createNanoEvents(), this.roomId = null, this.name = bb, this.packr = new Fb.Packr, this.packr.encode(void 0), Lb && (this.vx = new(Hb.getSerializer("schema")), this.rootSchema = Lb, this.vx.state = new Lb), this.onError(((bb, Lb) => {
          var Qb;
          return null === (Qb = console.warn) || void 0 === Qb ? void 0 : Qb.call(console, `colyseus.js - onError => (${bb}) ${Lb}`)
        })), this.qJ((() => this.yk()))
      }
      connect(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Vb = arguments.length > 3 ? arguments[3] : void 0,
          Hb = arguments.length > 4 ? arguments[4] : void 0;
        const Sb = new Yb.Connection(Vb.protocol);
        if (Qb.connection = Sb, Sb.events.onmessage = wb.prototype.onMessageCallback.bind(Qb), Sb.events.onclose = function(bb) {
            var Yb;
            if (!Qb.hasJoined) return null === (Yb = console.warn) || void 0 === Yb || Yb.call(console, `Room connection was closed unexpectedly (${bb.code}): ${bb.reason}`), void Qb.onError.invoke(bb.code, bb.reason);
            bb.code === Ab.CloseCode.DEVMODE_RESTART && Lb ? Lb() : (Qb.qJ.invoke(bb.code, bb.reason), Qb.destroy())
          }, Sb.events.onerror = function(bb) {
            var Lb;
            null === (Lb = console.warn) || void 0 === Lb || Lb.call(console, `Room, onError (${bb.code}): ${bb.reason}`), Qb.onError.invoke(bb.code, bb.reason)
          }, "h3" === Vb.protocol) {
          const Lb = new URL(bb);
          Sb.connect(Lb.origin, Vb)
        } else Sb.connect(bb, Hb)
      }
      leave() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Lb => {
          this.qJ((bb => Lb(bb))), this.connection ? bb ? (this.packr.buffer[0] = Vb.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.qJ.invoke(Ab.CloseCode.CONSENTED)
        }))
      }
      ck(bb, Lb) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(bb), Lb)
      }
      send(bb, Lb) {
        const Qb = {
          offset: 1
        };
        this.packr.buffer[0] = Vb.Protocol.ROOM_DATA, "string" === typeof bb ? fb.encode.string(this.packr.buffer, bb, Qb) : fb.encode.number(this.packr.buffer, bb, Qb), this.packr.position = 0;
        const Yb = void 0 !== Lb ? this.packr.pack(Lb, 2048 + Qb.offset) : this.packr.buffer.subarray(0, Qb.offset);
        this.connection.send(Yb)
      }
      sendUnreliable(bb, Lb) {
        const Qb = {
          offset: 1
        };
        this.packr.buffer[0] = Vb.Protocol.ROOM_DATA, "string" === typeof bb ? fb.encode.string(this.packr.buffer, bb, Qb) : fb.encode.number(this.packr.buffer, bb, Qb), this.packr.position = 0;
        const Yb = void 0 !== Lb ? this.packr.pack(Lb, 2048 + Qb.offset) : this.packr.buffer.subarray(0, Qb.offset);
        this.connection.sendUnreliable(Yb)
      }
      YM(bb, Lb) {
        const Qb = {
          offset: 1
        };
        if (this.packr.buffer[0] = Vb.Protocol.ROOM_DATA_BYTES, "string" === typeof bb ? fb.encode.string(this.packr.buffer, bb, Qb) : fb.encode.number(this.packr.buffer, bb, Qb), Lb.byteLength + Qb.offset > this.packr.buffer.byteLength) {
          const bb = new Uint8Array(Qb.offset + Lb.byteLength);
          bb.set(this.packr.buffer), this.packr.useBuffer(bb)
        }
        this.packr.buffer.set(Lb, Qb.offset), this.connection.send(this.packr.buffer.subarray(0, Qb.offset + Lb.byteLength))
      }
      get state() {
        return this.vx.getState()
      }
      yk() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.qJ.clear(), this.onMessageHandlers.events = {}, this.vx instanceof mb.gR && (this.vx.wF.root.callbacks = {})
      }
      onMessageCallback(bb) {
        const Lb = new Uint8Array(bb.data),
          Qb = {
            offset: 1
          },
          Yb = Lb[0];
        if (Yb === Vb.Protocol.JOIN_ROOM) {
          const bb = fb.decode.utf8Read(Lb, Qb, Lb[Qb.offset++]);
          if (this.serializerId = fb.decode.utf8Read(Lb, Qb, Lb[Qb.offset++]), !this.vx) {
            const bb = Hb.getSerializer(this.serializerId);
            this.vx = new bb
          }
          Lb.byteLength > Qb.offset && this.vx.handshake && this.vx.handshake(Lb, Qb), this.reconnectionToken = `${this.roomId}:${bb}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Vb.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (Yb === Vb.Protocol.ERROR) {
          const bb = fb.decode.number(Lb, Qb),
            Yb = fb.decode.string(Lb, Qb);
          this.onError.invoke(bb, Yb)
        } else if (Yb === Vb.Protocol.LEAVE_ROOM) this.leave();
        else if (Yb === Vb.Protocol.ROOM_STATE) this.vx.setState(Lb, Qb), this.onStateChange.invoke(this.vx.getState());
        else if (Yb === Vb.Protocol.ROOM_STATE_PATCH) this.vx.patch(Lb, Qb), this.onStateChange.invoke(this.vx.getState());
        else if (Yb === Vb.Protocol.ROOM_DATA) {
          const bb = fb.decode.stringCheck(Lb, Qb) ? fb.decode.string(Lb, Qb) : fb.decode.number(Lb, Qb),
            Yb = Lb.byteLength > Qb.offset ? Fb.unpack(Lb, {
              start: Qb.offset
            }) : void 0;
          this.dispatchMessage(bb, Yb)
        } else if (Yb === Vb.Protocol.ROOM_DATA_BYTES) {
          const bb = fb.decode.stringCheck(Lb, Qb) ? fb.decode.string(Lb, Qb) : fb.decode.number(Lb, Qb);
          this.dispatchMessage(bb, Lb.subarray(Qb.offset))
        }
      }
      dispatchMessage(bb, Lb) {
        var Qb;
        const Yb = this.getMessageHandlerKey(bb);
        this.onMessageHandlers.events[Yb] ? this.onMessageHandlers.emit(Yb, Lb) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", bb, Lb) : null === (Qb = console.warn) || void 0 === Qb || Qb.call(console, `colyseus.js: onMessage() not registered for type '${bb}'.`)
      }
      destroy() {
        this.vx && this.vx.teardown()
      }
      getMessageHandlerKey(bb) {
        switch (typeof bb) {
          case "string":
            return bb;
          case "number":
            return `i${bb}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    Lb.Fw = wb
  },
  11474: (bb, Lb, Qb) => {
    var Yb = Qb(11374);
    let Vb;

    function Hb() {
      if (!Vb) try {
        Vb = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (bb) {}
      return Vb || "undefined" === typeof globalThis.indexedDB || (Vb = new Sb), Vb || (Vb = {
        cache: {},
        setItem: function(bb, Lb) {
          this.cache[bb] = Lb
        },
        getItem: function(bb) {
          this.cache[bb]
        },
        removeItem: function(bb) {
          delete this.cache[bb]
        }
      }), Vb
    }
    class Sb {
      constructor() {
        this.dbPromise = new Promise((bb => {
          const Lb = indexedDB.open("_colyseus_storage", 1);
          Lb.onupgradeneeded = () => Lb.result.createObjectStore("store"), Lb.onsuccess = () => bb(Lb.result)
        }))
      }
      tx(bb, Lb) {
        return Yb.__awaiter(this, void 0, void 0, (function*() {
          const Qb = (yield this.dbPromise).transaction("store", bb).objectStore("store");
          return Lb(Qb)
        }))
      }
      setItem(bb, Lb) {
        return this.tx("readwrite", (Qb => Qb.put(Lb, bb))).then()
      }
      getItem(bb) {
        return Yb.__awaiter(this, void 0, void 0, (function*() {
          const Lb = yield this.tx("readonly", (Lb => Lb.get(bb)));
          return new Promise((bb => {
            Lb.onsuccess = () => bb(Lb.result)
          }))
        }))
      }
      removeItem(bb) {
        return this.tx("readwrite", (Lb => Lb.delete(bb))).then()
      }
    }
    Lb.getItem = function(bb, Lb) {
      const Qb = Hb().getItem(bb);
      "undefined" !== typeof Promise && Qb instanceof Promise ? Qb.then((bb => Lb(bb))) : Lb(Qb)
    }, Lb.removeItem = function(bb) {
      Hb().removeItem(bb)
    }, Lb.setItem = function(bb, Lb) {
      Hb().setItem(bb, Lb)
    }
  },
  11425: (bb, Lb) => {
    Lb.createNanoEvents = () => ({
      emit(bb) {
        let Lb = this.events[bb] || [];
        for (var Qb = arguments.length, Yb = new Array(Qb > 1 ? Qb - 1 : 0), Vb = 1; Vb < Qb; Vb++) Yb[Vb - 1] = arguments[Vb];
        for (let Hb = 0, Sb = Lb.length; Hb < Sb; Hb++) Lb[Hb](...Yb)
      },
      events: {},
      on(bb, Lb) {
        var Qb;
        return (null === (Qb = this.events[bb]) || void 0 === Qb ? void 0 : Qb.push(Lb)) || (this.events[bb] = [Lb]), () => {
          var Qb;
          this.events[bb] = null === (Qb = this.events[bb]) || void 0 === Qb ? void 0 : Qb.filter((bb => Lb !== bb))
        }
      }
    })
  },
  11431: (bb, Lb) => {
    class Qb {
      constructor() {
        this.handlers = []
      }
      register(bb) {
        return this.handlers.push(bb), this
      }
      invoke() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        this.handlers.forEach((bb => bb.apply(this, Lb)))
      }
      invokeAsync() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        return Promise.all(this.handlers.map((bb => bb.apply(this, Lb))))
      }
      remove(bb) {
        const Lb = this.handlers.indexOf(bb);
        this.handlers[Lb] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Lb.EventEmitter = Qb, Lb.createSignal = function() {
      const bb = new Qb;

      function Lb(Lb) {
        return bb.register(Lb, null === this)
      }
      return Lb.once = Lb => {
        const Qb = function() {
          for (var Yb = arguments.length, Vb = new Array(Yb), Hb = 0; Hb < Yb; Hb++) Vb[Hb] = arguments[Hb];
          Lb.apply(this, Vb), bb.remove(Qb)
        };
        bb.register(Qb)
      }, Lb.remove = Lb => bb.remove(Lb), Lb.invoke = function() {
        return bb.invoke(...arguments)
      }, Lb.invokeAsync = function() {
        return bb.invokeAsync(...arguments)
      }, Lb.clear = () => bb.clear(), Lb
    }
  },
  11376: (bb, Lb) => {
    var Qb;
    Lb.CloseCode = void 0, (Qb = Lb.CloseCode || (Lb.CloseCode = {}))[Qb.CONSENTED = 4e3] = "CONSENTED", Qb[Qb.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class Yb extends Error {
      constructor(bb, Lb) {
        super(Lb), this.name = "ServerError", this.code = bb
      }
    }
    class Vb extends Error {
      constructor(bb) {
        super(bb), this.name = "AbortError"
      }
    }
    Lb.AbortError = Vb, Lb.ServerError = Yb
  },
  11358: (bb, Lb, Qb) => {
    Qb(11363);
    var Yb = Qb(11372),
      Vb = Qb(11414),
      Hb = Qb(11383),
      Sb = Qb(11465),
      rb = Qb(11376),
      fb = Qb(11440),
      mb = Qb(11487),
      Ab = Qb(11420);
    Ab.registerSerializer("schema", fb.gR), Ab.registerSerializer("none", mb.NoneSerializer), Lb.Client = Yb.Client, Lb.MatchMakeError = Yb.MatchMakeError, Object.defineProperty(Lb, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Vb.ErrorCode
      }
    }), Object.defineProperty(Lb, "Protocol", {
      enumerable: !0,
      get: function() {
        return Vb.Protocol
      }
    }), Lb.Fw = Hb.Fw, Lb.Auth = Sb.Auth, Lb.ServerError = rb.ServerError, Lb.gR = fb.gR, Lb.getStateCallbacks = fb.getStateCallbacks, Lb.registerSerializer = Ab.registerSerializer
  },
  11363: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = bb => null !== bb && "object" === typeof bb && bb.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11487: (bb, Lb) => {
    Lb.NoneSerializer = class {
      setState(bb) {}
      getState() {
        return null
      }
      patch(bb) {}
      teardown() {}
      handshake(bb) {}
    }
  },
  11440: (bb, Lb, Qb) => {
    var Yb = Qb(11399);
    Lb.gR = class {
      setState(bb, Lb) {
        this.wF.decode(bb, Lb)
      }
      getState() {
        return this.state
      }
      patch(bb, Lb) {
        return this.wF.decode(bb, Lb)
      }
      teardown() {
        this.wF.root.clearRefs()
      }
      handshake(bb, Lb) {
        this.state ? (Yb.Reflection.decode(bb, Lb), this.wF = new Yb.Decoder(this.state)) : (this.wF = Yb.Reflection.decode(bb, Lb), this.state = this.wF.state)
      }
    }, Lb.getStateCallbacks = function(bb) {
      try {
        return Yb.getDecoderStateCallbacks(bb.vx.wF)
      } catch (Lb) {
        return
      }
    }
  },
  11420: (bb, Lb) => {
    const Qb = {};
    Lb.getSerializer = function(bb) {
      const Lb = Qb[bb];
      if (!Lb) throw new Error("missing serializer: " + bb);
      return Lb
    }, Lb.registerSerializer = function(bb, Lb) {
      Qb[bb] = Lb
    }
  },
  11394: (bb, Lb, Qb) => {
    var Yb = Qb(11374),
      Vb = Qb(11399);
    Lb.H3TransportTransport = class {
      constructor(bb) {
        this.events = bb, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qb = Lb.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Lb.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(bb, Qb), this.wt.ready.then((bb => {
          console.log("WebTransport ready!", bb), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((bb => {
            this.reader = bb.value.readable.getReader(), this.writer = bb.value.writable.getWriter(), this.sendSeatReservation(Lb.room.roomId, Lb.sessionId, Lb.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((bb => {
            console.error("failed to read incoming stream", bb), console.error("TODO: close the connection")
          }))
        })).catch((bb => {
          console.log("WebTransport not ready!", bb), this._close()
        })), this.wt.closed.then((bb => {
          console.log("WebTransport closed w/ success", bb), this.events.onclose({
            code: bb.closeCode,
            reason: bb.reason
          })
        })).catch((bb => {
          console.log("WebTransport closed w/ error", bb), this.events.onerror(bb), this.events.onclose({
            code: bb.closeCode,
            reason: bb.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(bb) {
        const Lb = Vb.encode.number(this.lengthPrefixBuffer, bb.length, {
            offset: 0
          }),
          Qb = new Uint8Array(Lb + bb.length);
        Qb.set(this.lengthPrefixBuffer.subarray(0, Lb), 0), Qb.set(bb, Lb), this.writer.write(Qb)
      }
      sendUnreliable(bb) {
        const Lb = Vb.encode.number(this.lengthPrefixBuffer, bb.length, {
            offset: 0
          }),
          Qb = new Uint8Array(Lb + bb.length);
        Qb.set(this.lengthPrefixBuffer.subarray(0, Lb), 0), Qb.set(bb, Lb), this.unreliableWriter.write(Qb)
      }
      close(bb, Lb) {
        try {
          this.wt.close({
            closeCode: bb,
            reason: Lb
          })
        } catch (Qb) {
          console.error(Qb)
        }
      }
      readIncomingData() {
        return Yb.__awaiter(this, void 0, void 0, (function*() {
          let bb;
          for (; this.isOpen;) {
            try {
              bb = yield this.reader.read();
              const Lb = bb.value,
                Qb = {
                  offset: 0
                };
              do {
                const bb = Vb.decode.number(Lb, Qb);
                this.events.onmessage({
                  data: Lb.subarray(Qb.offset, Qb.offset + bb)
                }), Qb.offset += bb
              } while (Qb.offset < Lb.length)
            } catch (Lb) {
              -1 === Lb.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Lb);
              break
            }
            if (bb.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return Yb.__awaiter(this, void 0, void 0, (function*() {
          let bb;
          for (; this.isOpen;) {
            try {
              bb = yield this.unreliableReader.read();
              const Lb = bb.value,
                Qb = {
                  offset: 0
                };
              do {
                const bb = Vb.decode.number(Lb, Qb);
                this.events.onmessage({
                  data: Lb.subarray(Qb.offset, Qb.offset + bb)
                }), Qb.offset += bb
              } while (Qb.offset < Lb.length)
            } catch (Lb) {
              -1 === Lb.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Lb);
              break
            }
            if (bb.done) break
          }
        }))
      }
      sendSeatReservation(bb, Lb, Qb) {
        const Yb = {
            offset: 0
          },
          Hb = [];
        Vb.encode.string(Hb, bb, Yb), Vb.encode.string(Hb, Lb, Yb), Qb && Vb.encode.string(Hb, Qb, Yb), this.writer.write(new Uint8Array(Hb).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11403: (bb, Lb, Qb) => {
    var Yb = Qb(11408);
    const Vb = globalThis.WebSocket || Yb;
    Lb.WebSocketTransport = class {
      constructor(bb) {
        this.events = bb
      }
      send(bb) {
        this.ws.send(bb)
      }
      sendUnreliable(bb) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(bb, Lb) {
        try {
          this.ws = new Vb(bb, {
            headers: Lb,
            protocols: this.protocols
          })
        } catch (Qb) {
          this.ws = new Vb(bb, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(bb, Lb) {
        this.ws.close(bb, Lb)
      }
      get isOpen() {
        return this.ws.readyState === Vb.OPEN
      }
    }
  },
  11408: bb => {
    bb.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11459: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      Lb.headers = bb.headers || {}, Lb.statusMessage = bb.statusText, Lb.statusCode = bb.status, Lb.data = bb.response
    }

    function Vb(bb, Lb, Qb) {
      return new Promise((function(Vb, Hb) {
        Qb = Qb || {};
        var Sb, rb, fb, mb = new XMLHttpRequest,
          Ab = Qb.body,
          Fb = Qb.headers || {};
        for (Sb in Qb.timeout && (mb.timeout = Qb.timeout), mb.ontimeout = mb.onerror = function(bb) {
            bb.timeout = "timeout" == bb.type, Hb(bb)
          }, mb.onabort = function(bb) {
            bb.aborted = !0, Hb(bb)
          }, mb.open(bb, Lb.href || Lb), mb.onload = function() {
            for (fb = mb.getAllResponseHeaders().trim().split(/[\r\n]+/), Yb(mb, mb); rb = fb.shift();) rb = rb.split(": "), mb.headers[rb.shift().toLowerCase()] = rb.join(": ");
            if ((rb = mb.headers["content-type"]) && ~rb.indexOf("application/json")) try {
              mb.data = JSON.parse(mb.data, Qb.reviver)
            } catch (bb) {
              return Yb(mb, bb), Hb(bb)
            }(mb.status >= 400 ? Hb : Vb)(mb)
          }, typeof FormData < "u" && Ab instanceof FormData || Ab && "object" == typeof Ab && (Fb["content-type"] = "application/json", Ab = JSON.stringify(Ab)), mb.withCredentials = !!Qb.withCredentials, Fb) mb.setRequestHeader(Sb, Fb[Sb]);
        mb.send(Ab), Qb.signal && Qb.signal.addEventListener("abort", (function() {
          mb.abort()
        }))
      }))
    }
    Qb.r(Lb), Qb.d(Lb, {
      del: () => fb,
      get: () => Hb,
      patch: () => rb,
      post: () => Sb,
      put: () => mb,
      send: () => Vb
    });
    var Hb = Vb.bind(Vb, "GET"),
      Sb = Vb.bind(Vb, "POST"),
      rb = Vb.bind(Vb, "PATCH"),
      fb = Vb.bind(Vb, "DELETE"),
      mb = Vb.bind(Vb, "PUT")
  },
  11446: (bb, Lb, Qb) => {
    var Yb, Vb, Hb;
    Qb.r(Lb), Qb.d(Lb, {
      ALWAYS: () => DL,
      C1: () => sb,
      DECIMAL_FIT: () => ZL,
      DECIMAL_ROUND: () => UL,
      Decoder: () => fL,
      Encoder: () => yL,
      FLOAT32_OPTIONS: () => XL,
      NEVER: () => WL,
      Packr: () => IL,
      RESERVE_START_SPACE: () => RL,
      RESET_BUFFER_MODE: () => vL,
      REUSE_BUFFER_MODE: () => nL,
      Unpackr: () => eb,
      addExtension: () => tL,
      clearSource: () => SL,
      decode: () => wL,
      decodeIter: () => dL,
      encode: () => cL,
      encodeIter: () => bQ,
      isNativeAccelerationEnabled: () => Cb,
      mapsAsObjects: () => QQ,
      pack: () => uL,
      roundFloat32: () => lL,
      unpack: () => AL,
      unpackMultiple: () => FL,
      useRecords: () => LQ
    });
    try {
      Yb = new TextDecoder
    } catch (YQ) {}
    var Sb = 0;
    const rb = [];
    var fb, mb, Ab, Fb, wb, Xb = rb,
      Gb = 0,
      Tb = {},
      kb = 0,
      ib = 0,
      ab = [],
      lb = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class Nb {}
    const sb = new Nb;
    sb.name = "MessagePack 0xC1";
    var xb, zb, Pb, gb = !1,
      Jb = 2;
    try {
      new Function("")
    } catch (YQ) {
      Jb = 1 / 0
    }
    class eb {
      constructor(bb) {
        bb && (!1 === bb.useRecords && void 0 === bb.mapsAsObjects && (bb.mapsAsObjects = !0), bb.sequential && !1 !== bb.trusted && (bb.trusted = !0, bb.structures || 0 == bb.useRecords || (bb.structures = [], bb.maxSharedStructures || (bb.maxSharedStructures = 0))), bb.structures ? bb.structures.sharedLength = bb.structures.length : bb.getStructures && ((bb.structures = []).uninitialized = !0, bb.structures.sharedLength = 0), bb.int64AsNumber && (bb.int64AsType = "number")), Object.assign(this, bb)
      }
      unpack(bb, Lb) {
        if (Vb) return HL((() => (SL(), this ? this.unpack(bb, Lb) : eb.prototype.unpack.call(lb, bb, Lb))));
        bb.buffer || bb.constructor !== ArrayBuffer || (bb = "undefined" !== typeof Buffer ? Buffer.from(bb) : new Uint8Array(bb)), "object" === typeof Lb ? (Hb = Lb.end || bb.length, Sb = Lb.start || 0) : (Sb = 0, Hb = Lb > -1 ? Lb : bb.length), Gb = 0, ib = 0, mb = null, Xb = rb, Ab = null, Vb = bb;
        try {
          wb = bb.dataView || (bb.dataView = new DataView(bb.buffer, bb.byteOffset, bb.byteLength))
        } catch (YQ) {
          if (Vb = null, bb instanceof Uint8Array) throw YQ;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (bb && "object" == typeof bb ? bb.constructor.name : typeof bb))
        }
        if (this instanceof eb) {
          if (Tb = this, this.structures) return fb = this.structures, Kb(Lb);
          (!fb || fb.length > 0) && (fb = [])
        } else Tb = lb, (!fb || fb.length > 0) && (fb = []);
        return Kb(Lb)
      }
      unpackMultiple(bb, Lb) {
        let Qb, Yb = 0;
        try {
          gb = !0;
          let Vb = bb.length,
            Hb = this ? this.unpack(bb, Vb) : mL.unpack(bb, Vb);
          if (!Lb) {
            for (Qb = [Hb]; Sb < Vb;) Yb = Sb, Qb.push(Kb());
            return Qb
          }
          if (!1 === Lb(Hb, Yb, Sb)) return;
          for (; Sb < Vb;)
            if (Yb = Sb, !1 === Lb(Kb(), Yb, Sb)) return
        } catch (YQ) {
          throw YQ.lastPosition = Yb, YQ.values = Qb, YQ
        } finally {
          gb = !1, SL()
        }
      }
      _mergeStructures(bb, Lb) {
        zb && (bb = zb.call(this, bb)), bb = bb || [], Object.isFrozen(bb) && (bb = bb.map((bb => bb.slice(0))));
        for (let Qb = 0, Yb = bb.length; Qb < Yb; Qb++) {
          let Lb = bb[Qb];
          Lb && (Lb.isShared = !0, Qb >= 32 && (Lb.highByte = Qb - 32 >> 5))
        }
        bb.sharedLength = bb.length;
        for (let Qb in Lb || [])
          if (Qb >= 0) {
            let Yb = bb[Qb],
              Vb = Lb[Qb];
            Vb && (Yb && ((bb.restoreStructures || (bb.restoreStructures = []))[Qb] = Yb), bb[Qb] = Vb)
          } return this.structures = bb
      }
      decode(bb, Lb) {
        return this.unpack(bb, Lb)
      }
    }

    function Kb(bb) {
      try {
        if (!Tb.trusted && !gb) {
          let bb = fb.sharedLength || 0;
          bb < fb.length && (fb.length = bb)
        }
        let Lb;
        if (Tb.randomAccessStructure && Vb[Sb] < 64 && Vb[Sb] >= 32 && xb ? (Lb = xb(Vb, Sb, Hb, Tb), Vb = null, bb && bb.lazy || !Lb || (Lb = Lb.toJSON()), Sb = Hb) : Lb = Mb(), Ab && (Sb = Ab.postBundlePosition, Ab = null), gb && (fb.restoreStructures = null), Sb == Hb) fb && fb.restoreStructures && pb(), fb = null, Vb = null, Fb && (Fb = null);
        else {
          if (Sb > Hb) throw new Error("Unexpected end of MessagePack data");
          if (!gb) {
            let bb;
            try {
              bb = JSON.stringify(Lb, ((bb, Lb) => "bigint" === typeof Lb ? `${Lb}n` : Lb)).slice(0, 100)
            } catch (YQ) {
              bb = "(JSON view not available " + YQ + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + bb)
          }
        }
        return Lb
      } catch (YQ) {
        throw fb && fb.restoreStructures && pb(), SL(), (YQ instanceof RangeError || YQ.message.startsWith("Unexpected end of buffer") || Sb > Hb) && (YQ.incomplete = !0), YQ
      }
    }

    function pb() {
      for (let bb in fb.restoreStructures) fb[bb] = fb.restoreStructures[bb];
      fb.restoreStructures = null
    }

    function Mb() {
      let bb = Vb[Sb++];
      if (bb < 160) {
        if (bb < 128) {
          if (bb < 64) return bb;
          {
            let Lb = fb[63 & bb] || Tb.getStructures && Eb()[63 & bb];
            return Lb ? (Lb.read || (Lb.read = jb(Lb, 63 & bb)), Lb.read()) : bb
          }
        }
        if (bb < 144) {
          if (bb -= 128, Tb.mapsAsObjects) {
            let Lb = {};
            for (let Qb = 0; Qb < bb; Qb++) {
              let bb = Rb();
              "__proto__" === bb && (bb = "__proto_"), Lb[bb] = Mb()
            }
            return Lb
          } {
            let Lb = new Map;
            for (let Qb = 0; Qb < bb; Qb++) Lb.set(Mb(), Mb());
            return Lb
          }
        } {
          bb -= 144;
          let Lb = new Array(bb);
          for (let Qb = 0; Qb < bb; Qb++) Lb[Qb] = Mb();
          return Tb.freezeData ? Object.freeze(Lb) : Lb
        }
      }
      if (bb < 192) {
        let Lb = bb - 160;
        if (ib >= Sb) return mb.slice(Sb - kb, (Sb += Lb) - kb);
        if (0 == ib && Hb < 140) {
          let bb = Lb < 16 ? Db(Lb) : Wb(Lb);
          if (null != bb) return bb
        }
        return Ob(Lb)
      } {
        let Lb;
        switch (bb) {
          case 192:
            return null;
          case 193:
            return Ab ? (Lb = Mb(), Lb > 0 ? Ab[1].slice(Ab.position1, Ab.position1 += Lb) : Ab[0].slice(Ab.position0, Ab.position0 -= Lb)) : sb;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Lb = Vb[Sb++], void 0 === Lb) throw new Error("Unexpected end of buffer");
            return Zb(Lb);
          case 197:
            return Lb = wb.getUint16(Sb), Sb += 2, Zb(Lb);
          case 198:
            return Lb = wb.getUint32(Sb), Sb += 4, Zb(Lb);
          case 199:
            return nb(Vb[Sb++]);
          case 200:
            return Lb = wb.getUint16(Sb), Sb += 2, nb(Lb);
          case 201:
            return Lb = wb.getUint32(Sb), Sb += 4, nb(Lb);
          case 202:
            if (Lb = wb.getFloat32(Sb), Tb.useFloat32 > 2) {
              let bb = rL[(127 & Vb[Sb]) << 1 | Vb[Sb + 1] >> 7];
              return Sb += 4, (bb * Lb + (Lb > 0 ? .5 : -.5) | 0) / bb
            }
            return Sb += 4, Lb;
          case 203:
            return Lb = wb.getFloat64(Sb), Sb += 8, Lb;
          case 204:
            return Vb[Sb++];
          case 205:
            return Lb = wb.getUint16(Sb), Sb += 2, Lb;
          case 206:
            return Lb = wb.getUint32(Sb), Sb += 4, Lb;
          case 207:
            return "number" === Tb.int64AsType ? (Lb = 4294967296 * wb.getUint32(Sb), Lb += wb.getUint32(Sb + 4)) : "string" === Tb.int64AsType ? Lb = wb.getBigUint64(Sb).toString() : "auto" === Tb.int64AsType ? (Lb = wb.getBigUint64(Sb), Lb <= BigInt(2) << BigInt(52) && (Lb = Number(Lb))) : Lb = wb.getBigUint64(Sb), Sb += 8, Lb;
          case 208:
            return wb.getInt8(Sb++);
          case 209:
            return Lb = wb.getInt16(Sb), Sb += 2, Lb;
          case 210:
            return Lb = wb.getInt32(Sb), Sb += 4, Lb;
          case 211:
            return "number" === Tb.int64AsType ? (Lb = 4294967296 * wb.getInt32(Sb), Lb += wb.getUint32(Sb + 4)) : "string" === Tb.int64AsType ? Lb = wb.getBigInt64(Sb).toString() : "auto" === Tb.int64AsType ? (Lb = wb.getBigInt64(Sb), Lb >= BigInt(-2) << BigInt(52) && Lb <= BigInt(2) << BigInt(52) && (Lb = Number(Lb))) : Lb = wb.getBigInt64(Sb), Sb += 8, Lb;
          case 212:
            if (Lb = Vb[Sb++], 114 == Lb) return bL(63 & Vb[Sb++]);
            {
              let bb = ab[Lb];
              if (bb) return bb.read ? (Sb++, bb.read(Mb())) : bb.noBuffer ? (Sb++, bb()) : bb(Vb.subarray(Sb, ++Sb));
              throw new Error("Unknown extension " + Lb)
            }
          case 213:
            return Lb = Vb[Sb], 114 == Lb ? (Sb++, bL(63 & Vb[Sb++], Vb[Sb++])) : nb(2);
          case 214:
            return nb(4);
          case 215:
            return nb(8);
          case 216:
            return nb(16);
          case 217:
            return Lb = Vb[Sb++], ib >= Sb ? mb.slice(Sb - kb, (Sb += Lb) - kb) : Bb(Lb);
          case 218:
            return Lb = wb.getUint16(Sb), ib >= (Sb += 2) ? mb.slice(Sb - kb, (Sb += Lb) - kb) : hb(Lb);
          case 219:
            return Lb = wb.getUint32(Sb), ib >= (Sb += 4) ? mb.slice(Sb - kb, (Sb += Lb) - kb) : tb(Lb);
          case 220:
            return Lb = wb.getUint16(Sb), Sb += 2, ub(Lb);
          case 221:
            return Lb = wb.getUint32(Sb), Sb += 4, ub(Lb);
          case 222:
            return Lb = wb.getUint16(Sb), Sb += 2, cb(Lb);
          case 223:
            return Lb = wb.getUint32(Sb), Sb += 4, cb(Lb);
          default:
            if (bb >= 224) return bb - 256;
            if (void 0 === bb) {
              let bb = new Error("Unexpected end of MessagePack data");
              throw bb.incomplete = !0, bb
            }
            throw new Error("Unknown MessagePack token " + bb)
        }
      }
    }
    const ob = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function jb(bb, Lb) {
      function Qb() {
        if (Qb.count++ > Jb) {
          let Qb = bb.read = new Function("r", "return function(){return " + (Tb.freezeData ? "Object.freeze" : "") + "({" + bb.map((bb => "__proto__" === bb ? "__proto_:r()" : ob.test(bb) ? bb + ":r()" : "[" + JSON.stringify(bb) + "]:r()")).join(",") + "})}")(Mb);
          return 0 === bb.highByte && (bb.read = Ib(Lb, bb.read)), Qb()
        }
        let Yb = {};
        for (let Lb = 0, Qb = bb.length; Lb < Qb; Lb++) {
          let Qb = bb[Lb];
          "__proto__" === Qb && (Qb = "__proto_"), Yb[Qb] = Mb()
        }
        return Tb.freezeData ? Object.freeze(Yb) : Yb
      }
      return Qb.count = 0, 0 === bb.highByte ? Ib(Lb, Qb) : Qb
    }
    const Ib = (bb, Lb) => function() {
      let Qb = Vb[Sb++];
      if (0 === Qb) return Lb();
      let Yb = bb < 32 ? -(bb + (Qb << 5)) : bb + (Qb << 5),
        Hb = fb[Yb] || Eb()[Yb];
      if (!Hb) throw new Error("Record id is not defined for " + Yb);
      return Hb.read || (Hb.read = jb(Hb, bb)), Hb.read()
    };

    function Eb() {
      let bb = HL((() => (Vb = null, Tb.getStructures())));
      return fb = Tb._mergeStructures(bb, fb)
    }
    var Ob = qb,
      Bb = qb,
      hb = qb,
      tb = qb;
    let Cb = !1;

    function qb(bb) {
      let Lb;
      if (bb < 16 && (Lb = Db(bb))) return Lb;
      if (bb > 64 && Yb) return Yb.decode(Vb.subarray(Sb, Sb += bb));
      const Qb = Sb + bb,
        Hb = [];
      for (Lb = ""; Sb < Qb;) {
        const bb = Vb[Sb++];
        if (0 === (128 & bb)) Hb.push(bb);
        else if (192 === (224 & bb)) {
          const Lb = 63 & Vb[Sb++];
          Hb.push((31 & bb) << 6 | Lb)
        } else if (224 === (240 & bb)) {
          const Lb = 63 & Vb[Sb++],
            Qb = 63 & Vb[Sb++];
          Hb.push((31 & bb) << 12 | Lb << 6 | Qb)
        } else if (240 === (248 & bb)) {
          let Lb = (7 & bb) << 18 | (63 & Vb[Sb++]) << 12 | (63 & Vb[Sb++]) << 6 | 63 & Vb[Sb++];
          Lb > 65535 && (Lb -= 65536, Hb.push(Lb >>> 10 & 1023 | 55296), Lb = 56320 | 1023 & Lb), Hb.push(Lb)
        } else Hb.push(bb);
        Hb.length >= 4096 && (Lb += yb.apply(String, Hb), Hb.length = 0)
      }
      return Hb.length > 0 && (Lb += yb.apply(String, Hb)), Lb
    }

    function ub(bb) {
      let Lb = new Array(bb);
      for (let Qb = 0; Qb < bb; Qb++) Lb[Qb] = Mb();
      return Tb.freezeData ? Object.freeze(Lb) : Lb
    }

    function cb(bb) {
      if (Tb.mapsAsObjects) {
        let Lb = {};
        for (let Qb = 0; Qb < bb; Qb++) {
          let bb = Rb();
          "__proto__" === bb && (bb = "__proto_"), Lb[bb] = Mb()
        }
        return Lb
      } {
        let Lb = new Map;
        for (let Qb = 0; Qb < bb; Qb++) Lb.set(Mb(), Mb());
        return Lb
      }
    }
    var yb = String.fromCharCode;

    function Wb(bb) {
      let Lb = Sb,
        Qb = new Array(bb);
      for (let Yb = 0; Yb < bb; Yb++) {
        const bb = Vb[Sb++];
        if ((128 & bb) > 0) return void(Sb = Lb);
        Qb[Yb] = bb
      }
      return yb.apply(String, Qb)
    }

    function Db(bb) {
      if (bb < 4) {
        if (bb < 2) {
          if (0 === bb) return "";
          {
            let bb = Vb[Sb++];
            return (128 & bb) > 1 ? void(Sb -= 1) : yb(bb)
          }
        } {
          let Lb = Vb[Sb++],
            Qb = Vb[Sb++];
          if ((128 & Lb) > 0 || (128 & Qb) > 0) return void(Sb -= 2);
          if (bb < 3) return yb(Lb, Qb);
          let Yb = Vb[Sb++];
          return (128 & Yb) > 0 ? void(Sb -= 3) : yb(Lb, Qb, Yb)
        }
      } {
        let Lb = Vb[Sb++],
          Qb = Vb[Sb++],
          Yb = Vb[Sb++],
          Hb = Vb[Sb++];
        if ((128 & Lb) > 0 || (128 & Qb) > 0 || (128 & Yb) > 0 || (128 & Hb) > 0) return void(Sb -= 4);
        if (bb < 6) {
          if (4 === bb) return yb(Lb, Qb, Yb, Hb);
          {
            let bb = Vb[Sb++];
            return (128 & bb) > 0 ? void(Sb -= 5) : yb(Lb, Qb, Yb, Hb, bb)
          }
        }
        if (bb < 8) {
          let rb = Vb[Sb++],
            fb = Vb[Sb++];
          if ((128 & rb) > 0 || (128 & fb) > 0) return void(Sb -= 6);
          if (bb < 7) return yb(Lb, Qb, Yb, Hb, rb, fb);
          let mb = Vb[Sb++];
          return (128 & mb) > 0 ? void(Sb -= 7) : yb(Lb, Qb, Yb, Hb, rb, fb, mb)
        } {
          let rb = Vb[Sb++],
            fb = Vb[Sb++],
            mb = Vb[Sb++],
            Ab = Vb[Sb++];
          if ((128 & rb) > 0 || (128 & fb) > 0 || (128 & mb) > 0 || (128 & Ab) > 0) return void(Sb -= 8);
          if (bb < 10) {
            if (8 === bb) return yb(Lb, Qb, Yb, Hb, rb, fb, mb, Ab);
            {
              let bb = Vb[Sb++];
              return (128 & bb) > 0 ? void(Sb -= 9) : yb(Lb, Qb, Yb, Hb, rb, fb, mb, Ab, bb)
            }
          }
          if (bb < 12) {
            let Fb = Vb[Sb++],
              wb = Vb[Sb++];
            if ((128 & Fb) > 0 || (128 & wb) > 0) return void(Sb -= 10);
            if (bb < 11) return yb(Lb, Qb, Yb, Hb, rb, fb, mb, Ab, Fb, wb);
            let Xb = Vb[Sb++];
            return (128 & Xb) > 0 ? void(Sb -= 11) : yb(Lb, Qb, Yb, Hb, rb, fb, mb, Ab, Fb, wb, Xb)
          } {
            let Fb = Vb[Sb++],
              wb = Vb[Sb++],
              Xb = Vb[Sb++],
              Gb = Vb[Sb++];
            if ((128 & Fb) > 0 || (128 & wb) > 0 || (128 & Xb) > 0 || (128 & Gb) > 0) return void(Sb -= 12);
            if (bb < 14) {
              if (12 === bb) return yb(Lb, Qb, Yb, Hb, rb, fb, mb, Ab, Fb, wb, Xb, Gb);
              {
                let bb = Vb[Sb++];
                return (128 & bb) > 0 ? void(Sb -= 13) : yb(Lb, Qb, Yb, Hb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, bb)
              }
            } {
              let Tb = Vb[Sb++],
                kb = Vb[Sb++];
              if ((128 & Tb) > 0 || (128 & kb) > 0) return void(Sb -= 14);
              if (bb < 15) return yb(Lb, Qb, Yb, Hb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb);
              let ib = Vb[Sb++];
              return (128 & ib) > 0 ? void(Sb -= 15) : yb(Lb, Qb, Yb, Hb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib)
            }
          }
        }
      }
    }

    function Ub() {
      let bb, Lb = Vb[Sb++];
      if (Lb < 192) bb = Lb - 160;
      else switch (Lb) {
        case 217:
          bb = Vb[Sb++];
          break;
        case 218:
          bb = wb.getUint16(Sb), Sb += 2;
          break;
        case 219:
          bb = wb.getUint32(Sb), Sb += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return qb(bb)
    }

    function Zb(bb) {
      return Tb.copyBuffers ? Uint8Array.prototype.slice.call(Vb, Sb, Sb += bb) : Vb.subarray(Sb, Sb += bb)
    }

    function nb(bb) {
      let Lb = Vb[Sb++];
      if (ab[Lb]) {
        let Qb;
        return ab[Lb](Vb.subarray(Sb, Qb = Sb += bb), (bb => {
          Sb = bb;
          try {
            return Mb()
          } finally {
            Sb = Qb
          }
        }))
      }
      throw new Error("Unknown extension type " + Lb)
    }
    var vb = new Array(4096);

    function Rb() {
      let bb = Vb[Sb++];
      if (!(bb >= 160 && bb < 192)) return Sb--, db(Mb());
      if (bb -= 160, ib >= Sb) return mb.slice(Sb - kb, (Sb += bb) - kb);
      if (!(0 == ib && Hb < 180)) return Ob(bb);
      let Lb, Qb = 4095 & (bb << 5 ^ (bb > 1 ? wb.getUint16(Sb) : bb > 0 ? Vb[Sb] : 0)),
        Yb = vb[Qb],
        rb = Sb,
        fb = Sb + bb - 3,
        Ab = 0;
      if (Yb && Yb.bytes == bb) {
        for (; rb < fb;) {
          if (Lb = wb.getUint32(rb), Lb != Yb[Ab++]) {
            rb = 1879048192;
            break
          }
          rb += 4
        }
        for (fb += 3; rb < fb;)
          if (Lb = Vb[rb++], Lb != Yb[Ab++]) {
            rb = 1879048192;
            break
          } if (rb === fb) return Sb = rb, Yb.string;
        fb -= 3, rb = Sb
      }
      for (Yb = [], vb[Qb] = Yb, Yb.bytes = bb; rb < fb;) Lb = wb.getUint32(rb), Yb.push(Lb), rb += 4;
      for (fb += 3; rb < fb;) Lb = Vb[rb++], Yb.push(Lb);
      let Fb = bb < 16 ? Db(bb) : Wb(bb);
      return Yb.string = null != Fb ? Fb : Ob(bb)
    }

    function db(bb) {
      if ("string" === typeof bb) return bb;
      if ("number" === typeof bb || "boolean" === typeof bb || "bigint" === typeof bb) return bb.toString();
      if (null == bb) return bb + "";
      if (Tb.allowArraysInMapKeys && Array.isArray(bb) && bb.flat().every((bb => ["string", "number", "boolean", "bigint"].includes(typeof bb)))) return bb.flat().toString();
      throw new Error("Invalid property type for record: " + typeof bb)
    }
    const bL = (bb, Lb) => {
      let Qb = Mb().map(db),
        Yb = bb;
      void 0 !== Lb && (bb = bb < 32 ? -((Lb << 5) + bb) : (Lb << 5) + bb, Qb.highByte = Lb);
      let Vb = fb[bb];
      return Vb && (Vb.isShared || gb) && ((fb.restoreStructures || (fb.restoreStructures = []))[bb] = Vb), fb[bb] = Qb, Qb.read = jb(Qb, Yb), Qb.read()
    };
    ab[0] = () => {}, ab[0].noBuffer = !0, ab[66] = bb => {
      let Lb = bb.length,
        Qb = BigInt(128 & bb[0] ? bb[0] - 256 : bb[0]);
      for (let Yb = 1; Yb < Lb; Yb++) Qb <<= BigInt(8), Qb += BigInt(bb[Yb]);
      return Qb
    };
    let LL = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    ab[101] = () => {
      let bb = Mb();
      return (LL[bb[0]] || Error)(bb[1], {
        cause: bb[2]
      })
    }, ab[105] = bb => {
      if (!1 === Tb.structuredClone) throw new Error("Structured clone extension is disabled");
      let Lb = wb.getUint32(Sb - 4);
      Fb || (Fb = new Map);
      let Qb, Yb = Vb[Sb];
      Qb = Yb >= 144 && Yb < 160 || 220 == Yb || 221 == Yb ? [] : {};
      let Hb = {
        target: Qb
      };
      Fb.set(Lb, Hb);
      let rb = Mb();
      return Hb.used ? Object.assign(Qb, rb) : (Hb.target = rb, rb)
    }, ab[112] = bb => {
      if (!1 === Tb.structuredClone) throw new Error("Structured clone extension is disabled");
      let Lb = wb.getUint32(Sb - 4),
        Qb = Fb.get(Lb);
      return Qb.used = !0, Qb.target
    }, ab[115] = () => new Set(Mb());
    const QL = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((bb => bb + "Array"));
    let YL = "object" === typeof globalThis ? globalThis : window;
    ab[116] = bb => {
      let Lb = bb[0],
        Qb = QL[Lb];
      if (!Qb) {
        if (16 === Lb) {
          let Lb = new ArrayBuffer(bb.length - 1);
          return new Uint8Array(Lb).set(bb.subarray(1)), Lb
        }
        throw new Error("Could not find typed array for code " + Lb)
      }
      return new YL[Qb](Uint8Array.prototype.slice.call(bb, 1).buffer)
    }, ab[120] = () => {
      let bb = Mb();
      return new RegExp(bb[0], bb[1])
    };
    const VL = [];

    function HL(bb) {
      Pb && Pb();
      let Lb = Hb,
        Qb = Sb,
        Yb = Gb,
        rb = kb,
        ab = ib,
        lb = mb,
        Nb = Xb,
        sb = Fb,
        xb = Ab,
        zb = new Uint8Array(Vb.slice(0, Hb)),
        Jb = fb,
        eb = fb.slice(0, fb.length),
        Kb = Tb,
        pb = gb,
        Mb = bb();
      return Hb = Lb, Sb = Qb, Gb = Yb, kb = rb, ib = ab, mb = lb, Xb = Nb, Fb = sb, Ab = xb, Vb = zb, gb = pb, (fb = Jb).splice(0, fb.length, ...eb), Tb = Kb, wb = new DataView(Vb.buffer, Vb.byteOffset, Vb.byteLength), Mb
    }

    function SL() {
      Vb = null, Fb = null, fb = null
    }
    ab[98] = bb => {
      let Lb = (bb[0] << 24) + (bb[1] << 16) + (bb[2] << 8) + bb[3],
        Qb = Sb;
      return Sb += Lb - bb.length, Ab = VL, (Ab = [Ub(), Ub()]).position0 = 0, Ab.position1 = 0, Ab.postBundlePosition = Sb, Sb = Qb, Mb()
    }, ab[255] = bb => 4 == bb.length ? new Date(1e3 * (16777216 * bb[0] + (bb[1] << 16) + (bb[2] << 8) + bb[3])) : 8 == bb.length ? new Date(((bb[0] << 22) + (bb[1] << 14) + (bb[2] << 6) + (bb[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & bb[3]) + 16777216 * bb[4] + (bb[5] << 16) + (bb[6] << 8) + bb[7])) : 12 == bb.length ? new Date(((bb[0] << 24) + (bb[1] << 16) + (bb[2] << 8) + bb[3]) / 1e6 + 1e3 * ((128 & bb[4] ? -281474976710656 : 0) + 1099511627776 * bb[6] + 4294967296 * bb[7] + 16777216 * bb[8] + (bb[9] << 16) + (bb[10] << 8) + bb[11])) : new Date("invalid");
    const rL = new Array(147);
    for (let VQ = 0; VQ < 256; VQ++) rL[VQ] = +("1e" + Math.floor(45.15 - .30103 * VQ));
    const fL = eb;
    var mL = new eb({
      useRecords: !1
    });
    const AL = mL.unpack,
      FL = mL.unpackMultiple,
      wL = mL.unpack,
      XL = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let GL, TL, kL, iL = new Float32Array(1),
      aL = new Uint8Array(iL.buffer, 0, 4);

    function lL(bb) {
      iL[0] = bb;
      let Lb = rL[(127 & aL[3]) << 1 | aL[2] >> 7];
      return (Lb * bb + (bb > 0 ? .5 : -.5) | 0) / Lb
    }
    try {
      GL = new TextEncoder
    } catch (YQ) {}
    const NL = "undefined" !== typeof Buffer,
      sL = NL ? function(bb) {
        return Buffer.allocUnsafeSlow(bb)
      } : Uint8Array,
      xL = NL ? Buffer : Uint8Array,
      zL = NL ? 4294967296 : 2144337920;
    let PL, gL, JL, eL, KL, pL = 0,
      ML = null;
    const oL = /[\u0080-\uFFFF]/,
      jL = Symbol("record-id");
    class IL extends eb {
      constructor(bb) {
        let Lb, Qb, Yb, Vb;
        super(bb), this.offset = 0;
        let Hb = xL.prototype.utf8Write ? function(bb, Lb) {
            return PL.utf8Write(bb, Lb, PL.byteLength - Lb)
          } : !(!GL || !GL.encodeInto) && function(bb, Lb) {
            return GL.encodeInto(bb, PL.subarray(Lb)).written
          },
          Sb = this;
        bb || (bb = {});
        let rb = bb && bb.sequential,
          fb = bb.structures || bb.saveStructures,
          mb = bb.maxSharedStructures;
        if (null == mb && (mb = fb ? 32 : 0), mb > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        bb.structuredClone && void 0 == bb.moreTypes && (this.moreTypes = !0);
        let Ab = bb.maxOwnStructures;
        null == Ab && (Ab = fb ? 32 : 64), this.structures || 0 == bb.useRecords || (this.structures = []);
        let Fb = mb > 32 || Ab + mb > 64,
          wb = mb + 64,
          Xb = mb + Ab + 64;
        if (Xb > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Gb = [],
          Tb = 0,
          kb = 0;
        this.pack = this.encode = function(bb, Hb) {
          if (PL || (PL = new sL(8192), JL = PL.dataView || (PL.dataView = new DataView(PL.buffer, 0, 8192)), pL = 0), eL = PL.length - 10, eL - pL < 2048 ? (PL = new sL(PL.length), JL = PL.dataView || (PL.dataView = new DataView(PL.buffer, 0, PL.length)), eL = PL.length - 10, pL = 0) : pL = pL + 7 & 2147483640, Lb = pL, Hb & RL && (pL += 255 & Hb), Vb = Sb.structuredClone ? new Map : null, Sb.bundleStrings && "string" !== typeof bb ? (ML = [], ML.size = 1 / 0) : ML = null, Yb = Sb.structures, Yb) {
            Yb.uninitialized && (Yb = Sb._mergeStructures(Sb.getStructures()));
            let bb = Yb.sharedLength || 0;
            if (bb > mb) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + Yb.sharedLength);
            if (!Yb.transitions) {
              Yb.transitions = Object.create(null);
              for (let Lb = 0; Lb < bb; Lb++) {
                let bb = Yb[Lb];
                if (!bb) continue;
                let Qb, Vb = Yb.transitions;
                for (let Lb = 0, Yb = bb.length; Lb < Yb; Lb++) {
                  let Yb = bb[Lb];
                  Qb = Vb[Yb], Qb || (Qb = Vb[Yb] = Object.create(null)), Vb = Qb
                }
                Vb[jL] = Lb + 64
              }
              this.lastNamedStructuresLength = bb
            }
            rb || (Yb.nextId = bb + 64)
          }
          let fb;
          Qb && (Qb = !1);
          try {
            Sb.randomAccessStructure && bb && bb.constructor && bb.constructor === Object ? eb(bb) : lb(bb);
            let Qb = ML;
            if (ML && hL(Lb, lb, 0), Vb && Vb.idsToInsert) {
              let bb = Vb.idsToInsert.sort(((bb, Lb) => bb.offset > Lb.offset ? 1 : -1)),
                Yb = bb.length,
                Hb = -1;
              for (; Qb && Yb > 0;) {
                let Vb = bb[--Yb].offset + Lb;
                Vb < Qb.stringsPosition + Lb && -1 === Hb && (Hb = 0), Vb > Qb.position + Lb ? Hb >= 0 && (Hb += 6) : (Hb >= 0 && (JL.setUint32(Qb.position + Lb, JL.getUint32(Qb.position + Lb) + Hb), Hb = -1), Qb = Qb.previous, Yb++)
              }
              Hb >= 0 && Qb && JL.setUint32(Qb.position + Lb, JL.getUint32(Qb.position + Lb) + Hb), pL += 6 * bb.length, pL > eL && Pb(pL), Sb.offset = pL;
              let rb = function(bb, Lb) {
                let Qb, Yb = 6 * Lb.length,
                  Vb = bb.length - Yb;
                for (; Qb = Lb.pop();) {
                  let Lb = Qb.offset,
                    Hb = Qb.id;
                  bb.copyWithin(Lb + Yb, Lb, Vb), Yb -= 6;
                  let Sb = Lb + Yb;
                  bb[Sb++] = 214, bb[Sb++] = 105, bb[Sb++] = Hb >> 24, bb[Sb++] = Hb >> 16 & 255, bb[Sb++] = Hb >> 8 & 255, bb[Sb++] = 255 & Hb, Vb = Lb
                }
                return bb
              }(PL.subarray(Lb, pL), bb);
              return Vb = null, rb
            }
            return Sb.offset = pL, Hb & nL ? (PL.start = Lb, PL.end = pL, PL) : PL.subarray(Lb, pL)
          } catch (YQ) {
            throw fb = YQ, YQ
          } finally {
            if (Yb && (ib(), Qb && Sb.saveStructures)) {
              let Qb = Yb.sharedLength || 0,
                Vb = PL.subarray(Lb, pL),
                rb = CL(Yb, Sb);
              if (!fb) return !1 === Sb.saveStructures(rb, rb.isCompatible) ? Sb.pack(bb, Hb) : (Sb.lastNamedStructuresLength = Qb, PL.length > 1073741824 && (PL = null), Vb)
            }
            PL.length > 1073741824 && (PL = null), Hb & vL && (pL = Lb)
          }
        };
        const ib = () => {
            kb < 10 && kb++;
            let bb = Yb.sharedLength || 0;
            if (Yb.length > bb && !rb && (Yb.length = bb), Tb > 1e4) Yb.transitions = null, kb = 0, Tb = 0, Gb.length > 0 && (Gb = []);
            else if (Gb.length > 0 && !rb) {
              for (let bb = 0, Lb = Gb.length; bb < Lb; bb++) Gb[bb][jL] = 0;
              Gb = []
            }
          },
          ab = bb => {
            var Lb = bb.length;
            Lb < 16 ? PL[pL++] = 144 | Lb : Lb < 65536 ? (PL[pL++] = 220, PL[pL++] = Lb >> 8, PL[pL++] = 255 & Lb) : (PL[pL++] = 221, JL.setUint32(pL, Lb), pL += 4);
            for (let Qb = 0; Qb < Lb; Qb++) lb(bb[Qb])
          },
          lb = bb => {
            pL > eL && (PL = Pb(pL));
            var Qb, Yb = typeof bb;
            if ("string" === Yb) {
              let Yb, Vb = bb.length;
              if (ML && Vb >= 4 && Vb < 4096) {
                if ((ML.size += Vb) > 21760) {
                  let bb, Qb, Yb = (ML[0] ? 3 * ML[0].length + ML[1].length : 0) + 10;
                  pL + Yb > eL && (PL = Pb(pL + Yb)), ML.position ? (Qb = ML, PL[pL] = 200, pL += 3, PL[pL++] = 98, bb = pL - Lb, pL += 4, hL(Lb, lb, 0), JL.setUint16(bb + Lb - 3, pL - Lb - bb)) : (PL[pL++] = 214, PL[pL++] = 98, bb = pL - Lb, pL += 4), ML = ["", ""], ML.previous = Qb, ML.size = 0, ML.position = bb
                }
                let Qb = oL.test(bb);
                return ML[Qb ? 0 : 1] += bb, PL[pL++] = 193, void lb(Qb ? -Vb : Vb)
              }
              Yb = Vb < 32 ? 1 : Vb < 256 ? 2 : Vb < 65536 ? 3 : 5;
              let Sb = 3 * Vb;
              if (pL + Sb > eL && (PL = Pb(pL + Sb)), Vb < 64 || !Hb) {
                let Lb, Hb, Sb, rb = pL + Yb;
                for (Lb = 0; Lb < Vb; Lb++) Hb = bb.charCodeAt(Lb), Hb < 128 ? PL[rb++] = Hb : Hb < 2048 ? (PL[rb++] = Hb >> 6 | 192, PL[rb++] = 63 & Hb | 128) : 55296 === (64512 & Hb) && 56320 === (64512 & (Sb = bb.charCodeAt(Lb + 1))) ? (Hb = 65536 + ((1023 & Hb) << 10) + (1023 & Sb), Lb++, PL[rb++] = Hb >> 18 | 240, PL[rb++] = Hb >> 12 & 63 | 128, PL[rb++] = Hb >> 6 & 63 | 128, PL[rb++] = 63 & Hb | 128) : (PL[rb++] = Hb >> 12 | 224, PL[rb++] = Hb >> 6 & 63 | 128, PL[rb++] = 63 & Hb | 128);
                Qb = rb - pL - Yb
              } else Qb = Hb(bb, pL + Yb);
              Qb < 32 ? PL[pL++] = 160 | Qb : Qb < 256 ? (Yb < 2 && PL.copyWithin(pL + 2, pL + 1, pL + 1 + Qb), PL[pL++] = 217, PL[pL++] = Qb) : Qb < 65536 ? (Yb < 3 && PL.copyWithin(pL + 3, pL + 2, pL + 2 + Qb), PL[pL++] = 218, PL[pL++] = Qb >> 8, PL[pL++] = 255 & Qb) : (Yb < 5 && PL.copyWithin(pL + 5, pL + 3, pL + 3 + Qb), PL[pL++] = 219, JL.setUint32(pL, Qb), pL += 4), pL += Qb
            } else if ("number" === Yb)
              if (bb >>> 0 === bb) bb < 32 || bb < 128 && !1 === this.useRecords || bb < 64 && !this.randomAccessStructure ? PL[pL++] = bb : bb < 256 ? (PL[pL++] = 204, PL[pL++] = bb) : bb < 65536 ? (PL[pL++] = 205, PL[pL++] = bb >> 8, PL[pL++] = 255 & bb) : (PL[pL++] = 206, JL.setUint32(pL, bb), pL += 4);
              else if ((bb | 0) === bb) bb >= -32 ? PL[pL++] = 256 + bb : bb >= -128 ? (PL[pL++] = 208, PL[pL++] = bb + 256) : bb >= -32768 ? (PL[pL++] = 209, JL.setInt16(pL, bb), pL += 2) : (PL[pL++] = 210, JL.setInt32(pL, bb), pL += 4);
            else {
              let Lb;
              if ((Lb = this.useFloat32) > 0 && bb < 4294967296 && bb >= -2147483648) {
                let Qb;
                if (PL[pL++] = 202, JL.setFloat32(pL, bb), Lb < 4 || ((Qb = bb * rL[(127 & PL[pL]) << 1 | PL[pL + 1] >> 7]) | 0) === Qb) return void(pL += 4);
                pL--
              }
              PL[pL++] = 203, JL.setFloat64(pL, bb), pL += 8
            } else if ("object" === Yb || "function" === Yb)
              if (bb) {
                if (Vb) {
                  let Qb = Vb.get(bb);
                  if (Qb) {
                    if (!Qb.id) {
                      let bb = Vb.idsToInsert || (Vb.idsToInsert = []);
                      Qb.id = bb.push(Qb)
                    }
                    return PL[pL++] = 214, PL[pL++] = 112, JL.setUint32(pL, Qb.id), void(pL += 4)
                  }
                  Vb.set(bb, {
                    offset: pL - Lb
                  })
                }
                let Hb = bb.constructor;
                if (Hb === Object) zb(bb);
                else if (Hb === Array) ab(bb);
                else if (Hb === Map)
                  if (this.mapAsEmptyObject) PL[pL++] = 128;
                  else {
                    (Qb = bb.size) < 16 ? PL[pL++] = 128 | Qb : Qb < 65536 ? (PL[pL++] = 222, PL[pL++] = Qb >> 8, PL[pL++] = 255 & Qb) : (PL[pL++] = 223, JL.setUint32(pL, Qb), pL += 4);
                    for (let [Lb, Qb] of bb) lb(Lb), lb(Qb)
                  }
                else {
                  for (let Lb = 0, Qb = TL.length; Lb < Qb; Lb++) {
                    if (bb instanceof kL[Lb]) {
                      let Qb = TL[Lb];
                      if (Qb.write) {
                        Qb.type && (PL[pL++] = 212, PL[pL++] = Qb.type, PL[pL++] = 0);
                        let Lb = Qb.write.call(this, bb);
                        return void(Lb === bb ? Array.isArray(bb) ? ab(bb) : zb(bb) : lb(Lb))
                      }
                      let Yb, Vb = PL,
                        Hb = JL,
                        Sb = pL;
                      PL = null;
                      try {
                        Yb = Qb.pack.call(this, bb, (bb => (PL = Vb, Vb = null, pL += bb, pL > eL && Pb(pL), {
                          target: PL,
                          targetView: JL,
                          position: pL - bb
                        })), lb)
                      } finally {
                        Vb && (PL = Vb, JL = Hb, pL = Sb, eL = PL.length - 10)
                      }
                      return void(Yb && (Yb.length + pL > eL && Pb(Yb.length + pL), pL = BL(Yb, PL, pL, Qb.type)))
                    }
                  }
                  if (Array.isArray(bb)) ab(bb);
                  else {
                    if (bb.toJSON) {
                      const Lb = bb.toJSON();
                      if (Lb !== bb) return lb(Lb)
                    }
                    if ("function" === Yb) return lb(this.writeFunction && this.writeFunction(bb));
                    zb(bb)
                  }
                }
              } else PL[pL++] = 192;
            else if ("boolean" === Yb) PL[pL++] = bb ? 195 : 194;
            else if ("bigint" === Yb) {
              if (bb < BigInt(1) << BigInt(63) && bb >= -(BigInt(1) << BigInt(63))) PL[pL++] = 211, JL.setBigInt64(pL, bb);
              else if (bb < BigInt(1) << BigInt(64) && bb > 0) PL[pL++] = 207, JL.setBigUint64(pL, bb);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return lb(bb.toString());
                  if (this.useBigIntExtension && bb < BigInt(2) ** BigInt(1023) && bb > -(BigInt(2) ** BigInt(1023))) {
                    PL[pL++] = 199, pL++, PL[pL++] = 66;
                    let Lb, Qb = [];
                    do {
                      let Yb = bb & BigInt(255);
                      Lb = (Yb & BigInt(128)) === (bb < BigInt(0) ? BigInt(128) : BigInt(0)), Qb.push(Yb), bb >>= BigInt(8)
                    } while (bb !== BigInt(0) && bb !== BigInt(-1) || !Lb);
                    PL[pL - 2] = Qb.length;
                    for (let bb = Qb.length; bb > 0;) PL[pL++] = Number(Qb[--bb]);
                    return
                  }
                  throw new RangeError(bb + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                PL[pL++] = 203, JL.setFloat64(pL, Number(bb))
              }
              pL += 8
            } else {
              if ("undefined" !== Yb) throw new Error("Unknown type: " + Yb);
              this.encodeUndefinedAsNil ? PL[pL++] = 192 : (PL[pL++] = 212, PL[pL++] = 0, PL[pL++] = 0)
            }
          },
          Nb = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? bb => {
            let Lb;
            if (this.skipValues) {
              Lb = [];
              for (let Qb in bb) "function" === typeof bb.hasOwnProperty && !bb.hasOwnProperty(Qb) || this.skipValues.includes(bb[Qb]) || Lb.push(Qb)
            } else Lb = Object.keys(bb);
            let Qb, Yb = Lb.length;
            if (Yb < 16 ? PL[pL++] = 128 | Yb : Yb < 65536 ? (PL[pL++] = 222, PL[pL++] = Yb >> 8, PL[pL++] = 255 & Yb) : (PL[pL++] = 223, JL.setUint32(pL, Yb), pL += 4), this.coercibleKeyAsNumber)
              for (let Vb = 0; Vb < Yb; Vb++) {
                Qb = Lb[Vb];
                let Yb = Number(Qb);
                lb(isNaN(Yb) ? Qb : Yb), lb(bb[Qb])
              } else
                for (let Vb = 0; Vb < Yb; Vb++) lb(Qb = Lb[Vb]), lb(bb[Qb])
          } : bb => {
            PL[pL++] = 222;
            let Qb = pL - Lb;
            pL += 2;
            let Yb = 0;
            for (let Lb in bb)("function" !== typeof bb.hasOwnProperty || bb.hasOwnProperty(Lb)) && (lb(Lb), lb(bb[Lb]), Yb++);
            if (Yb > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            PL[Qb++ + Lb] = Yb >> 8, PL[Qb + Lb] = 255 & Yb
          },
          sb = !1 === this.useRecords ? Nb : bb.progressiveRecords && !Fb ? bb => {
            let Qb, Vb, Hb = Yb.transitions || (Yb.transitions = Object.create(null)),
              Sb = pL++ - Lb;
            for (let rb in bb)
              if ("function" !== typeof bb.hasOwnProperty || bb.hasOwnProperty(rb)) {
                if (Qb = Hb[rb], Qb) Hb = Qb;
                else {
                  let fb = Object.keys(bb),
                    mb = Hb;
                  Hb = Yb.transitions;
                  let Ab = 0;
                  for (let bb = 0, Lb = fb.length; bb < Lb; bb++) {
                    let Lb = fb[bb];
                    Qb = Hb[Lb], Qb || (Qb = Hb[Lb] = Object.create(null), Ab++), Hb = Qb
                  }
                  Sb + Lb + 1 == pL ? (pL--, gb(Hb, fb, Ab)) : Jb(Hb, fb, Sb, Ab), Vb = !0, Hb = mb[rb]
                }
                lb(bb[rb])
              } if (!Vb) {
              let Qb = Hb[jL];
              Qb ? PL[Sb + Lb] = Qb : Jb(Hb, Object.keys(bb), Sb, 0)
            }
          } : bb => {
            let Lb, Qb = Yb.transitions || (Yb.transitions = Object.create(null)),
              Vb = 0;
            for (let Yb in bb)("function" !== typeof bb.hasOwnProperty || bb.hasOwnProperty(Yb)) && (Lb = Qb[Yb], Lb || (Lb = Qb[Yb] = Object.create(null), Vb++), Qb = Lb);
            let Hb = Qb[jL];
            Hb ? Hb >= 96 && Fb ? (PL[pL++] = 96 + (31 & (Hb -= 96)), PL[pL++] = Hb >> 5) : PL[pL++] = Hb : gb(Qb, Qb.__keys__ || Object.keys(bb), Vb);
            for (let Yb in bb)("function" !== typeof bb.hasOwnProperty || bb.hasOwnProperty(Yb)) && lb(bb[Yb])
          },
          xb = "function" == typeof this.useRecords && this.useRecords,
          zb = xb ? bb => {
            xb(bb) ? sb(bb) : Nb(bb)
          } : sb,
          Pb = bb => {
            let Qb;
            if (bb > 16777216) {
              if (bb - Lb > zL) throw new Error("Packed buffer would be larger than maximum buffer size");
              Qb = Math.min(zL, 4096 * Math.round(Math.max((bb - Lb) * (bb > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Qb = 1 + (Math.max(bb - Lb << 2, PL.length - 1) >> 12) << 12;
            let Yb = new sL(Qb);
            return JL = Yb.dataView || (Yb.dataView = new DataView(Yb.buffer, 0, Qb)), bb = Math.min(bb, PL.length), PL.copy ? PL.copy(Yb, 0, Lb, bb) : Yb.set(PL.slice(Lb, bb)), pL -= Lb, Lb = 0, eL = Yb.length - 10, PL = Yb
          },
          gb = (bb, Lb, Vb) => {
            let Hb = Yb.nextId;
            Hb || (Hb = 64), Hb < wb && this.shouldShareStructure && !this.shouldShareStructure(Lb) ? (Hb = Yb.nextOwnId, Hb < Xb || (Hb = wb), Yb.nextOwnId = Hb + 1) : (Hb >= Xb && (Hb = wb), Yb.nextId = Hb + 1);
            let Sb = Lb.highByte = Hb >= 96 && Fb ? Hb - 96 >> 5 : -1;
            bb[jL] = Hb, bb.__keys__ = Lb, Yb[Hb - 64] = Lb, Hb < wb ? (Lb.isShared = !0, Yb.sharedLength = Hb - 63, Qb = !0, Sb >= 0 ? (PL[pL++] = 96 + (31 & Hb), PL[pL++] = Sb) : PL[pL++] = Hb) : (Sb >= 0 ? (PL[pL++] = 213, PL[pL++] = 114, PL[pL++] = 96 + (31 & Hb), PL[pL++] = Sb) : (PL[pL++] = 212, PL[pL++] = 114, PL[pL++] = Hb), Vb && (Tb += kb * Vb), Gb.length >= Ab && (Gb.shift()[jL] = 0), Gb.push(bb), lb(Lb))
          },
          Jb = (bb, Qb, Yb, Vb) => {
            let Hb = PL,
              Sb = pL,
              rb = eL,
              fb = Lb;
            PL = gL, pL = 0, Lb = 0, PL || (gL = PL = new sL(8192)), eL = PL.length - 10, gb(bb, Qb, Vb), gL = PL;
            let mb = pL;
            if (PL = Hb, pL = Sb, eL = rb, Lb = fb, mb > 1) {
              let bb = pL + mb - 1;
              bb > eL && Pb(bb);
              let Qb = Yb + Lb;
              PL.copyWithin(Qb + mb, Qb + 1, pL), PL.set(gL.slice(0, mb), Qb), pL = bb
            } else PL[Yb + Lb] = gL[0]
          },
          eb = bb => {
            let Vb = KL(bb, PL, Lb, pL, Yb, Pb, ((bb, Lb, Yb) => {
              if (Yb) return Qb = !0;
              pL = Lb;
              let Vb = PL;
              return lb(bb), ib(), Vb !== PL ? {
                position: pL,
                targetView: JL,
                target: PL
              } : pL
            }), this);
            if (0 === Vb) return zb(bb);
            pL = Vb
          }
      }
      useBuffer(bb) {
        PL = bb, JL = PL.dataView || (PL.dataView = new DataView(PL.buffer, PL.byteOffset, PL.byteLength)), pL = 0
      }
      set position(bb) {
        pL = bb
      }
      get position() {
        return pL
      }
      set buffer(bb) {
        PL = bb
      }
      get buffer() {
        return PL
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function EL(bb, Lb, Qb, Yb) {
      let Vb = bb.byteLength;
      if (Vb + 1 < 256) {
        var {
          target: Hb,
          position: Sb
        } = Qb(4 + Vb);
        Hb[Sb++] = 199, Hb[Sb++] = Vb + 1
      } else if (Vb + 1 < 65536) {
        var {
          target: Hb,
          position: Sb
        } = Qb(5 + Vb);
        Hb[Sb++] = 200, Hb[Sb++] = Vb + 1 >> 8, Hb[Sb++] = Vb + 1 & 255
      } else {
        var {
          target: Hb,
          position: Sb,
          targetView: rb
        } = Qb(7 + Vb);
        Hb[Sb++] = 201, rb.setUint32(Sb, Vb + 1), Sb += 4
      }
      Hb[Sb++] = 116, Hb[Sb++] = Lb, bb.buffer || (bb = new Uint8Array(bb)), Hb.set(new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength), Sb)
    }

    function OL(bb, Lb) {
      let Qb = bb.byteLength;
      var Yb, Vb;
      if (Qb < 256) {
        var {
          target: Yb,
          position: Vb
        } = Lb(Qb + 2);
        Yb[Vb++] = 196, Yb[Vb++] = Qb
      } else if (Qb < 65536) {
        var {
          target: Yb,
          position: Vb
        } = Lb(Qb + 3);
        Yb[Vb++] = 197, Yb[Vb++] = Qb >> 8, Yb[Vb++] = 255 & Qb
      } else {
        var {
          target: Yb,
          position: Vb,
          targetView: Hb
        } = Lb(Qb + 5);
        Yb[Vb++] = 198, Hb.setUint32(Vb, Qb), Vb += 4
      }
      Yb.set(bb, Vb)
    }

    function BL(bb, Lb, Qb, Yb) {
      let Vb = bb.length;
      switch (Vb) {
        case 1:
          Lb[Qb++] = 212;
          break;
        case 2:
          Lb[Qb++] = 213;
          break;
        case 4:
          Lb[Qb++] = 214;
          break;
        case 8:
          Lb[Qb++] = 215;
          break;
        case 16:
          Lb[Qb++] = 216;
          break;
        default:
          Vb < 256 ? (Lb[Qb++] = 199, Lb[Qb++] = Vb) : Vb < 65536 ? (Lb[Qb++] = 200, Lb[Qb++] = Vb >> 8, Lb[Qb++] = 255 & Vb) : (Lb[Qb++] = 201, Lb[Qb++] = Vb >> 24, Lb[Qb++] = Vb >> 16 & 255, Lb[Qb++] = Vb >> 8 & 255, Lb[Qb++] = 255 & Vb)
      }
      return Lb[Qb++] = Yb, Lb.set(bb, Qb), Qb += Vb
    }

    function hL(bb, Lb, Qb) {
      if (ML.length > 0) {
        JL.setUint32(ML.position + bb, pL + Qb - ML.position - bb), ML.stringsPosition = pL - bb;
        let Yb = ML;
        ML = null, Lb(Yb[0]), Lb(Yb[1])
      }
    }

    function tL(bb) {
      if (bb.Class) {
        if (!bb.pack && !bb.write) throw new Error("Extension has no pack or write function");
        if (bb.pack && !bb.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        kL.unshift(bb.Class), TL.unshift(bb)
      }! function(bb) {
        bb.unpack ? ab[bb.type] = bb.unpack : ab[bb.type] = bb
      }(bb)
    }

    function CL(bb, Lb) {
      return bb.isCompatible = bb => {
        let Qb = !bb || (Lb.lastNamedStructuresLength || 0) === bb.length;
        return Qb || Lb._mergeStructures(bb), Qb
      }, bb
    }
    kL = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, Nb], TL = [{
      pack(bb, Lb, Qb) {
        let Yb = bb.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === bb.getMilliseconds()) && Yb >= 0 && Yb < 4294967296) {
          let {
            target: bb,
            targetView: Qb,
            position: Vb
          } = Lb(6);
          bb[Vb++] = 214, bb[Vb++] = 255, Qb.setUint32(Vb, Yb)
        } else if (Yb > 0 && Yb < 4294967296) {
          let {
            target: Qb,
            targetView: Vb,
            position: Hb
          } = Lb(10);
          Qb[Hb++] = 215, Qb[Hb++] = 255, Vb.setUint32(Hb, 4e6 * bb.getMilliseconds() + (Yb / 1e3 / 4294967296 | 0)), Vb.setUint32(Hb + 4, Yb)
        } else if (isNaN(Yb)) {
          if (this.onInvalidDate) return Lb(0), Qb(this.onInvalidDate());
          let {
            target: bb,
            targetView: Yb,
            position: Vb
          } = Lb(3);
          bb[Vb++] = 212, bb[Vb++] = 255, bb[Vb++] = 255
        } else {
          let {
            target: Qb,
            targetView: Vb,
            position: Hb
          } = Lb(15);
          Qb[Hb++] = 199, Qb[Hb++] = 12, Qb[Hb++] = 255, Vb.setUint32(Hb, 1e6 * bb.getMilliseconds()), Vb.setBigInt64(Hb + 4, BigInt(Math.floor(Yb)))
        }
      }
    }, {
      pack(bb, Lb, Qb) {
        if (this.setAsEmptyObject) return Lb(0), Qb({});
        let Yb = Array.from(bb),
          {
            target: Vb,
            position: Hb
          } = Lb(this.moreTypes ? 3 : 0);
        this.moreTypes && (Vb[Hb++] = 212, Vb[Hb++] = 115, Vb[Hb++] = 0), Qb(Yb)
      }
    }, {
      pack(bb, Lb, Qb) {
        let {
          target: Yb,
          position: Vb
        } = Lb(this.moreTypes ? 3 : 0);
        this.moreTypes && (Yb[Vb++] = 212, Yb[Vb++] = 101, Yb[Vb++] = 0), Qb([bb.name, bb.message, bb.cause])
      }
    }, {
      pack(bb, Lb, Qb) {
        let {
          target: Yb,
          position: Vb
        } = Lb(this.moreTypes ? 3 : 0);
        this.moreTypes && (Yb[Vb++] = 212, Yb[Vb++] = 120, Yb[Vb++] = 0), Qb([bb.source, bb.flags])
      }
    }, {
      pack(bb, Lb) {
        this.moreTypes ? EL(bb, 16, Lb) : OL(NL ? Buffer.from(bb) : new Uint8Array(bb), Lb)
      }
    }, {
      pack(bb, Lb) {
        let Qb = bb.constructor;
        Qb !== xL && this.moreTypes ? EL(bb, QL.indexOf(Qb.name), Lb) : OL(bb, Lb)
      }
    }, {
      pack(bb, Lb) {
        let {
          target: Qb,
          position: Yb
        } = Lb(1);
        Qb[Yb] = 193
      }
    }];
    let qL = new IL({
      useRecords: !1
    });
    const uL = qL.pack,
      cL = qL.pack,
      yL = IL,
      {
        NEVER: WL,
        ALWAYS: DL,
        DECIMAL_ROUND: UL,
        DECIMAL_FIT: ZL
      } = XL,
      nL = 512,
      vL = 1024,
      RL = 2048;
    const dL = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!bb || "object" !== typeof bb) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Qb = new eb(Lb);
        let Yb;
        const Vb = bb => {
          let Lb;
          Yb && (bb = Buffer.concat([Yb, bb]), Yb = void 0);
          try {
            Lb = Qb.unpackMultiple(bb)
          } catch (Vb) {
            if (!Vb.incomplete) throw Vb;
            Yb = bb.slice(Vb.lastPosition), Lb = Vb.values
          }
          return Lb
        };
        return "function" === typeof bb[Symbol.iterator] ? function*() {
          for (const Lb of bb) yield* Vb(Lb)
        }() : "function" === typeof bb[Symbol.asyncIterator] ? async function*() {
          for await (const Lb of bb) yield* Vb(Lb)
        }(): void 0
      },
      bQ = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (bb && "object" === typeof bb) {
          if ("function" === typeof bb[Symbol.iterator]) return function*(bb, Lb) {
            const Qb = new IL(Lb);
            for (const Yb of bb) yield Qb.pack(Yb)
          }(bb, Lb);
          if ("function" === typeof bb.then || "function" === typeof bb[Symbol.asyncIterator]) return async function*(bb, Lb) {
            const Qb = new IL(Lb);
            for await (const Yb of bb) yield Qb.pack(Yb)
          }(bb, Lb);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      LQ = !1,
      QQ = !0
  },
  11399: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      $changes: () => Tb,
      $childType: () => kb,
      $decoder: () => Ab,
      $deleteByIndex: () => Xb,
      $encoder: () => mb,
      $filter: () => Fb,
      $getByIndex: () => wb,
      $numFields: () => Jb,
      $refId: () => rb,
      $track: () => fb,
      $values: () => sb,
      ArraySchema: () => QY,
      Callbacks: () => QV,
      ChangeTree: () => pQ,
      CollectionSchema: () => HY,
      Decoder: () => UY,
      Encoder: () => cY,
      FieldBuilder: () => fY,
      MapSchema: () => VY,
      Metadata: () => UL,
      OPERATION: () => Vb,
      Reflection: () => RY,
      ReflectionField: () => nY,
      ReflectionType: () => vY,
      Root: () => MY,
      Schema: () => KY,
      SetSchema: () => SY,
      StateCallbackStrategy: () => LV,
      StateView: () => OY,
      StreamSchema: () => rY,
      TypeContext: () => CL,
      createPool: () => VV,
      decode: () => lL,
      decodeKeyValueOperation: () => nQ,
      decodeSchemaOperation: () => ZQ,
      defineCustomTypes: () => zL,
      defineTypes: () => gY,
      deprecated: () => zY,
      dumpChanges: () => eY,
      encode: () => LL,
      encodeArray: () => hQ,
      encodeIndexedEntry: () => OQ,
      encodeKeyValueOperation: () => BQ,
      encodeMapEntry: () => EQ,
      encodeSchemaOperation: () => IQ,
      XG: () => TY,
      fullStateOnly: () => lY,
      getDecoderStateCallbacks: () => dY,
      getEncodeDescriptor: () => bQ,
      getRawChangesCallback: () => bV,
      isBuilder: () => mY,
      patchOnly: () => aY,
      registerType: () => xL,
      schema: () => JY,
      t: () => XY,
      type: () => NY,
      unreliable: () => iY,
      view: () => kY
    });
    const Yb = 255;
    var Vb;

    function Hb(bb) {
      Object.defineProperty(bb, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(bb) {
      bb[bb.ADD = 128] = "ADD", bb[bb.REPLACE = 0] = "REPLACE", bb[bb.DELETE = 64] = "DELETE", bb[bb.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", bb[bb.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", bb[bb.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", bb[bb.CLEAR = 10] = "CLEAR", bb[bb.REVERSE = 15] = "REVERSE", bb[bb.MOVE = 32] = "MOVE", bb[bb.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", bb[bb.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Vb || (Vb = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Sb = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const bb = "colyseus.symbolRegistry",
        Lb = Sb[bb] || (Sb[bb] = Object.create(null));
      Symbol.for = function(bb) {
        return Lb[bb] || (Lb[bb] = Symbol(bb))
      }, Symbol.keyFor = function(bb) {
        for (const Qb in Lb)
          if (Lb[Qb] === bb) return Qb
      }
    }
    const rb = Symbol.for("$refId"),
      fb = "~track",
      mb = "~encoder",
      Ab = "~decoder",
      Fb = "~filter",
      wb = "~getByIndex",
      Xb = "~deleteByIndex",
      Gb = "~resyncPrune",
      Tb = Symbol.for("$changes"),
      kb = Symbol.for("$childType"),
      ib = Symbol.for("$proxyTarget"),
      ab = "~onEncodeEnd",
      lb = "~reset",
      Nb = "~onDecodeEnd",
      sb = Symbol.for("$values"),
      xb = "~builder",
      zb = "~descriptors",
      Pb = "~__encodeDescriptor",
      gb = "~encoders",
      Jb = "~__numFields",
      eb = "~__refTypeFieldIndexes",
      Kb = "~__viewFieldIndexes",
      pb = "$__fieldIndexesByViewTag",
      Mb = "~__unreliableFieldIndexes",
      ob = "~__patchOnlyFieldIndexes",
      jb = "~__fullSyncSkipIndexes",
      Ib = "~__fullStateOnlyFieldIndexes",
      Eb = "~__streamFieldIndexes",
      Ob = "~__streamPriorities";
    let Bb;
    try {
      Bb = new TextEncoder
    } catch (HV) {}
    const hb = new ArrayBuffer(8),
      tb = new Int32Array(hb),
      Cb = new Float32Array(hb),
      qb = new Float64Array(hb),
      ub = new BigInt64Array(hb),
      cb = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(bb, Lb) {
        for (var Qb = 0, Yb = 0, Vb = 0, Hb = bb.length; Vb < Hb; Vb++)(Qb = bb.charCodeAt(Vb)) < 128 ? Yb += 1 : Qb < 2048 ? Yb += 2 : Qb < 55296 || Qb >= 57344 ? Yb += 3 : (Vb++, Yb += 4);
        return Yb
      };

    function yb(bb, Lb, Qb) {
      for (var Yb = 0, Vb = 0, Hb = Lb.length; Vb < Hb; Vb++)(Yb = Lb.charCodeAt(Vb)) < 128 ? bb[Qb.offset++] = Yb : Yb < 2048 ? (bb[Qb.offset] = 192 | Yb >> 6, bb[Qb.offset + 1] = 128 | 63 & Yb, Qb.offset += 2) : Yb < 55296 || Yb >= 57344 ? (bb[Qb.offset] = 224 | Yb >> 12, bb[Qb.offset + 1] = 128 | Yb >> 6 & 63, bb[Qb.offset + 2] = 128 | 63 & Yb, Qb.offset += 3) : (Vb++, Yb = 65536 + ((1023 & Yb) << 10 | 1023 & Lb.charCodeAt(Vb)), bb[Qb.offset] = 240 | Yb >> 18, bb[Qb.offset + 1] = 128 | Yb >> 12 & 63, bb[Qb.offset + 2] = 128 | Yb >> 6 & 63, bb[Qb.offset + 3] = 128 | 63 & Yb, Qb.offset += 4)
    }

    function Wb(bb, Lb, Qb) {
      bb[Qb.offset++] = 255 & Lb
    }

    function Db(bb, Lb, Qb) {
      bb[Qb.offset++] = 255 & Lb, bb[Qb.offset++] = Lb >> 8 & 255
    }

    function Ub(bb, Lb, Qb) {
      bb[Qb.offset++] = 255 & Lb, bb[Qb.offset++] = Lb >> 8 & 255
    }

    function Zb(bb, Lb, Qb) {
      bb[Qb.offset++] = 255 & Lb, bb[Qb.offset++] = Lb >> 8 & 255, bb[Qb.offset++] = Lb >> 16 & 255, bb[Qb.offset++] = Lb >> 24 & 255
    }

    function nb(bb, Lb, Qb) {
      const Yb = Lb >> 24,
        Vb = Lb >> 16,
        Hb = Lb >> 8,
        Sb = Lb;
      bb[Qb.offset++] = 255 & Sb, bb[Qb.offset++] = 255 & Hb, bb[Qb.offset++] = 255 & Vb, bb[Qb.offset++] = 255 & Yb
    }

    function vb(bb, Lb, Qb) {
      const Yb = Math.floor(Lb / Math.pow(2, 32));
      nb(bb, Lb >>> 0, Qb), nb(bb, Yb, Qb)
    }

    function Rb(bb, Lb, Qb) {
      const Yb = Lb / Math.pow(2, 32) | 0;
      nb(bb, Lb >>> 0, Qb), nb(bb, Yb, Qb)
    }

    function db(bb, Lb, Qb) {
      Cb[0] = Lb, Zb(bb, tb[0], Qb)
    }

    function bL(bb, Lb, Qb) {
      qb[0] = Lb, Zb(bb, tb[0], Qb), Zb(bb, tb[1], Qb)
    }
    const LL = {
        int8: Wb,
        uint8: function(bb, Lb, Qb) {
          bb[Qb.offset++] = 255 & Lb
        },
        int16: Db,
        uint16: Ub,
        int32: Zb,
        uint32: nb,
        int64: vb,
        uint64: Rb,
        bigint64: function(bb, Lb, Qb) {
          ub[0] = BigInt.asIntN(64, Lb), Zb(bb, tb[0], Qb), Zb(bb, tb[1], Qb)
        },
        biguint64: function(bb, Lb, Qb) {
          ub[0] = BigInt.asIntN(64, Lb), Zb(bb, tb[0], Qb), Zb(bb, tb[1], Qb)
        },
        float32: db,
        float64: bL,
        boolean: function(bb, Lb, Qb) {
          bb[Qb.offset++] = Lb ? 1 : 0
        },
        string: function(bb, Lb, Qb) {
          Lb || (Lb = "");
          let Yb = cb(Lb, "utf8"),
            Vb = 0;
          if (Yb < 32) bb[Qb.offset++] = 160 | Yb, Vb = 1;
          else if (Yb < 256) bb[Qb.offset++] = 217, bb[Qb.offset++] = Yb, Vb = 2;
          else if (Yb < 65536) bb[Qb.offset++] = 218, Ub(bb, Yb, Qb), Vb = 3;
          else {
            if (!(Yb < 4294967296)) throw new Error("String too long");
            bb[Qb.offset++] = 219, nb(bb, Yb, Qb), Vb = 5
          }
          return yb(bb, Lb, Qb), Vb + Yb
        },
        number: function bb(Lb, Qb, Yb) {
          return isNaN(Qb) ? bb(Lb, 0, Yb) : isFinite(Qb) ? Qb !== (0 | Qb) ? Math.abs(Qb) <= 34028235e31 && (Cb[0] = Qb, Math.abs(Math.abs(Cb[0]) - Math.abs(Qb)) < 1e-4) ? (Lb[Yb.offset++] = 202, db(Lb, Qb, Yb), 5) : (Lb[Yb.offset++] = 203, bL(Lb, Qb, Yb), 9) : Qb >= 0 ? Qb < 128 ? (Lb[Yb.offset++] = 255 & Qb, 1) : Qb < 256 ? (Lb[Yb.offset++] = 204, Lb[Yb.offset++] = 255 & Qb, 2) : Qb < 65536 ? (Lb[Yb.offset++] = 205, Ub(Lb, Qb, Yb), 3) : Qb < 4294967296 ? (Lb[Yb.offset++] = 206, nb(Lb, Qb, Yb), 5) : (Lb[Yb.offset++] = 207, Rb(Lb, Qb, Yb), 9) : Qb >= -32 ? (Lb[Yb.offset++] = 224 | Qb + 32, 1) : Qb >= -128 ? (Lb[Yb.offset++] = 208, Wb(Lb, Qb, Yb), 2) : Qb >= -32768 ? (Lb[Yb.offset++] = 209, Db(Lb, Qb, Yb), 3) : Qb >= -2147483648 ? (Lb[Yb.offset++] = 210, Zb(Lb, Qb, Yb), 5) : (Lb[Yb.offset++] = 211, vb(Lb, Qb, Yb), 9) : bb(Lb, Qb > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, Yb)
        },
        utf8Write: yb,
        utf8Length: cb
      },
      QL = new ArrayBuffer(8),
      YL = new Int32Array(QL),
      VL = new Float32Array(QL),
      HL = new Float64Array(QL),
      SL = new BigUint64Array(QL),
      rL = new BigInt64Array(QL);

    function fL(bb, Lb, Qb) {
      Qb > bb.length - Lb.offset && (Qb = bb.length - Lb.offset);
      for (var Yb = "", Vb = 0, Hb = Lb.offset, Sb = Lb.offset + Qb; Hb < Sb; Hb++) {
        var rb = bb[Hb];
        if (0 !== (128 & rb))
          if (192 !== (224 & rb))
            if (224 !== (240 & rb)) {
              if (240 !== (248 & rb)) {
                console.error("decode.utf8Read(): Invalid byte " + rb + " at offset " + Hb + ". Skip to end of string: " + (Lb.offset + Qb));
                break
              }(Vb = (7 & rb) << 18 | (63 & bb[++Hb]) << 12 | (63 & bb[++Hb]) << 6 | 63 & bb[++Hb]) >= 65536 ? (Vb -= 65536, Yb += String.fromCharCode(55296 + (Vb >>> 10), 56320 + (1023 & Vb))) : Yb += String.fromCharCode(Vb)
            } else Yb += String.fromCharCode((15 & rb) << 12 | (63 & bb[++Hb]) << 6 | 63 & bb[++Hb]);
        else Yb += String.fromCharCode((31 & rb) << 6 | 63 & bb[++Hb]);
        else Yb += String.fromCharCode(rb)
      }
      return Lb.offset += Qb, Yb
    }

    function mL(bb, Lb) {
      return AL(bb, Lb) << 24 >> 24
    }

    function AL(bb, Lb) {
      return bb[Lb.offset++]
    }

    function FL(bb, Lb) {
      return wL(bb, Lb) << 16 >> 16
    }

    function wL(bb, Lb) {
      return bb[Lb.offset++] | bb[Lb.offset++] << 8
    }

    function XL(bb, Lb) {
      return bb[Lb.offset++] | bb[Lb.offset++] << 8 | bb[Lb.offset++] << 16 | bb[Lb.offset++] << 24
    }

    function GL(bb, Lb) {
      return XL(bb, Lb) >>> 0
    }

    function TL(bb, Lb) {
      return YL[0] = XL(bb, Lb), VL[0]
    }

    function kL(bb, Lb) {
      return YL[0] = XL(bb, Lb), YL[1] = XL(bb, Lb), HL[0]
    }

    function iL(bb, Lb) {
      const Qb = GL(bb, Lb);
      return XL(bb, Lb) * Math.pow(2, 32) + Qb
    }

    function aL(bb, Lb) {
      const Qb = GL(bb, Lb);
      return GL(bb, Lb) * Math.pow(2, 32) + Qb
    }
    const lL = {
        utf8Read: fL,
        int8: mL,
        uint8: AL,
        int16: FL,
        uint16: wL,
        int32: XL,
        uint32: GL,
        float32: TL,
        float64: kL,
        int64: iL,
        uint64: aL,
        bigint64: function(bb, Lb) {
          return YL[0] = XL(bb, Lb), YL[1] = XL(bb, Lb), rL[0]
        },
        biguint64: function(bb, Lb) {
          return YL[0] = XL(bb, Lb), YL[1] = XL(bb, Lb), SL[0]
        },
        boolean: function(bb, Lb) {
          return AL(bb, Lb) > 0
        },
        string: function(bb, Lb) {
          const Qb = bb[Lb.offset++];
          let Yb;
          return Qb < 192 ? Yb = 31 & Qb : 217 === Qb ? Yb = AL(bb, Lb) : 218 === Qb ? Yb = wL(bb, Lb) : 219 === Qb && (Yb = GL(bb, Lb)), fL(bb, Lb, Yb)
        },
        number: function(bb, Lb) {
          const Qb = bb[Lb.offset++];
          return Qb < 128 ? Qb : 202 === Qb ? TL(bb, Lb) : 203 === Qb ? kL(bb, Lb) : 204 === Qb ? AL(bb, Lb) : 205 === Qb ? wL(bb, Lb) : 206 === Qb ? GL(bb, Lb) : 207 === Qb ? aL(bb, Lb) : 208 === Qb ? mL(bb, Lb) : 209 === Qb ? FL(bb, Lb) : 210 === Qb ? XL(bb, Lb) : 211 === Qb ? iL(bb, Lb) : Qb > 223 ? -1 * (255 - Qb + 1) : void 0
        },
        stringCheck: function(bb, Lb) {
          const Qb = bb[Lb.offset];
          return Qb < 192 && Qb > 160 || 217 === Qb || 218 === Qb || 219 === Qb
        }
      },
      NL = {},
      sL = new Map;

    function xL(bb, Lb) {
      Lb.constructor && (Object.prototype.hasOwnProperty.call(Lb, "constructor") && null == Lb.constructor[Symbol.metadata] && Hb(Lb.constructor), sL.set(Lb.constructor, bb), NL[bb] = Lb), Lb.encode && (LL[bb] = Lb.encode), Lb.decode && (lL[bb] = Lb.decode)
    }

    function zL(bb) {
      for (const Lb in bb) xL(Lb, bb[Lb]);
      return bb => NY(bb)
    }
    const PL = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function gL() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function JL(bb) {
      return bb._stream ??= gL()
    }

    function eL(bb, Lb, Qb) {
      0 === Lb.activeViews.size && JL(bb).broadcastPending.add(Qb)
    }

    function KL(bb, Lb, Qb, Yb) {
      const Hb = bb._stream;
      if (void 0 === Hb) return !0;
      let Sb = !1;
      return Hb.broadcastPending.delete(Yb) ? Sb = !0 : Hb.sentBroadcast.delete(Yb) && Hb.broadcastDeletes.add(Yb), Lb.forEachActiveView((bb => {
        const Lb = Hb.pendingByView.get(bb.id);
        if (Lb?.has(Yb)) return Lb.delete(Yb), void(Sb = !0);
        const rb = Hb.sentByView.get(bb.id);
        if (rb?.has(Yb)) {
          rb.delete(Yb);
          let Lb = bb.changes.get(Qb);
          void 0 === Lb && (Lb = new Map, bb.changes.set(Qb, Lb)), Lb.set(Yb, Vb.DELETE)
        }
      })), Sb
    }

    function pL(bb, Lb) {
      const Qb = bb._stream?.pendingByView;
      if (void 0 === Qb) return !1;
      for (const [Yb, Vb] of Qb)
        if (Vb.size > 0 && void 0 !== Lb.activeViews.get(Yb)?.deref()) return !0;
      return !1
    }

    function ML(bb) {
      const Lb = bb._stream;
      return void 0 !== Lb && (Lb.broadcastPending.size > 0 || Lb.broadcastDeletes.size > 0)
    }

    function oL(bb, Lb, Qb) {
      const Yb = JL(bb);
      let Vb = Yb.pendingByView.get(Lb);
      void 0 === Vb && (Vb = new Set, Yb.pendingByView.set(Lb, Vb)), Vb.add(Qb)
    }

    function jL(bb, Lb) {
      const Qb = bb._stream;
      void 0 !== Qb && (Qb.pendingByView.delete(Lb), Qb.sentByView.delete(Lb), Qb.priorityByView?.delete(Lb))
    }
    const IL = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function EL(bb) {
      if (null == bb || "object" !== typeof bb) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Lb,
        max: Qb
      } = bb;
      if ("number" !== typeof Lb || "number" !== typeof Qb || !(Qb > Lb) || !Number.isFinite(Lb) || !Number.isFinite(Qb)) throw new Error(`t.quantized(): require finite min < max (got min=${Lb}, max=${Qb}).`);
      const Yb = bb.bits ?? 16;
      if (8 !== Yb && 16 !== Yb && 32 !== Yb) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${Yb}).`);
      const Vb = bb.mode ?? "clamp";
      if ("clamp" !== Vb && "wrap" !== Vb) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Vb)}).`);
      const Hb = "wrap" === Vb,
        Sb = Math.pow(2, Yb);
      return {
        min: Lb,
        max: Qb,
        bits: Yb,
        wrap: Hb,
        wire: IL[Yb],
        range: Qb - Lb,
        span: Hb ? Sb : Lb === -Qb ? Sb - 2 : Sb - 1
      }
    }

    function OL(bb) {
      return null !== bb && "object" === typeof bb && void 0 !== bb.quantized
    }

    function BL(bb, Lb) {
      if (bb.wrap) {
        if (!Number.isFinite(Lb)) return 0;
        const Qb = bb.range;
        let Yb = (Lb - bb.min) % Qb;
        Yb < 0 && (Yb += Qb);
        const Vb = bb.span;
        return Math.floor(Yb / Qb * Vb + .5) % Vb
      }
      if (Lb !== Lb) return 0;
      const Qb = Lb < bb.min ? bb.min : Lb > bb.max ? bb.max : Lb;
      return Math.floor((Qb - bb.min) / bb.range * bb.span + .5)
    }

    function hL(bb, Lb) {
      return bb.min + Lb / bb.span * bb.range
    }

    function tL(bb) {
      const Lb = LL[bb.wire];
      return (Qb, Yb, Vb) => Lb(Qb, BL(bb, Yb), Vb)
    }
    class CL {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(bb) {
        const Lb = Object.getPrototypeOf(bb);
        if (Lb !== KY) {
          let Qb = CL.inheritedTypes.get(Lb);
          Qb || (Qb = new Set, CL.inheritedTypes.set(Lb, Qb)), Qb.add(bb)
        }
      }
      static cache(bb) {
        let Lb = CL.cachedContexts.get(bb);
        return Lb || (Lb = new CL(bb), CL.cachedContexts.set(bb, Lb)), Lb
      }
      constructor(bb) {
        bb && this.discoverTypes(bb)
      }
      has(bb) {
        return this.schemas.has(bb)
      }
      get(bb) {
        return this.types[bb]
      }
      add(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(bb) && (this.types[Lb] = bb, null == bb[Symbol.metadata] && UL.initialize(bb), this.schemas.set(bb, Lb), !0)
      }
      getTypeId(bb) {
        return this.schemas.get(bb)
      }
      discoverTypes(bb) {
        if (!this.add(bb)) return;
        CL.inheritedTypes.get(bb)?.forEach((bb => {
          this.discoverTypes(bb)
        }));
        let Lb = bb;
        for (;
          (Lb = Object.getPrototypeOf(Lb)) && Lb !== KY && Lb !== Function.prototype;) this.discoverTypes(Lb);
        const Qb = bb[Symbol.metadata];
        (Qb[Kb] || Qb[Eb]) && (this.hasFilters = !0);
        for (const Yb in Qb) {
          const bb = Qb[Yb].type;
          if ("string" !== typeof bb && !OL(bb))
            if ("function" === typeof bb) this.discoverTypes(bb);
            else {
              const Lb = Object.values(bb)[0];
              if ("string" === typeof Lb) continue;
              this.discoverTypes(Lb)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function qL(bb) {
      const Lb = cL(bb);
      return Lb ? {
        complexTypeKlass: NL[Lb],
        childType: bb[Lb]
      } : {
        complexTypeKlass: !1,
        childType: bb
      }
    }

    function uL(bb, Lb) {
      const Qb = yL(bb),
        Yb = cL(Qb),
        Vb = Yb && cL(Qb[Yb]);
      if (Vb) throw new Error(`${Lb?`${Lb}: `:""}@colyseus/schema: nested collections are not supported ("${Yb}" of "${Vb}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Vb} in a Schema class.`);
      return Qb
    }

    function cL(bb) {
      return "object" === typeof bb && null !== bb ? Object.keys(bb).find((bb => void 0 !== NL[bb])) : void 0
    }

    function yL(bb) {
      if ("object" !== typeof bb || null === bb) return bb;
      if (Array.isArray(bb)) return {
        array: yL(bb[0])
      };
      const Lb = function(bb) {
        const Lb = Object.keys(bb),
          Qb = Lb.filter((bb => /\d+/.test(bb)));
        if (Qb.length > 0 && Qb.length === Lb.length / 2 && bb[bb[Qb[0]]] == Qb[0]) return "number";
        if (Lb.length > 0 && Lb.every((Lb => bb[Lb] === Lb))) return "string"
      }(bb);
      if (Lb) return Lb;
      if (OL(bb)) return "string" === typeof bb.quantized.wire ? bb : {
        quantized: EL(bb.quantized)
      };
      if (void 0 !== bb.type) return yL(bb.type);
      const Qb = cL(bb);
      return Qb && (bb[Qb] = yL(bb[Qb])), bb
    }
    const WL = [eb, Mb, ob, jb, Ib, Eb, gb];

    function DL(bb, Lb, Qb) {
      bb[Lb] || Object.defineProperty(bb, Lb, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), bb[Lb].push(Qb)
    }
    const UL = {
        addField(bb, Lb, Qb, Yb, Vb) {
          if (Lb >= 63) throw new Error(`Can't define field '${Qb}'.\nSchema instances may only have up to 63 fields.`);
          bb[Lb] = Object.assign(bb[Lb] || {}, {
            type: Yb,
            index: Lb,
            name: Qb
          }), Object.defineProperty(bb, zb, {
            value: bb[zb] || {},
            enumerable: !1,
            configurable: !0
          }), bb[zb][Qb] = Vb || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(bb, Jb, {
            value: Lb,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(bb, Qb, {
            value: Lb,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof bb[Lb].type || OL(bb[Lb].type) || (void 0 === bb[eb] && Object.defineProperty(bb, eb, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), bb[eb].push(Lb));
          const Hb = bb[Lb].type;
          if (Hb && "object" === typeof Hb && void 0 !== Hb.stream) {
            if (void 0 !== Hb.array) throw new Error(PL);
            bb[Lb].stream = !0, bb[Eb] || Object.defineProperty(bb, Eb, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), bb[Eb].includes(Lb) || bb[Eb].push(Lb);
            const Vb = Yb?.priority;
            "function" === typeof Vb && UL.setStreamPriority(bb, Qb, Vb)
          }
        },
        setTag(bb, Lb, Qb) {
          const Yb = bb[Lb];
          if (bb[Yb].tag = Qb, bb[Kb] || (Object.defineProperty(bb, Kb, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(bb, pb, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), bb[Kb].push(Yb), Qb < 0) bb[pb][Qb] || (bb[pb][Qb] = []), bb[pb][Qb].push(Yb);
          else
            for (let Vb = Qb; Vb > 0; Vb &= Vb - 1) {
              const Lb = Vb & -Vb;
              bb[pb][Lb] || (bb[pb][Lb] = []), bb[pb][Lb].push(Yb)
            }
        },
        setUnreliable(bb, Lb) {
          const Qb = bb[Lb];
          if ("string" !== typeof bb[Qb].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Lb}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          bb[Qb].unreliable = !0, bb[Mb] || Object.defineProperty(bb, Mb, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), bb[Mb].push(Qb)
        },
        setPatchOnly(bb, Lb) {
          const Qb = bb[Lb];
          if (bb[Qb].fullStateOnly) throw new Error(`field "${Lb}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          bb[Qb].patchOnly = !0, DL(bb, ob, Qb), DL(bb, jb, Qb)
        },
        setDeprecated(bb, Lb) {
          const Qb = bb[Lb];
          bb[Qb].deprecated = !0, DL(bb, jb, Qb), Object.defineProperty(bb, Qb, {
            value: bb[Qb],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(bb, Lb) {
          const Qb = bb[Lb];
          if (bb[Qb].patchOnly) throw new Error(`field "${Lb}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          bb[Qb].fullStateOnly = !0, DL(bb, Ib, Qb)
        },
        setStream(bb, Lb) {
          const Qb = bb[Lb];
          bb[Qb].stream = !0, bb[Eb] || Object.defineProperty(bb, Eb, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), bb[Eb].push(Qb)
        },
        setStreamPriority(bb, Lb, Qb) {
          const Yb = bb[Lb];
          bb[Ob] || Object.defineProperty(bb, Ob, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), bb[Ob][Yb] = Qb
        },
        getStreamPriority: (bb, Lb) => bb?.[Ob]?.[Lb],
        defineField(bb, Lb, Qb, Yb, Vb) {
          const Hb = uL(Vb, `${bb.name}.${Yb}`),
            {
              complexTypeKlass: Sb,
              childType: rb
            } = qL(Hb);
          UL.addField(Lb, Qb, Yb, Hb, xY(Yb, Qb, rb, Sb)), Lb[zb][Yb] && Object.defineProperty(bb.prototype, Yb, Lb[zb][Yb]), ("string" === typeof Hb || OL(Hb)) && (Lb[gb] || Object.defineProperty(Lb, gb, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Lb[gb][Qb] = "string" === typeof Hb ? LL[Hb] : tL(Hb.quantized))
        },
        setFields(bb, Lb) {
          const Qb = bb.prototype.constructor;
          CL.register(Qb);
          const Yb = Object.getPrototypeOf(Qb),
            Vb = Yb && Yb[Symbol.metadata],
            Hb = UL.initialize(Qb);
          Qb[fb] || (Qb[fb] = KY[fb]), Qb[mb] || (Qb[mb] = KY[mb]), Qb[Ab] || (Qb[Ab] = KY[Ab]), Qb.prototype.toJSON || (Qb.prototype.toJSON = KY.prototype.toJSON);
          let Sb = Hb[Jb] ?? (Vb && Vb[Jb]) ?? -1;
          Sb++, Hb[gb] || Object.defineProperty(Hb, gb, {
            value: Vb?.[gb] ? [...Vb[gb]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const rb in Lb) {
            if (void 0 !== Hb[rb]) throw new Error(`@colyseus/schema: Duplicate '${rb}' definition on '${Qb.name||"(anonymous)"}'.`);
            UL.defineField(Qb, Hb, Sb, rb, Lb[rb]), Sb++
          }
          return bb
        },
        isDeprecated: (bb, Lb) => !0 === bb[Lb].deprecated,
        initialize(bb) {
          const Lb = Object.getPrototypeOf(bb),
            Qb = Lb[Symbol.metadata];
          let Yb = bb[Symbol.metadata] ?? Object.create(null);
          if (Lb !== KY && Yb === Qb && (Yb = Object.create(null), Qb)) {
            Object.setPrototypeOf(Yb, Qb), Object.defineProperty(Yb, Jb, {
              value: Qb[Jb],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Qb[Kb] && (Object.defineProperty(Yb, Kb, {
              value: [...Qb[Kb]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(Yb, pb, {
              value: {
                ...Qb[pb]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const bb of WL) {
              const Lb = Qb[bb];
              void 0 !== Lb && Object.defineProperty(Yb, bb, {
                value: [...Lb],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(Yb, zb, {
              value: {
                ...Qb[zb]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(bb, Symbol.metadata, {
            value: Yb,
            writable: !1,
            configurable: !0
          }), Yb
        },
        isValidInstance: bb => bb.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(bb.constructor[Symbol.metadata], Jb),
        getFields(bb) {
          const Lb = bb[Symbol.metadata],
            Qb = {};
          for (let Yb = 0; Yb <= Lb[Jb]; Yb++) Qb[Lb[Yb].name] = Lb[Yb].type;
          return Qb
        },
        hasViewTagAtIndex: (bb, Lb) => bb?.[Kb]?.includes(Lb),
        hasUnreliableAtIndex: (bb, Lb) => bb?.[Mb]?.includes(Lb),
        hasPatchOnlyAtIndex: (bb, Lb) => bb?.[ob]?.includes(Lb),
        hasFullStateOnlyAtIndex: (bb, Lb) => bb?.[Ib]?.includes(Lb),
        hasStreamAtIndex: (bb, Lb) => bb?.[Eb]?.includes(Lb)
      },
      ZL = (bb, Lb, Qb) => bb(Lb, Qb);
    class nL {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(bb) {
        this.ops = new Uint8Array(Math.max(bb + 1, 1))
      }
      record(bb, Lb) {
        const Qb = this.ops[bb];
        0 === Qb ? this.ops[bb] = Lb : (Qb === Vb.DELETE || Qb === Vb.ADD && Lb === Vb.DELETE_AND_ADD) && (this.ops[bb] = Vb.DELETE_AND_ADD), bb < 32 ? this.dirtyLow |= 1 << bb : this.dirtyHigh |= 1 << bb - 32
      }
      recordDelete(bb, Lb) {
        this.ops[bb] = Lb, bb < 32 ? this.dirtyLow |= 1 << bb : this.dirtyHigh |= 1 << bb - 32
      }
      recordRaw(bb, Lb) {
        this.record(bb, Lb)
      }
      operationAt(bb) {
        const Lb = this.ops[bb];
        return 0 === Lb ? void 0 : Lb
      }
      setOperationAt(bb, Lb) {
        this.ops[bb] = Lb
      }
      forEach(bb) {
        this.forEachWithCtx(bb, ZL)
      }
      forEachWithCtx(bb, Lb) {
        let Qb = this.dirtyLow,
          Yb = this.dirtyHigh;
        const Vb = this.ops;
        for (; 0 !== Qb;) {
          const Yb = Qb & -Qb,
            Hb = 31 - Math.clz32(Yb);
          Qb ^= Yb, Lb(bb, Hb, Vb[Hb])
        }
        for (; 0 !== Yb;) {
          const Qb = Yb & -Yb,
            Hb = 31 - Math.clz32(Qb) + 32;
          Yb ^= Qb, Lb(bb, Hb, Vb[Hb])
        }
      }
      size() {
        return RL(this.dirtyLow) + RL(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class vL {
      hG = new Map;
      pureOps = [];
      record(bb, Lb) {
        const Qb = this.hG.get(bb);
        void 0 === Qb ? this.hG.set(bb, Lb) : (Qb === Vb.DELETE || Qb === Vb.ADD && Lb === Vb.DELETE_AND_ADD) && this.hG.set(bb, Vb.DELETE_AND_ADD)
      }
      recordDelete(bb, Lb) {
        this.hG.set(bb, Lb)
      }
      recordRaw(bb, Lb) {
        this.hG.set(bb, Lb)
      }
      recordPure(bb) {
        this.pureOps.push([this.hG.size, bb])
      }
      operationAt(bb) {
        return this.hG.get(bb)
      }
      setOperationAt(bb, Lb) {
        this.hG.has(bb) && this.hG.set(bb, Lb)
      }
      forEach(bb) {
        this.forEachWithCtx(bb, ZL)
      }
      forEachWithCtx(bb, Lb) {
        const Qb = this.pureOps;
        if (Qb.length > 0) {
          let Yb = 0,
            Vb = 0;
          for (const [Hb, Sb] of this.hG) {
            for (; Yb < Qb.length && Qb[Yb][0] <= Vb;) {
              const Vb = Qb[Yb++][1];
              Lb(bb, -Vb, Vb)
            }
            Lb(bb, Hb, Sb), Vb++
          }
          for (; Yb < Qb.length;) {
            const Vb = Qb[Yb++][1];
            Lb(bb, -Vb, Vb)
          }
        } else
          for (const [Yb, Vb] of this.hG) Lb(bb, Yb, Vb)
      }
      size() {
        return this.hG.size + this.pureOps.length
      }
      has() {
        return this.hG.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.hG.clear(), this.pureOps.length = 0
      }
      shift(bb) {
        const Lb = new Map;
        for (const [Qb, Yb] of this.hG) Lb.set(Qb + bb, Yb);
        this.hG = Lb
      }
    }

    function RL(bb) {
      return 16843009 * ((bb = (858993459 & (bb -= bb >>> 1 & 1431655765)) + (bb >>> 2 & 858993459)) + (bb >>> 4) & 252645135) >>> 24
    }

    function dL(bb) {
      if (void 0 === bb) return 0;
      let Lb = 0;
      for (let Qb = 0, Yb = bb.length; Qb < Yb; Qb++) {
        const Yb = bb[Qb];
        Yb < 32 && (Lb |= 1 << Yb)
      }
      return Lb
    }

    function bQ(bb) {
      const Lb = bb.constructor;
      if (Object.prototype.hasOwnProperty.call(Lb, Pb)) return Lb[Pb];
      const Qb = Lb[Symbol.metadata],
        Yb = UL.isValidInstance(bb),
        Vb = (Qb?.[Kb]?.length ?? 0) > 0,
        Hb = function(bb) {
          const Lb = [],
            Qb = [],
            Yb = [],
            Vb = [],
            Hb = bb?.[Jb];
          if (void 0 === Hb) return {
            names: Lb,
            types: Qb,
            tags: Yb,
            encoders: Vb
          };
          const Sb = bb[gb];
          for (let rb = 0; rb <= Hb; rb++) {
            const Hb = bb[rb];
            void 0 !== Hb ? (Lb[rb] = Hb.name, Qb[rb] = Hb.type, Yb[rb] = Hb.tag, Vb[rb] = Sb?.[rb]) : (Lb[rb] = void 0, Qb[rb] = void 0, Yb[rb] = void 0, Vb[rb] = void 0)
          }
          return {
            names: Lb,
            types: Qb,
            tags: Yb,
            encoders: Vb
          }
        }(Qb),
        Sb = Yb && !Vb ? void 0 : Lb[Fb],
        rb = {
          encoder: Lb[mb],
          filter: Sb,
          metadata: Qb,
          isSchema: Yb,
          filterBitmask: Yb ? dL(Qb?.[Kb]) : 0,
          hasAnyFullStateOnly: (Qb?.[Ib]?.length ?? 0) > 0,
          hasAnyUnreliable: (Qb?.[Mb]?.length ?? 0) > 0,
          hasAnyStream: (Qb?.[Eb]?.length ?? 0) > 0,
          hasAnyView: Vb,
          fullStateOnlyBitmask: dL(Qb?.[Ib]),
          unreliableBitmask: dL(Qb?.[Mb]),
          streamBitmask: dL(Qb?.[Eb]),
          names: Hb.names,
          types: Hb.types,
          tags: Hb.tags,
          encoders: Hb.encoders
        };
      return Object.defineProperty(Lb, Pb, {
        value: rb,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), rb
    }

    function LQ(bb, Lb) {
      if (void 0 !== bb.parentRef && Lb(bb.parentRef, bb._parentIndex)) return !0;
      for (let Qb = bb.extraParents; void 0 !== Qb; Qb = Qb.next)
        if (Lb(Qb.ref, Qb.index)) return !0;
      return !1
    }
    const QQ = (bb, Lb) => {
        bb.isFieldUnreliable(Lb) ? bb.ensureUnreliableRecorder().record(Lb, Vb.ADD) : bb.record(Lb, Vb.ADD)
      },
      YQ = (bb, Lb) => bb(Lb);

    function VQ(bb, Lb, Qb) {
      const Yb = bb.refTarget;
      if (void 0 !== Yb[kb]) {
        if (bb.isPatchOnly) return;
        if (Array.isArray(Yb.items)) {
          const bb = Yb.items;
          for (let Yb = 0, Vb = bb.length; Yb < Vb; Yb++) void 0 !== bb[Yb] && Qb(Lb, Yb)
        } else if (void 0 !== Yb.journal)
          for (const [bb, Vb] of Yb.journal.keyByIndex) Yb.$items.has(Vb) && Qb(Lb, bb);
        else if (void 0 !== Yb.$items)
          for (const bb of Yb.$items.keys()) Qb(Lb, bb)
      } else {
        const Vb = bb.metadata;
        if (!Vb) return;
        const Hb = Vb[Jb] ?? -1,
          Sb = Vb[jb],
          rb = bb.encDescriptor.names;
        for (let bb = 0; bb <= Hb; bb++) {
          const Vb = rb[bb];
          if (void 0 === Vb) continue;
          if (Sb && Sb.includes(bb)) continue;
          const Hb = Yb[Vb];
          void 0 !== Hb && null !== Hb && Qb(Lb, bb)
        }
      }
    }

    function HQ(bb, Lb, Qb, Yb) {
      ! function(bb, Lb, Qb) {
        if (!Lb) return;
        const Yb = Lb[Tb],
          Vb = !Yb._isSchema;
        let Hb;
        Vb ? (Lb = Yb.parent, Qb = Yb.parentIndex, Hb = Lb?.[Tb].metadata) : Hb = Yb.metadata;
        const Sb = (Hb?.[ob]?.includes(Qb) ? PQ : 0) | (Hb?.[Ib]?.includes(Qb) ? gQ : 0),
          rb = Yb.flags & KQ | Sb,
          fb = bb.flags;
        bb.flags = fb | rb;
        rb & ~fb & gQ && (bb.reset(), bb.unreliableRecorder?.reset());
        const mb = bb.root?.types;
        if (!mb?.hasFilters) return;
        const Ab = Hb?.[Kb]?.includes(Qb) ?? !1,
          Fb = Hb?.[Eb]?.includes(Qb) ?? !1,
          wb = Yb.isFiltered || Ab || Fb;
        if (bb.isFiltered = wb, Fb && !Vb) {
          bb.isStreamCollection = !0;
          const Lb = JL(bb.ref);
          if (void 0 === Lb.priority) {
            const bb = UL.getStreamPriority(Hb, Qb);
            void 0 !== bb && (Lb.priority = bb)
          }
          bb.root?.registerStream(bb.ref)
        }
        if (wb) {
          const Lb = rQ(bb);
          bb.isVisibilitySharedWithParent = Yb.isFiltered && Lb && !Fb && (!Ab || Vb && Hb[Qb].tag !== GY)
        }
      }(bb, Lb, Qb), bb.isFullStateOnly || (bb.has() && bb.root?.enqueueChangeTree(bb), bb.unreliableRecorder?.has() && bb.root?.enqueueUnreliable(bb), bb.has() || bb.unreliableRecorder?.has() || bb.root?.enqueueChangeTree(bb))
    }

    function SQ(bb) {
      const Lb = bb.pendingFilterRefresh;
      for (let Qb = 0; Qb < Lb.length; Qb++) {
        const bb = Lb[Qb];
        0 !== (bb.flags & eQ) && fQ(bb)
      }
      Lb.length = 0
    }

    function rQ(bb) {
      return bb._isSchema || "string" !== typeof bb.refTarget[kb]
    }

    function fQ(bb) {
      bb.flags &= ~eQ;
      const Lb = bb.root;
      if (void 0 === Lb || void 0 === bb.parentRef) return;
      const Qb = rQ(bb);
      let Yb = XQ(bb, bb.parentRef, bb._parentIndex, Qb);
      for (let Hb = bb.extraParents; void 0 !== Hb && Yb !== wQ; Hb = Hb.next) Yb |= XQ(bb, Hb.ref, Hb.index, Qb);
      if (0 === Yb) return;
      bb.isVisibilitySharedWithParent = 0 !== (Yb & FQ);
      const Vb = 0 === (Yb & AQ);
      Vb !== bb.isFiltered && (bb.isFiltered = Vb, Vb || bb.isFullStateOnly || (bb.forEachLiveWithCtx(bb, QQ), bb.has() && Lb.enqueueChangeTree(bb), bb.unreliableRecorder?.has() && Lb.enqueueUnreliable(bb)), bb.forEachChildWithCtx(bb, GQ))
    }
    const mQ = 1,
      AQ = 2,
      FQ = 4,
      wQ = mQ | AQ | FQ;

    function XQ(bb, Lb, Qb, Yb) {
      const Vb = Lb[Tb];
      if (Vb.root !== bb.root || ! function(bb, Lb, Qb) {
          const Yb = Lb.refTarget;
          if (Lb.isArray) {
            const Lb = Yb.items,
              Vb = Lb[Qb];
            if (void 0 !== Vb && Vb[Tb] === bb) return !0;
            for (let Qb = 0, Yb = Lb.length; Qb < Yb; Qb++) {
              const Yb = Lb[Qb];
              if (void 0 !== Yb && Yb[Tb] === bb) return !0
            }
            return !1
          }
          const Vb = Lb.getValue(Qb);
          return void 0 !== Vb && Vb[Tb] === bb
        }(bb, Vb, Qb)) return 0;
      Vb.flags & eQ && fQ(Vb);
      let Hb = mQ;
      if (Vb._isSchema) {
        void 0 !== Vb.encDescriptor.tags[Qb] || Vb.isFieldStream(Qb) || (Vb.isFiltered ? Yb && (Hb |= FQ) : Hb |= AQ)
      } else if (Vb.isFiltered) {
        if (Yb && !Vb.isStreamCollection) {
          const bb = Vb.parent?.[Tb];
          (bb?._isSchema ? bb.encDescriptor.tags[Vb.parentIndex] : void 0) !== GY && (Hb |= FQ)
        }
      } else Hb |= AQ;
      return Hb
    }
    const GQ = (bb, Lb, Qb) => {
      fQ(Lb)
    };

    function TQ(bb, Lb, Qb, Yb) {
      if (bb.addParent(Lb, Yb), !Qb) return;
      const Vb = Qb.add(bb);
      Qb !== bb.root && (bb.root = Qb, HQ(bb, Lb, Yb));
      const Hb = Lb?.[Tb];
      if (void 0 !== Hb && void 0 !== Hb.subscribedViews && void 0 !== Lb[kb] && function(bb, Lb, Qb, Yb) {
          const Vb = bb.subscribedViews;
          if (void 0 === Vb) return;
          const Hb = bb.isStreamCollection,
            Sb = Hb ? bb.ref : void 0,
            rb = Hb ? void 0 : Qb[Tb];
          for (let fb = 0, mb = Vb.length; fb < mb; fb++) {
            let bb = Vb[fb];
            for (; 0 !== bb;) {
              const Qb = bb & -bb;
              bb ^= Qb;
              const mb = 32 * fb + (31 - Math.clz32(Qb)),
                Ab = Yb.activeViews.get(mb),
                Fb = Ab?.deref();
              void 0 !== Fb ? Hb ? oL(Sb, mb, Lb) : void 0 !== rb && Fb.markVisible(rb) : Vb[fb] &= ~Qb
            }
          }
        }(Hb, Yb, bb.ref, Qb), Vb) {
        let Lb = lQ[NQ];
        void 0 === Lb && (Lb = {
          parentRef: void 0,
          root: void 0
        }, lQ[NQ] = Lb), Lb.parentRef = bb.ref, Lb.root = Qb, NQ++, iQ(bb, Lb, sQ), NQ--
      }
    }

    function kQ(bb, Lb, Qb) {
      bb(Lb, Qb)
    }

    function iQ(bb, Lb, Qb) {
      const Yb = bb.refTarget;
      if (Yb[kb]) {
        if ("string" !== typeof Yb[kb]) {
          const bb = Yb.items;
          if (void 0 !== bb)
            for (let Yb = 0, Vb = bb.length; Yb < Vb; Yb++) {
              const Vb = bb[Yb];
              Vb && Qb(Lb, Vb[Tb], Yb)
            } else {
              const bb = Yb.$items,
                Vb = Yb._collectionIndexes;
              for (const Yb of bb.keys()) {
                const Hb = bb.get(Yb);
                Hb && Qb(Lb, Hb[Tb], Vb?.[Yb] ?? Yb)
              }
            }
        }
      } else {
        const Vb = bb.metadata,
          Hb = Vb?.[eb];
        if (!Hb) return;
        const Sb = bb.encDescriptor.names;
        for (let bb = 0, rb = Hb.length; bb < rb; bb++) {
          const Vb = Hb[bb],
            rb = Yb[Sb[Vb]];
          rb && Qb(Lb, rb[Tb], Vb)
        }
      }
    }

    function aQ(bb, Lb, Qb) {
      Lb.root !== bb ? Lb.setRoot(bb) : bb.add(Lb)
    }
    const lQ = [];
    let NQ = 0;

    function sQ(bb, Lb, Qb) {
      if (Lb.root === bb.root) return bb.root.add(Lb), void bb.root.moveNextToParent(Lb);
      Lb.setParent(bb.parentRef, bb.root, Qb)
    }

    function xQ(bb, Lb, Qb) {
      const Yb = (3 & Qb) << 3;
      return Qb < 4 ? bb >>> Yb & 255 : Lb >>> Yb & 255
    }
    const zQ = (bb, Lb, Qb) => bb(Lb, Qb);
    const PQ = 16,
      gQ = 32,
      JQ = 128,
      eQ = 256,
      KQ = PQ | gQ;
    class pQ {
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
      set isFiltered(bb) {
        this.flags = bb ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(bb) {
        this.flags = bb ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(bb) {
        this.flags = bb ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(bb) {
        this.flags = bb ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & PQ)
      }
      set isPatchOnly(bb) {
        this.flags = bb ? this.flags | PQ : this.flags & ~PQ
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & gQ)
      }
      set isFullStateOnly(bb) {
        this.flags = bb ? this.flags | gQ : this.flags & ~gQ
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(bb) {
        this.flags = bb ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & JQ)
      }
      set needsRestage(bb) {
        this.flags = bb ? this.flags | JQ : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new nL(this.metadata?.[Jb] ?? 0) : new vL), this.unreliableRecorder
      }
      isFieldUnreliable(bb) {
        const Lb = this.encDescriptor;
        return !!Lb.hasAnyUnreliable && (bb < 32 ? 0 !== (Lb.unreliableBitmask & 1 << bb) : UL.hasUnreliableAtIndex(this.metadata, bb))
      }
      isFieldFullStateOnly(bb) {
        if (this.isFullStateOnly) return !0;
        const Lb = this.encDescriptor;
        return !!Lb.hasAnyFullStateOnly && (bb < 32 ? 0 !== (Lb.fullStateOnlyBitmask & 1 << bb) : UL.hasFullStateOnlyAtIndex(this.metadata, bb))
      }
      isFieldStream(bb) {
        const Lb = this.encDescriptor;
        return !!Lb.hasAnyStream && (bb < 32 ? 0 !== (Lb.streamBitmask & 1 << bb) : UL.hasStreamAtIndex(this.metadata, bb))
      }
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb;
        this.ref = bb, this.refTarget = Lb;
        const Qb = bQ(bb);
        this.encDescriptor = Qb, this.metadata = Qb.metadata;
        const Yb = Qb.isSchema;
        if (this._isSchema = Yb, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, Yb) {
          const bb = this.metadata?.[Jb] ?? 0;
          bb > 7 && (this.ops = new Uint8Array(bb + 1))
        } else this.collDirty = new Map
      }
      _opAt(bb) {
        const Lb = this.ops;
        if (void 0 !== Lb) return Lb[bb];
        const Qb = (3 & bb) << 3;
        return bb < 4 ? this.opsLow >>> Qb & 255 : this.opsHigh >>> Qb & 255
      }
      _opPut(bb, Lb) {
        const Qb = this.ops;
        if (void 0 !== Qb) return void(Qb[bb] = Lb);
        const Yb = (3 & bb) << 3,
          Vb = ~(255 << Yb);
        bb < 4 ? this.opsLow = this.opsLow & Vb | Lb << Yb : this.opsHigh = this.opsHigh & Vb | Lb << Yb
      }
      _markDirty(bb) {
        bb < 32 ? this.dirtyLow |= 1 << bb : this.dirtyHigh |= 1 << bb - 32
      }
      record(bb, Lb) {
        if (this._isSchema) {
          const Qb = this._opAt(bb);
          0 === Qb ? this._opPut(bb, Lb) : (Qb === Vb.DELETE || Qb === Vb.ADD && Lb === Vb.DELETE_AND_ADD) && this._opPut(bb, Vb.DELETE_AND_ADD), this._markDirty(bb)
        } else {
          const Qb = this.collDirty,
            Yb = Qb.get(bb);
          let Hb;
          Hb = void 0 === Yb ? Lb : Yb === Vb.DELETE || Yb === Vb.ADD && Lb === Vb.DELETE_AND_ADD ? Vb.DELETE_AND_ADD : Yb, Qb.set(bb, Hb)
        }
      }
      recordDelete(bb, Lb) {
        this._isSchema ? (this._opPut(bb, Lb), this._markDirty(bb)) : this.collDirty.set(bb, Lb)
      }
      recordRaw(bb, Lb) {
        this._isSchema ? (this._opPut(bb, Lb), this._markDirty(bb)) : this.collDirty.set(bb, Lb)
      }
      recordPure(bb) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, bb])
      }
      operationAt(bb) {
        if (this._isSchema) {
          const Lb = this._opAt(bb);
          return 0 === Lb ? void 0 : Lb
        }
        return this.collDirty.get(bb)
      }
      setOperationAt(bb, Lb) {
        if (this._isSchema) this._opPut(bb, Lb);
        else {
          const Qb = this.collDirty;
          Qb.has(bb) && Qb.set(bb, Lb)
        }
      }
      forEach(bb) {
        this.forEachWithCtx(bb, zQ)
      }
      forEachWithCtx(bb, Lb) {
        if (this._isSchema) {
          let Qb = this.dirtyLow,
            Yb = this.dirtyHigh;
          const Vb = this.ops;
          if (void 0 !== Vb) {
            for (; 0 !== Qb;) {
              const Yb = Qb & -Qb,
                Hb = 31 - Math.clz32(Yb);
              Qb ^= Yb, Lb(bb, Hb, Vb[Hb])
            }
            for (; 0 !== Yb;) {
              const Qb = Yb & -Yb,
                Hb = 31 - Math.clz32(Qb) + 32;
              Yb ^= Qb, Lb(bb, Hb, Vb[Hb])
            }
          } else {
            const Yb = this.opsLow,
              Vb = this.opsHigh;
            for (; 0 !== Qb;) {
              const Hb = Qb & -Qb,
                Sb = 31 - Math.clz32(Hb);
              Qb ^= Hb, Lb(bb, Sb, xQ(Yb, Vb, Sb))
            }
          }
          return
        }
        const Qb = this.collDirty,
          Yb = this.collPureOps;
        if (void 0 !== Yb && Yb.length > 0) {
          let Vb = 0,
            Hb = 0;
          for (const [Sb, rb] of Qb) {
            for (; Vb < Yb.length && Yb[Vb][0] <= Hb;) {
              const Qb = Yb[Vb++][1];
              Lb(bb, -Qb, Qb)
            }
            Lb(bb, Sb, rb), Hb++
          }
          for (; Vb < Yb.length;) {
            const Qb = Yb[Vb++][1];
            Lb(bb, -Qb, Qb)
          }
        } else
          for (const [Vb, Hb] of Qb) Lb(bb, Vb, Hb)
      }
      size() {
        return this._isSchema ? RL(this.dirtyLow) + RL(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(bb, Lb) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Qb = this.collDirty,
          Yb = new Map,
          Hb = !this.paused && !this.isFullStateOnly;
        if (bb > 0)
          for (const [Vb, Sb] of Qb) Vb < bb && Yb.set(Vb, Sb);
        if (Hb)
          for (let Sb = 0; Sb < Lb; Sb++) Yb.set(bb + Sb, Vb.ADD);
        for (const [Vb, Sb] of Qb) Vb >= bb && Yb.set(Vb + Lb, Sb);
        this.collDirty = Yb, Hb && this.root?.enqueueChangeTree(this)
      }
      removeAt(bb, Lb) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Qb = this.collDirty,
          Yb = bb + Lb;
        let Vb = !1;
        for (const Sb of Qb.keys())
          if (Sb >= Yb) {
            Vb = !0;
            break
          } if (!Vb) {
          for (let Lb = bb; Lb < Yb; Lb++) Qb.delete(Lb);
          return
        }
        const Hb = new Map;
        for (const [Sb, rb] of Qb) Sb < bb ? Hb.set(Sb, rb) : Sb >= Yb && Hb.set(Sb - Lb, rb);
        this.collDirty = Hb
      }
      unshift(bb) {
        this.insertAt(0, bb)
      }
      setRoot(bb) {
        ! function(bb, Lb) {
          bb.root = Lb;
          const Qb = Lb.add(bb);
          HQ(bb, bb.parent, bb.parentIndex), Qb && iQ(bb, Lb, aQ)
        }(this, bb)
      }
      setParent(bb, Lb, Qb) {
        TQ(this, bb, Lb, Qb)
      }
      forEachChild(bb) {
        iQ(this, bb, kQ)
      }
      forEachChildWithCtx(bb, Lb) {
        iQ(this, bb, Lb)
      }
      forEachLive(bb) {
        VQ(this, bb, YQ)
      }
      forEachLiveWithCtx(bb, Lb) {
        VQ(this, bb, Lb)
      }
      operation(bb) {
        this.paused || this.isFullStateOnly || (this.recordPure(bb), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(bb, Lb, Qb) {
        if (!this.paused && !this.isFieldFullStateOnly(bb)) {
          if (this.isFieldUnreliable(bb) && !this.isNew) {
            const Yb = this.ensureUnreliableRecorder();
            return Qb ? Yb.recordRaw(bb, Lb) : Yb.record(bb, Lb), void this.root?.enqueueUnreliable(this)
          }
          Qb ? this.recordRaw(bb, Lb) : this.record(bb, Lb), this.root?.enqueueChangeTree(this)
        }
      }
      change(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb.ADD;
        this._routeAndRecord(bb, Lb, !1)
      }
      indexedOperation(bb, Lb) {
        this._routeAndRecord(bb, Lb, !0)
      }
      getChange(bb) {
        return this.operationAt(bb)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(bb) {
        const Lb = this.paused;
        this.paused = !0;
        try {
          return bb()
        } finally {
          this.paused = Lb
        }
      }
      markDirty(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb.ADD;
        const Qb = this.paused;
        this.paused = !1;
        try {
          this.change(bb, Lb)
        } finally {
          this.paused = Qb
        }
      }
      getValue(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[wb](bb, Lb)
      }
      delete(bb, Lb) {
        if (void 0 === bb) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${bb}'`)
          } catch (HV) {
            console.warn(HV)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(bb)) return this.getValue(bb);
        const Qb = this.isFieldUnreliable(bb) && !this.isNew;
        Qb ? this.ensureUnreliableRecorder().recordDelete(bb, Lb ?? Vb.DELETE) : this.recordDelete(bb, Lb ?? Vb.DELETE);
        const Yb = this.getValue(bb);
        return Yb && Yb[Tb] && this.root?.remove(Yb[Tb]), Qb ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), Yb
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[ab]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[ab]?.()
      }
      discard() {
        this._isSchema || this.refTarget[ab]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const bb = bb => {
          if (bb < 0) return;
          const Lb = this.getValue(bb);
          Lb && Lb[Tb] && Lb[Tb].discardAll()
        };
        this.forEach(bb), this.unreliableRecorder?.forEach(bb), this.discard()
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
      addParent(bb, Lb) {
        ! function(bb, Lb, Qb) {
          if (bb.parentRef) {
            if (bb.parentRef[Tb] === Lb[Tb]) return void(bb._parentIndex = Qb);
            if (LQ(bb, ((bb, Qb) => bb[Tb] === Lb[Tb]))) return void(bb._parentIndex = Qb)
          }
          void 0 === bb.parentRef ? (bb.parentRef = Lb, bb._parentIndex = Qb) : (bb.extraParents = {
            ref: bb.parentRef,
            index: bb._parentIndex,
            next: bb.extraParents
          }, bb.parentRef = Lb, bb._parentIndex = Qb)
        }(this, bb, Lb)
      }
      setParentIndex(bb, Lb) {
        ! function(bb, Lb, Qb) {
          if (void 0 !== bb.extraParents)
            if (bb.parentRef[Tb] !== Lb[Tb]) {
              for (let Yb = bb.extraParents; void 0 !== Yb; Yb = Yb.next)
                if (Yb.ref[Tb] === Lb[Tb]) return void(Yb.index = Qb)
            } else bb._parentIndex = Qb;
          else bb._parentIndex = Qb
        }(this, bb, Lb)
      }
      removeParent() {
        return function(bb, Lb) {
          if (bb.parentRef && bb.parentRef[Tb] === Lb[Tb]) return bb.extraParents ? (bb.parentRef = bb.extraParents.ref, bb._parentIndex = bb.extraParents.index, bb.extraParents = bb.extraParents.next) : (bb.parentRef = void 0, bb._parentIndex = void 0), !0;
          let Qb = bb.extraParents,
            Yb = null;
          for (; Qb;) {
            if (Qb.ref[Tb] === Lb[Tb]) return Yb ? Yb.next = Qb.next : bb.extraParents = Qb.next, !0;
            Yb = Qb, Qb = Qb.next
          }
          return void 0 === bb.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(bb) {
        return function(bb, Lb) {
          if (void 0 !== bb.parentRef && Lb(bb.parentRef, bb._parentIndex)) return {
            ref: bb.parentRef,
            index: bb._parentIndex
          };
          for (let Qb = bb.extraParents; void 0 !== Qb; Qb = Qb.next)
            if (Lb(Qb.ref, Qb.index)) return {
              ref: Qb.ref,
              index: Qb.index
            }
        }(this, bb)
      }
      hasParent(bb) {
        return LQ(this, bb)
      }
      indexInParent(bb) {
        return function(bb, Lb) {
          if (bb.parentRef && bb.parentRef[Tb] === Lb[Tb]) return bb._parentIndex;
          for (let Qb = bb.extraParents; void 0 !== Qb; Qb = Qb.next)
            if (Qb.ref[Tb] === Lb[Tb]) return Qb.index
        }(this, bb)
      }
      getAllParents() {
        return function(bb) {
          const Lb = [];
          bb.parentRef && Lb.push({
            ref: bb.parentRef,
            index: bb._parentIndex
          });
          let Qb = bb.extraParents;
          for (; Qb;) Lb.push({
            ref: Qb.ref,
            index: Qb.index
          }), Qb = Qb.next;
          return Lb
        }(this)
      }
    }
    class MQ {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(bb) {
        this.ref = bb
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
      untracked(bb) {
        return bb()
      }
      markDirty() {}
      forEachChild(bb) {
        const Lb = this.ref;
        if (Lb[kb]) {
          if ("string" !== typeof Lb[kb])
            for (const [Qb, Yb] of Lb.entries()) Yb && bb(Yb[Tb], Lb._collectionIndexes?.[Qb] ?? Qb);
          return
        }
        const Qb = Lb.constructor,
          Yb = Qb?.[Symbol.metadata];
        if (!Yb) return;
        const Vb = Yb[eb] ?? [];
        for (let Hb = 0; Hb < Vb.length; Hb++) {
          const Qb = Vb[Hb],
            Sb = Lb[Yb[Qb].name];
          Sb && bb(Sb[Tb], Qb)
        }
      }
      forEachChildWithCtx(bb, Lb) {
        this.forEachChild(((Qb, Yb) => Lb(bb, Qb, Yb)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function oQ(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb;
      var Qb;
      Object.defineProperty(bb, Tb, {
        value: (Qb = Lb, new MQ(Qb)),
        enumerable: !1,
        writable: !0
      })
    }

    function jQ(bb, Lb, Qb, Yb, Hb, Sb, fb) {
      void 0 !== fb ? fb(Lb, Yb, Sb) : "string" === typeof Qb ? LL[Qb]?.(Lb, Yb, Sb) : null != Qb[Symbol.metadata] ? (LL.number(Lb, Yb[rb], Sb), (Hb & Vb.ADD) === Vb.ADD && bb.tryEncodeTypeId(Lb, Qb, Yb.constructor, Sb)) : LL.number(Lb, Yb[rb], Sb)
    }
    const IQ = function(bb, Lb, Qb, Yb, Hb, Sb, rb, fb) {
        if (Lb[Sb.offset++] = 255 & (Yb | Hb), Hb === Vb.DELETE) return;
        const mb = Qb.encDescriptor,
          Ab = Qb.ref,
          Fb = Ab[sb][Yb] ?? Ab[mb.names[Yb]];
        jQ(bb, Lb, mb.types[Yb], Fb, Hb, Sb, mb.encoders[Yb])
      },
      EQ = function(bb, Lb, Qb, Yb, Hb, Sb) {
        if (Lb[Sb.offset++] = 255 & Hb, LL.number(Lb, Yb, Sb), Hb === Vb.DELETE) return;
        const rb = Qb.ref;
        if ((Hb & Vb.ADD) === Vb.ADD) {
          const bb = rb.$indexes.get(Yb);
          LL.string(Lb, bb, Sb)
        }
        jQ(bb, Lb, rb[kb], rb[wb](Yb), Hb, Sb)
      },
      OQ = function(bb, Lb, Qb, Yb, Hb, Sb) {
        if (Lb[Sb.offset++] = 255 & Hb, LL.number(Lb, Yb, Sb), Hb === Vb.DELETE) return;
        const rb = Qb.ref;
        jQ(bb, Lb, rb[kb], rb[wb](Yb), Hb, Sb)
      },
      BQ = function(bb, Lb, Qb, Yb, Hb, Sb) {
        const rb = Qb.ref;
        (Hb & Vb.ADD) === Vb.ADD && "function" === typeof rb.set ? EQ(bb, Lb, Qb, Yb, Hb, Sb) : OQ(bb, Lb, Qb, Yb, Hb, Sb)
      },
      hQ = function(bb, Lb, Qb, Yb, Hb, Sb, fb, mb) {
        const Ab = Qb.refTarget,
          Fb = Ab[kb],
          Xb = "string" !== typeof Fb;
        let Gb;
        if (mb && Qb.isFiltered && Xb) {
          const bb = Ab.tmpItems[Yb];
          if (!bb) return;
          if (Gb = bb[rb], Hb === Vb.DELETE) Hb = Vb.DELETE_BY_REFID;
          else if ((Hb & Vb.ADD) === Vb.ADD) Hb = Vb.ADD_BY_REFID;
          else if ((Hb & Vb.MOVE) === Vb.MOVE) return
        } else if (Hb === Vb.DELETE && Xb) {
          const bb = Ab.tmpItems[Yb];
          if (!bb) return;
          Gb = bb[rb], Hb = Vb.DELETE_BY_REFID
        } else Gb = Yb;
        if (Lb[Sb.offset++] = 255 & Hb, LL.number(Lb, Gb, Sb), Hb === Vb.DELETE || Hb === Vb.DELETE_BY_REFID) return;
        jQ(bb, Lb, Fb, Ab[wb](Yb, fb), Hb, Sb)
      };

    function tQ(bb, Lb, Qb, Yb, Hb, Sb, fb) {
      const mb = bb.resyncVisited;
      let Ab = mb.get(bb.currentRefId);
      if (void 0 === Ab && mb.set(bb.currentRefId, Ab = new Set), Ab.add(Yb), void 0 !== Hb && Qb === Vb.ADD && Hb !== Sb) {
        const Qb = Hb[rb];
        void 0 !== Qb && (bb.root.removeRef(Qb), fb?.push({
          ref: Lb,
          refId: bb.currentRefId,
          op: Vb.DELETE,
          dynamicIndex: Yb,
          value: void 0,
          previousValue: Hb
        }))
      }
    }

    function CQ(bb, Lb, Qb, Yb) {
      const Vb = Lb[rb];
      if (void 0 === Vb || Qb.has(Vb)) return;
      Qb.add(Vb);
      const Hb = Lb.constructor[Symbol.metadata],
        Sb = Hb?.[eb];
      if (void 0 === Sb) return;
      const fb = Hb[ob];
      for (let rb = 0; rb < Sb.length; rb++) {
        const Vb = Sb[rb];
        if (void 0 !== fb && fb.includes(Vb)) continue;
        const mb = Hb[Vb],
          Ab = Lb[mb.name];
        Ab && (KY.is(mb.type) ? CQ(bb, Ab, Qb, Yb) : qQ(bb, Ab, Qb, Yb))
      }
    }

    function qQ(bb, Lb, Qb, Yb) {
      const Hb = Lb[ib] ?? Lb,
        Sb = Hb[rb];
      if (void 0 === Sb || Qb.has(Sb)) return;
      Qb.add(Sb);
      const fb = bb.resyncVisited.get(Sb);
      if (void 0 === fb) return;
      const mb = bb.root;
      Hb[Gb](fb, ((bb, Qb) => {
        Yb?.push({
          ref: Lb,
          refId: Sb,
          op: Vb.DELETE,
          dynamicIndex: Qb,
          value: void 0,
          previousValue: bb
        });
        const Hb = bb?.[rb];
        void 0 !== Hb && mb.removeRef(Hb)
      }), (Lb => {
        KY.isSchema(Lb) && CQ(bb, Lb, Qb, Yb)
      }))
    }
    const uQ = 1,
      cQ = 2,
      yQ = 3,
      WQ = 4,
      DQ = 5;

    function UQ(bb, Lb, Qb, Yb, Hb, Sb, fb, mb, Ab) {
      const Fb = bb.root;
      let wb;
      if ((Lb & Vb.DELETE) === Vb.DELETE) {
        const bb = Hb?.[rb];
        void 0 !== bb && Fb.removeRef(bb), Lb !== Vb.DELETE_AND_ADD && Qb[Xb](Yb), wb = void 0
      }
      if (Lb === Vb.DELETE);
      else if ("string" === typeof Sb) wb = lL[Sb](fb, mb);
      else if (OL(Sb)) wb = function(bb, Lb, Qb) {
        return hL(bb, (0, lL[bb.wire])(Lb, Qb))
      }(Sb.quantized, fb, mb);
      else if (KY.is(Sb)) {
        const Qb = lL.number(fb, mb);
        if (wb = Fb.refs.get(Qb), (Lb & Vb.ADD) === Vb.ADD) {
          const Yb = bb.getInstanceType(fb, mb, Sb);
          wb || (wb = bb.createInstanceOfType(Yb)), Fb.addRef(Qb, wb, wb !== Hb || Lb === Vb.DELETE_AND_ADD && wb === Hb)
        }
      } else {
        const Qb = (Gb = Object.keys(Sb)[0], NL[Gb]),
          Yb = lL.number(fb, mb);
        null !== bb.resyncVisited && function(bb, Lb) {
          const Qb = bb.resyncVisited;
          Qb.has(Lb) || Qb.set(Lb, new Set)
        }(bb, Yb);
        const Xb = Fb.refs.has(Yb) ? Hb || Fb.refs.get(Yb) : Qb.constructor.initializeForDecoder();
        if (wb = Xb.clone(!0), wb[kb] = Object.values(Sb)[0], Hb) {
          let bb = Hb[rb];
          if (void 0 !== bb && Yb !== bb) {
            (Lb & Vb.DELETE) !== Vb.DELETE && Fb.removeRef(bb);
            const Qb = Hb.entries();
            let Yb;
            for (;
              (Yb = Qb.next()) && !Yb.done;) {
              const [Lb, Qb] = Yb.value;
              "object" === typeof Qb && (bb = Qb[rb]), Ab?.push({
                ref: Hb,
                refId: bb,
                op: Vb.DELETE,
                field: Lb,
                value: void 0,
                previousValue: Qb
              })
            }
          }
        }
        Fb.addRef(Yb, wb, Xb !== Hb || Lb === Vb.DELETE_AND_ADD && Xb === Hb)
      }
      var Gb;
      return wb
    }
    const ZQ = function(bb, Lb, Qb, Yb, Vb) {
        const Hb = Lb[Qb.offset++],
          Sb = Yb.constructor[Symbol.metadata],
          rb = Hb >> 6 << 6,
          fb = Hb % (rb || 255),
          mb = Sb[fb];
        if (void 0 === mb) return console.warn("@colyseus/schema: field not defined at", {
          index: fb,
          ref: Yb.constructor.name,
          metadata: Sb
        }), -1;
        const Ab = !0 === mb.deprecated,
          Fb = Ab ? void 0 : Yb[wb](fb),
          Xb = UQ(bb, rb, Yb, fb, Fb, mb.type, Lb, Qb, Vb);
        Ab || (null !== Xb && void 0 !== Xb && (Yb[mb.name] = Xb), Fb !== Xb && Vb?.push({
          ref: Yb,
          refId: bb.currentRefId,
          op: rb,
          field: mb.name,
          value: Xb,
          previousValue: Fb
        }))
      },
      nQ = function(bb, Lb, Qb, Yb, Hb) {
        const Sb = Yb[ib] ?? Yb,
          rb = Lb[Qb.offset++];
        if (rb === Vb.CLEAR) return bb.removeChildRefs(Sb, Hb), void Sb.clear();
        const fb = lL.number(Lb, Qb),
          mb = Sb[kb],
          Ab = Sb.constructor.COLLECTION_KIND;
        let Fb;
        (rb & Vb.ADD) === Vb.ADD ? Ab === uQ ? (Fb = lL.string(Lb, Qb), Sb.setIndex(fb, Fb)) : Fb = fb : Fb = Sb.getIndex(fb);
        const Xb = Sb[wb](fb),
          Gb = UQ(bb, rb, Yb, fb, Xb, mb, Lb, Qb, Hb);
        if (null !== bb.resyncVisited && tQ(bb, Yb, rb, Fb, Xb, Gb, Hb), null !== Gb && void 0 !== Gb) switch (Ab) {
          case uQ:
            Sb.$items.set(Fb, Gb);
            break;
          case cQ:
            Sb.$setAt(fb, Gb, null !== bb.resyncVisited && rb === Vb.ADD ? Vb.REPLACE : rb);
            break;
          case yQ:
          case WQ:
          case DQ:
            Sb.$items.has(fb) || (Sb.$items.set(fb, Gb), "number" === typeof Sb.$refId && fb >= Sb.$refId && (Sb.$refId = fb + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Sb.constructor?.name} \u2014 item at index ${fb} was not stored.`)
        }
        Xb !== Gb && Hb?.push({
          ref: Yb,
          refId: bb.currentRefId,
          op: rb,
          dynamicIndex: Fb,
          value: Gb,
          previousValue: Xb
        })
      },
      vQ = function(bb, Lb, Qb, Yb, Hb) {
        const Sb = Yb[ib] ?? Yb;
        let rb, fb = Lb[Qb.offset++];
        if (fb === Vb.CLEAR) return bb.removeChildRefs(Sb, Hb), void Sb.clear();
        if (fb === Vb.REVERSE) return void Sb.items.reverse();
        if (fb === Vb.DELETE_BY_REFID) {
          const fb = lL.number(Lb, Qb),
            mb = bb.root.refs.get(fb);
          if (void 0 === mb) return;
          if (bb.root.removeRef(fb), rb = Sb.findIndex((bb => bb === mb)), -1 === rb) return;
          return Sb[Xb](rb), void Hb?.push({
            ref: Yb,
            refId: bb.currentRefId,
            op: Vb.DELETE,
            dynamicIndex: rb,
            value: void 0,
            previousValue: mb
          })
        }
        if (fb === Vb.ADD_BY_REFID) {
          const Yb = lL.number(Lb, Qb),
            Vb = bb.root.refs.get(Yb);
          Vb && (rb = Sb.findIndex((bb => bb === Vb))), -1 !== rb && void 0 !== rb || (rb = Sb.length)
        } else rb = lL.number(Lb, Qb);
        const mb = Sb[kb];
        let Ab = rb;
        const Fb = Sb.items[rb],
          wb = UQ(bb, fb, Yb, rb, Fb, mb, Lb, Qb, Hb);
        null !== bb.resyncVisited && tQ(bb, Yb, fb, rb, Fb, wb, Hb), null !== wb && void 0 !== wb && wb !== Fb && Sb.$setAt(rb, wb, null !== bb.resyncVisited && fb === Vb.ADD ? Vb.REPLACE : fb), Fb !== wb && Hb?.push({
          ref: Yb,
          refId: bb.currentRefId,
          op: fb,
          dynamicIndex: Ab,
          value: wb,
          previousValue: Fb
        })
      };
    class RQ extends Error {}

    function dQ(bb, Lb, Qb, Yb) {
      if (!(bb instanceof Lb)) throw new RQ(`a '${Lb.name}' was expected, but '${bb&&bb.constructor.name}' was provided in ${Qb.constructor.name}#${Yb}`)
    }
    const bY = (bb, Lb) => {
        const Qb = bb.toString(),
          Yb = Lb.toString();
        return Qb < Yb ? -1 : Qb > Yb ? 1 : 0
      },
      LY = {
        get: (bb, Lb) => "symbol" === typeof Lb || isNaN(Lb) ? Reflect.get(bb, Lb) : bb.items[Lb],
        set: (bb, Lb, Qb) => {
          if ("symbol" !== typeof Lb && !isNaN(Lb)) {
            if (void 0 === Qb || null === Qb) bb.$deleteAt(Lb);
            else {
              let Yb;
              if (Qb[Tb]) {
                dQ(Qb, bb[kb], bb, Lb);
                const Hb = bb.items[Lb];
                bb.isMovingItems ? (Yb = bb.$wireIndex(Number(Lb)), void 0 !== Hb ? Qb[Tb].isNew ? bb[Tb].indexedOperation(Yb, Vb.MOVE_AND_ADD) : (bb[Tb].getChange(Yb) & Vb.DELETE) === Vb.DELETE ? bb[Tb].indexedOperation(Yb, Vb.DELETE_AND_MOVE) : bb[Tb].indexedOperation(Yb, Vb.MOVE) : Qb[Tb].isNew && bb[Tb].indexedOperation(Yb, Vb.ADD), Qb[Tb].setParent(bb, bb[Tb].root, Yb)) : Yb = bb.$changeAt(Number(Lb), Qb), void 0 !== Hb && Hb[Tb].root?.remove(Hb[Tb])
              } else Yb = bb.$changeAt(Number(Lb), Qb);
              bb.items[Lb] = Qb, void 0 !== Yb && (bb.tmpItems[Yb] = Qb)
            }
            return !0
          }
          return Reflect.set(bb, Lb, Qb)
        },
        deleteProperty: (bb, Lb) => ("number" === typeof Lb ? bb.$deleteAt(Lb) : delete bb[Lb], !0),
        has: (bb, Lb) => "symbol" === typeof Lb || isNaN(Number(Lb)) ? Reflect.has(bb, Lb) : Reflect.has(bb.items, Lb)
      };
    class QY {
      [Tb];
      [rb];
      [ib];
      [kb];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[mb] = hQ;
      static[Ab] = vQ;
      static COLLECTION_KIND = cQ;
      static[Fb](bb, Lb, Qb) {
        if (!Qb) return !0;
        const Yb = bb[ib] ?? bb;
        return "string" === typeof Yb[kb] || Qb.isChangeTreeVisible(Yb.tmpItems[Lb]?.[Tb])
      }
      static is(bb) {
        return Array.isArray(bb) || void 0 !== bb.array
      }
      static from(bb) {
        return new QY(...Array.from(bb))
      }
      constructor() {
        this[kb] = void 0, this[ib] = this;
        const bb = new Proxy(this, LY);
        return Object.defineProperty(this, Tb, {
          value: new pQ(bb, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), bb
      }
      static initializeForDecoder() {
        const bb = Object.create(QY.prototype);
        bb.items = [], bb.isMovingItems = !1, bb._needsCompaction = !1, bb[kb] = void 0, bb[ib] = bb;
        const Lb = new Proxy(bb, LY);
        return oQ(bb, Lb), Lb
      }
      set length(bb) {
        0 === bb ? this.clear() : bb < this.items.length ? this.splice(bb, this.length - bb) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Tb].pause()
      }
      resumeTracking() {
        this[Tb].resume()
      }
      untracked(bb) {
        return this[Tb].untracked(bb)
      }
      get isTrackingPaused() {
        return this[Tb].paused
      }
      push() {
        const bb = this[ib],
          Lb = bb.items,
          Qb = bb.tmpItems,
          Yb = bb[Tb],
          Hb = bb[kb];
        let Sb = Qb.length;
        for (let rb = 0, fb = arguments.length; rb < fb; rb++, Sb++) {
          const fb = rb < 0 || arguments.length <= rb ? void 0 : arguments[rb];
          if (void 0 === fb || null === fb) return;
          "object" === typeof fb && Hb && dQ(fb, Hb, bb, rb), Yb.indexedOperation(Sb, Vb.ADD), Lb.push(fb), Qb.push(fb), fb[Tb]?.setParent(this, Yb.root, Sb)
        }
        return Sb
      }
      pop() {
        const bb = this[ib],
          Lb = bb.tmpItems,
          Qb = bb.deletedIndexes;
        let Yb = -1;
        for (let Hb = Lb.length - 1; Hb >= 0; Hb--)
          if (!0 !== Qb[Hb]) {
            Yb = Hb;
            break
          } if (Yb < 0) return;
        const Vb = bb.$isUnsentAdd(Yb);
        return bb[Tb].delete(Yb), Vb ? bb.$cancelAdd(Yb) : Qb[Yb] = !0, bb.items.pop()
      }
      at(bb) {
        return bb < 0 && (bb += this.length), this.items[bb]
      }
      $wireIndex(bb) {
        const Lb = this.deletedIndexes;
        if (0 === Lb.length) return bb;
        const Qb = this.tmpItems;
        let Yb = 0;
        for (let Vb = 0; Vb < Qb.length; Vb++)
          if (!0 !== Lb[Vb]) {
            if (Yb === bb) return Vb;
            Yb++
          } return Qb.length + (bb - Yb)
      }
      $isUnsentAdd(bb) {
        const Lb = this[Tb];
        return 0 === (576 & Lb.flags) && !Lb.paused && "string" !== typeof this[kb] && Lb.operationAt(bb) === Vb.ADD
      }
      $cancelAdd(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Qb = this[Tb],
          Yb = this.tmpItems[bb];
        this.tmpItems.splice(bb, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(bb, 1), Qb.removeAt(bb, 1);
        const Vb = Yb?.[Tb];
        void 0 !== Vb && void 0 === Vb.root && Vb.removeParent(this), Lb && this.$reindexChildren(bb)
      }
      $reindexChildren(bb, Lb) {
        if (!this[Tb].hasFilteredFields) return;
        if ("string" === typeof this[kb]) return;
        const Qb = this.tmpItems,
          Yb = Qb.length;
        if (void 0 !== Lb)
          for (; bb < Yb && Qb[bb] === Lb[bb];) bb++;
        for (let Vb = bb; Vb < Yb; Vb++) Qb[Vb]?.[Tb]?.setParentIndex(this, Vb)
      }
      $changeAt(bb, Lb) {
        if (void 0 === Lb || null === Lb) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[bb] === Lb) return;
        const Qb = void 0 !== this.items[bb] ? "object" === typeof Lb ? Vb.DELETE_AND_ADD : Vb.REPLACE : Vb.ADD,
          Yb = this.$wireIndex(bb),
          Hb = this[Tb];
        return Hb.change(Yb, Qb), Lb[Tb]?.setParent(this, Hb.root, Yb), Yb
      }
      $deleteAt(bb, Lb) {
        this[Tb].delete(this.$wireIndex(bb), Lb)
      }
      $setAt(bb, Lb, Qb) {
        Qb === Vb.ADD && void 0 !== this.items[bb] ? this.items.splice(bb, 0, Lb) : Qb === Vb.DELETE_AND_MOVE ? (this.items.splice(bb, 1), this.items[bb] = Lb) : (bb > this.items.length && (this._needsCompaction = !0), this.items[bb] = Lb)
      }
      clear() {
        const bb = this[ib];
        if (0 === bb.items.length) return;
        const Lb = bb[Tb];
        Lb.forEachChild(((bb, Qb) => {
          Lb.root?.remove(bb)
        })), Lb.discard(), Lb.operation(Vb.CLEAR), bb.items.length = 0, bb.tmpItems.length = 0
      } [lb]() {
        const bb = this[ib] ?? this,
          Lb = bb[Tb];
        if (Lb.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Qb = bb.items;
        for (let Yb = 0; Yb < Qb.length; Yb++) Qb[Yb]?.[lb]?.();
        bb.items.length = 0, bb.tmpItems.length = 0, bb.deletedIndexes.length = 0, Lb.recycle(), bb[rb] = void 0
      }
      concat() {
        return new QY(...this.items.concat(...arguments))
      }
      join(bb) {
        return this.items.join(bb)
      }
      reverse() {
        const bb = this[ib],
          Lb = bb[Tb];
        if (Lb.has() || bb.deletedIndexes.length > 0) {
          const Lb = bb.items.slice().reverse();
          return this.clear(), this.push(...Lb), this
        }
        return Lb.operation(Vb.REVERSE), bb.items.reverse(), bb.tmpItems.reverse(), bb.$reindexChildren(0), this
      }
      shift() {
        const bb = this[ib],
          Lb = bb.items;
        if (0 === Lb.length) return;
        const Qb = bb[Tb],
          Yb = bb.deletedIndexes;
        let Hb = 0;
        for (; !0 === Yb[Hb];) Hb++;
        const Sb = bb.$isUnsentAdd(Hb);
        return Qb.delete(Hb, Vb.DELETE), Sb ? bb.$cancelAdd(Hb) : Yb[Hb] = !0, Lb.shift()
      }
      slice(bb, Lb) {
        const Qb = new QY;
        return Qb.push(...this.items.slice(bb, Lb)), Qb
      }
      sort() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bY;
        const Lb = this[ib];
        Lb.isMovingItems = !0;
        const Qb = Lb[Tb];
        return Lb.items.sort(bb).forEach(((bb, Lb) => Qb.change(Lb, Vb.REPLACE))), Lb.tmpItems.sort(bb), Lb.$reindexChildren(0), Lb.isMovingItems = !1, this
      }
      splice(bb, Lb) {
        const Qb = this[ib],
          Yb = Qb[Tb],
          Hb = Qb.items,
          Sb = Qb.tmpItems,
          rb = Qb.deletedIndexes,
          fb = Hb.length,
          mb = Sb.length;
        for (var Ab = arguments.length, Fb = new Array(Ab > 2 ? Ab - 2 : 0), wb = 2; wb < Ab; wb++) Fb[wb - 2] = arguments[wb];
        const Xb = Fb.length,
          Gb = [];
        for (let Vb = 0; Vb < mb; Vb++) !0 !== rb[Vb] && Gb.push(Vb);
        let kb;
        if (fb > bb) {
          void 0 === Lb && (Lb = fb - bb);
          for (let Hb = bb; Hb < bb + Lb; Hb++) {
            const bb = Gb[Hb],
              Lb = Qb.$isUnsentAdd(bb);
            Yb.delete(bb, Vb.DELETE), Lb ? (kb ??= []).push(bb) : rb[bb] = !0
          }
        } else Lb = 0;
        if (Xb > 0) {
          const Hb = Gb[bb] ?? fb,
            mb = Math.min(Xb, Lb);
          for (let bb = 0; bb < mb; bb++) {
            const Lb = Hb + bb;
            let Qb;
            const fb = void 0 !== kb ? kb.indexOf(Lb) : -1; - 1 !== fb ? (kb.splice(fb, 1), Qb = Vb.ADD) : Qb = rb[Lb] ? Vb.DELETE_AND_ADD : Vb.ADD, Yb.indexedOperation(Lb, Qb), Sb[Lb] = Fb[bb], rb[Lb] = !1, Fb[bb][Tb]?.setParent(this, Yb.root, Lb)
          }
          const Ab = Xb - mb;
          if (Ab > 0) {
            const bb = Hb + mb;
            Yb.insertAt(bb, Ab);
            for (let Lb = 0; Lb < Ab; Lb++) Fb[mb + Lb][Tb]?.setParent(this, Yb.root, bb + Lb);
            rb.length > 0 && rb.splice(bb, 0, ...new Array(Ab).fill(!1)), Sb.splice(bb, 0, ...Fb.slice(mb)), Qb.$reindexChildren(bb + Ab)
          }
        }
        if (void 0 !== kb && kb.length > 0) {
          for (let bb = kb.length - 1; bb >= 0; bb--) Qb.$cancelAdd(kb[bb], !1);
          Qb.$reindexChildren(kb[0])
        }
        return Yb.root?.enqueueChangeTree(Yb), Hb.splice(bb, Lb, ...Fb)
      }
      unshift() {
        const bb = this[ib],
          Lb = bb[Tb];
        Lb.unshift(arguments.length);
        for (let Yb = 0; Yb < arguments.length; Yb++)(Yb < 0 || arguments.length <= Yb ? void 0 : arguments[Yb])?.[Tb]?.setParent(this, Lb.root, Yb);
        const Qb = bb.deletedIndexes;
        return Qb.length > 0 && Qb.unshift(...new Array(arguments.length).fill(!1)), bb.tmpItems.unshift(...arguments), bb.$reindexChildren(arguments.length), bb.items.unshift(...arguments)
      }
      indexOf(bb, Lb) {
        return this.items.indexOf(bb, Lb)
      }
      lastIndexOf(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(bb, Lb)
      }
      every(bb, Lb) {
        return this.items.every(bb, Lb)
      }
      some(bb, Lb) {
        return this.items.some(bb, Lb)
      }
      forEach(bb, Lb) {
        return this.items.forEach(bb, Lb)
      }
      map(bb, Lb) {
        return this.items.map(bb, Lb)
      }
      filter(bb, Lb) {
        return this.items.filter(bb, Lb)
      }
      reduce(bb, Lb) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(bb, Lb) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(bb, Lb) {
        return this.items.find(bb, Lb)
      }
      findIndex(bb, Lb) {
        return this.items.findIndex(bb, Lb)
      }
      fill(bb, Lb, Qb) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(bb, Lb, Qb) {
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
        return QY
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
      includes(bb, Lb) {
        return this.items.includes(bb, Lb)
      }
      flatMap(bb, Lb) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(bb) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(bb, Lb) {
        const Qb = this.items.slice();
        return bb < 0 && (bb += this.length), Qb[bb] = Lb, new QY(...Qb)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(bb) {
        return this.items.slice().sort(bb)
      }
      toSpliced(bb, Lb) {
        for (var Qb = arguments.length, Yb = new Array(Qb > 2 ? Qb - 2 : 0), Vb = 2; Vb < Qb; Vb++) Yb[Vb - 2] = arguments[Vb];
        const Hb = this.items.slice();
        return Hb.splice.apply(Hb, arguments), Hb
      }
      shuffle() {
        return this.move((bb => {
          let Lb = this.items.length;
          for (; 0 != Lb;) {
            let bb = Math.floor(Math.random() * Lb);
            Lb--, [this[Lb], this[bb]] = [this[bb], this[Lb]]
          }
        }))
      }
      move(bb) {
        return this.isMovingItems = !0, bb(this), this.isMovingItems = !1, this
      } [wb](bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = this[ib] ?? this;
        return Lb || Qb.deletedIndexes[bb] ? Qb.items[bb] : Qb.tmpItems[bb] || Qb.items[bb]
      } [Xb](bb) {
        const Lb = this[ib] ?? this;
        Lb.items[bb] = void 0, Lb._needsCompaction = !0
      } [ab]() {
        const bb = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, bb), this.deletedIndexes.length = 0)
      } [Nb]() {
        const bb = this[ib] ?? this;
        bb._needsCompaction && (bb._needsCompaction = !1, bb.items = bb.items.filter((bb => void 0 !== bb)))
      } [Gb](bb, Lb, Qb) {
        const Yb = this[ib] ?? this,
          Vb = Yb.items;
        let Hb = !1;
        for (let Sb = 0; Sb < Vb.length; Sb++) {
          const rb = Vb[Sb];
          bb.has(Sb) ? Qb(rb) : (Hb = !0, Lb(rb, Sb), Yb[Xb](Sb))
        }
        Hb && Yb[Nb]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((bb => "function" === typeof bb.toJSON ? bb.toJSON() : bb))
      }
      clone(bb) {
        let Lb;
        return bb ? (Lb = new QY, Lb.push(...this.items)) : Lb = new QY(...this.map((bb => bb[Tb] ? bb.clone() : bb))), Lb
      }
    }
    xL("array", {
      constructor: QY
    });
    class YY {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(bb) {
        const Lb = this.indexByKey[bb];
        return void 0 === Lb ? void 0 : Lb
      }
      assign(bb) {
        const Lb = this.nextIndex++;
        return this.indexByKey[bb] = Lb, this.keyByIndex.set(Lb, bb), Lb
      }
      snapshot(bb, Lb) {
        (this.snapshots ??= new Map).set(bb, Lb)
      }
      forgetSnapshot(bb) {
        this.snapshots?.delete(bb)
      }
      snapshotAt(bb) {
        return this.snapshots?.get(bb)
      }
      setIndex(bb, Lb) {
        this.keyByIndex.set(bb, Lb), this.indexByKey[Lb] = bb
      }
      keyOf(bb) {
        return this.keyByIndex.get(bb)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [bb] of this.snapshots) {
            const Lb = this.keyByIndex.get(bb);
            void 0 !== Lb && (delete this.indexByKey[Lb], this.keyByIndex.delete(bb))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class VY {
      [Tb];
      [rb];
      childType;
      [kb];
      $items = new Map;
      journal = new YY;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(bb) {
        (this._stream ??= gL()).maxPerTick = bb
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(bb) {
        (this._stream ??= gL()).priority = bb
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[mb] = EQ;
      static[Ab] = nQ;
      static COLLECTION_KIND = uQ;
      static[Fb](bb, Lb, Qb) {
        if (!Qb || "string" === typeof bb[kb]) return !0;
        const Yb = bb[wb](Lb) ?? bb.journal.snapshotAt(Lb);
        return Qb.isChangeTreeVisible(Yb[Tb])
      }
      static is(bb) {
        return void 0 !== bb.map
      }
      constructor(bb) {
        if (Object.defineProperty(this, Tb, {
            value: new pQ(this),
            enumerable: !1,
            writable: !0
          }), this[kb] = void 0, bb)
          if (bb instanceof Map || bb instanceof VY) bb.forEach(((bb, Lb) => this.set(Lb, bb)));
          else
            for (const Lb in bb) this.set(Lb, bb[Lb])
      }
      static initializeForDecoder() {
        const bb = Object.create(VY.prototype);
        return bb.$items = new Map, bb.journal = new YY, bb[kb] = void 0, oQ(bb), bb
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return VY
      }
      set(bb, Lb) {
        if (void 0 === Lb || null === Lb) throw new Error(`MapSchema#set('${bb}', ${Lb}): trying to set ${Lb} value on '${bb}'.`);
        "object" === typeof Lb && this[kb] && dQ(Lb, this[kb], this, bb), bb = bb.toString();
        const Qb = this[Tb],
          Yb = void 0 !== Lb[Tb],
          Hb = this.journal;
        let Sb, rb = Hb.indexOf(bb);
        if (void 0 !== rb) {
          Sb = Vb.REPLACE;
          const Qb = this.$items.get(bb);
          if (Qb === Lb) return;
          Yb && (Sb = Vb.DELETE_AND_ADD, void 0 !== Qb && Qb[Tb].root?.remove(Qb[Tb])), void 0 !== Hb.snapshotAt(rb) && Hb.forgetSnapshot(rb)
        } else rb = Hb.assign(bb), Sb = Vb.ADD;
        return this.$items.set(bb, Lb), Sb === Vb.ADD && Qb.isStreamCollection ? void 0 !== Qb.root && eL(this, Qb.root, rb) : Qb.change(rb, Sb), Yb && Lb[Tb].setParent(this, Qb.root, rb), this
      }
      get(bb) {
        return this.$items.get(bb)
      }
      getOrInsert(bb, Lb) {
        return this.$items.has(bb) ? this.$items.get(bb) : (this.set(bb, Lb), Lb)
      }
      getOrInsertComputed(bb, Lb) {
        if (this.$items.has(bb)) return this.$items.get(bb);
        const Qb = Lb(bb);
        return this.set(bb, Qb), Qb
      }
      delete(bb) {
        if (!this.$items.has(bb)) return !1;
        const Lb = this.journal.indexOf(bb),
          Qb = this.$items.get(bb),
          Yb = this[Tb];
        if (Yb.isStreamCollection) {
          const Vb = Yb.root;
          let Hb = !1;
          return void 0 !== Vb && (Hb = KL(this, Vb, this[rb], Lb)), void 0 !== Qb?.[Tb] && Vb?.remove(Qb[Tb]), this.$items.delete(bb), Hb || this.journal.snapshot(Lb, Qb), !0
        }
        return this.journal.snapshot(Lb, Qb), Yb.delete(Lb), this.$items.delete(bb)
      }
      clear() {
        const bb = this[Tb];
        bb.discard(), bb.forEachChild(((Lb, Qb) => {
          bb.root?.remove(Lb)
        })), this.journal.reset(), this.$items.clear(), bb.operation(Vb.CLEAR)
      } [lb]() {
        const bb = this[Tb];
        if (bb.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((bb => bb?.[lb]?.())), this.$items.clear(), this.journal.reset(), bb.recycle(), this[rb] = void 0
      }
      has(bb) {
        return this.$items.has(bb)
      }
      forEach(bb) {
        this.$items.forEach(bb)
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
        this[Tb].pause()
      }
      resumeTracking() {
        this[Tb].resume()
      }
      untracked(bb) {
        return this[Tb].untracked(bb)
      }
      get isTrackingPaused() {
        return this[Tb].paused
      }
      setIndex(bb, Lb) {
        this.journal.setIndex(bb, Lb)
      }
      getIndex(bb) {
        return this.journal.keyOf(bb)
      } [wb](bb) {
        const Lb = this.journal.keyOf(bb);
        return void 0 !== Lb ? this.$items.get(Lb) : void 0
      } [Xb](bb) {
        const Lb = this.journal.keyOf(bb);
        void 0 !== Lb && (this.$items.delete(Lb), this.journal.keyByIndex.delete(bb))
      } [Gb](bb, Lb, Qb) {
        let Yb = null;
        if (this.$items.forEach(((Vb, Hb) => {
            bb.has(Hb) ? Qb(Vb) : ((Yb ??= new Set).add(Hb), Lb(Vb, Hb))
          })), null !== Yb) {
          Yb.forEach((bb => {
            this.$items.delete(bb), delete this.journal.indexByKey[bb]
          }));
          const bb = [];
          this.journal.keyByIndex.forEach(((Lb, Qb) => {
            Yb.has(Lb) && bb.push(Qb)
          }));
          for (let Lb = 0; Lb < bb.length; Lb++) this.journal.keyByIndex.delete(bb[Lb])
        }
      } [ab]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(bb) {
        jL(this, bb)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (bb => {
          let [Lb, Qb] = bb;
          return [Lb, "function" === typeof Qb.toJSON ? Qb.toJSON() : Qb]
        })))
      }
      clone(bb) {
        let Lb;
        return bb ? Lb = Object.assign(new VY, this) : (Lb = new VY, this.forEach(((bb, Qb) => {
          bb[Tb] ? Lb.set(Qb, bb.clone()) : Lb.set(Qb, bb)
        }))), Lb
      }
    }
    xL("map", {
      constructor: VY
    });
    class HY {
      [Tb];
      [rb];
      [kb];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(bb) {
        (this._stream ??= gL()).maxPerTick = bb
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(bb) {
        (this._stream ??= gL()).priority = bb
      }
      static[mb] = OQ;
      static[Ab] = nQ;
      static COLLECTION_KIND = WQ;
      static[Fb](bb, Lb, Qb) {
        return !Qb || "string" === typeof bb[kb] || Qb.isChangeTreeVisible((bb[wb](Lb) ?? bb.deletedItems[Lb])[Tb])
      }
      static is(bb) {
        return void 0 !== bb.collection
      }
      constructor(bb) {
        Object.defineProperty(this, Tb, {
          value: new pQ(this),
          enumerable: !1,
          writable: !0
        }), this[kb] = void 0, bb && bb.forEach((bb => this.add(bb)))
      }
      static initializeForDecoder() {
        const bb = Object.create(HY.prototype);
        return bb.$items = new Map, bb.deletedItems = {}, bb.$refId = 0, bb[kb] = void 0, oQ(bb), bb
      }
      add(bb) {
        const Lb = this.$refId++,
          Qb = this[Tb];
        return this.$items.set(Lb, bb), Qb.isStreamCollection ? void 0 !== Qb.root && eL(this, Qb.root, Lb) : Qb.change(Lb), void 0 !== bb[Tb] && bb[Tb].setParent(this, Qb.root, Lb), Lb
      }
      at(bb) {
        const Lb = Array.from(this.$items.keys())[bb];
        return this.$items.get(Lb)
      }
      entries() {
        return this.$items.entries()
      }
      delete(bb) {
        const Lb = this.$items.entries();
        let Qb, Yb;
        for (;
          (Yb = Lb.next()) && !Yb.done;)
          if (bb === Yb.value[1]) {
            Qb = Yb.value[0];
            break
          } if (void 0 === Qb) return !1;
        const Vb = this[Tb];
        if (Vb.isStreamCollection) {
          const bb = Vb.root,
            Lb = this.$items.get(Qb);
          return void 0 !== bb && KL(this, bb, this[rb], Qb), void 0 !== Lb?.[Tb] && bb?.remove(Lb[Tb]), this.deletedItems[Qb] = Lb, this.$items.delete(Qb)
        }
        return this.deletedItems[Qb] = Vb.delete(Qb), this.$items.delete(Qb)
      }
      clear() {
        const bb = this[Tb];
        bb.discard(), bb.forEachChild(((Lb, Qb) => {
          bb.root?.remove(Lb)
        })), this.$items.clear(), bb.operation(Vb.CLEAR)
      } [lb]() {
        const bb = this[Tb];
        if (bb.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((bb => bb?.[lb]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, bb.recycle(), this[rb] = void 0
      }
      has(bb) {
        return Array.from(this.$items.values()).some((Lb => Lb === bb))
      }
      forEach(bb) {
        this.$items.forEach(((Lb, Qb, Yb) => bb(Lb, Qb, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Tb].pause()
      }
      resumeTracking() {
        this[Tb].resume()
      }
      untracked(bb) {
        return this[Tb].untracked(bb)
      }
      get isTrackingPaused() {
        return this[Tb].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(bb, Lb) {}
      getIndex(bb) {
        return bb
      } [wb](bb) {
        return this.$items.get(bb)
      } [Xb](bb) {
        this.$items.delete(bb)
      } [Gb](bb, Lb, Qb) {
        let Yb = null;
        if (this.$items.forEach(((Vb, Hb) => {
            bb.has(Hb) ? Qb(Vb) : ((Yb ??= []).push(Hb), Lb(Vb, Hb))
          })), null !== Yb)
          for (let Vb = 0; Vb < Yb.length; Vb++) this[Xb](Yb[Vb])
      } [ab]() {
        for (const bb in this.deletedItems) delete this.deletedItems[bb]
      }
      _dropView(bb) {
        jL(this, bb)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const bb = [];
        return this.forEach(((Lb, Qb) => {
          bb.push("function" === typeof Lb.toJSON ? Lb.toJSON() : Lb)
        })), bb
      }
      clone(bb) {
        let Lb;
        return bb ? Lb = Object.assign(new HY, this) : (Lb = new HY, this.forEach((bb => {
          bb[Tb] ? Lb.add(bb.clone()) : Lb.add(bb)
        }))), Lb
      }
    }
    xL("collection", {
      constructor: HY
    });
    class SY {
      [Tb];
      [rb];
      [kb];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(bb) {
        (this._stream ??= gL()).maxPerTick = bb
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(bb) {
        (this._stream ??= gL()).priority = bb
      }
      static[mb] = OQ;
      static[Ab] = nQ;
      static COLLECTION_KIND = yQ;
      static[Fb](bb, Lb, Qb) {
        return !Qb || "string" === typeof bb[kb] || Qb.isVisible((bb[wb](Lb) ?? bb.deletedItems[Lb])[Tb])
      }
      static is(bb) {
        return void 0 !== bb.set
      }
      constructor(bb) {
        Object.defineProperty(this, Tb, {
          value: new pQ(this),
          enumerable: !1,
          writable: !0
        }), this[kb] = void 0, bb && bb.forEach((bb => this.add(bb)))
      }
      static initializeForDecoder() {
        const bb = Object.create(SY.prototype);
        return bb.$items = new Map, bb.deletedItems = {}, bb.$refId = 0, bb[kb] = void 0, oQ(bb), bb
      }
      add(bb) {
        if (this.has(bb)) return !1;
        const Lb = this.$refId++,
          Qb = this[Tb];
        return this.$items.set(Lb, bb), Qb.isStreamCollection ? void 0 !== Qb.root && eL(this, Qb.root, Lb) : Qb.change(Lb, Vb.ADD), void 0 !== bb[Tb] && bb[Tb].setParent(this, Qb.root, Lb), Lb
      }
      entries() {
        return this.$items.entries()
      }
      delete(bb) {
        const Lb = this.$items.entries();
        let Qb, Yb;
        for (;
          (Yb = Lb.next()) && !Yb.done;)
          if (bb === Yb.value[1]) {
            Qb = Yb.value[0];
            break
          } if (void 0 === Qb) return !1;
        const Vb = this[Tb];
        if (Vb.isStreamCollection) {
          const bb = Vb.root,
            Lb = this.$items.get(Qb);
          return void 0 !== bb && KL(this, bb, this[rb], Qb), void 0 !== Lb?.[Tb] && bb?.remove(Lb[Tb]), this.deletedItems[Qb] = Lb, this.$items.delete(Qb)
        }
        return this.deletedItems[Qb] = Vb.delete(Qb), this.$items.delete(Qb)
      }
      clear() {
        const bb = this[Tb];
        bb.discard(), this.$items.clear(), bb.operation(Vb.CLEAR)
      } [lb]() {
        const bb = this[Tb];
        if (bb.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((bb => bb?.[lb]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, bb.recycle(), this[rb] = void 0
      }
      has(bb) {
        const Lb = this.$items.values();
        let Qb, Yb = !1;
        for (;
          (Qb = Lb.next()) && !Qb.done;)
          if (bb === Qb.value) {
            Yb = !0;
            break
          } return Yb
      }
      forEach(bb) {
        this.$items.forEach(((Lb, Qb, Yb) => bb(Lb, Qb, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Tb].pause()
      }
      resumeTracking() {
        this[Tb].resume()
      }
      untracked(bb) {
        return this[Tb].untracked(bb)
      }
      get isTrackingPaused() {
        return this[Tb].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(bb, Lb) {}
      getIndex(bb) {
        return bb
      } [wb](bb) {
        return this.$items.get(bb)
      } [Xb](bb) {
        this.$items.delete(bb)
      } [Gb](bb, Lb, Qb) {
        let Yb = null;
        if (this.$items.forEach(((Vb, Hb) => {
            bb.has(Hb) ? Qb(Vb) : ((Yb ??= []).push(Hb), Lb(Vb, Hb))
          })), null !== Yb)
          for (let Vb = 0; Vb < Yb.length; Vb++) this[Xb](Yb[Vb])
      } [ab]() {
        for (const bb in this.deletedItems) delete this.deletedItems[bb]
      }
      _dropView(bb) {
        jL(this, bb)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const bb = [];
        return this.forEach(((Lb, Qb) => {
          bb.push("function" === typeof Lb.toJSON ? Lb.toJSON() : Lb)
        })), bb
      }
      clone(bb) {
        let Lb;
        return bb ? Lb = Object.assign(new SY, this) : (Lb = new SY, this.forEach((bb => {
          bb[Tb] ? Lb.add(bb.clone()) : Lb.add(bb)
        }))), Lb
      }
    }
    xL("set", {
      constructor: SY
    });
    class rY {
      [Tb];
      [rb];
      [kb];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(bb) {
        (this._stream ??= gL()).maxPerTick = bb
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(bb) {
        (this._stream ??= gL()).priority = bb
      }
      static $isStream = !0;
      static[mb] = OQ;
      static[Ab] = nQ;
      static COLLECTION_KIND = DQ;
      static[Fb](bb, Lb, Qb) {
        if (!Qb) return !0;
        const Yb = bb[wb](Lb);
        return void 0 !== Yb && Qb.isVisible(Yb[Tb])
      }
      static is(bb) {
        return bb && void 0 !== bb.stream
      }
      constructor() {
        Object.defineProperty(this, Tb, {
          value: new pQ(this),
          enumerable: !1,
          writable: !0
        }), this[kb] = void 0
      }
      static initializeForDecoder() {
        const bb = Object.create(rY.prototype);
        return bb.$items = new Map, bb.$nextPosition = 0, bb._itemIndex = new Map, bb[kb] = void 0, oQ(bb), bb
      }
      add(bb) {
        if (this._itemIndex.has(bb)) return -1;
        const Lb = this.$nextPosition++;
        this.$items.set(Lb, bb), this._itemIndex.set(bb, Lb);
        const Qb = this[Tb].root;
        return void 0 !== bb[Tb] && bb[Tb].setParent(this, Qb, Lb), void 0 !== Qb && eL(this, Qb, Lb), Lb
      }
      remove(bb) {
        const Lb = this._itemIndex.get(bb);
        if (void 0 === Lb) return !1;
        this._itemIndex.delete(bb), this.$items.delete(Lb);
        const Qb = this[Tb].root;
        return void 0 !== Qb && (KL(this, Qb, this[rb], Lb), void 0 !== bb[Tb] && Qb.remove(bb[Tb])), !0
      }
      has(bb) {
        return this._itemIndex.has(bb)
      }
      clear() {
        const bb = this[Tb].root;
        if (void 0 !== bb) {
          ! function(bb, Lb, Qb) {
            const Yb = bb._stream;
            if (void 0 !== Yb) {
              Yb.broadcastPending.clear();
              for (const bb of Yb.sentBroadcast) Yb.broadcastDeletes.add(bb);
              Yb.sentBroadcast.clear(), Lb.forEachActiveView((bb => {
                Yb.pendingByView.get(bb.id)?.clear();
                const Lb = Yb.sentByView.get(bb.id);
                if (void 0 !== Lb && Lb.size > 0) {
                  let Yb = bb.changes.get(Qb);
                  void 0 === Yb && (Yb = new Map, bb.changes.set(Qb, Yb));
                  for (const bb of Lb) Yb.set(bb, Vb.DELETE);
                  Lb.clear()
                }
              }))
            }
          }(this, bb, this[rb]);
          for (const Lb of this.$items.values()) void 0 !== Lb[Tb] && bb.remove(Lb[Tb])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(bb) {
        for (const [Lb, Qb] of this.$items) bb(Qb, Lb, this)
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
      setIndex(bb, Lb) {}
      getIndex(bb) {
        return bb
      } [wb](bb) {
        return this.$items.get(bb)
      } [Xb](bb) {
        const Lb = this.$items.get(bb);
        void 0 !== Lb && (this._itemIndex.delete(Lb), this.$items.delete(bb))
      } [Gb]() {} [ab]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const bb = [];
        return this.forEach((Lb => {
          bb.push("function" === typeof Lb?.toJSON ? Lb.toJSON() : Lb)
        })), bb
      }
      clone(bb) {
        if (bb) {
          return Object.assign(new rY, this)
        }
        const Lb = new rY;
        return Lb.maxPerTick = this.maxPerTick, this.forEach((bb => {
          Lb.add("function" === typeof bb?.clone ? bb.clone() : bb)
        })), Lb
      }
      _dropView(bb) {
        jL(this, bb)
      }
      _unregister() {}
    }
    xL("stream", {
      constructor: rY
    });
    class fY {
      [xb] = !0;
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
      constructor(bb) {
        this._type = bb
      }
      default (bb) {
        return this._default = bb, this._hasDefault = !0, this
      }
      view(bb) {
        return this._view = bb ?? -1, this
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
        const bb = this._type;
        if (bb && "object" === typeof bb && void 0 !== bb.array) throw new Error(PL);
        return this._stream = !0, this
      }
      priority(bb) {
        return this._streamPriority = bb, this
      }
      deprecated() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = bb, this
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

    function mY(bb) {
      return null != bb && !0 === bb[xb]
    }

    function AY(bb) {
      return () => new fY(bb)
    }

    function FY(bb) {
      if (mY(bb)) {
        const Lb = bb._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Lb?`use the type name instead: t.array("${Lb}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return bb
    }

    function wY(bb) {
      return new fY({
        quantized: EL(bb)
      })
    }
    const XY = Object.freeze({
        string: AY("string"),
        number: AY("number"),
        boolean: AY("boolean"),
        int8: AY("int8"),
        uint8: AY("uint8"),
        int16: AY("int16"),
        uint16: AY("uint16"),
        int32: AY("int32"),
        uint32: AY("uint32"),
        int64: AY("int64"),
        uint64: AY("uint64"),
        float32: AY("float32"),
        float64: AY("float64"),
        bigint64: AY("bigint64"),
        biguint64: AY("biguint64"),
        ref: bb => new fY(bb),
        array: bb => new fY({
          array: FY(bb)
        }),
        map: bb => new fY({
          map: FY(bb)
        }),
        set: bb => new fY({
          set: FY(bb)
        }),
        collection: bb => new fY({
          collection: FY(bb)
        }),
        stream: bb => {
          const Lb = new fY({
            stream: FY(bb)
          });
          return Lb._stream = !0, Lb
        },
        quantized: wY,
        angle: bb => wY({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: bb?.bits ?? 16
        })
      }),
      GY = -1;

    function TY(bb) {
      return CL.register(bb), bb
    }

    function kY() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GY;
      return function(Lb, Qb) {
        const Yb = UL.initialize(Lb.constructor);
        UL.setTag(Yb, Qb, bb)
      }
    }

    function iY(bb, Lb) {
      const Qb = UL.initialize(bb.constructor);
      UL.setUnreliable(Qb, Lb)
    }

    function aY(bb, Lb) {
      const Qb = UL.initialize(bb.constructor);
      UL.setPatchOnly(Qb, Lb)
    }

    function lY(bb, Lb) {
      const Qb = UL.initialize(bb.constructor);
      UL.setFullStateOnly(Qb, Lb)
    }

    function NY(bb, Lb) {
      return function(Qb, Yb) {
        const Vb = Qb.constructor;
        if (!bb) throw new Error(`${Vb.name}: @type() reference provided for "${Yb}" is undefined. Make sure you don't have any circular dependencies.`);
        bb = uL(bb, `${Vb.name}.${Yb}`), CL.register(Vb);
        const Hb = Object.getPrototypeOf(Vb)[Symbol.metadata],
          Sb = UL.initialize(Vb);
        let rb = Sb[Yb];
        if (void 0 !== Sb[rb]) {
          if (Sb[rb].deprecated) return;
          if (void 0 !== Sb[rb].type) {
            const bb = new Error(`@colyseus/schema: Duplicate '${Yb}' definition on '${Vb.name}'.\nCheck @type() annotation`);
            throw new Error(`${bb.message} ${bb.stack.split("\n")[4].trim()}`)
          }
        } else rb = Sb[Jb] ?? (Hb && Hb[Jb]) ?? -1, rb++;
        if (Lb && Lb.manual) UL.addField(Sb, rb, Yb, bb, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Lb,
            childType: Qb
          } = qL(bb);
          UL.addField(Sb, rb, Yb, bb, xY(Yb, rb, Qb, Lb))
        }
        Sb[zb][Yb] && Object.defineProperty(Qb, Yb, Sb[zb][Yb]), ("string" === typeof bb || OL(bb)) && (Sb[gb] || Object.defineProperty(Sb, gb, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Sb[gb][rb] = "string" === typeof bb ? LL[bb] : tL(bb.quantized))
      }
    }
    const sY = {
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

    function xY(bb, Lb, Qb, Yb) {
      let Hb;
      return Hb = Yb ? function(bb, Lb, Qb, Yb) {
        const Hb = Yb.constructor === QY,
          Sb = Yb.constructor === VY;
        return function(bb) {
          const Yb = this[sb],
            rb = Yb[Lb];
          if (bb !== rb) {
            if (void 0 !== bb && null !== bb) {
              if (!Hb || bb instanceof QY)
                if (!Sb || bb instanceof VY) bb[kb] = Qb;
                else {
                  const Lb = new VY;
                  if (Lb[kb] = Qb, bb instanceof Map) bb.forEach(((bb, Qb) => Lb.set(Qb, bb)));
                  else
                    for (const Qb in bb) Lb.set(Qb, bb[Qb]);
                  bb = Lb
                }
              else {
                const Lb = new QY;
                Lb[kb] = Qb, Lb.push(...bb), bb = Lb
              }
              const Yb = this[Tb],
                mb = this.constructor;
              void 0 !== rb && null !== rb && rb[Tb] ? (Yb.root?.remove(rb[Tb]), mb[fb](Yb, Lb, Vb.DELETE_AND_ADD)) : mb[fb](Yb, Lb, Vb.ADD), bb[Tb]?.setParent(this, Yb.root, Lb)
            } else void 0 !== rb && null !== rb && this[Tb].delete(Lb);
            Yb[Lb] = bb
          }
        }
      }(0, Lb, Qb, Yb) : "string" === typeof Qb ? function(bb, Lb, Qb) {
        const Yb = sY[Qb],
          Hb = "string" === Qb,
          Sb = "boolean" === Qb;
        return function(Qb) {
          const rb = this[sb],
            mb = rb[Lb];
          if (Qb !== mb) {
            if (void 0 !== Qb && null !== Qb) {
              if (!Sb && void 0 !== Yb && typeof Qb !== Yb && (!Hb || null !== Qb)) {
                const Lb = Qb && Qb.constructor ? ` (${Qb.constructor.name})` : "";
                throw new RQ(`a '${Yb}' was expected, but '${JSON.stringify(Qb)}'${Lb} was provided in ${this.constructor.name}#${bb}`)
              }
              this.constructor[fb](this[Tb], Lb, Vb.ADD)
            } else void 0 !== mb && null !== mb && this[Tb].delete(Lb);
            rb[Lb] = Qb
          }
        }
      }(bb, Lb, Qb) : OL(Qb) ? function(bb, Lb, Qb) {
        return function(Yb) {
          const Hb = this[sb],
            Sb = Hb[Lb];
          if (void 0 !== Yb && null !== Yb) {
            if ("number" !== typeof Yb) throw new RQ(`a 'number' was expected, but '${JSON.stringify(Yb)}' was provided in ${this.constructor.name}#${bb}`);
            if ((Yb = hL(Qb, BL(Qb, Yb))) === Sb) return;
            this.constructor[fb](this[Tb], Lb, Vb.ADD)
          } else {
            if (Yb === Sb) return;
            void 0 !== Sb && null !== Sb && this[Tb].delete(Lb)
          }
          Hb[Lb] = Yb
        }
      }(bb, Lb, Qb.quantized) : function(bb, Lb, Qb) {
        return function(Yb) {
          const Hb = this[sb],
            Sb = Hb[Lb];
          if (Yb !== Sb) {
            if (void 0 !== Yb && null !== Yb) {
              dQ(Yb, Qb, this, bb);
              const Hb = this[Tb],
                rb = this.constructor;
              void 0 !== Sb && null !== Sb && Sb[Tb] ? (Hb.root?.remove(Sb[Tb]), rb[fb](Hb, Lb, Vb.DELETE_AND_ADD)) : rb[fb](Hb, Lb, Vb.ADD), Yb[Tb]?.setParent(this, Hb.root, Lb)
            } else void 0 !== Sb && null !== Sb && this[Tb].delete(Lb);
            Hb[Lb] = Yb
          }
        }
      }(bb, Lb, Qb), {
        get: function() {
          return this[sb][Lb]
        },
        set: Hb,
        enumerable: !0,
        configurable: !0
      }
    }

    function zY() {
      let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Lb, Qb) {
        const Yb = UL.initialize(Lb.constructor);
        UL.setDeprecated(Yb, Qb), bb && (Yb[zb] ??= {}, Yb[zb][Qb] = {
          get: function() {
            throw new Error(`${Qb} is deprecated.`)
          },
          set: function(bb) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Lb, Qb, Yb[zb][Qb]))
      }
    }
    let PY = !1;

    function gY(bb, Lb, Qb) {
      PY || (PY = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let Yb in Lb) NY(Lb[Yb], Qb)(bb.prototype, Yb);
      return bb
    }

    function JY(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KY;
      if (null == bb || "object" !== typeof bb) throw new Error(`schema(): first argument must be a fields object (got ${typeof bb}).`);
      const Yb = {},
        Vb = {},
        Hb = {},
        Sb = {},
        rb = (bb, Lb) => {
          if (Lb.hasDefault)((bb, Lb) => {
            "function" === typeof Lb ? Sb[bb] = Lb : Lb && "function" === typeof Lb.clone ? Sb[bb] = () => Lb.clone() : Hb[bb] = Lb
          })(bb, Lb.default);
          else if (!Lb.optional) {
            const Qb = function(bb) {
              if (bb && "object" === typeof bb) {
                if (void 0 !== bb.array) return () => new QY;
                if (void 0 !== bb.map) return () => new VY;
                if (void 0 !== bb.set) return () => new SY;
                if (void 0 !== bb.collection) return () => new HY;
                if (void 0 !== bb.stream) return () => new rY
              } else if ("function" === typeof bb && KY.is(bb) && (!bb.prototype.initialize || 0 === bb.prototype.initialize.length)) return () => new bb
            }(Lb.type);
            Qb && (Sb[bb] = Qb)
          }
        },
        fb = {},
        mb = [],
        Ab = [],
        Fb = {},
        wb = [],
        Xb = [],
        Gb = {},
        Tb = [];
      for (const sb in bb) {
        const Qb = bb[sb],
          Hb = `schema(${Lb?`'${Lb}'`:""}): field '${sb}'`;
        if (mY(Qb)) {
          const bb = Qb.toDefinition();
          if (bb.noSync) {
            if (void 0 !== bb.view || bb.unreliable || bb.patchOnly || bb.fullStateOnly || bb.stream) throw new Error(`${Hb} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            rb(sb, bb);
            continue
          }
          if (bb.patchOnly && bb.fullStateOnly) throw new Error(`${Hb} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Lb = uL(bb.type, Hb);
          if ("function" === typeof Lb && !KY.is(Lb)) throw new Error(`${Hb} is a synced ref to non-Schema class '${Lb.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          Yb[sb] = Lb, void 0 !== bb.view && (fb[sb] = bb.view), bb.unreliable && mb.push(sb), bb.patchOnly && Ab.push(sb), bb.deprecated && (Fb[sb] = bb.deprecatedThrows), bb.fullStateOnly && wb.push(sb), bb.stream && Xb.push(sb), void 0 !== bb.streamPriority && (Gb[sb] = bb.streamPriority), bb.optional && Tb.push(sb), rb(sb, bb)
        } else {
          if ("function" !== typeof Qb) throw new Error(`${Hb} must be a t.* builder, Schema subclass, or method (got ${typeof Qb}).`);
          KY.is(Qb) ? (Yb[sb] = Qb, Qb.prototype.initialize && 0 !== Qb.prototype.initialize.length || (Sb[sb] = () => new Qb)) : Vb[sb] = Qb
        }
      }
      const kb = bb => {
          for (const Lb in Hb) bb[Lb] = Hb[Lb];
          for (const Lb in Sb) bb[Lb] = Sb[Lb]()
        },
        ib = () => {
          const bb = {};
          return kb(bb), bb
        },
        ab = "function" === typeof Vb.initialize,
        lb = Vb.initialize ?? Qb._initialize,
        Nb = class extends Qb {
          constructor() {
            for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
            const Vb = Lb[0];
            void 0 === Vb ? (super(), kb(this)) : super(Object.assign(ib(), ab ? (bb => {
              const Lb = Object.keys(Yb),
                Qb = {};
              for (const Yb in bb) Lb.includes(Yb) || (Qb[Yb] = bb[Yb]);
              return Qb
            })(Vb) : Vb)), lb && new.target === Nb && lb.apply(this, Lb)
          }
        };
      Lb && Object.defineProperty(Nb, "name", {
        value: Lb
      }), UL.setFields(Nb, Yb), Nb._getDefaultValues = ib, Nb._initialize = lb, Object.assign(Nb.prototype, Vb);
      for (const sb in fb) kY(fb[sb])(Nb.prototype, sb);
      for (const sb of mb) iY(Nb.prototype, sb);
      for (const sb of Ab) aY(Nb.prototype, sb);
      for (const sb in Fb) zY(Fb[sb])(Nb.prototype, sb);
      if (wb.length > 0 || Xb.length > 0) {
        const bb = Nb[Symbol.metadata];
        for (const Lb of wb) UL.setFullStateOnly(bb, Lb);
        for (const Lb of Xb) UL.setStream(bb, Lb);
        for (const Lb in Gb) UL.setStreamPriority(bb, Lb, Gb[Lb])
      }
      if (Tb.length > 0) {
        const bb = Nb[Symbol.metadata];
        for (const Lb of Tb) bb[bb[Lb]].optional = !0
      }
      return Nb.extend = (bb, Lb) => JY(bb, Lb, Nb), Nb
    }

    function eY(bb) {
      const Lb = bb[Tb].root,
        Qb = {
          ops: {},
          refs: []
        };
      let Yb = Lb.changes.next;
      for (; Yb;) {
        const bb = Yb.changeTree;
        void 0 !== bb ? (Qb.refs.push(`refId#${bb.ref[rb]}`), bb.forEach(((bb, Lb) => {
          if (bb < 0 || !Lb) return;
          const Yb = Vb[Lb];
          Qb.ops[Yb] || (Qb.ops[Yb] = 0), Qb.ops[Yb]++
        })), Yb = Yb.next) : Yb = Yb.next
      }
      return Qb
    }
    class KY {
      static[mb] = IQ;
      static[Ab] = ZQ;
      [rb];
      [sb];
      static initialize(bb) {
        Object.defineProperty(bb, Tb, {
          value: new pQ(bb),
          enumerable: !1,
          writable: !0
        }), bb[sb] = []
      }
      static initializeForDecoder() {
        const bb = Object.create(this.prototype);
        return oQ(bb), bb[sb] = [], bb
      }
      static reset(bb) {
        const Lb = bb?.[Tb];
        if (void 0 === Lb || "function" !== typeof Lb.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Lb.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${bb.constructor.name}) with multiple parents.`);
        bb[lb]()
      } [lb]() {
        const bb = this.constructor[Symbol.metadata],
          Lb = bb?.[eb] ?? [],
          Qb = this[sb];
        for (let Yb = 0; Yb < Lb.length; Yb++) {
          const bb = Qb[Lb[Yb]];
          bb?.[lb]?.()
        }
        this[Tb].recycle(), this[rb] = void 0
      }
      static is(bb) {
        const Lb = bb[Symbol.metadata];
        return "object" === typeof Lb && null !== Lb
      }
      static isSchema(bb) {
        return "function" === typeof bb?.assign
      }
      static[fb](bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb.ADD;
        bb.change(Lb, Qb)
      }
      static[Fb](bb, Lb, Qb) {
        const Yb = bb.constructor[Symbol.metadata],
          Vb = Yb[Lb]?.tag;
        return void 0 === Qb ? void 0 === Vb : void 0 === Vb || (Vb === GY ? Qb.isChangeTreeVisible(bb[Tb]) : Qb.hasTagOnTree(bb[Tb], Vb))
      }
      constructor(bb) {
        KY.initialize(this), bb && KY.assignProps(this, bb)
      }
      assign(bb) {
        return KY.assignProps(this, bb), this
      }
      static assignProps(bb, Lb) {
        const Qb = bb.constructor[Symbol.metadata];
        if (Qb && void 0 !== Qb[Jb])
          for (let Vb = 0; Vb <= Qb[Jb]; Vb++) {
            const Yb = Qb[Vb];
            if (!Yb) continue;
            const Hb = Lb[Yb.name];
            void 0 !== Hb && (bb[Yb.name] = Hb)
          }
        const Yb = Object.keys(Lb);
        for (let Vb = 0; Vb < Yb.length; Vb++) {
          const Hb = Yb[Vb];
          Qb && void 0 !== Qb[Hb] || (bb[Hb] = Lb[Hb])
        }
      }
      restore(bb) {
        const Lb = this.constructor[Symbol.metadata];
        for (const Qb in Lb) {
          const Yb = Lb[Qb],
            Vb = Yb.name,
            Hb = Yb.type,
            Sb = bb[Vb];
          if (void 0 !== Sb && null !== Sb)
            if ("string" === typeof Hb) this[Vb] = Sb;
            else if (KY.is(Hb)) {
            const bb = new Hb;
            bb.restore(Sb), this[Vb] = bb
          } else if ("object" === typeof Hb) {
            const bb = Object.keys(Hb)[0],
              Lb = Hb[bb];
            if ("map" === bb) {
              const bb = this[Vb];
              for (const Qb in Sb)
                if (KY.is(Lb)) {
                  const Yb = new Lb;
                  Yb.restore(Sb[Qb]), bb.set(Qb, Yb)
                } else bb.set(Qb, Sb[Qb])
            } else if ("array" === bb) {
              const bb = this[Vb];
              for (let Qb = 0; Qb < Sb.length; Qb++)
                if (KY.is(Lb)) {
                  const Yb = new Lb;
                  Yb.restore(Sb[Qb]), bb.push(Yb)
                } else bb.push(Sb[Qb])
            }
          }
        }
        return this
      }
      setDirty(bb, Lb) {
        const Qb = this.constructor[Symbol.metadata];
        this[Tb].change(Qb[Qb[bb]].index, Lb)
      }
      pauseTracking() {
        this[Tb].pause()
      }
      resumeTracking() {
        this[Tb].resume()
      }
      untracked(bb) {
        return this[Tb].untracked(bb)
      }
      get isTrackingPaused() {
        return this[Tb].paused
      }
      clone() {
        const bb = Object.create(this.constructor.prototype);
        KY.initialize(bb);
        const Lb = this.constructor[Symbol.metadata];
        for (const Qb in Lb) {
          const Yb = Lb[Qb].name;
          "object" === typeof this[Yb] && "function" === typeof this[Yb]?.clone ? bb[Yb] = this[Yb].clone() : bb[Yb] = this[Yb]
        }
        return bb
      }
      toJSON() {
        const bb = {},
          Lb = this.constructor[Symbol.metadata];
        for (const Qb in Lb) {
          const Yb = Lb[Qb],
            Vb = Yb.name;
          Yb.deprecated || null === this[Vb] || "undefined" === typeof this[Vb] || (bb[Vb] = "function" === typeof this[Vb].toJSON ? this[Vb].toJSON() : this[Vb])
        }
        return bb
      }
      discardAllChanges() {
        this[Tb].discardAll()
      } [wb](bb) {
        return this[this.constructor[Symbol.metadata][bb].name]
      } [Xb](bb) {
        this[this.constructor[Symbol.metadata][bb].name] = void 0
      }
      static debugRefIds(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 ? arguments[3] : void 0,
          Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Hb = Lb ? ` - ${JSON.stringify(bb.toJSON())}` : "",
          Sb = bb[Tb],
          fb = bb[rb],
          mb = Yb ? Yb.root.refCount[fb] : Sb.refCount,
          Ab = mb > 1 ? ` [\xd7${mb}]` : "";
        let Fb = `${function(bb){return new Array(bb).fill(0).map(((Lb,Qb)=>Qb===bb-1?"\u2514\u2500 ":"   ")).join("")}(Qb)}${Vb}${bb.constructor.name} (refId: ${fb})${Ab}${Hb}\n`;
        return Sb.forEachChild(((Vb, Hb) => {
          let Sb = Hb;
          "number" === typeof Hb && bb.$indexes && (Sb = bb.$indexes.get(Hb) ?? Hb);
          const rb = void 0 !== bb.forEach && void 0 !== Sb ? `["${Sb}"]: ` : "";
          Fb += this.debugRefIds(Vb.ref, Lb, Qb + 1, Yb, rb)
        })), Fb
      }
      static debugRefIdEncodingOrder(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Qb = [],
          Yb = bb[Tb];
        if ("changes" === Lb) {
          let bb = Yb.root.changes?.next;
          for (; bb;) bb.changeTree && Qb.push(bb.changeTree.ref[rb]), bb = bb.next;
          return Qb
        }
        const Vb = "allFilteredChanges" === Lb,
          Hb = new Set,
          Sb = bb => {
            Hb.has(bb) || (Hb.add(bb), bb.isFiltered === Vb && Qb.push(bb.ref[rb]), bb.forEachChild(((bb, Lb) => Sb(bb))))
          };
        return Sb(Yb), Qb
      }
      static debugRefIdsFromDecoder(bb) {
        return this.debugRefIds(bb.state, !1, 0, bb)
      }
      static debugChanges(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = bb[Tb],
          Yb = Lb ? "allChanges" : "changes";
        let Hb = `${bb.constructor.name} (${bb[rb]}) -> .${Yb}:\n`;
        return Lb ? Qb.forEachLive((bb => {
          Hb += `- [${bb}]: ADD (${JSON.stringify(Qb.getValue(Number(bb),!0))})\n`
        })) : Qb.forEach(((bb, Lb) => {
          bb < 0 || !Lb || (Hb += `- [${bb}]: ${Vb[Lb]} (${JSON.stringify(Qb.getValue(Number(bb),!1))})\n`)
        })), Hb
      }
    }
    Hb(KY);
    const pY = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class MY {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const bb = {};
        for (const Lb in this.changeTrees) bb[Lb] = this.changeTrees[Lb].refCount;
        return bb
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
      enqueueFilterRefresh(bb) {
        this.types.hasFilters && (bb.flags & eQ || (bb.flags |= eQ, this.pendingFilterRefresh.push(bb)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(bb) {
        this._freeViewIds.push(bb)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(bb) {
        this.activeViews.set(bb.id, new WeakRef(bb))
      }
      unregisterView(bb) {
        this.activeViews.delete(bb.id);
        const Lb = bb.id;
        for (const Qb of this.streamTrees) Qb._dropView(Lb)
      }
      forEachActiveView(bb) {
        for (const [Lb, Qb] of this.activeViews) {
          const Yb = Qb.deref();
          if (void 0 !== Yb) bb(Yb);
          else {
            this.activeViews.delete(Lb);
            for (const bb of this.streamTrees) bb._dropView(Lb)
          }
        }
      }
      registerStream(bb) {
        this.streamTrees.add(bb)
      }
      unregisterStream(bb) {
        this.streamTrees.delete(bb)
      }
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = bb, this.nextUniqueId = Lb
      }
      add(bb) {
        const Lb = bb.ref;
        void 0 === Lb[rb] && (pY.value = this.nextUniqueId++, Object.defineProperty(Lb, rb, pY));
        const Qb = Lb[rb],
          Yb = void 0 === this.changeTrees[Qb];
        Yb && (this.changeTrees[Qb] = bb), bb.needsRestage && (bb.needsRestage = !1, bb.forEachLiveWithCtx(bb, QQ));
        const Vb = Yb ? 0 : bb.refCount;
        return bb.refCount = Vb + 1, Vb > 0 && this.enqueueFilterRefresh(bb), Yb
      }
      remove(bb) {
        const Lb = bb.refCount - 1;
        if (Lb <= 0) {
          if (bb.root = void 0, delete this.changeTrees[bb.ref[rb]], bb.isStreamCollection) {
            const Lb = bb.ref;
            Lb._unregister?.(), this.unregisterStream(Lb)
          }
          this.removeFromQueue(bb), this.removeFromUnreliableQueue(bb), bb.refCount = 0, bb.needsRestage = !0, bb.forEachChild(((Lb, Qb) => {
            Lb.removeParent(bb.ref) && (void 0 === Lb.parentRef || Lb.refCount > 0 ? this.remove(Lb) : this.moveNextToParent(Lb))
          }))
        } else bb.refCount = Lb, this.enqueueFilterRefresh(bb), this.recursivelyMoveNextToParent(bb);
        return Lb
      }
      recursivelyMoveNextToParent(bb) {
        this.moveNextToParent(bb), bb.forEachChild(((bb, Lb) => this.recursivelyMoveNextToParent(bb)))
      }
      moveNextToParent(bb) {
        bb.changesNode && this._moveNextToParentInList(this.changes, bb, bb.changesNode, "changesNode"), bb.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, bb, bb.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(bb, Lb, Qb, Yb) {
        const Vb = Lb.parent;
        if (!Vb || !Vb[Tb]) return;
        const Hb = Vb[Tb][Yb];
        Hb && Hb !== Qb && (Qb.position > Hb.position || (Qb.prev ? Qb.prev.next = Qb.next : bb.next = Qb.next, Qb.next ? Qb.next.prev = Qb.prev : bb.tail = Qb.prev, Qb.prev = bb.tail, Qb.next = void 0, bb.tail.next = Qb, bb.tail = Qb, Qb.position = bb.nextPosition++))
      }
      enqueueChangeTree(bb) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb.changesNode) || (bb.changesNode = this._appendToList(this.changes, bb))
      }
      enqueueUnreliable(bb) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb.unreliableChangesNode) || (bb.unreliableChangesNode = this._appendToList(this.unreliableChanges, bb))
      }
      _appendToList(bb, Lb) {
        const Qb = this._nodePool;
        let Yb;
        return Qb.length > 0 ? (Yb = Qb.pop(), Yb.changeTree = Lb, Yb.next = void 0, Yb.prev = void 0) : Yb = {
          changeTree: Lb,
          next: void 0,
          prev: void 0,
          position: 0
        }, bb.next ? (Yb.prev = bb.tail, bb.tail.next = Yb, bb.tail = Yb) : (bb.nextPosition = 0, bb.next = Yb, bb.tail = Yb), Yb.position = bb.nextPosition++, Yb
      }
      releaseNode(bb) {
        bb.changeTree = void 0, bb.prev = void 0, bb.next = void 0, this._nodePool.push(bb)
      }
      removeFromQueue(bb) {
        return this._removeNode(this.changes, bb, bb.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(bb) {
        return this._removeNode(this.unreliableChanges, bb, bb.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(bb, Lb, Qb, Yb) {
        return !(!Qb || Qb.changeTree !== Lb) && (Qb.prev ? Qb.prev.next = Qb.next : bb.next = Qb.next, Qb.next ? Qb.next.prev = Qb.prev : bb.tail = Qb.prev, Lb[Yb] = void 0, this.releaseNode(Qb), !0)
      }
    }

    function oY(bb, Lb) {
      if (-1 === Lb || Lb >= bb.length) return !1;
      const Qb = bb.length - 1;
      for (let Yb = Lb; Yb < Qb; Yb++) bb[Yb] = bb[Yb + 1];
      return bb.length = Qb, !0
    }

    function jY(bb, Lb, Qb) {
      const Yb = ~Qb,
        Vb = bb.changeTrees;
      for (const Hb in Vb) {
        const bb = Vb[Hb],
          Qb = bb.visibleViews;
        void 0 !== Qb && Lb < Qb.length && (Qb[Lb] &= Yb);
        const Sb = bb.subscribedViews;
        void 0 !== Sb && Lb < Sb.length && (Sb[Lb] &= Yb);
        const rb = bb.tagViews;
        void 0 !== rb && rb.forEach((bb => {
          Lb < bb.length && (bb[Lb] &= Yb)
        }))
      }
    }
    const IY = new FinalizationRegistry((bb => {
      let {
        root: Lb,
        id: Qb,
        slot: Yb,
        bit: Vb
      } = bb;
      jY(Lb, Yb, Vb), Lb.activeViews.delete(Qb);
      for (const Hb of Lb.streamTrees) Hb._dropView(Qb);
      Lb.releaseViewId(Qb)
    }));

    function EY(bb) {
      if (void 0 === bb) return "undefined";
      if (null === bb) return "null";
      const Lb = typeof bb;
      return "string" === Lb ? JSON.stringify(bb.length > 30 ? `${bb.slice(0,30)}\u2026` : bb) : "object" !== Lb && "function" !== Lb ? `${Lb} ${String(bb)}` : Array.isArray(bb) ? `Array(${bb.length})` : bb.constructor?.name ?? "Object"
    }
    class OY {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = bb, bb && (this.items = [])
      }
      _bindRoot(bb) {
        void 0 === this._root && (this._root = bb, this.id = bb.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), bb.registerView(this), IY.register(this, {
          root: bb,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), jY(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), IY.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(bb) {
        const Lb = bb.visibleViews,
          Qb = this._slot;
        return void 0 !== Lb && Qb < Lb.length && 0 !== (Lb[Qb] & this._bit)
      }
      markVisible(bb) {
        const Lb = this._slot;
        let Qb = bb.visibleViews;
        for (void 0 === Qb && (Qb = bb.visibleViews = []); Qb.length <= Lb;) Qb.push(0);
        Qb[Lb] |= this._bit
      }
      unmarkVisible(bb) {
        const Lb = bb.visibleViews;
        if (void 0 === Lb) return;
        const Qb = this._slot;
        Qb < Lb.length && (Lb[Qb] &= ~this._bit)
      }
      isSubscribed(bb) {
        const Lb = bb.subscribedViews,
          Qb = this._slot;
        return void 0 !== Lb && Qb < Lb.length && 0 !== (Lb[Qb] & this._bit)
      }
      _setSubscribed(bb) {
        const Lb = this._slot;
        let Qb = bb.subscribedViews;
        for (void 0 === Qb && (Qb = bb.subscribedViews = []); Qb.length <= Lb;) Qb.push(0);
        Qb[Lb] |= this._bit
      }
      _clearSubscribed(bb) {
        const Lb = bb.subscribedViews;
        if (void 0 === Lb) return;
        const Qb = this._slot;
        Qb < Lb.length && (Lb[Qb] &= ~this._bit)
      }
      hasTagOnTree(bb, Lb) {
        const Qb = bb.tagViews;
        if (void 0 === Qb) return !1;
        const Yb = this._slot,
          Vb = this._bit;
        for (let Hb = Lb; 0 !== Hb; Hb &= Hb - 1) {
          const bb = Qb.get(Hb & -Hb);
          if (void 0 !== bb && Yb < bb.length && 0 !== (bb[Yb] & Vb)) return !0
        }
        return !1
      }
      addTag(bb, Lb) {
        if (Lb === GY) return;
        let Qb = bb.tagViews;
        void 0 === Qb && (Qb = bb.tagViews = new Map);
        const Yb = this._slot,
          Vb = this._bit;
        for (let Hb = Lb; Hb > 0; Hb &= Hb - 1) {
          const bb = Hb & -Hb;
          let Lb = Qb.get(bb);
          for (void 0 === Lb && (Lb = [], Qb.set(bb, Lb)); Lb.length <= Yb;) Lb.push(0);
          Lb[Yb] |= Vb
        }
      }
      removeTag(bb, Lb) {
        if (Lb === GY) return;
        const Qb = bb.tagViews;
        if (void 0 === Qb) return;
        const Yb = this._slot,
          Vb = ~this._bit;
        for (let Hb = Lb; Hb > 0; Hb &= Hb - 1) {
          const bb = Qb.get(Hb & -Hb);
          void 0 !== bb && Yb < bb.length && (bb[Yb] &= Vb)
        }
      }
      removeAllTagsOnTree(bb) {
        const Lb = bb.tagViews;
        if (void 0 === Lb) return;
        const Qb = this._slot,
          Yb = ~this._bit;
        Lb.forEach((bb => {
          Qb < bb.length && (bb[Qb] &= Yb)
        }))
      }
      add(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GY,
          Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(bb, Lb, Qb, !1)
      }
      _addImmediate(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GY;
        this._add(bb, Lb, !0, !0)
      }
      _add(bb, Lb, Qb, Yb) {
        const Hb = bb?.[Tb];
        if (!Hb) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${EY(bb)}`), !1;
        const Sb = Hb.parent;
        if (!Sb && 0 !== bb[rb]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Hb.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Hb.root && this._bindRoot(Hb.root);
        const fb = Sb?.[Tb];
        if (!Yb && fb?.isStreamCollection) return oL(Sb, this.id, Hb.parentIndex), !0;
        const mb = bb.constructor[Symbol.metadata],
          Ab = this.isVisible(Hb);
        if (!this.iterable || !Qb || Ab && -1 !== this.items.indexOf(bb) || this.items.push(bb), this.markVisible(Hb), Qb && Sb && this.addParentOf(Hb, Lb), !Yb && Hb.isStreamCollection) return !0;
        if (Lb === GY && Hb.isNew) return this._markSubtreeVisible(Hb, Lb), !1;
        let Fb = this.changes.get(bb[rb]);
        void 0 === Fb && (Fb = new Map, this.changes.set(bb[rb], Fb));
        let wb = !1;
        const Xb = Hb.encDescriptor.tags;
        if (Hb.forEachChild(((bb, Qb) => {
            const Yb = Xb[Qb];
            if (void 0 !== Yb) {
              if (!(Yb === GY || Lb !== GY && 0 !== (Yb & Lb))) return
            }
            this.add(bb.ref, Lb, !1) && (wb = !0)
          })), Lb !== GY) {
          this.addTag(Hb, Lb);
          const bb = mb?.[pb];
          if (void 0 !== bb)
            for (let Qb = Lb; Qb > 0; Qb &= Qb - 1) bb[Qb & -Qb]?.forEach((bb => {
              Hb.getChange(bb) !== Vb.DELETE && Fb.set(bb, Vb.ADD)
            }))
        }
        if ((Lb === GY || !Ab) && (!Hb.isNew || wb))
          if (Hb.isArray && "string" !== typeof Hb.refTarget[kb]) Hb.refTarget.items.length > 0 && (Fb.set(-1, Vb.ADD), wb = !0);
          else {
            const bb = Hb.encDescriptor.tags;
            Hb.forEachLive((Qb => {
              const Yb = bb[Qb];
              (void 0 === Yb || Yb === GY || Lb !== GY && 0 !== (Yb & Lb)) && (Fb.set(Qb, Vb.ADD), wb = !0)
            }))
          } return wb
      }
      _markSubtreeVisible(bb, Lb) {
        const Qb = bb.encDescriptor.tags;
        bb.forEachChild(((bb, Yb) => {
          const Vb = Qb[Yb];
          if (void 0 !== Vb) {
            if (!(Vb === GY || Lb !== GY && 0 !== (Vb & Lb))) return
          }
          bb.isNew ? (this.markVisible(bb), this._markSubtreeVisible(bb, Lb)) : this._add(bb.ref, Lb, !1, !1)
        }))
      }
      addParentOf(bb, Lb) {
        const Qb = bb.parent[Tb],
          Yb = bb.parentIndex;
        this.isVisible(Qb) || this.markVisible(Qb);
        const Hb = Qb.parent?.[Tb];
        if (Hb && this.addParentOf(Qb, Lb), Qb.hasFilteredFields && Qb.getChange(Yb) !== Vb.DELETE) {
          let Hb = this.changes.get(Qb.ref[rb]);
          void 0 === Hb && (Hb = new Map, this.changes.set(Qb.ref[rb], Hb));
          const Sb = Qb.encDescriptor.tags[Yb];
          void 0 !== Sb && Sb !== GY && 0 !== (Sb & Lb) && this.addTag(Qb, Lb), Hb.set(Qb.isArray ? bb : Yb, Vb.ADD)
        }
      }
      _touchAncestorsOf(bb) {
        let Lb = bb.parent?.[Tb];
        if (void 0 === Lb) return;
        const Qb = [];
        for (; void 0 !== Lb;) {
          if (Lb.hasFilteredFields) {
            const bb = Lb.ref[rb];
            if (this.changes.has(bb)) break;
            Qb.push(Lb)
          }
          Lb = Lb.parent?.[Tb]
        }
        for (let Yb = Qb.length - 1; Yb >= 0; Yb--) this.changes.set(Qb[Yb].ref[rb], new Map)
      }
      remove(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GY,
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = bb?.[Tb];
        if (!Yb) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${EY(bb)}`), this;
        const Hb = Yb.parent?.[Tb];
        if (Hb?.isStreamCollection) return this.unmarkVisible(Yb), this.iterable && !Qb && oY(this.items, this.items.indexOf(bb)),
          function(bb, Lb, Qb, Yb, Hb) {
            const Sb = bb._stream;
            if (void 0 === Sb) return !1;
            const rb = Sb.pendingByView.get(Lb);
            if (rb?.has(Yb)) return rb.delete(Yb), !1;
            const fb = Sb.sentByView.get(Lb);
            if (fb?.has(Yb)) {
              fb.delete(Yb);
              let bb = Hb.get(Qb);
              return void 0 === bb && (bb = new Map, Hb.set(Qb, bb)), bb.set(Yb, Vb.DELETE), !0
            }
          }(Yb.parent, this.id, Yb.parent[rb], Yb.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(Yb), this;
        if (Yb.isStreamCollection) {
          this.unmarkVisible(Yb), this.iterable && !Qb && oY(this.items, this.items.indexOf(bb));
          const Lb = Yb.ref,
            Hb = Lb._stream;
          if (void 0 !== Hb) {
            Hb.pendingByView.get(this.id)?.clear();
            const bb = Hb.sentByView.get(this.id);
            if (void 0 !== bb && bb.size > 0) {
              const Qb = Lb[rb];
              let Yb = this.changes.get(Qb);
              void 0 === Yb && (Yb = new Map, this.changes.set(Qb, Yb));
              for (const Lb of bb) Yb.set(Lb, Vb.DELETE);
              bb.clear()
            }
          }
          return this
        }
        this.unmarkVisible(Yb), this.iterable && !Qb && oY(this.items, this.items.indexOf(bb));
        const Sb = Yb.ref,
          fb = Sb.constructor[Symbol.metadata],
          mb = Sb[rb];
        this._touchAncestorsOf(Yb);
        let Ab = this.changes.get(mb);
        if (void 0 === Ab && (Ab = new Map, this.changes.set(mb, Ab)), Lb === GY) {
          const bb = Yb.parent;
          if (bb && !UL.isValidInstance(bb) && Yb.isFiltered) {
            const Lb = Hb.isArray ? Yb : Yb.parentIndex,
              Qb = bb[rb];
            let Sb = this.changes.get(Qb);
            void 0 === Sb ? (Sb = new Map, this.changes.set(Qb, Sb)) : Sb.get(Lb) === Vb.ADD && this._dropPendingEntries(Yb), Sb.set(Lb, Vb.DELETE), this._recursiveDeleteVisibleChangeTree(Yb)
          } else fb?.[Kb]?.forEach((bb => this._removeViewField(Yb, Ab, bb)))
        } else {
          const bb = fb?.[pb];
          if (void 0 !== bb)
            for (let Qb = Lb; Qb > 0; Qb &= Qb - 1) bb[Qb & -Qb]?.forEach((bb => this._removeViewField(Yb, Ab, bb)))
        }
        return void 0 === Lb ? this.removeAllTagsOnTree(Yb) : this.removeTag(Yb, Lb), this
      }
      has(bb) {
        return this.isVisible(bb[Tb])
      }
      hasTag(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GY;
        return this.hasTagOnTree(bb[Tb], Lb)
      }
      subscribe(bb, Lb) {
        const Qb = bb?.[Tb];
        if (!Qb) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${EY(bb)}`), this;
        if (void 0 === this._root && void 0 !== Qb.root && this._bindRoot(Qb.root), void 0 !== Lb)
          if (Qb.isStreamCollection) {
            const Qb = JL(bb);
            null === Lb ? Qb.priorityByView?.delete(this.id) : (Qb.priorityByView ??= new Map).set(this.id, Lb)
          } else {
            const Lb = bb?.constructor?.name ?? "collection",
              Yb = Qb.parent;
            if (void 0 === Yb) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Lb} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const bb = Yb?.constructor?.[Symbol.metadata]?.[Qb.parentIndex]?.name,
                Vb = bb ? `${Yb.constructor.name}#${bb}` : Lb;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Vb} is a ${Lb}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Qb)) return this;
        const Yb = void 0 !== Qb.parent && !this.isVisible(Qb);
        if (Yb ? (this.addParentOf(Qb, GY), this._add(bb, GY, !1, !1)) : this.markVisible(Qb), this._setSubscribed(Qb), Qb.isStreamCollection) {
          const Lb = bb;
          Qb.forEachChild(((bb, Qb) => {
            oL(Lb, this.id, Qb)
          }))
        } else Yb || Qb.forEachChild((bb => {
          this.markVisible(bb)
        }));
        return this
      }
      unsubscribe(bb) {
        const Lb = bb?.[Tb];
        if (!Lb) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${EY(bb)}`), this;
        if (!this.isSubscribed(Lb)) return this;
        this._clearSubscribed(Lb);
        const Qb = Lb.ref[rb];
        if (Lb.isStreamCollection) {
          const Lb = bb._stream;
          if (void 0 !== Lb) {
            Lb.pendingByView.get(this.id)?.clear();
            const bb = Lb.sentByView.get(this.id);
            if (void 0 !== bb && bb.size > 0) {
              let Lb = this.changes.get(Qb);
              void 0 === Lb && (Lb = new Map, this.changes.set(Qb, Lb));
              for (const Qb of bb) Lb.set(Qb, Vb.DELETE);
              bb.clear()
            }
          }
        } else {
          const bb = Lb.isArray;
          let Yb = this.changes.get(Qb);
          Lb.forEachChild(((Lb, Hb) => {
            void 0 === Yb && (Yb = new Map, this.changes.set(Qb, Yb)), Yb.set(bb ? Lb : Hb, Vb.DELETE), this.unmarkVisible(Lb)
          }))
        }
        return this.unmarkVisible(Lb), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let bb = 0, Lb = this.items.length; bb < Lb; bb++) this.remove(this.items[bb], GY, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(bb) {
        let Lb = this.isVisible(bb);
        if (!Lb && bb.isVisibilitySharedWithParent)
          if (this.isVisible(bb.parent[Tb])) this.markVisible(bb), Lb = !0;
          else
            for (let Qb = bb.extraParents; void 0 !== Qb; Qb = Qb.next) {
              const Yb = Qb.ref[Tb];
              if (Yb.isFiltered && this.isVisible(Yb)) {
                this.markVisible(bb), Lb = !0;
                break
              }
            }
        return Lb
      }
      _recursiveDeleteVisibleChangeTree(bb) {
        bb.forEachChild((bb => {
          this.unmarkVisible(bb), this._recursiveDeleteVisibleChangeTree(bb)
        }))
      }
      _dropPendingEntries(bb) {
        this.changes.delete(bb.ref[rb]), bb.forEachChild((bb => this._dropPendingEntries(bb)))
      }
      _removeViewField(bb, Lb, Qb) {
        const Yb = Lb.get(Qb) === Vb.ADD;
        Lb.set(Qb, Vb.DELETE);
        const Hb = bb.ref[bb.encDescriptor.names[Qb]],
          Sb = Hb?.[Tb];
        Sb && (this.unmarkVisible(Sb), this._recursiveDeleteVisibleChangeTree(Sb), Yb && this._dropPendingEntries(Sb))
      }
    }

    function BY(bb) {
      bb.structSwitchEmitted || (bb.shouldEmitSwitch && (bb.buffer[bb.it.offset++] = 255, LL.number(bb.buffer, bb.ref[rb], bb.it)), bb.structSwitchEmitted = !0)
    }

    function hY(bb, Lb) {
      qY(bb, Lb, Vb.ADD)
    }

    function tY(bb, Lb) {
      if (Lb._fullSyncGen === bb.gen) return;
      Lb._fullSyncGen = bb.gen;
      if (!bb.hasView || bb.view.isChangeTreeVisible(Lb)) {
        const Qb = Lb.encDescriptor;
        bb.changeTree = Lb, bb.ref = Lb.ref, bb.encoder = Qb.encoder, bb.filter = Qb.filter, bb.metadata = Qb.metadata, bb.treeIsFiltered = Lb.isFiltered, bb.isSchema = Qb.isSchema, bb.filterBitmask = Qb.filterBitmask, bb.tags = Qb.tags, bb.structSwitchEmitted = !1, bb.shouldEmitSwitch = bb.hasView || bb.it.offset > bb.initialOffset || Lb !== bb.rootChangeTree, Lb.isArray && Lb.collDirty.size > 0 && (Lb.flags |= 512), VQ(Lb, bb, hY)
      }
      iQ(Lb, bb, CY)
    }

    function CY(bb, Lb, Qb) {
      tY(bb, Lb)
    }

    function qY(bb, Lb, Qb) {
      if (Lb < 0) {
        if (bb.treeIsFiltered !== bb.emitFiltered) return;
        return BY(bb), void(bb.buffer[bb.it.offset++] = 255 & Math.abs(Lb))
      }
      if ((bb.isSchema ? bb.treeIsFiltered || (Lb < 32 ? 0 !== (bb.filterBitmask & 1 << Lb) : void 0 !== bb.tags[Lb]) : bb.treeIsFiltered) !== bb.emitFiltered) return;
      const Yb = bb.isEncodeAll ? Vb.ADD : Qb;
      void 0 !== Yb && (void 0 === bb.filter || bb.filter(bb.ref, Lb, bb.view)) && (BY(bb), bb.encoder(bb.self, bb.buffer, bb.changeTree, Lb, Yb, bb.it, bb.isEncodeAll, bb.hasView, bb.metadata))
    }

    function uY(bb, Lb) {
      const Qb = new Uint8Array(bb.length + Lb.length);
      return Qb.set(bb, 0), Qb.set(Lb, bb.length), Qb
    }
    class cY {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(cY.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(bb, Lb) {
        this.context = CL.cache(bb.constructor), this.root = Lb ?? new MY(this.context), this.setState(bb)
      }
      setState(bb) {
        this.state = bb, this.state[Tb].setRoot(this.root)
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
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb.offset;
        return this._encodeChannel(bb, Lb, Qb, Yb, !1)
      }
      encodeUnreliable() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb.offset;
        return this._encodeChannel(bb, Lb, Qb, Yb, !0)
      }
      _encodeChannel(bb, Lb, Qb, Yb, Vb) {
        this.root.pendingFilterRefresh.length > 0 && SQ(this.root);
        const Hb = void 0 !== Lb,
          Sb = this.state[Tb],
          rb = this._encodeCtx;
        rb.self = this, rb.buffer = Qb, rb.it = bb, rb.view = Lb, rb.isEncodeAll = !1, rb.hasView = Hb, rb.emitFiltered = Hb;
        let fb = Vb ? this.root.unreliableChanges : this.root.changes;
        for (; fb = fb.next;) {
          const Qb = fb.changeTree;
          if (Hb && !Lb.isChangeTreeVisible(Qb)) continue;
          const mb = Vb ? Qb.unreliableRecorder : Qb;
          if (!mb || !mb.has()) continue;
          const Ab = Qb.encDescriptor;
          rb.changeTree = Qb, rb.ref = Qb.ref, rb.encoder = Ab.encoder, rb.filter = Ab.filter, rb.metadata = Ab.metadata, rb.treeIsFiltered = Qb.isFiltered, rb.isSchema = Ab.isSchema, rb.filterBitmask = Ab.filterBitmask, rb.tags = Ab.tags, rb.structSwitchEmitted = !1, rb.isRootTree = Qb === Sb, rb.shouldEmitSwitch = Hb || bb.offset > Yb || !rb.isRootTree, mb.forEachWithCtx(rb, qY)
        }
        return Vb || Hb || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Qb, bb), bb.offset > Qb.byteLength ? (Qb = this._resizeBuffer(Qb, bb.offset), bb.offset = Yb, this._encodeChannel(bb, Lb, Qb, Yb, Vb)) : Qb.subarray(0, bb.offset)
      }
      encodeFullSync(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bb.offset;
        this.root.pendingFilterRefresh.length > 0 && SQ(this.root);
        const Hb = void 0 !== Yb,
          Sb = this.state[Tb],
          rb = this._encodeCtx;
        return rb.self = this, rb.buffer = Lb, rb.it = bb, rb.view = Yb, rb.isEncodeAll = !0, rb.hasView = Hb, rb.emitFiltered = Qb, rb.gen = ++this._fullSyncGen, rb.initialOffset = Vb, rb.rootChangeTree = Sb, tY(rb, Sb), bb.offset > Lb.byteLength ? (Lb = this._resizeBuffer(Lb, bb.offset), bb.offset = Vb, this.encodeFullSync(bb, Lb, Qb, Yb, Vb)) : Lb.subarray(0, bb.offset)
      }
      _resizeBuffer(bb, Lb) {
        const Qb = Math.ceil(Lb / cY.BUFFER_SIZE) * cY.BUFFER_SIZE,
          Yb = new Uint8Array(Qb);
        return Yb.set(bb), bb === this.sharedBuffer && (this.sharedBuffer = Yb), Yb
      }
      encodeAll() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(bb, Lb, !1)
      }
      encodeAllView(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Vb = Qb.offset;
        return Yb = this.encodeFullSync(Qb, Yb, !0, bb, Vb), uY(Yb.subarray(0, Lb), Yb.subarray(Vb, Qb.offset))
      }
      ensureCapacity(bb, Lb) {
        if (Lb + cY.BUFFER_SIZE <= bb.byteLength) return bb;
        const Qb = Math.ceil((Lb + cY.BUFFER_SIZE) / cY.BUFFER_SIZE) * cY.BUFFER_SIZE,
          Yb = new Uint8Array(Qb);
        return Yb.set(bb.subarray(0, Lb)), bb === this.sharedBuffer && (this.sharedBuffer = Yb), Yb
      }
      encodeView(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Hb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Sb = Qb.offset;
        this._emitStreamPriority(bb);
        for (const fb of bb.changes.keys()) {
          const Lb = bb.changes.get(fb),
            Hb = this.root.changeTrees[fb];
          if (void 0 === Hb) {
            bb.changes.delete(fb);
            continue
          }
          if (0 === Lb.size) continue;
          const Sb = Hb.encDescriptor,
            mb = Sb.encoder,
            Ab = Sb.metadata,
            Fb = Hb.ref,
            Xb = Hb.refTarget;
          Yb = this.ensureCapacity(Yb, Qb.offset), Yb[Qb.offset++] = 255, LL.number(Yb, Fb[rb], Qb);
          for (const [fb, Gb] of Lb) {
            let Lb;
            if (-1 === fb) {
              const bb = Xb.tmpItems,
                Lb = Xb.deletedIndexes;
              for (let Sb = 0; Sb < bb.length; Sb++) void 0 !== bb[Sb] && !0 !== Lb[Sb] && mb(this, Yb, Hb, Sb, Vb.ADD, Qb, !1, !0, Ab);
              continue
            }
            if ("number" === typeof fb) Lb = fb;
            else {
              const Qb = fb.indexInParent(Fb);
              if (void 0 === Qb) continue;
              if (Lb = Qb, Gb === Vb.ADD && Hb.getChange(Lb) === Vb.DELETE) {
                bb.changes.delete(fb.ref[rb]);
                continue
              }
            }
            mb(this, Yb, Hb, Lb, void 0 !== Xb[wb](Lb) && Gb || Vb.DELETE, Qb, !1, !0, Ab)
          }
        }
        return bb.changes.clear(), Yb = this.encode(Qb, bb, Yb), Hb ? uY(Yb.subarray(0, Lb), Yb.subarray(Sb, Qb.offset)) : Yb.subarray(Sb, Qb.offset)
      }
      encodeUnreliableView(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Vb = Qb.offset;
        return Yb = this.encodeUnreliable(Qb, bb, Yb, Vb), uY(Yb.subarray(0, Lb), Yb.subarray(Vb, Qb.offset))
      }
      _emitStreamBroadcast(bb, Lb) {
        const Qb = this.root.streamTrees;
        for (const Yb of Qb) {
          const Qb = Yb,
            Hb = Qb[Tb],
            Sb = Qb[rb];
          if (void 0 === Sb) continue;
          const fb = Qb._stream,
            mb = fb.broadcastDeletes,
            Ab = fb.broadcastPending,
            Fb = fb.sentBroadcast,
            Xb = mb.size > 0,
            Gb = Ab.size > 0,
            kb = Hb.encDescriptor,
            ib = kb.encoder,
            ab = kb.metadata;
          if (Xb || Gb) {
            if (bb[Lb.offset++] = 255, LL.number(bb, Sb, Lb), Xb) {
              for (const Qb of mb) ib(this, bb, Hb, Qb, Vb.DELETE, Lb, !1, !1, ab);
              mb.clear()
            }
            const Yb = fb.maxPerTick,
              Gb = [];
            let kb = 0;
            const lb = [];
            for (const Sb of Ab) {
              if (kb >= Yb) break;
              const rb = Qb[wb](Sb);
              void 0 !== rb ? (ib(this, bb, Hb, Sb, Vb.ADD, Lb, !1, !1, ab), Fb.add(Sb), Gb.push(rb), lb.push(Sb), kb++) : lb.push(Sb)
            }
            for (const bb of lb) Ab.delete(bb);
            for (const Qb of Gb) {
              const Yb = Qb[Tb];
              if (void 0 === Yb) continue;
              const Hb = Qb[rb];
              if (void 0 === Hb) continue;
              bb[Lb.offset++] = 255, LL.number(bb, Hb, Lb);
              const Sb = Yb.encDescriptor,
                fb = Sb.encoder,
                mb = Sb.metadata;
              Yb.forEachLive((Qb => {
                UL.hasUnreliableAtIndex(mb, Qb) || fb(this, bb, Yb, Qb, Vb.ADD, Lb, !1, !1, mb)
              }))
            }
          }
          for (const Yb of Fb) {
            const Vb = Qb[wb](Yb);
            if (void 0 === Vb) continue;
            const Hb = Vb[Tb];
            if (void 0 === Hb || !Hb.has()) continue;
            const Sb = Vb[rb];
            if (void 0 === Sb) continue;
            bb[Lb.offset++] = 255, LL.number(bb, Sb, Lb);
            const fb = Hb.encDescriptor,
              mb = fb.encoder,
              Ab = fb.metadata;
            Hb.forEach(((Qb, Yb) => {
              Qb < 0 || UL.hasUnreliableAtIndex(Ab, Qb) || mb(this, bb, Hb, Qb, Yb, Lb, !1, !1, Ab)
            }))
          }
        }
      }
      _emitStreamPriority(bb) {
        const Lb = this.root.streamTrees;
        if (0 === Lb.size) return;
        const Qb = bb.id;
        for (const Yb of Lb) {
          const Lb = Yb,
            Hb = Lb._stream,
            Sb = Hb.pendingByView.get(Qb);
          if (void 0 === Sb || 0 === Sb.size) continue;
          const fb = Hb.priorityByView?.get(Qb),
            mb = void 0 !== fb,
            Ab = Hb.priority,
            Fb = Hb.maxPerTick,
            Xb = [],
            Gb = [];
          if (mb || void 0 !== Ab) {
            const Qb = [],
              Yb = [];
            let Vb = 0;
            for (const Hb of Sb) {
              const Sb = Lb[wb](Hb);
              if (void 0 === Sb) {
                Gb.push(Hb);
                continue
              }
              const rb = mb ? fb(Sb) : Ab(bb, Sb);
              if (Vb < Fb) {
                let bb = Vb++;
                for (; bb > 0 && Yb[bb - 1] < rb;) Yb[bb] = Yb[bb - 1], Qb[bb] = Qb[bb - 1], bb--;
                Yb[bb] = rb, Qb[bb] = Hb
              } else if (rb > Yb[Fb - 1]) {
                let bb = Fb - 1;
                for (; bb > 0 && Yb[bb - 1] < rb;) Yb[bb] = Yb[bb - 1], Qb[bb] = Qb[bb - 1], bb--;
                Yb[bb] = rb, Qb[bb] = Hb
              }
            }
            for (let bb = 0; bb < Vb; bb++) Xb.push(Qb[bb])
          } else
            for (const bb of Sb) {
              if (Xb.length >= Fb) break;
              Xb.push(bb)
            }
          for (const bb of Gb) Sb.delete(bb);
          const kb = Xb.length;
          let ib = Hb.sentByView.get(Qb);
          void 0 === ib && (ib = new Set, Hb.sentByView.set(Qb, ib));
          for (let Qb = 0; Qb < kb; Qb++) {
            const Yb = Xb[Qb],
              Hb = Lb[wb](Yb);
            if (void 0 === Hb) {
              Sb.delete(Yb);
              continue
            }
            bb._addImmediate(Hb);
            const fb = Hb[Tb];
            if (void 0 !== fb) {
              const Lb = Hb[rb];
              let Qb = bb.changes.get(Lb);
              void 0 === Qb && (Qb = new Map, bb.changes.set(Lb, Qb));
              const Yb = fb.metadata;
              fb.forEachLive((bb => {
                UL.hasUnreliableAtIndex(Yb, bb) || Qb.set(bb, Vb.ADD)
              }))
            }
            Sb.delete(Yb), ib.add(Yb)
          }
        }
      }
      discardChanges() {
        const bb = this.root.changes;
        let Lb = bb.next;
        const Qb = this.root;
        for (; Lb;) {
          const bb = Lb.next;
          Lb.changeTree.endEncode(), Qb.releaseNode(Lb), Lb = bb
        }
        bb.next = void 0, bb.tail = void 0
      }
      discardUnreliableChanges() {
        const bb = this.root.unreliableChanges;
        let Lb = bb.next;
        const Qb = this.root;
        for (; Lb;) {
          const bb = Lb.next;
          Lb.changeTree.endEncodeUnreliable(), Qb.releaseNode(Lb), Lb = bb
        }
        bb.next = void 0, bb.tail = void 0
      }
      tryEncodeTypeId(bb, Lb, Qb, Yb) {
        const Vb = this.context.getTypeId(Lb),
          Hb = this.context.getTypeId(Qb);
        void 0 !== Hb ? Vb !== Hb && (bb[Yb.offset++] = 213, LL.number(bb, Hb, Yb)) : console.warn(`@colyseus/schema WARNING: Class "${Qb.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const bb = this.root;
        if (0 === bb.streamTrees.size) return !1;
        const Lb = 0 === bb.activeViews.size;
        for (const Qb of bb.streamTrees)
          if (Lb ? ML(Qb) : pL(Qb, bb)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class yY extends Error {
      constructor(bb) {
        super(bb), this.name = "DecodingWarning"
      }
    }
    const WY = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class DY {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(bb, Lb), void 0 === Lb[rb] ? (WY.value = bb, Object.defineProperty(Lb, rb, WY)) : Lb[rb] !== bb && (Lb[rb] = bb), Qb && (this.refCount[bb] = (this.refCount[bb] || 0) + 1), this.deletedRefs.has(bb) && this.deletedRefs.delete(bb)
      }
      removeRef(bb) {
        const Lb = this.refCount[bb];
        if (void 0 !== Lb)
          if (0 !== Lb)(this.refCount[bb] = Lb - 1) <= 0 && this.deletedRefs.add(bb);
          else try {
            const Lb = this.refs.get(bb);
            throw new yY(`trying to remove refId '${bb}' with 0 refCount (${Lb.constructor.name}: ${JSON.stringify(Lb)})`)
          } catch (HV) {
            console.warn(HV)
          } else try {
            throw new yY("trying to remove refId that doesn't exist: " + bb)
          } catch (HV) {
            console.warn(HV)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((bb => {
          if (this.refCount[bb] > 0) return;
          const Lb = this.refs.get(bb),
            Qb = Lb.constructor[Symbol.metadata];
          if (null != Qb)
            for (const Yb in Qb) {
              const bb = Lb[Qb[Yb].name];
              if ("object" === typeof bb && bb) {
                const Lb = bb[rb];
                void 0 === Lb || this.deletedRefs.has(Lb) || this.removeRef(Lb)
              }
            } else "function" === typeof Lb[kb] && Array.from(Lb.values()).forEach((bb => {
              const Lb = bb[rb];
              void 0 === Lb || this.deletedRefs.has(Lb) || this.removeRef(Lb)
            }));
          this.refs.delete(bb), delete this.refCount[bb], delete this.callbacks[bb]
        })), this.deletedRefs.clear()
      }
      addCallback(bb, Lb, Qb) {
        if (void 0 === bb) {
          const bb = "number" === typeof Lb ? Vb[Lb] : Lb;
          throw new Error(`Can't addCallback on '${bb}' (refId is undefined)`)
        }
        return this.callbacks[bb] || (this.callbacks[bb] = {}), this.callbacks[bb][Lb] || (this.callbacks[bb][Lb] = []), this.callbacks[bb][Lb].push(Qb), () => this.removeCallback(bb, Lb, Qb)
      }
      removeCallback(bb, Lb, Qb) {
        const Yb = this.callbacks?.[bb]?.[Lb]?.indexOf(Qb);
        void 0 !== Yb && -1 !== Yb && oY(this.callbacks[bb][Lb], Yb)
      }
    }
    class UY {
      context;
      state;
      root;
      currentRefId = 0;
      oR;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(bb, Lb) {
        this.setState(bb), this.context = Lb || new CL(bb.constructor)
      }
      setState(bb) {
        this.state = bb, this.root = new DY, this.root.addRef(0, bb)
      }
      decode(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Vb = void 0 !== this.oR ? [] : null,
          Hb = this.root,
          Sb = bb.byteLength;
        let rb = Qb.constructor[Ab];
        for (this.currentRefId = 0; Lb.offset < Sb;) {
          if (bb[Lb.offset] == Yb) {
            Lb.offset++, Qb[Nb]?.();
            const Yb = lL.number(bb, Lb),
              Vb = Hb.refs.get(Yb);
            Vb ? (Qb = Vb, rb = Qb.constructor[Ab], this.currentRefId = Yb) : (console.error(`"refId" not found: ${Yb}`, {
              previousRef: Qb,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(bb, Lb, Sb));
            continue
          } - 1 !== rb(this, bb, Lb, Qb, Vb) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(bb, Lb, Sb))
        }
        return Qb[Nb]?.(), null !== this.resyncVisited && function(bb, Lb) {
          bb.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : CQ(bb, bb.state, new Set, Lb)
        }(this, Vb), null !== Vb && this.oR?.(Vb), Hb.garbageCollectDeletedRefs(), Vb
      }
      decodeResync(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(bb, Lb)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(bb, Lb, Qb) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Vb = {
          offset: Lb.offset
        };
        for (; Lb.offset < Qb && (bb[Lb.offset] !== Yb || (Vb.offset = Lb.offset + 1, !this.root.refs.has(lL.number(bb, Vb))));) Lb.offset++
      }
      getInstanceType(bb, Lb, Qb) {
        let Yb;
        if (213 === bb[Lb.offset]) {
          Lb.offset++;
          const Qb = lL.number(bb, Lb);
          Yb = this.context.get(Qb)
        }
        return Yb || Qb
      }
      createInstanceOfType(bb) {
        return bb.initializeForDecoder()
      }
      removeChildRefs(bb, Lb) {
        const Qb = "string" !== typeof bb[kb],
          Yb = bb[rb];
        bb.forEach(((Hb, Sb) => {
          Lb?.push({
            ref: bb,
            refId: Yb,
            op: Vb.DELETE,
            field: Sb,
            value: void 0,
            previousValue: Hb
          }), Qb && this.root.removeRef(Hb[rb])
        }))
      }
    }
    const ZY = JY({
        min: XY.float64(),
        max: XY.float64(),
        bits: XY.uint8(),
        mode: XY.uint8()
      }, "QuantizedDescriptor"),
      nY = JY({
        name: XY.string(),
        type: XY.string(),
        referencedType: XY.number(),
        childPrimitive: XY.string(),
        quantized: XY.ref(ZY).optional()
      }, "ReflectionField"),
      vY = JY({
        id: XY.number(),
        extendsId: XY.number(),
        fields: XY.array(nY)
      }, "ReflectionType"),
      RY = JY({
        types: XY.array(vY),
        rootType: XY.number()
      }, "Reflection");

    function dY(bb) {
      const Lb = bb.root,
        Qb = Lb.callbacks,
        Yb = new WeakMap;
      let Hb;

      function Sb(bb, Qb) {
        let mb = Qb.instance?.constructor[Symbol.metadata] || bb,
          Ab = Qb.instance && "function" === typeof Qb.instance.forEach || bb && !KY.is(bb);
        if (mb && !Ab) {
          const bb = function(bb, Vb, Sb, fb) {
            return fb && void 0 !== Qb.instance[Vb] && !Yb.has(Hb) && Sb(Qb.instance[Vb], void 0), Lb.addCallback(bb[rb], Vb, Sb)
          };
          return new Proxy({
            listen: function(Lb, Vb) {
              let Sb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Qb.instance) return bb(Qb.instance, Lb, Vb, Sb);
              {
                let rb = () => {};
                return Qb.onInstanceAvailable(((Qb, fb) => {
                  rb = bb(Qb, Lb, Vb, Sb && fb && !Yb.has(Hb))
                })), () => rb()
              }
            },
            onChange: function(bb) {
              return Lb.addCallback(Qb.instance[rb], Vb.REPLACE, bb)
            },
            bindTo: function(bb, Yb) {
              return Yb || (Yb = Object.keys(mb).map((bb => mb[bb].name))), Lb.addCallback(Qb.instance[rb], Vb.REPLACE, (() => {
                Yb.forEach((Lb => bb[Lb] = Qb.instance[Lb]))
              }))
            }
          }, {
            get(bb, Lb) {
              const Yb = mb[mb[Lb]];
              if (Yb) {
                const bb = Qb.instance?.[Lb],
                  Vb = Yb => {
                    const Vb = fb(Qb.instance).listen(Lb, ((bb, Lb) => {
                      Yb(bb, !1), Vb?.()
                    }), !1);
                    void 0 !== bb?.[rb] && Yb(bb, !0)
                  };
                return Sb(Yb.type, {
                  instance: void 0 !== bb?.[rb] && bb,
                  parentInstance: Qb.instance,
                  onInstanceAvailable: Vb
                })
              }
              return bb[Lb]
            },
            has: (bb, Lb) => void 0 !== mb[Lb],
            set(bb, Lb, Qb) {
              throw new Error("not allowed")
            },
            deleteProperty(bb, Lb) {
              throw new Error("not allowed")
            }
          })
        } {
          const bb = function(bb, Qb, Sb) {
              return Sb && bb.forEach(((bb, Lb) => Qb(bb, Lb))), Lb.addCallback(bb[rb], Vb.ADD, ((bb, Lb) => {
                Yb.set(Qb, !0), Hb = Qb, Qb(bb, Lb), Yb.delete(Qb), Hb = void 0
              }))
            },
            Sb = function(bb, Qb) {
              return Lb.addCallback(bb[rb], Vb.DELETE, Qb)
            },
            fb = function(bb, Qb) {
              return Lb.addCallback(bb[rb], Vb.REPLACE, Qb)
            };
          return new Proxy({
            pE: function(Lb) {
              let Vb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Qb.instance) return bb(Qb.instance, Lb, Vb && !Yb.has(Hb));
              if (Qb.onInstanceAvailable) {
                let Sb = () => {};
                return Qb.onInstanceAvailable(((Qb, rb) => {
                  Sb = bb(Qb, Lb, Vb && rb && !Yb.has(Hb))
                })), () => Sb()
              }
            },
            uZ: function(bb) {
              if (Qb.instance) return Sb(Qb.instance, bb);
              if (Qb.onInstanceAvailable) {
                let Lb = () => {};
                return Qb.onInstanceAvailable((Qb => {
                  Lb = Sb(Qb, bb)
                })), () => Lb()
              }
            },
            onChange: function(bb) {
              if (Qb.instance) return fb(Qb.instance, bb);
              if (Qb.onInstanceAvailable) {
                let Lb = () => {};
                return Qb.onInstanceAvailable((Qb => {
                  Lb = fb(Qb, bb)
                })), () => Lb()
              }
            }
          }, {
            get(bb, Lb) {
              if (!bb[Lb]) throw new Error(`Can't access '${Lb}' through callback proxy. access the instance directly.`);
              return bb[Lb]
            },
            has: (bb, Lb) => void 0 !== bb[Lb],
            set(bb, Lb, Qb) {
              throw new Error("not allowed")
            },
            deleteProperty(bb, Lb) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function fb(bb) {
        return Sb(void 0, {
          instance: bb
        })
      }
      return bb.oR = function(bb) {
        const Lb = new Set;
        for (let Yb = 0, Hb = bb.length; Yb < Hb; Yb++) {
          const Hb = bb[Yb],
            Sb = Hb.refId,
            fb = Hb.ref,
            mb = Qb[Sb];
          if (mb) {
            if ((Hb.op & Vb.DELETE) === Vb.DELETE && KY.isSchema(Hb.previousValue)) {
              const bb = Qb[Hb.previousValue[rb]]?.[Vb.DELETE];
              for (let Lb = bb?.length - 1; Lb >= 0; Lb--) bb[Lb]()
            }
            if (KY.isSchema(fb)) {
              if (!Lb.has(Sb)) {
                const bb = mb?.[Vb.REPLACE];
                for (let Lb = bb?.length - 1; Lb >= 0; Lb--) bb[Lb]()
              }
              if (mb.hasOwnProperty(Hb.field)) {
                const bb = mb[Hb.field];
                for (let Lb = bb?.length - 1; Lb >= 0; Lb--) bb[Lb](Hb.value, Hb.previousValue)
              }
            } else {
              if ((Hb.op & Vb.DELETE) === Vb.DELETE) {
                if (void 0 !== Hb.previousValue) {
                  const bb = mb[Vb.DELETE];
                  for (let Lb = bb?.length - 1; Lb >= 0; Lb--) bb[Lb](Hb.previousValue, Hb.dynamicIndex ?? Hb.field)
                }
                if ((Hb.op & Vb.ADD) === Vb.ADD) {
                  const bb = mb[Vb.ADD];
                  for (let Lb = bb?.length - 1; Lb >= 0; Lb--) bb[Lb](Hb.value, Hb.dynamicIndex ?? Hb.field)
                }
              } else if ((Hb.op & Vb.ADD) === Vb.ADD && Hb.previousValue !== Hb.value) {
                const bb = mb[Vb.ADD];
                for (let Lb = bb?.length - 1; Lb >= 0; Lb--) bb[Lb](Hb.value, Hb.dynamicIndex ?? Hb.field)
              }
              if (Hb.value !== Hb.previousValue && (void 0 !== Hb.value || void 0 !== Hb.previousValue)) {
                const bb = mb[Vb.REPLACE];
                for (let Lb = bb?.length - 1; Lb >= 0; Lb--) bb[Lb](Hb.value, Hb.dynamicIndex ?? Hb.field)
              }
            }
            Lb.add(Sb)
          }
        }
      }, fb
    }

    function bV(bb, Lb) {
      bb.oR = Lb
    }
    RY.encode = function(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Qb = bb.context,
        Yb = new RY,
        Vb = new cY(Yb),
        Hb = Qb.schemas.get(bb.state.constructor);
      Hb > 0 && (Yb.rootType = Hb);
      const Sb = new Set,
        rb = {},
        fb = bb => {
          if (void 0 === bb.extendsId || Sb.has(bb.extendsId)) {
            Sb.add(bb.id), Yb.types.push(bb);
            const Lb = rb[bb.id];
            void 0 !== Lb && (delete rb[bb.id], Lb.forEach((bb => fb(bb))))
          } else void 0 === rb[bb.extendsId] && (rb[bb.extendsId] = []), rb[bb.extendsId].push(bb)
        };
      Qb.schemas.forEach(((bb, Lb) => {
        const Yb = new vY;
        Yb.id = Number(bb);
        const Vb = Object.getPrototypeOf(Lb);
        Vb !== KY && (Yb.extendsId = Qb.schemas.get(Vb));
        const Hb = Lb[Symbol.metadata];
        if (Hb !== Vb[Symbol.metadata]) {
          const bb = Hb[Jb] ?? -1;
          for (let Lb = 0; Lb <= bb; Lb++) {
            const bb = Hb[Lb];
            if (void 0 === bb) continue;
            const Vb = bb.name;
            if (!Object.prototype.hasOwnProperty.call(Hb, Vb)) continue;
            const Sb = new nY;
            let rb;
            if (Sb.name = Vb, "string" === typeof bb.type) rb = bb.type;
            else if (OL(bb.type)) {
              const Lb = bb.type.quantized;
              rb = "quantized";
              const Qb = new ZY;
              Qb.min = Lb.min, Qb.max = Lb.max, Qb.bits = Lb.bits, Qb.mode = Lb.wrap ? 1 : 0, Sb.quantized = Qb
            } else {
              let Lb;
              KY.is(bb.type) ? (rb = "ref", Lb = bb.type) : (rb = Object.keys(bb.type)[0], "string" === typeof bb.type[rb] ? Sb.childPrimitive = bb.type[rb] : Lb = bb.type[rb]), Sb.referencedType = Lb ? Qb.getTypeId(Lb) : -1
            }
            Sb.type = rb, Yb.fields.push(Sb)
          }
        }
        fb(Yb)
      }));
      for (const mb in rb) rb[mb].forEach((bb => Yb.types.push(bb)));
      return Vb.encodeAll(Lb).slice(0, Lb.offset)
    }, RY.decode = function(bb, Lb) {
      const Qb = new RY;
      new UY(Qb).decode(bb, Lb);
      const Yb = new CL;
      Qb.types.forEach((bb => {
        const Lb = Yb.get(bb.extendsId) ?? KY,
          Qb = class extends Lb {};
        CL.register(Qb), Yb.add(Qb, bb.id)
      }), {});
      Qb.types.forEach((bb => {
        const Lb = Yb.get(bb.id),
          Vb = UL.initialize(Lb),
          Hb = [];
        let Sb = bb;
        do {
          Hb.push(Sb), Sb = Qb.types.find((bb => bb.id === Sb.extendsId))
        } while (Sb);
        let rb = 0;
        Hb.reverse().forEach((bb => {
          ((bb, Lb, Qb) => {
            Lb.fields.forEach(((Lb, Vb) => {
              const Hb = Qb + Vb;
              if (void 0 !== Lb.quantized) {
                const Qb = Lb.quantized;
                UL.addField(bb, Hb, Lb.name, {
                  quantized: EL({
                    min: Qb.min,
                    max: Qb.max,
                    bits: Qb.bits,
                    mode: 1 === Qb.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Lb.referencedType) {
                const Qb = Lb.type,
                  Vb = Yb.get(Lb.referencedType) ?? Lb.childPrimitive;
                "ref" === Qb ? UL.addField(bb, Hb, Lb.name, Vb) : UL.addField(bb, Hb, Lb.name, {
                  [Qb]: Vb
                })
              } else UL.addField(bb, Hb, Lb.name, Lb.type)
            }))
          })(Vb, bb, rb), rb += bb.fields.length
        }))
      }));
      const Vb = new(Yb.get(Qb.rootType || 0));
      return new UY(Vb, Yb)
    }, RY.makeEncodable = function(bb) {
      const Lb = bb[Symbol.metadata];
      if (!Lb) return bb;
      const Qb = Lb[Jb];
      if (void 0 === Qb) return bb;
      for (let Yb = 0; Yb <= Qb; Yb++) {
        const Qb = Lb[Yb];
        Qb && UL.defineField(bb, Lb, Yb, Qb.name, Qb.type)
      }
      return Object.prototype.hasOwnProperty.call(bb, Pb) && delete bb[Pb], bb
    };
    class LV {
      wF;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(bb) {
        this.wF = bb, this.wF.oR = this.oR.bind(this)
      }
      get callbacks() {
        return this.wF.root.callbacks
      }
      get state() {
        return this.wF.state
      }
      addCallback(bb, Lb, Qb) {
        return this.wF.root.addCallback(bb, Lb, Qb)
      }
      addCallbackOrWaitCollectionAvailable(bb, Lb, Qb, Yb) {
        let Hb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Sb = () => {};
        const fb = () => Sb(),
          mb = bb[Lb];
        if (mb && void 0 !== mb[rb]) return Hb = Hb && !1 === this.isTriggering, Qb === Vb.ADD && Hb && mb.forEach(((bb, Lb) => {
          Yb(bb, Lb)
        })), this.addCallback(mb[rb], Qb, Yb);
        {
          let Vb;
          return Vb = this.addCallback(bb[rb], Lb, ((bb, Lb) => {
            null !== bb && void 0 !== bb && (Vb(), Sb = this.addCallback(bb[rb], Qb, Yb))
          })), Sb = Vb, fb
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(bb, Lb, Qb) {
        let Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        Yb = Yb && !1 === this.isTriggering;
        const Vb = bb[Lb];
        return Yb && null !== Vb && void 0 !== Vb && Qb(Vb, void 0), this.addCallback(bb[rb], Lb, Qb)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const bb = arguments.length <= 0 ? void 0 : arguments[0],
            Lb = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(bb[rb], Vb.REPLACE, Lb)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Vb.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Vb.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      pE() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Vb.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Vb.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      uZ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Vb.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Vb.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(bb, Lb, Qb) {
        let Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Hb = bb.constructor[Symbol.metadata];
        Qb || (Qb = Object.keys(Hb).filter((bb => !isNaN(Number(bb)))).map((bb => Hb[bb].name)));
        const Sb = () => {
          for (const Yb of Qb) {
            const Qb = bb[Yb];
            void 0 !== Qb && (Lb[Yb] = Qb)
          }
        };
        return Yb && Sb(), this.addCallback(bb[rb], Vb.REPLACE, Sb)
      }
      oR(bb) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Lb = 0, Qb = bb.length; Lb < Qb; Lb++) {
          const Qb = bb[Lb],
            Yb = Qb.refId,
            Hb = Qb.ref,
            Sb = this.callbacks[Yb];
          if (Sb) {
            if ((Qb.op & Vb.DELETE) === Vb.DELETE && KY.isSchema(Qb.previousValue)) {
              const bb = Qb.previousValue[rb],
                Lb = this.callbacks[bb]?.[Vb.DELETE];
              if (Lb)
                for (let Qb = Lb.length - 1; Qb >= 0; Qb--) try {
                  Lb[Qb]()
                } catch (HV) {
                  console.error(HV)
                }
            }
            if (KY.isSchema(Hb)) {
              if (!this.uniqueRefIds.has(Yb)) {
                const bb = Sb[Vb.REPLACE];
                if (bb)
                  for (let Lb = bb.length - 1; Lb >= 0; Lb--) try {
                    bb[Lb]()
                  } catch (HV) {
                    console.error(HV)
                  }
              }
              const bb = Sb[Qb.field];
              if (bb)
                for (let Lb = bb.length - 1; Lb >= 0; Lb--) try {
                  bb[Lb](Qb.value, Qb.previousValue)
                } catch (HV) {
                  console.error(HV)
                }
            } else {
              const bb = Qb.dynamicIndex ?? Qb.field;
              if ((Qb.op & Vb.DELETE) === Vb.DELETE) {
                if (void 0 !== Qb.previousValue) {
                  const Lb = Sb[Vb.DELETE];
                  if (Lb)
                    for (let Yb = Lb.length - 1; Yb >= 0; Yb--) try {
                      Lb[Yb](Qb.previousValue, bb)
                    } catch (HV) {
                      console.error(HV)
                    }
                }
                if ((Qb.op & Vb.ADD) === Vb.ADD) {
                  const Lb = Sb[Vb.ADD];
                  if (Lb)
                    for (let Yb = Lb.length - 1; Yb >= 0; Yb--) try {
                      Lb[Yb](Qb.value, bb)
                    } catch (HV) {
                      console.error(HV)
                    }
                }
              } else if ((Qb.op & Vb.ADD) === Vb.ADD && Qb.previousValue !== Qb.value) {
                const Lb = Sb[Vb.ADD];
                if (Lb)
                  for (let Yb = Lb.length - 1; Yb >= 0; Yb--) try {
                    Lb[Yb](Qb.value, bb)
                  } catch (HV) {
                    console.error(HV)
                  }
              }
              if (Qb.value !== Qb.previousValue) {
                const Lb = Sb[Vb.REPLACE];
                if (Lb)
                  for (let Yb = Lb.length - 1; Yb >= 0; Yb--) try {
                    Lb[Yb](bb, Qb.value)
                  } catch (HV) {
                    console.error(HV)
                  }
              }
            }
            this.uniqueRefIds.add(Yb)
          }
        }
        this.isTriggering = !1
      }
    }
    const QV = {
      get(bb) {
        if (bb instanceof UY) return new LV(bb);
        if ("wF" in bb.vx) return new LV(bb.vx.wF);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(bb) {
        if (bb instanceof UY) return dY(bb);
        if ("wF" in bb.vx) return dY(bb.vx.wF);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (bb, Lb) => bV(bb, Lb)
    };
    class YV {
      _free = [];
      _factory;
      _maxSize;
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = bb, this._maxSize = Lb.maxSize ?? 1 / 0;
        const Qb = Lb.preallocate ?? 0;
        for (let Yb = 0; Yb < Qb; Yb++) this._free.push(bb())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(bb) {
        KY.reset(bb), this._free.length < this._maxSize && this._free.push(bb)
      }
      get size() {
        return this._free.length
      }
    }

    function VV(bb) {
      return new YV((() => new bb), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    xL("map", {
      constructor: VY
    }), xL("array", {
      constructor: QY
    }), xL("set", {
      constructor: SY
    }), xL("collection", {
      constructor: HY
    })
  },
  11374: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      __addDisposableResource: () => Ob,
      __assign: () => Hb,
      __asyncDelegator: () => gb,
      __asyncGenerator: () => Pb,
      __asyncValues: () => Jb,
      __await: () => zb,
      __awaiter: () => Gb,
      __classPrivateFieldGet: () => jb,
      __classPrivateFieldIn: () => Eb,
      __classPrivateFieldSet: () => Ib,
      __createBinding: () => kb,
      __decorate: () => rb,
      __disposeResources: () => hb,
      __esDecorate: () => mb,
      __exportStar: () => ib,
      __extends: () => Vb,
      __generator: () => Tb,
      __importDefault: () => ob,
      __importStar: () => Mb,
      __makeTemplateObject: () => eb,
      __metadata: () => Xb,
      __param: () => fb,
      __propKey: () => Fb,
      __read: () => lb,
      __rest: () => Sb,
      __rewriteRelativeImportExtension: () => tb,
      __runInitializers: () => Ab,
      __setFunctionName: () => wb,
      __spread: () => Nb,
      __spreadArray: () => xb,
      __spreadArrays: () => sb,
      __values: () => ab,
      default: () => Cb
    });
    var Yb = function(bb, Lb) {
      return Yb = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(bb, Lb) {
        bb.__proto__ = Lb
      } || function(bb, Lb) {
        for (var Qb in Lb) Object.prototype.hasOwnProperty.call(Lb, Qb) && (bb[Qb] = Lb[Qb])
      }, Yb(bb, Lb)
    };

    function Vb(bb, Lb) {
      if ("function" !== typeof Lb && null !== Lb) throw new TypeError("Class extends value " + String(Lb) + " is not a constructor or null");

      function Qb() {
        this.constructor = bb
      }
      Yb(bb, Lb), bb.prototype = null === Lb ? Object.create(Lb) : (Qb.prototype = Lb.prototype, new Qb)
    }
    var Hb = function() {
      return Hb = Object.assign || function(bb) {
        for (var Lb, Qb = 1, Yb = arguments.length; Qb < Yb; Qb++)
          for (var Vb in Lb = arguments[Qb]) Object.prototype.hasOwnProperty.call(Lb, Vb) && (bb[Vb] = Lb[Vb]);
        return bb
      }, Hb.apply(this, arguments)
    };

    function Sb(bb, Lb) {
      var Qb = {};
      for (var Yb in bb) Object.prototype.hasOwnProperty.call(bb, Yb) && Lb.indexOf(Yb) < 0 && (Qb[Yb] = bb[Yb]);
      if (null != bb && "function" === typeof Object.getOwnPropertySymbols) {
        var Vb = 0;
        for (Yb = Object.getOwnPropertySymbols(bb); Vb < Yb.length; Vb++) Lb.indexOf(Yb[Vb]) < 0 && Object.prototype.propertyIsEnumerable.call(bb, Yb[Vb]) && (Qb[Yb[Vb]] = bb[Yb[Vb]])
      }
      return Qb
    }

    function rb(bb, Lb, Qb, Yb) {
      var Vb, Hb = arguments.length,
        Sb = Hb < 3 ? Lb : null === Yb ? Yb = Object.getOwnPropertyDescriptor(Lb, Qb) : Yb;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Sb = Reflect.decorate(bb, Lb, Qb, Yb);
      else
        for (var rb = bb.length - 1; rb >= 0; rb--)(Vb = bb[rb]) && (Sb = (Hb < 3 ? Vb(Sb) : Hb > 3 ? Vb(Lb, Qb, Sb) : Vb(Lb, Qb)) || Sb);
      return Hb > 3 && Sb && Object.defineProperty(Lb, Qb, Sb), Sb
    }

    function fb(bb, Lb) {
      return function(Qb, Yb) {
        Lb(Qb, Yb, bb)
      }
    }

    function mb(bb, Lb, Qb, Yb, Vb, Hb) {
      function Sb(bb) {
        if (void 0 !== bb && "function" !== typeof bb) throw new TypeError("Function expected");
        return bb
      }
      for (var rb, fb = Yb.kind, mb = "getter" === fb ? "get" : "setter" === fb ? "set" : "value", Ab = !Lb && bb ? Yb.static ? bb : bb.prototype : null, Fb = Lb || (Ab ? Object.getOwnPropertyDescriptor(Ab, Yb.name) : {}), wb = !1, Xb = Qb.length - 1; Xb >= 0; Xb--) {
        var Gb = {};
        for (var Tb in Yb) Gb[Tb] = "access" === Tb ? {} : Yb[Tb];
        for (var Tb in Yb.access) Gb.access[Tb] = Yb.access[Tb];
        Gb.addInitializer = function(bb) {
          if (wb) throw new TypeError("Cannot add initializers after decoration has completed");
          Hb.push(Sb(bb || null))
        };
        var kb = (0, Qb[Xb])("accessor" === fb ? {
          get: Fb.get,
          set: Fb.set
        } : Fb[mb], Gb);
        if ("accessor" === fb) {
          if (void 0 === kb) continue;
          if (null === kb || "object" !== typeof kb) throw new TypeError("Object expected");
          (rb = Sb(kb.get)) && (Fb.get = rb), (rb = Sb(kb.set)) && (Fb.set = rb), (rb = Sb(kb.init)) && Vb.unshift(rb)
        } else(rb = Sb(kb)) && ("field" === fb ? Vb.unshift(rb) : Fb[mb] = rb)
      }
      Ab && Object.defineProperty(Ab, Yb.name, Fb), wb = !0
    }

    function Ab(bb, Lb, Qb) {
      for (var Yb = arguments.length > 2, Vb = 0; Vb < Lb.length; Vb++) Qb = Yb ? Lb[Vb].call(bb, Qb) : Lb[Vb].call(bb);
      return Yb ? Qb : void 0
    }

    function Fb(bb) {
      return "symbol" === typeof bb ? bb : "".concat(bb)
    }

    function wb(bb, Lb, Qb) {
      return "symbol" === typeof Lb && (Lb = Lb.description ? "[".concat(Lb.description, "]") : ""), Object.defineProperty(bb, "name", {
        configurable: !0,
        value: Qb ? "".concat(Qb, " ", Lb) : Lb
      })
    }

    function Xb(bb, Lb) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(bb, Lb)
    }

    function Gb(bb, Lb, Qb, Yb) {
      return new(Qb || (Qb = Promise))((function(Vb, Hb) {
        function Sb(bb) {
          try {
            fb(Yb.next(bb))
          } catch (Lb) {
            Hb(Lb)
          }
        }

        function rb(bb) {
          try {
            fb(Yb.throw(bb))
          } catch (Lb) {
            Hb(Lb)
          }
        }

        function fb(bb) {
          var Lb;
          bb.done ? Vb(bb.value) : (Lb = bb.value, Lb instanceof Qb ? Lb : new Qb((function(bb) {
            bb(Lb)
          }))).then(Sb, rb)
        }
        fb((Yb = Yb.apply(bb, Lb || [])).next())
      }))
    }

    function Tb(bb, Lb) {
      var Qb, Yb, Vb, Hb = {
          label: 0,
          sent: function() {
            if (1 & Vb[0]) throw Vb[1];
            return Vb[1]
          },
          trys: [],
          ops: []
        },
        Sb = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Sb.next = rb(0), Sb.throw = rb(1), Sb.return = rb(2), "function" === typeof Symbol && (Sb[Symbol.iterator] = function() {
        return this
      }), Sb;

      function rb(rb) {
        return function(fb) {
          return function(rb) {
            if (Qb) throw new TypeError("Generator is already executing.");
            for (; Sb && (Sb = 0, rb[0] && (Hb = 0)), Hb;) try {
              if (Qb = 1, Yb && (Vb = 2 & rb[0] ? Yb.return : rb[0] ? Yb.throw || ((Vb = Yb.return) && Vb.call(Yb), 0) : Yb.next) && !(Vb = Vb.call(Yb, rb[1])).done) return Vb;
              switch (Yb = 0, Vb && (rb = [2 & rb[0], Vb.value]), rb[0]) {
                case 0:
                case 1:
                  Vb = rb;
                  break;
                case 4:
                  return Hb.label++, {
                    value: rb[1],
                    done: !1
                  };
                case 5:
                  Hb.label++, Yb = rb[1], rb = [0];
                  continue;
                case 7:
                  rb = Hb.ops.pop(), Hb.trys.pop();
                  continue;
                default:
                  if (!(Vb = (Vb = Hb.trys).length > 0 && Vb[Vb.length - 1]) && (6 === rb[0] || 2 === rb[0])) {
                    Hb = 0;
                    continue
                  }
                  if (3 === rb[0] && (!Vb || rb[1] > Vb[0] && rb[1] < Vb[3])) {
                    Hb.label = rb[1];
                    break
                  }
                  if (6 === rb[0] && Hb.label < Vb[1]) {
                    Hb.label = Vb[1], Vb = rb;
                    break
                  }
                  if (Vb && Hb.label < Vb[2]) {
                    Hb.label = Vb[2], Hb.ops.push(rb);
                    break
                  }
                  Vb[2] && Hb.ops.pop(), Hb.trys.pop();
                  continue
              }
              rb = Lb.call(bb, Hb)
            } catch (fb) {
              rb = [6, fb], Yb = 0
            } finally {
              Qb = Vb = 0
            }
            if (5 & rb[0]) throw rb[1];
            return {
              value: rb[0] ? rb[1] : void 0,
              done: !0
            }
          }([rb, fb])
        }
      }
    }
    var kb = Object.create ? function(bb, Lb, Qb, Yb) {
      void 0 === Yb && (Yb = Qb);
      var Vb = Object.getOwnPropertyDescriptor(Lb, Qb);
      Vb && !("get" in Vb ? !Lb.__esModule : Vb.writable || Vb.configurable) || (Vb = {
        enumerable: !0,
        get: function() {
          return Lb[Qb]
        }
      }), Object.defineProperty(bb, Yb, Vb)
    } : function(bb, Lb, Qb, Yb) {
      void 0 === Yb && (Yb = Qb), bb[Yb] = Lb[Qb]
    };

    function ib(bb, Lb) {
      for (var Qb in bb) "default" === Qb || Object.prototype.hasOwnProperty.call(Lb, Qb) || kb(Lb, bb, Qb)
    }

    function ab(bb) {
      var Lb = "function" === typeof Symbol && Symbol.iterator,
        Qb = Lb && bb[Lb],
        Yb = 0;
      if (Qb) return Qb.call(bb);
      if (bb && "number" === typeof bb.length) return {
        next: function() {
          return bb && Yb >= bb.length && (bb = void 0), {
            value: bb && bb[Yb++],
            done: !bb
          }
        }
      };
      throw new TypeError(Lb ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function lb(bb, Lb) {
      var Qb = "function" === typeof Symbol && bb[Symbol.iterator];
      if (!Qb) return bb;
      var Yb, Vb, Hb = Qb.call(bb),
        Sb = [];
      try {
        for (;
          (void 0 === Lb || Lb-- > 0) && !(Yb = Hb.next()).done;) Sb.push(Yb.value)
      } catch (rb) {
        Vb = {
          error: rb
        }
      } finally {
        try {
          Yb && !Yb.done && (Qb = Hb.return) && Qb.call(Hb)
        } finally {
          if (Vb) throw Vb.error
        }
      }
      return Sb
    }

    function Nb() {
      for (var bb = [], Lb = 0; Lb < arguments.length; Lb++) bb = bb.concat(lb(arguments[Lb]));
      return bb
    }

    function sb() {
      for (var bb = 0, Lb = 0, Qb = arguments.length; Lb < Qb; Lb++) bb += arguments[Lb].length;
      var Yb = Array(bb),
        Vb = 0;
      for (Lb = 0; Lb < Qb; Lb++)
        for (var Hb = arguments[Lb], Sb = 0, rb = Hb.length; Sb < rb; Sb++, Vb++) Yb[Vb] = Hb[Sb];
      return Yb
    }

    function xb(bb, Lb, Qb) {
      if (Qb || 2 === arguments.length)
        for (var Yb, Vb = 0, Hb = Lb.length; Vb < Hb; Vb++) !Yb && Vb in Lb || (Yb || (Yb = Array.prototype.slice.call(Lb, 0, Vb)), Yb[Vb] = Lb[Vb]);
      return bb.concat(Yb || Array.prototype.slice.call(Lb))
    }

    function zb(bb) {
      return this instanceof zb ? (this.v = bb, this) : new zb(bb)
    }

    function Pb(bb, Lb, Qb) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Yb, Vb = Qb.apply(bb, Lb || []),
        Hb = [];
      return Yb = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Sb("next"), Sb("throw"), Sb("return", (function(bb) {
        return function(Lb) {
          return Promise.resolve(Lb).then(bb, mb)
        }
      })), Yb[Symbol.asyncIterator] = function() {
        return this
      }, Yb;

      function Sb(bb, Lb) {
        Vb[bb] && (Yb[bb] = function(Lb) {
          return new Promise((function(Qb, Yb) {
            Hb.push([bb, Lb, Qb, Yb]) > 1 || rb(bb, Lb)
          }))
        }, Lb && (Yb[bb] = Lb(Yb[bb])))
      }

      function rb(bb, Lb) {
        try {
          (Qb = Vb[bb](Lb)).value instanceof zb ? Promise.resolve(Qb.value.v).then(fb, mb) : Ab(Hb[0][2], Qb)
        } catch (Yb) {
          Ab(Hb[0][3], Yb)
        }
        var Qb
      }

      function fb(bb) {
        rb("next", bb)
      }

      function mb(bb) {
        rb("throw", bb)
      }

      function Ab(bb, Lb) {
        bb(Lb), Hb.shift(), Hb.length && rb(Hb[0][0], Hb[0][1])
      }
    }

    function gb(bb) {
      var Lb, Qb;
      return Lb = {}, Yb("next"), Yb("throw", (function(bb) {
        throw bb
      })), Yb("return"), Lb[Symbol.iterator] = function() {
        return this
      }, Lb;

      function Yb(Yb, Vb) {
        Lb[Yb] = bb[Yb] ? function(Lb) {
          return (Qb = !Qb) ? {
            value: zb(bb[Yb](Lb)),
            done: !1
          } : Vb ? Vb(Lb) : Lb
        } : Vb
      }
    }

    function Jb(bb) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Lb, Qb = bb[Symbol.asyncIterator];
      return Qb ? Qb.call(bb) : (bb = ab(bb), Lb = {}, Yb("next"), Yb("throw"), Yb("return"), Lb[Symbol.asyncIterator] = function() {
        return this
      }, Lb);

      function Yb(Qb) {
        Lb[Qb] = bb[Qb] && function(Lb) {
          return new Promise((function(Yb, Vb) {
            (function(bb, Lb, Qb, Yb) {
              Promise.resolve(Yb).then((function(Lb) {
                bb({
                  value: Lb,
                  done: Qb
                })
              }), Lb)
            })(Yb, Vb, (Lb = bb[Qb](Lb)).done, Lb.value)
          }))
        }
      }
    }

    function eb(bb, Lb) {
      return Object.defineProperty ? Object.defineProperty(bb, "raw", {
        value: Lb
      }) : bb.raw = Lb, bb
    }
    var Kb = Object.create ? function(bb, Lb) {
        Object.defineProperty(bb, "default", {
          enumerable: !0,
          value: Lb
        })
      } : function(bb, Lb) {
        bb.default = Lb
      },
      pb = function(bb) {
        return pb = Object.getOwnPropertyNames || function(bb) {
          var Lb = [];
          for (var Qb in bb) Object.prototype.hasOwnProperty.call(bb, Qb) && (Lb[Lb.length] = Qb);
          return Lb
        }, pb(bb)
      };

    function Mb(bb) {
      if (bb && bb.__esModule) return bb;
      var Lb = {};
      if (null != bb)
        for (var Qb = pb(bb), Yb = 0; Yb < Qb.length; Yb++) "default" !== Qb[Yb] && kb(Lb, bb, Qb[Yb]);
      return Kb(Lb, bb), Lb
    }

    function ob(bb) {
      return bb && bb.__esModule ? bb : {
        default: bb
      }
    }

    function jb(bb, Lb, Qb, Yb) {
      if ("a" === Qb && !Yb) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Lb ? bb !== Lb || !Yb : !Lb.has(bb)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Qb ? Yb : "a" === Qb ? Yb.call(bb) : Yb ? Yb.value : Lb.get(bb)
    }

    function Ib(bb, Lb, Qb, Yb, Vb) {
      if ("m" === Yb) throw new TypeError("Private method is not writable");
      if ("a" === Yb && !Vb) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Lb ? bb !== Lb || !Vb : !Lb.has(bb)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Yb ? Vb.call(bb, Qb) : Vb ? Vb.value = Qb : Lb.set(bb, Qb), Qb
    }

    function Eb(bb, Lb) {
      if (null === Lb || "object" !== typeof Lb && "function" !== typeof Lb) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof bb ? Lb === bb : bb.has(Lb)
    }

    function Ob(bb, Lb, Qb) {
      if (null !== Lb && void 0 !== Lb) {
        if ("object" !== typeof Lb && "function" !== typeof Lb) throw new TypeError("Object expected.");
        var Yb, Vb;
        if (Qb) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          Yb = Lb[Symbol.asyncDispose]
        }
        if (void 0 === Yb) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          Yb = Lb[Symbol.dispose], Qb && (Vb = Yb)
        }
        if ("function" !== typeof Yb) throw new TypeError("Object not disposable.");
        Vb && (Yb = function() {
          try {
            Vb.call(this)
          } catch (bb) {
            return Promise.reject(bb)
          }
        }), bb.stack.push({
          value: Lb,
          dispose: Yb,
          async: Qb
        })
      } else Qb && bb.stack.push({
        async: !0
      });
      return Lb
    }
    var Bb = "function" === typeof SuppressedError ? SuppressedError : function(bb, Lb, Qb) {
      var Yb = new Error(Qb);
      return Yb.name = "SuppressedError", Yb.error = bb, Yb.suppressed = Lb, Yb
    };

    function hb(bb) {
      function Lb(Lb) {
        bb.error = bb.hasError ? new Bb(Lb, bb.error, "An error was suppressed during disposal.") : Lb, bb.hasError = !0
      }
      var Qb, Yb = 0;
      return function Vb() {
        for (; Qb = bb.stack.pop();) try {
          if (!Qb.async && 1 === Yb) return Yb = 0, bb.stack.push(Qb), Promise.resolve().then(Vb);
          if (Qb.dispose) {
            var Hb = Qb.dispose.call(Qb.value);
            if (Qb.async) return Yb |= 2, Promise.resolve(Hb).then(Vb, (function(bb) {
              return Lb(bb), Vb()
            }))
          } else Yb |= 1
        } catch (Sb) {
          Lb(Sb)
        }
        if (1 === Yb) return bb.hasError ? Promise.reject(bb.error) : Promise.resolve();
        if (bb.hasError) throw bb.error
      }()
    }

    function tb(bb, Lb) {
      return "string" === typeof bb && /^\.\.?\//.test(bb) ? bb.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(bb, Qb, Yb, Vb, Hb) {
        return Qb ? Lb ? ".jsx" : ".js" : !Yb || Vb && Hb ? Yb + Vb + "." + Hb.toLowerCase() + "js" : bb
      })) : bb
    }
    const Cb = {
      __extends: Vb,
      __assign: Hb,
      __rest: Sb,
      __decorate: rb,
      __param: fb,
      __esDecorate: mb,
      __runInitializers: Ab,
      __propKey: Fb,
      __setFunctionName: wb,
      __metadata: Xb,
      __awaiter: Gb,
      __generator: Tb,
      __createBinding: kb,
      __exportStar: ib,
      __values: ab,
      __read: lb,
      __spread: Nb,
      __spreadArrays: sb,
      __spreadArray: xb,
      __await: zb,
      __asyncGenerator: Pb,
      __asyncDelegator: gb,
      __asyncValues: Jb,
      __makeTemplateObject: eb,
      __importStar: Mb,
      __importDefault: ob,
      __classPrivateFieldGet: jb,
      __classPrivateFieldSet: Ib,
      __classPrivateFieldIn: Eb,
      __addDisposableResource: Ob,
      __disposeResources: hb,
      __rewriteRelativeImportExtension: tb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);