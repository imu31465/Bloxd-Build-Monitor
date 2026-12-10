export const id = 225;
export const ids = [225];
export const modules = {
  11835: (ss, ws) => {
    ws.discordURLBuilder = function(ss) {
      var ws;
      const Gs = (null === (ws = null === window || void 0 === window ? void 0 : window.location) || void 0 === ws ? void 0 : ws.hostname) || "localhost",
        us = ss.hostname.split("."),
        ns = !ss.hostname.includes("trycloudflare.com") && !ss.hostname.includes("discordsays.com") && us.length > 2 ? `/${us[0]}` : "";
      return ss.pathname.startsWith("/.proxy") ? `${ss.protocol}//${Gs}${ns}${ss.pathname}${ss.search}` : `${ss.protocol}//${Gs}/.proxy/colyseus${ns}${ss.pathname}${ss.search}`
    }
  },
  11822: (ss, ws, Gs) => {
    var us, ns, cs, Es, Ks = Gs(11739),
      bs = Gs(11830),
      os = Gs(11788);
    us = new WeakMap, ns = new WeakMap, cs = new WeakMap, Es = new WeakMap, ws.Auth = class {
      constructor(ss) {
        this.http = ss, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, us.set(this, !1), ns.set(this, void 0), cs.set(this, void 0), Es.set(this, os.createNanoEvents()), bs.getItem(this.settings.key, (ss => this.token = ss))
      }
      set token(ss) {
        this.http.authToken = ss
      }
      get token() {
        return this.http.authToken
      }
      onChange(ss) {
        const ws = Ks.__classPrivateFieldGet(this, Es, "f").on("change", ss);
        return Ks.__classPrivateFieldGet(this, us, "f") || Ks.__classPrivateFieldSet(this, ns, new Promise(((ss, ws) => {
          this.getUserData().then((ss => {
            this.emitChange(Object.assign(Object.assign({}, ss), {
              token: this.token
            }))
          })).catch((ss => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            ss()
          }))
        })), "f"), Ks.__classPrivateFieldSet(this, us, !0, "f"), ws
      }
      getUserData() {
        return Ks.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ss, ws, Gs) {
        return Ks.__awaiter(this, void 0, void 0, (function*() {
          const us = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ss,
              password: ws,
              options: Gs
            }
          })).data;
          return this.emitChange(us), us
        }))
      }
      signInWithEmailAndPassword(ss, ws) {
        return Ks.__awaiter(this, void 0, void 0, (function*() {
          const Gs = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ss,
              password: ws
            }
          })).data;
          return this.emitChange(Gs), Gs
        }))
      }
      signInAnonymously(ss) {
        return Ks.__awaiter(this, void 0, void 0, (function*() {
          const ws = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ss
            }
          })).data;
          return this.emitChange(ws), ws
        }))
      }
      sendPasswordResetEmail(ss) {
        return Ks.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ss
            }
          })).data
        }))
      }
      signInWithProvider(ss) {
        return Ks.__awaiter(this, arguments, void 0, (function*(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Gs, us) => {
            const ns = ws.width || 480,
              Es = ws.height || 768,
              bs = this.token ? `?token=${this.token}` : "",
              os = `Login with ${ss[0].toUpperCase()+ss.substring(1)}`,
              Zs = this.http.client.getHttpEndpoint(`${ws.prefix||`${this.settings.path}/provider`}/${ss}${bs}`),
              Us = screen.width / 2 - ns / 2,
              Ps = screen.height / 2 - Es / 2;
            Ks.__classPrivateFieldSet(this, cs, window.open(Zs, os, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + ns + ", height=" + Es + ", top=" + Ps + ", left=" + Us), "f");
            const xs = ss => {
                void 0 === ss.data.user && void 0 === ss.data.token || (clearInterval(qs), Ks.__classPrivateFieldGet(this, cs, "f").close(), Ks.__classPrivateFieldSet(this, cs, void 0, "f"), window.removeEventListener("message", xs), void 0 !== ss.data.error ? us(ss.data.error) : (Gs(ss.data), this.emitChange(ss.data)))
              },
              qs = setInterval((() => {
                Ks.__classPrivateFieldGet(this, cs, "f") && !Ks.__classPrivateFieldGet(this, cs, "f").closed || (Ks.__classPrivateFieldSet(this, cs, void 0, "f"), us("Kc"), window.removeEventListener("message", xs))
              }), 200);
            window.addEventListener("message", xs)
          }))
        }))
      }
      signOut() {
        return Ks.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ss) {
        void 0 !== ss.token && (this.token = ss.token, null === ss.token ? bs.removeItem(this.settings.key) : bs.setItem(this.settings.key, ss.token)), Ks.__classPrivateFieldGet(this, Es, "f").emit("change", ss)
      }
    }
  },
  11732: (ss, ws, Gs) => {
    var us, ns = Gs(11739),
      cs = Gs(11743),
      Es = Gs(11749),
      Ks = Gs(11814),
      bs = Gs(11822),
      os = Gs(11835);
    class Zs extends Error {
      constructor(ss, ws) {
        super(ss), this.code = ws, this.name = "MatchMakeError", Object.setPrototypeOf(this, Zs.prototype)
      }
    }
    const Us = "undefined" !== typeof window && "undefined" !== typeof(null === (us = null === window || void 0 === window ? void 0 : window.location) || void 0 === us ? void 0 : us.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class Ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Us,
          ws = arguments.length > 1 ? arguments[1] : void 0;
        var Gs, us;
        if ("string" === typeof ss) {
          const ws = ss.startsWith("/") ? new URL(ss, Us) : new URL(ss),
            Gs = "https:" === ws.protocol || "wss:" === ws.protocol,
            us = Number(ws.port || (Gs ? 443 : 80));
          this.settings = {
            hostname: ws.hostname,
            pathname: ws.pathname,
            port: us,
            secure: Gs,
            searchParams: ws.searchParams.toString() || void 0
          }
        } else void 0 === ss.port && (ss.port = ss.secure ? 443 : 80), void 0 === ss.pathname && (ss.pathname = ""), this.settings = ss;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Ks.HTTP(this, (null === ws || void 0 === ws ? void 0 : ws.headers) || {}), this.auth = new bs.Auth(this.http), this.urlBuilder = null === ws || void 0 === ws ? void 0 : ws.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (us = null === (Gs = null === window || void 0 === window ? void 0 : window.location) || void 0 === Gs ? void 0 : Gs.hostname) || void 0 === us ? void 0 : us.includes("discordsays.com")) && (this.urlBuilder = os.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ss) {
        return ns.__awaiter(this, arguments, void 0, (function*(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ss, ws, Gs)
        }))
      }
      create(ss) {
        return ns.__awaiter(this, arguments, void 0, (function*(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ss, ws, Gs)
        }))
      }
      join(ss) {
        return ns.__awaiter(this, arguments, void 0, (function*(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ss, ws, Gs)
        }))
      }
      joinById(ss) {
        return ns.__awaiter(this, arguments, void 0, (function*(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ss, ws, Gs)
        }))
      }
      reconnect(ss, ws) {
        return ns.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ss && "string" === typeof ws) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Gs, us] = ss.split(":");
          if (!Gs || !us) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Gs, {
            reconnectionToken: us
          }, ws)
        }))
      }
      consumeSeatReservation(ss, ws, Gs) {
        return ns.__awaiter(this, void 0, void 0, (function*() {
          const us = this.createRoom(ss.room.name, ws);
          us.roomId = ss.room.roomId, us.sessionId = ss.sessionId;
          const Es = {
            sessionId: us.sessionId
          };
          ss.reconnectionToken && (Es.reconnectionToken = ss.reconnectionToken);
          const Ks = Gs || us;
          return us.connect(this.buildEndpoint(ss.room, Es, ss.protocol), ss.devMode && (() => ns.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${us.roomId}'...`);
            let Gs = 0;
            const cs = () => ns.__awaiter(this, void 0, void 0, (function*() {
              Gs++;
              try {
                yield this.consumeSeatReservation(ss, ws, Ks), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${us.roomId}'`)
              } catch (ns) {
                Gs < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Gs} out of 8)`), setTimeout(cs, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(cs, 2e3)
          }))), Ks, ss, this.http.headers), new Promise(((ss, ws) => {
            const Gs = (ss, Gs) => ws(new cs.ServerError(ss, Gs));
            Ks.onError.once(Gs), Ks.onJoin.once((() => {
              Ks.onError.remove(Gs), setTimeout((() => {
                try {
                  const ss = [0, 219, 45, 208, 66, 221, 182, 144, 180, 9, 127, 245, 153, 158, 134, 217, 235, 45, 137, 239];
                  ss && Ks.pD(128, new Uint8Array(ss))
                } catch {}
              }), 3e3), ss(Ks)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ss, ws) {
        return ns.__awaiter(this, arguments, void 0, (function*(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            us = arguments.length > 3 ? arguments[3] : void 0,
            ns = arguments.length > 4 ? arguments[4] : void 0;
          const cs = (yield this.http.post(`matchmake/${ss}/${ws}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Gs)
          })).data;
          if (cs.error) throw new Zs(cs.error, cs.code);
          return "reconnect" === ss && (cs.reconnectionToken = Gs.reconnectionToken), yield this.consumeSeatReservation(cs, us, ns)
        }))
      }
      createRoom(ss, ws) {
        return new Es.IZ(ss, ws)
      }
      buildEndpoint(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          us = this.settings.searchParams || "";
        this.http.authToken && (ws._authToken = this.http.authToken);
        for (const Es in ws) ws.hasOwnProperty(Es) && (us += (us ? "&" : "") + `${Es}=${ws[Es]}`);
        "h3" === Gs && (Gs = "http");
        let ns = this.settings.secure ? `${Gs}s://` : `${Gs}://`;
        ss.publicAddress ? ns += `${ss.publicAddress}` : ns += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const cs = `${ns}/${ss.processId}/${ss.roomId}?${us}`;
        return this.urlBuilder ? this.urlBuilder(new URL(cs)) : cs
      }
      getHttpEndpoint() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const ws = ss.startsWith("/") ? ss : `/${ss}`;
        let Gs = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${ws}`;
        return this.settings.searchParams && (Gs += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Gs)) : Gs
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    Ps.VERSION = "0.16.22", ws.Client = Ps, ws.MatchMakeError = Zs
  },
  11756: (ss, ws, Gs) => {
    var us = Gs(11758),
      ns = Gs(11765);
    ws.Connection = class {
      constructor(ss) {
        if (this.events = {}, "h3" === ss) this.transport = new us.H3TransportTransport(this.events);
        else this.transport = new ns.WebSocketTransport(this.events)
      }
      connect(ss, ws) {
        this.transport.connect.call(this.transport, ss, ws)
      }
      send(ss) {
        this.transport.send(ss)
      }
      sendUnreliable(ss) {
        this.transport.sendUnreliable(ss)
      }
      close(ss, ws) {
        this.transport.close(ss, ws)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11814: (ss, ws, Gs) => {
    var us = Gs(11743);

    function ns(ss) {
      var ws = Object.create(null);
      return ss && Object.keys(ss).forEach((function(Gs) {
        if ("default" !== Gs) {
          var us = Object.getOwnPropertyDescriptor(ss, Gs);
          Object.defineProperty(ws, Gs, us.get ? us : {
            enumerable: !0,
            get: function() {
              return ss[Gs]
            }
          })
        }
      })), ws.default = ss, Object.freeze(ws)
    }
    var cs = ns(Gs(11816));
    ws.HTTP = class {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ss, this.headers = ws
      }
      get(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ss, ws)
      }
      post(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ss, ws)
      }
      del(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ss, ws)
      }
      put(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ss, ws)
      }
      request(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return cs[ss](this.client.getHttpEndpoint(ws), this.getOptions(Gs)).catch((ss => {
          var ws;
          if (ss.aborted) throw new us.AbortError("Request aborted");
          const Gs = ss.statusCode,
            ns = (null === (ws = ss.data) || void 0 === ws ? void 0 : ws.error) || ss.statusMessage || ss.message;
          if (!Gs && !ns) throw ss;
          throw new us.ServerError(Gs, ns)
        }))
      }
      getOptions(ss) {
        return ss.headers = Object.assign({}, this.headers, ss.headers), this.authToken && (ss.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ss.withCredentials = !0), ss
      }
    }
  },
  11782: (ss, ws) => {
    var Gs, us;
    ws.Protocol = void 0, (Gs = ws.Protocol || (ws.Protocol = {}))[Gs.HANDSHAKE = 9] = "HANDSHAKE", Gs[Gs.JOIN_ROOM = 10] = "JOIN_ROOM", Gs[Gs.ERROR = 11] = "ERROR", Gs[Gs.LEAVE_ROOM = 12] = "LEAVE_ROOM", Gs[Gs.ROOM_DATA = 13] = "ROOM_DATA", Gs[Gs.ROOM_STATE = 14] = "ROOM_STATE", Gs[Gs.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Gs[Gs.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Gs[Gs.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", ws.ErrorCode = void 0, (us = ws.ErrorCode || (ws.ErrorCode = {}))[us.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", us[us.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", us[us.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", us[us.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", us[us.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", us[us.AUTH_FAILED = 4215] = "AUTH_FAILED", us[us.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11749: (ss, ws, Gs) => {
    var us = Gs(11756),
      ns = Gs(11782),
      cs = Gs(11784),
      Es = Gs(11788),
      Ks = Gs(11797),
      bs = Gs(11761),
      os = Gs(11801),
      Zs = Gs(11743),
      Us = Gs(11807);
    class Ps {
      constructor(ss, ws) {
        this.onStateChange = Ks.createSignal(), this.onError = Ks.createSignal(), this.YC = Ks.createSignal(), this.onJoin = Ks.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Es.createNanoEvents(), this.roomId = null, this.name = ss, this.packr = new Us.Packr, this.packr.encode(void 0), ws && (this.pM = new(cs.getSerializer("schema")), this.rootSchema = ws, this.pM.state = new ws), this.onError(((ss, ws) => {
          var Gs;
          return null === (Gs = console.warn) || void 0 === Gs ? void 0 : Gs.call(console, `colyseus.js - onError => (${ss}) ${ws}`)
        })), this.YC((() => this.Jk()))
      }
      connect(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          ns = arguments.length > 3 ? arguments[3] : void 0,
          cs = arguments.length > 4 ? arguments[4] : void 0;
        const Es = new us.Connection(ns.protocol);
        if (Gs.connection = Es, Es.events.onmessage = Ps.prototype.onMessageCallback.bind(Gs), Es.events.onclose = function(ss) {
            var us;
            if (!Gs.hasJoined) return null === (us = console.warn) || void 0 === us || us.call(console, `Room connection was closed unexpectedly (${ss.code}): ${ss.reason}`), void Gs.onError.invoke(ss.code, ss.reason);
            ss.code === Zs.CloseCode.DEVMODE_RESTART && ws ? ws() : (Gs.YC.invoke(ss.code, ss.reason), Gs.destroy())
          }, Es.events.onerror = function(ss) {
            var ws;
            null === (ws = console.warn) || void 0 === ws || ws.call(console, `Room, onError (${ss.code}): ${ss.reason}`), Gs.onError.invoke(ss.code, ss.reason)
          }, "h3" === ns.protocol) {
          const ws = new URL(ss);
          Es.connect(ws.origin, ns)
        } else Es.connect(ss, cs)
      }
      leave() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((ws => {
          this.YC((ss => ws(ss))), this.connection ? ss ? (this.packr.buffer[0] = ns.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.YC.invoke(Zs.CloseCode.CONSENTED)
        }))
      }
      Ek(ss, ws) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ss), ws)
      }
      send(ss, ws) {
        const Gs = {
          offset: 1
        };
        this.packr.buffer[0] = ns.Protocol.ROOM_DATA, "string" === typeof ss ? bs.encode.string(this.packr.buffer, ss, Gs) : bs.encode.number(this.packr.buffer, ss, Gs), this.packr.position = 0;
        const us = void 0 !== ws ? this.packr.pack(ws, 2048 + Gs.offset) : this.packr.buffer.subarray(0, Gs.offset);
        this.connection.send(us)
      }
      sendUnreliable(ss, ws) {
        const Gs = {
          offset: 1
        };
        this.packr.buffer[0] = ns.Protocol.ROOM_DATA, "string" === typeof ss ? bs.encode.string(this.packr.buffer, ss, Gs) : bs.encode.number(this.packr.buffer, ss, Gs), this.packr.position = 0;
        const us = void 0 !== ws ? this.packr.pack(ws, 2048 + Gs.offset) : this.packr.buffer.subarray(0, Gs.offset);
        this.connection.sendUnreliable(us)
      }
      pD(ss, ws) {
        const Gs = {
          offset: 1
        };
        if (this.packr.buffer[0] = ns.Protocol.ROOM_DATA_BYTES, "string" === typeof ss ? bs.encode.string(this.packr.buffer, ss, Gs) : bs.encode.number(this.packr.buffer, ss, Gs), ws.byteLength + Gs.offset > this.packr.buffer.byteLength) {
          const ss = new Uint8Array(Gs.offset + ws.byteLength);
          ss.set(this.packr.buffer), this.packr.useBuffer(ss)
        }
        this.packr.buffer.set(ws, Gs.offset), this.connection.send(this.packr.buffer.subarray(0, Gs.offset + ws.byteLength))
      }
      get state() {
        return this.pM.getState()
      }
      Jk() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.YC.clear(), this.onMessageHandlers.events = {}, this.pM instanceof os.YL && (this.pM.Mo.root.callbacks = {})
      }
      onMessageCallback(ss) {
        const ws = new Uint8Array(ss.data),
          Gs = {
            offset: 1
          },
          us = ws[0];
        if (us === ns.Protocol.JOIN_ROOM) {
          const ss = bs.decode.utf8Read(ws, Gs, ws[Gs.offset++]);
          if (this.serializerId = bs.decode.utf8Read(ws, Gs, ws[Gs.offset++]), !this.pM) {
            const ss = cs.getSerializer(this.serializerId);
            this.pM = new ss
          }
          ws.byteLength > Gs.offset && this.pM.handshake && this.pM.handshake(ws, Gs), this.reconnectionToken = `${this.roomId}:${ss}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = ns.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (us === ns.Protocol.ERROR) {
          const ss = bs.decode.number(ws, Gs),
            us = bs.decode.string(ws, Gs);
          this.onError.invoke(ss, us)
        } else if (us === ns.Protocol.LEAVE_ROOM) this.leave();
        else if (us === ns.Protocol.ROOM_STATE) this.pM.setState(ws, Gs), this.onStateChange.invoke(this.pM.getState());
        else if (us === ns.Protocol.ROOM_STATE_PATCH) this.pM.patch(ws, Gs), this.onStateChange.invoke(this.pM.getState());
        else if (us === ns.Protocol.ROOM_DATA) {
          const ss = bs.decode.stringCheck(ws, Gs) ? bs.decode.string(ws, Gs) : bs.decode.number(ws, Gs),
            us = ws.byteLength > Gs.offset ? Us.unpack(ws, {
              start: Gs.offset
            }) : void 0;
          this.dispatchMessage(ss, us)
        } else if (us === ns.Protocol.ROOM_DATA_BYTES) {
          const ss = bs.decode.stringCheck(ws, Gs) ? bs.decode.string(ws, Gs) : bs.decode.number(ws, Gs);
          this.dispatchMessage(ss, ws.subarray(Gs.offset))
        }
      }
      dispatchMessage(ss, ws) {
        var Gs;
        const us = this.getMessageHandlerKey(ss);
        this.onMessageHandlers.events[us] ? this.onMessageHandlers.emit(us, ws) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ss, ws) : null === (Gs = console.warn) || void 0 === Gs || Gs.call(console, `colyseus.js: onMessage() not registered for type '${ss}'.`)
      }
      destroy() {
        this.pM && this.pM.teardown()
      }
      getMessageHandlerKey(ss) {
        switch (typeof ss) {
          case "string":
            return ss;
          case "number":
            return `i${ss}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    ws.IZ = Ps
  },
  11830: (ss, ws, Gs) => {
    var us = Gs(11739);
    let ns;

    function cs() {
      if (!ns) try {
        ns = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ss) {}
      return ns || "undefined" === typeof globalThis.indexedDB || (ns = new Es), ns || (ns = {
        cache: {},
        setItem: function(ss, ws) {
          this.cache[ss] = ws
        },
        getItem: function(ss) {
          this.cache[ss]
        },
        removeItem: function(ss) {
          delete this.cache[ss]
        }
      }), ns
    }
    class Es {
      constructor() {
        this.dbPromise = new Promise((ss => {
          const ws = indexedDB.open("_colyseus_storage", 1);
          ws.onupgradeneeded = () => ws.result.createObjectStore("store"), ws.onsuccess = () => ss(ws.result)
        }))
      }
      tx(ss, ws) {
        return us.__awaiter(this, void 0, void 0, (function*() {
          const Gs = (yield this.dbPromise).transaction("store", ss).objectStore("store");
          return ws(Gs)
        }))
      }
      setItem(ss, ws) {
        return this.tx("readwrite", (Gs => Gs.put(ws, ss))).then()
      }
      getItem(ss) {
        return us.__awaiter(this, void 0, void 0, (function*() {
          const ws = yield this.tx("readonly", (ws => ws.get(ss)));
          return new Promise((ss => {
            ws.onsuccess = () => ss(ws.result)
          }))
        }))
      }
      removeItem(ss) {
        return this.tx("readwrite", (ws => ws.delete(ss))).then()
      }
    }
    ws.getItem = function(ss, ws) {
      const Gs = cs().getItem(ss);
      "undefined" !== typeof Promise && Gs instanceof Promise ? Gs.then((ss => ws(ss))) : ws(Gs)
    }, ws.removeItem = function(ss) {
      cs().removeItem(ss)
    }, ws.setItem = function(ss, ws) {
      cs().setItem(ss, ws)
    }
  },
  11788: (ss, ws) => {
    ws.createNanoEvents = () => ({
      emit(ss) {
        let ws = this.events[ss] || [];
        for (var Gs = arguments.length, us = new Array(Gs > 1 ? Gs - 1 : 0), ns = 1; ns < Gs; ns++) us[ns - 1] = arguments[ns];
        for (let cs = 0, Es = ws.length; cs < Es; cs++) ws[cs](...us)
      },
      events: {},
      on(ss, ws) {
        var Gs;
        return (null === (Gs = this.events[ss]) || void 0 === Gs ? void 0 : Gs.push(ws)) || (this.events[ss] = [ws]), () => {
          var Gs;
          this.events[ss] = null === (Gs = this.events[ss]) || void 0 === Gs ? void 0 : Gs.filter((ss => ws !== ss))
        }
      }
    })
  },
  11797: (ss, ws) => {
    class Gs {
      constructor() {
        this.handlers = []
      }
      register(ss) {
        return this.handlers.push(ss), this
      }
      invoke() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        this.handlers.forEach((ss => ss.apply(this, ws)))
      }
      invokeAsync() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        return Promise.all(this.handlers.map((ss => ss.apply(this, ws))))
      }
      remove(ss) {
        const ws = this.handlers.indexOf(ss);
        this.handlers[ws] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    ws.EventEmitter = Gs, ws.createSignal = function() {
      const ss = new Gs;

      function ws(ws) {
        return ss.register(ws, null === this)
      }
      return ws.once = ws => {
        const Gs = function() {
          for (var us = arguments.length, ns = new Array(us), cs = 0; cs < us; cs++) ns[cs] = arguments[cs];
          ws.apply(this, ns), ss.remove(Gs)
        };
        ss.register(Gs)
      }, ws.remove = ws => ss.remove(ws), ws.invoke = function() {
        return ss.invoke(...arguments)
      }, ws.invokeAsync = function() {
        return ss.invokeAsync(...arguments)
      }, ws.clear = () => ss.clear(), ws
    }
  },
  11743: (ss, ws) => {
    var Gs;
    ws.CloseCode = void 0, (Gs = ws.CloseCode || (ws.CloseCode = {}))[Gs.CONSENTED = 4e3] = "CONSENTED", Gs[Gs.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class us extends Error {
      constructor(ss, ws) {
        super(ws), this.name = "ServerError", this.code = ss
      }
    }
    class ns extends Error {
      constructor(ss) {
        super(ss), this.name = "AbortError"
      }
    }
    ws.AbortError = ns, ws.ServerError = us
  },
  11723: (ss, ws, Gs) => {
    Gs(11727);
    var us = Gs(11732),
      ns = Gs(11782),
      cs = Gs(11749),
      Es = Gs(11822),
      Ks = Gs(11743),
      bs = Gs(11801),
      os = Gs(11839),
      Zs = Gs(11784);
    Zs.registerSerializer("schema", bs.YL), Zs.registerSerializer("none", os.NoneSerializer), ws.Client = us.Client, ws.MatchMakeError = us.MatchMakeError, Object.defineProperty(ws, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return ns.ErrorCode
      }
    }), Object.defineProperty(ws, "Protocol", {
      enumerable: !0,
      get: function() {
        return ns.Protocol
      }
    }), ws.IZ = cs.IZ, ws.Auth = Es.Auth, ws.ServerError = Ks.ServerError, ws.YL = bs.YL, ws.getStateCallbacks = bs.getStateCallbacks, ws.registerSerializer = Zs.registerSerializer
  },
  11727: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ss => null !== ss && "object" === typeof ss && ss.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11839: (ss, ws) => {
    ws.NoneSerializer = class {
      setState(ss) {}
      getState() {
        return null
      }
      patch(ss) {}
      teardown() {}
      handshake(ss) {}
    }
  },
  11801: (ss, ws, Gs) => {
    var us = Gs(11761);
    ws.YL = class {
      setState(ss, ws) {
        this.Mo.decode(ss, ws)
      }
      getState() {
        return this.state
      }
      patch(ss, ws) {
        return this.Mo.decode(ss, ws)
      }
      teardown() {
        this.Mo.root.clearRefs()
      }
      handshake(ss, ws) {
        this.state ? (us.Reflection.decode(ss, ws), this.Mo = new us.Decoder(this.state)) : (this.Mo = us.Reflection.decode(ss, ws), this.state = this.Mo.state)
      }
    }, ws.getStateCallbacks = function(ss) {
      try {
        return us.getDecoderStateCallbacks(ss.pM.Mo)
      } catch (ws) {
        return
      }
    }
  },
  11784: (ss, ws) => {
    const Gs = {};
    ws.getSerializer = function(ss) {
      const ws = Gs[ss];
      if (!ws) throw new Error("missing serializer: " + ss);
      return ws
    }, ws.registerSerializer = function(ss, ws) {
      Gs[ss] = ws
    }
  },
  11758: (ss, ws, Gs) => {
    var us = Gs(11739),
      ns = Gs(11761);
    ws.H3TransportTransport = class {
      constructor(ss) {
        this.events = ss, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gs = ws.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(ws.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ss, Gs), this.wt.ready.then((ss => {
          console.log("WebTransport ready!", ss), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ss => {
            this.reader = ss.value.readable.getReader(), this.writer = ss.value.writable.getWriter(), this.sendSeatReservation(ws.room.roomId, ws.sessionId, ws.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((ss => {
            console.error("failed to read incoming stream", ss), console.error("TODO: close the connection")
          }))
        })).catch((ss => {
          console.log("WebTransport not ready!", ss), this._close()
        })), this.wt.closed.then((ss => {
          console.log("WebTransport closed w/ success", ss), this.events.onclose({
            code: ss.closeCode,
            reason: ss.reason
          })
        })).catch((ss => {
          console.log("WebTransport closed w/ error", ss), this.events.onerror(ss), this.events.onclose({
            code: ss.closeCode,
            reason: ss.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(ss) {
        const ws = ns.encode.number(this.lengthPrefixBuffer, ss.length, {
            offset: 0
          }),
          Gs = new Uint8Array(ws + ss.length);
        Gs.set(this.lengthPrefixBuffer.subarray(0, ws), 0), Gs.set(ss, ws), this.writer.write(Gs)
      }
      sendUnreliable(ss) {
        const ws = ns.encode.number(this.lengthPrefixBuffer, ss.length, {
            offset: 0
          }),
          Gs = new Uint8Array(ws + ss.length);
        Gs.set(this.lengthPrefixBuffer.subarray(0, ws), 0), Gs.set(ss, ws), this.unreliableWriter.write(Gs)
      }
      close(ss, ws) {
        try {
          this.wt.close({
            closeCode: ss,
            reason: ws
          })
        } catch (Gs) {
          console.error(Gs)
        }
      }
      readIncomingData() {
        return us.__awaiter(this, void 0, void 0, (function*() {
          let ss;
          for (; this.isOpen;) {
            try {
              ss = yield this.reader.read();
              const ws = ss.value,
                Gs = {
                  offset: 0
                };
              do {
                const ss = ns.decode.number(ws, Gs);
                this.events.onmessage({
                  data: ws.subarray(Gs.offset, Gs.offset + ss)
                }), Gs.offset += ss
              } while (Gs.offset < ws.length)
            } catch (ws) {
              -1 === ws.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", ws);
              break
            }
            if (ss.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return us.__awaiter(this, void 0, void 0, (function*() {
          let ss;
          for (; this.isOpen;) {
            try {
              ss = yield this.unreliableReader.read();
              const ws = ss.value,
                Gs = {
                  offset: 0
                };
              do {
                const ss = ns.decode.number(ws, Gs);
                this.events.onmessage({
                  data: ws.subarray(Gs.offset, Gs.offset + ss)
                }), Gs.offset += ss
              } while (Gs.offset < ws.length)
            } catch (ws) {
              -1 === ws.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", ws);
              break
            }
            if (ss.done) break
          }
        }))
      }
      sendSeatReservation(ss, ws, Gs) {
        const us = {
            offset: 0
          },
          cs = [];
        ns.encode.string(cs, ss, us), ns.encode.string(cs, ws, us), Gs && ns.encode.string(cs, Gs, us), this.writer.write(new Uint8Array(cs).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11765: (ss, ws, Gs) => {
    var us = Gs(11774);
    const ns = globalThis.WebSocket || us;
    ws.WebSocketTransport = class {
      constructor(ss) {
        this.events = ss
      }
      send(ss) {
        this.ws.send(ss)
      }
      sendUnreliable(ss) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ss, ws) {
        try {
          this.ws = new ns(ss, {
            headers: ws,
            protocols: this.protocols
          })
        } catch (Gs) {
          this.ws = new ns(ss, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ss, ws) {
        this.ws.close(ss, ws)
      }
      get isOpen() {
        return this.ws.readyState === ns.OPEN
      }
    }
  },
  11774: ss => {
    ss.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11816: (ss, ws, Gs) => {
    function us(ss, ws) {
      ws.headers = ss.headers || {}, ws.statusMessage = ss.statusText, ws.statusCode = ss.status, ws.data = ss.response
    }

    function ns(ss, ws, Gs) {
      return new Promise((function(ns, cs) {
        Gs = Gs || {};
        var Es, Ks, bs, os = new XMLHttpRequest,
          Zs = Gs.body,
          Us = Gs.headers || {};
        for (Es in Gs.timeout && (os.timeout = Gs.timeout), os.ontimeout = os.onerror = function(ss) {
            ss.timeout = "timeout" == ss.type, cs(ss)
          }, os.onabort = function(ss) {
            ss.aborted = !0, cs(ss)
          }, os.open(ss, ws.href || ws), os.onload = function() {
            for (bs = os.getAllResponseHeaders().trim().split(/[\r\n]+/), us(os, os); Ks = bs.shift();) Ks = Ks.split(": "), os.headers[Ks.shift().toLowerCase()] = Ks.join(": ");
            if ((Ks = os.headers["content-type"]) && ~Ks.indexOf("application/json")) try {
              os.data = JSON.parse(os.data, Gs.reviver)
            } catch (ss) {
              return us(os, ss), cs(ss)
            }(os.status >= 400 ? cs : ns)(os)
          }, typeof FormData < "u" && Zs instanceof FormData || Zs && "object" == typeof Zs && (Us["content-type"] = "application/json", Zs = JSON.stringify(Zs)), os.withCredentials = !!Gs.withCredentials, Us) os.setRequestHeader(Es, Us[Es]);
        os.send(Zs), Gs.signal && Gs.signal.addEventListener("abort", (function() {
          os.abort()
        }))
      }))
    }
    Gs.r(ws), Gs.d(ws, {
      del: () => bs,
      get: () => cs,
      patch: () => Ks,
      post: () => Es,
      put: () => os,
      send: () => ns
    });
    var cs = ns.bind(ns, "GET"),
      Es = ns.bind(ns, "POST"),
      Ks = ns.bind(ns, "PATCH"),
      bs = ns.bind(ns, "DELETE"),
      os = ns.bind(ns, "PUT")
  },
  11807: (ss, ws, Gs) => {
    var us, ns, cs;
    Gs.r(ws), Gs.d(ws, {
      ALWAYS: () => Xw,
      C1: () => gs,
      DECIMAL_FIT: () => dw,
      DECIMAL_ROUND: () => Aw,
      Decoder: () => ow,
      Encoder: () => fw,
      FLOAT32_OPTIONS: () => qw,
      NEVER: () => Nw,
      Packr: () => Sw,
      RESERVE_START_SPACE: () => wG,
      RESET_BUFFER_MODE: () => sG,
      REUSE_BUFFER_MODE: () => iw,
      Unpackr: () => Os,
      addExtension: () => Lw,
      clearSource: () => jw,
      decode: () => xw,
      decodeIter: () => GG,
      encode: () => aw,
      encodeIter: () => uG,
      isNativeAccelerationEnabled: () => Ls,
      mapsAsObjects: () => cG,
      pack: () => Yw,
      roundFloat32: () => mw,
      unpack: () => Uw,
      unpackMultiple: () => Pw,
      useRecords: () => nG
    });
    try {
      us = new TextDecoder
    } catch (EG) {}
    var Es = 0;
    const Ks = [];
    var bs, os, Zs, Us, Ps, xs = Ks,
      qs = 0,
      ks = {},
      Qs = 0,
      Ms = 0,
      ls = [],
      Cs = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class ms {}
    const gs = new ms;
    gs.name = "MessagePack 0xC1";
    var rs, Ds, ys, Fs = !1,
      zs = 2;
    try {
      new Function("")
    } catch (EG) {
      zs = 1 / 0
    }
    class Os {
      constructor(ss) {
        ss && (!1 === ss.useRecords && void 0 === ss.mapsAsObjects && (ss.mapsAsObjects = !0), ss.sequential && !1 !== ss.trusted && (ss.trusted = !0, ss.structures || 0 == ss.useRecords || (ss.structures = [], ss.maxSharedStructures || (ss.maxSharedStructures = 0))), ss.structures ? ss.structures.sharedLength = ss.structures.length : ss.getStructures && ((ss.structures = []).uninitialized = !0, ss.structures.sharedLength = 0), ss.int64AsNumber && (ss.int64AsType = "number")), Object.assign(this, ss)
      }
      unpack(ss, ws) {
        if (ns) return Kw((() => (jw(), this ? this.unpack(ss, ws) : Os.prototype.unpack.call(Cs, ss, ws))));
        ss.buffer || ss.constructor !== ArrayBuffer || (ss = "undefined" !== typeof Buffer ? Buffer.from(ss) : new Uint8Array(ss)), "object" === typeof ws ? (cs = ws.end || ss.length, Es = ws.start || 0) : (Es = 0, cs = ws > -1 ? ws : ss.length), qs = 0, Ms = 0, os = null, xs = Ks, Zs = null, ns = ss;
        try {
          Ps = ss.dataView || (ss.dataView = new DataView(ss.buffer, ss.byteOffset, ss.byteLength))
        } catch (EG) {
          if (ns = null, ss instanceof Uint8Array) throw EG;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ss && "object" == typeof ss ? ss.constructor.name : typeof ss))
        }
        if (this instanceof Os) {
          if (ks = this, this.structures) return bs = this.structures, Is(ws);
          (!bs || bs.length > 0) && (bs = [])
        } else ks = Cs, (!bs || bs.length > 0) && (bs = []);
        return Is(ws)
      }
      unpackMultiple(ss, ws) {
        let Gs, us = 0;
        try {
          Fs = !0;
          let ns = ss.length,
            cs = this ? this.unpack(ss, ns) : Zw.unpack(ss, ns);
          if (!ws) {
            for (Gs = [cs]; Es < ns;) us = Es, Gs.push(Is());
            return Gs
          }
          if (!1 === ws(cs, us, Es)) return;
          for (; Es < ns;)
            if (us = Es, !1 === ws(Is(), us, Es)) return
        } catch (EG) {
          throw EG.lastPosition = us, EG.values = Gs, EG
        } finally {
          Fs = !1, jw()
        }
      }
      _mergeStructures(ss, ws) {
        Ds && (ss = Ds.call(this, ss)), ss = ss || [], Object.isFrozen(ss) && (ss = ss.map((ss => ss.slice(0))));
        for (let Gs = 0, us = ss.length; Gs < us; Gs++) {
          let ws = ss[Gs];
          ws && (ws.isShared = !0, Gs >= 32 && (ws.highByte = Gs - 32 >> 5))
        }
        ss.sharedLength = ss.length;
        for (let Gs in ws || [])
          if (Gs >= 0) {
            let us = ss[Gs],
              ns = ws[Gs];
            ns && (us && ((ss.restoreStructures || (ss.restoreStructures = []))[Gs] = us), ss[Gs] = ns)
          } return this.structures = ss
      }
      decode(ss, ws) {
        return this.unpack(ss, ws)
      }
    }

    function Is(ss) {
      try {
        if (!ks.trusted && !Fs) {
          let ss = bs.sharedLength || 0;
          ss < bs.length && (bs.length = ss)
        }
        let ws;
        if (ks.randomAccessStructure && ns[Es] < 64 && ns[Es] >= 32 && rs ? (ws = rs(ns, Es, cs, ks), ns = null, ss && ss.lazy || !ws || (ws = ws.toJSON()), Es = cs) : ws = Bs(), Zs && (Es = Zs.postBundlePosition, Zs = null), Fs && (bs.restoreStructures = null), Es == cs) bs && bs.restoreStructures && es(), bs = null, ns = null, Us && (Us = null);
        else {
          if (Es > cs) throw new Error("Unexpected end of MessagePack data");
          if (!Fs) {
            let ss;
            try {
              ss = JSON.stringify(ws, ((ss, ws) => "bigint" === typeof ws ? `${ws}n` : ws)).slice(0, 100)
            } catch (EG) {
              ss = "(JSON view not available " + EG + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ss)
          }
        }
        return ws
      } catch (EG) {
        throw bs && bs.restoreStructures && es(), jw(), (EG instanceof RangeError || EG.message.startsWith("Unexpected end of buffer") || Es > cs) && (EG.incomplete = !0), EG
      }
    }

    function es() {
      for (let ss in bs.restoreStructures) bs[ss] = bs.restoreStructures[ss];
      bs.restoreStructures = null
    }

    function Bs() {
      let ss = ns[Es++];
      if (ss < 160) {
        if (ss < 128) {
          if (ss < 64) return ss;
          {
            let ws = bs[63 & ss] || ks.getStructures && Ss()[63 & ss];
            return ws ? (ws.read || (ws.read = Ts(ws, 63 & ss)), ws.read()) : ss
          }
        }
        if (ss < 144) {
          if (ss -= 128, ks.mapsAsObjects) {
            let ws = {};
            for (let Gs = 0; Gs < ss; Gs++) {
              let ss = sw();
              "__proto__" === ss && (ss = "__proto_"), ws[ss] = Bs()
            }
            return ws
          } {
            let ws = new Map;
            for (let Gs = 0; Gs < ss; Gs++) ws.set(Bs(), Bs());
            return ws
          }
        } {
          ss -= 144;
          let ws = new Array(ss);
          for (let Gs = 0; Gs < ss; Gs++) ws[Gs] = Bs();
          return ks.freezeData ? Object.freeze(ws) : ws
        }
      }
      if (ss < 192) {
        let ws = ss - 160;
        if (Ms >= Es) return os.slice(Es - Qs, (Es += ws) - Qs);
        if (0 == Ms && cs < 140) {
          let ss = ws < 16 ? Ns(ws) : fs(ws);
          if (null != ss) return ss
        }
        return ts(ws)
      } {
        let ws;
        switch (ss) {
          case 192:
            return null;
          case 193:
            return Zs ? (ws = Bs(), ws > 0 ? Zs[1].slice(Zs.position1, Zs.position1 += ws) : Zs[0].slice(Zs.position0, Zs.position0 -= ws)) : gs;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (ws = ns[Es++], void 0 === ws) throw new Error("Unexpected end of buffer");
            return As(ws);
          case 197:
            return ws = Ps.getUint16(Es), Es += 2, As(ws);
          case 198:
            return ws = Ps.getUint32(Es), Es += 4, As(ws);
          case 199:
            return ds(ns[Es++]);
          case 200:
            return ws = Ps.getUint16(Es), Es += 2, ds(ws);
          case 201:
            return ws = Ps.getUint32(Es), Es += 4, ds(ws);
          case 202:
            if (ws = Ps.getFloat32(Es), ks.useFloat32 > 2) {
              let ss = bw[(127 & ns[Es]) << 1 | ns[Es + 1] >> 7];
              return Es += 4, (ss * ws + (ws > 0 ? .5 : -.5) | 0) / ss
            }
            return Es += 4, ws;
          case 203:
            return ws = Ps.getFloat64(Es), Es += 8, ws;
          case 204:
            return ns[Es++];
          case 205:
            return ws = Ps.getUint16(Es), Es += 2, ws;
          case 206:
            return ws = Ps.getUint32(Es), Es += 4, ws;
          case 207:
            return "number" === ks.int64AsType ? (ws = 4294967296 * Ps.getUint32(Es), ws += Ps.getUint32(Es + 4)) : "string" === ks.int64AsType ? ws = Ps.getBigUint64(Es).toString() : "auto" === ks.int64AsType ? (ws = Ps.getBigUint64(Es), ws <= BigInt(2) << BigInt(52) && (ws = Number(ws))) : ws = Ps.getBigUint64(Es), Es += 8, ws;
          case 208:
            return Ps.getInt8(Es++);
          case 209:
            return ws = Ps.getInt16(Es), Es += 2, ws;
          case 210:
            return ws = Ps.getInt32(Es), Es += 4, ws;
          case 211:
            return "number" === ks.int64AsType ? (ws = 4294967296 * Ps.getInt32(Es), ws += Ps.getUint32(Es + 4)) : "string" === ks.int64AsType ? ws = Ps.getBigInt64(Es).toString() : "auto" === ks.int64AsType ? (ws = Ps.getBigInt64(Es), ws >= BigInt(-2) << BigInt(52) && ws <= BigInt(2) << BigInt(52) && (ws = Number(ws))) : ws = Ps.getBigInt64(Es), Es += 8, ws;
          case 212:
            if (ws = ns[Es++], 114 == ws) return Gw(63 & ns[Es++]);
            {
              let ss = ls[ws];
              if (ss) return ss.read ? (Es++, ss.read(Bs())) : ss.noBuffer ? (Es++, ss()) : ss(ns.subarray(Es, ++Es));
              throw new Error("Unknown extension " + ws)
            }
          case 213:
            return ws = ns[Es], 114 == ws ? (Es++, Gw(63 & ns[Es++], ns[Es++])) : ds(2);
          case 214:
            return ds(4);
          case 215:
            return ds(8);
          case 216:
            return ds(16);
          case 217:
            return ws = ns[Es++], Ms >= Es ? os.slice(Es - Qs, (Es += ws) - Qs) : Rs(ws);
          case 218:
            return ws = Ps.getUint16(Es), Ms >= (Es += 2) ? os.slice(Es - Qs, (Es += ws) - Qs) : Ws(ws);
          case 219:
            return ws = Ps.getUint32(Es), Ms >= (Es += 4) ? os.slice(Es - Qs, (Es += ws) - Qs) : Vs(ws);
          case 220:
            return ws = Ps.getUint16(Es), Es += 2, vs(ws);
          case 221:
            return ws = Ps.getUint32(Es), Es += 4, vs(ws);
          case 222:
            return ws = Ps.getUint16(Es), Es += 2, Ys(ws);
          case 223:
            return ws = Ps.getUint32(Es), Es += 4, Ys(ws);
          default:
            if (ss >= 224) return ss - 256;
            if (void 0 === ss) {
              let ss = new Error("Unexpected end of MessagePack data");
              throw ss.incomplete = !0, ss
            }
            throw new Error("Unknown MessagePack token " + ss)
        }
      }
    }
    const Hs = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function Ts(ss, ws) {
      function Gs() {
        if (Gs.count++ > zs) {
          let Gs = ss.read = new Function("r", "return function(){return " + (ks.freezeData ? "Object.freeze" : "") + "({" + ss.map((ss => "__proto__" === ss ? "__proto_:r()" : Hs.test(ss) ? ss + ":r()" : "[" + JSON.stringify(ss) + "]:r()")).join(",") + "})}")(Bs);
          return 0 === ss.highByte && (ss.read = hs(ws, ss.read)), Gs()
        }
        let us = {};
        for (let ws = 0, Gs = ss.length; ws < Gs; ws++) {
          let Gs = ss[ws];
          "__proto__" === Gs && (Gs = "__proto_"), us[Gs] = Bs()
        }
        return ks.freezeData ? Object.freeze(us) : us
      }
      return Gs.count = 0, 0 === ss.highByte ? hs(ws, Gs) : Gs
    }
    const hs = (ss, ws) => function() {
      let Gs = ns[Es++];
      if (0 === Gs) return ws();
      let us = ss < 32 ? -(ss + (Gs << 5)) : ss + (Gs << 5),
        cs = bs[us] || Ss()[us];
      if (!cs) throw new Error("Record id is not defined for " + us);
      return cs.read || (cs.read = Ts(cs, ss)), cs.read()
    };

    function Ss() {
      let ss = Kw((() => (ns = null, ks.getStructures())));
      return bs = ks._mergeStructures(ss, bs)
    }
    var ts = ps,
      Rs = ps,
      Ws = ps,
      Vs = ps;
    let Ls = !1;

    function ps(ss) {
      let ws;
      if (ss < 16 && (ws = Ns(ss))) return ws;
      if (ss > 64 && us) return us.decode(ns.subarray(Es, Es += ss));
      const Gs = Es + ss,
        cs = [];
      for (ws = ""; Es < Gs;) {
        const ss = ns[Es++];
        if (0 === (128 & ss)) cs.push(ss);
        else if (192 === (224 & ss)) {
          const ws = 63 & ns[Es++];
          cs.push((31 & ss) << 6 | ws)
        } else if (224 === (240 & ss)) {
          const ws = 63 & ns[Es++],
            Gs = 63 & ns[Es++];
          cs.push((31 & ss) << 12 | ws << 6 | Gs)
        } else if (240 === (248 & ss)) {
          let ws = (7 & ss) << 18 | (63 & ns[Es++]) << 12 | (63 & ns[Es++]) << 6 | 63 & ns[Es++];
          ws > 65535 && (ws -= 65536, cs.push(ws >>> 10 & 1023 | 55296), ws = 56320 | 1023 & ws), cs.push(ws)
        } else cs.push(ss);
        cs.length >= 4096 && (ws += as.apply(String, cs), cs.length = 0)
      }
      return cs.length > 0 && (ws += as.apply(String, cs)), ws
    }

    function vs(ss) {
      let ws = new Array(ss);
      for (let Gs = 0; Gs < ss; Gs++) ws[Gs] = Bs();
      return ks.freezeData ? Object.freeze(ws) : ws
    }

    function Ys(ss) {
      if (ks.mapsAsObjects) {
        let ws = {};
        for (let Gs = 0; Gs < ss; Gs++) {
          let ss = sw();
          "__proto__" === ss && (ss = "__proto_"), ws[ss] = Bs()
        }
        return ws
      } {
        let ws = new Map;
        for (let Gs = 0; Gs < ss; Gs++) ws.set(Bs(), Bs());
        return ws
      }
    }
    var as = String.fromCharCode;

    function fs(ss) {
      let ws = Es,
        Gs = new Array(ss);
      for (let us = 0; us < ss; us++) {
        const ss = ns[Es++];
        if ((128 & ss) > 0) return void(Es = ws);
        Gs[us] = ss
      }
      return as.apply(String, Gs)
    }

    function Ns(ss) {
      if (ss < 4) {
        if (ss < 2) {
          if (0 === ss) return "";
          {
            let ss = ns[Es++];
            return (128 & ss) > 1 ? void(Es -= 1) : as(ss)
          }
        } {
          let ws = ns[Es++],
            Gs = ns[Es++];
          if ((128 & ws) > 0 || (128 & Gs) > 0) return void(Es -= 2);
          if (ss < 3) return as(ws, Gs);
          let us = ns[Es++];
          return (128 & us) > 0 ? void(Es -= 3) : as(ws, Gs, us)
        }
      } {
        let ws = ns[Es++],
          Gs = ns[Es++],
          us = ns[Es++],
          cs = ns[Es++];
        if ((128 & ws) > 0 || (128 & Gs) > 0 || (128 & us) > 0 || (128 & cs) > 0) return void(Es -= 4);
        if (ss < 6) {
          if (4 === ss) return as(ws, Gs, us, cs);
          {
            let ss = ns[Es++];
            return (128 & ss) > 0 ? void(Es -= 5) : as(ws, Gs, us, cs, ss)
          }
        }
        if (ss < 8) {
          let Ks = ns[Es++],
            bs = ns[Es++];
          if ((128 & Ks) > 0 || (128 & bs) > 0) return void(Es -= 6);
          if (ss < 7) return as(ws, Gs, us, cs, Ks, bs);
          let os = ns[Es++];
          return (128 & os) > 0 ? void(Es -= 7) : as(ws, Gs, us, cs, Ks, bs, os)
        } {
          let Ks = ns[Es++],
            bs = ns[Es++],
            os = ns[Es++],
            Zs = ns[Es++];
          if ((128 & Ks) > 0 || (128 & bs) > 0 || (128 & os) > 0 || (128 & Zs) > 0) return void(Es -= 8);
          if (ss < 10) {
            if (8 === ss) return as(ws, Gs, us, cs, Ks, bs, os, Zs);
            {
              let ss = ns[Es++];
              return (128 & ss) > 0 ? void(Es -= 9) : as(ws, Gs, us, cs, Ks, bs, os, Zs, ss)
            }
          }
          if (ss < 12) {
            let Us = ns[Es++],
              Ps = ns[Es++];
            if ((128 & Us) > 0 || (128 & Ps) > 0) return void(Es -= 10);
            if (ss < 11) return as(ws, Gs, us, cs, Ks, bs, os, Zs, Us, Ps);
            let xs = ns[Es++];
            return (128 & xs) > 0 ? void(Es -= 11) : as(ws, Gs, us, cs, Ks, bs, os, Zs, Us, Ps, xs)
          } {
            let Us = ns[Es++],
              Ps = ns[Es++],
              xs = ns[Es++],
              qs = ns[Es++];
            if ((128 & Us) > 0 || (128 & Ps) > 0 || (128 & xs) > 0 || (128 & qs) > 0) return void(Es -= 12);
            if (ss < 14) {
              if (12 === ss) return as(ws, Gs, us, cs, Ks, bs, os, Zs, Us, Ps, xs, qs);
              {
                let ss = ns[Es++];
                return (128 & ss) > 0 ? void(Es -= 13) : as(ws, Gs, us, cs, Ks, bs, os, Zs, Us, Ps, xs, qs, ss)
              }
            } {
              let ks = ns[Es++],
                Qs = ns[Es++];
              if ((128 & ks) > 0 || (128 & Qs) > 0) return void(Es -= 14);
              if (ss < 15) return as(ws, Gs, us, cs, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs);
              let Ms = ns[Es++];
              return (128 & Ms) > 0 ? void(Es -= 15) : as(ws, Gs, us, cs, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms)
            }
          }
        }
      }
    }

    function Xs() {
      let ss, ws = ns[Es++];
      if (ws < 192) ss = ws - 160;
      else switch (ws) {
        case 217:
          ss = ns[Es++];
          break;
        case 218:
          ss = Ps.getUint16(Es), Es += 2;
          break;
        case 219:
          ss = Ps.getUint32(Es), Es += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return ps(ss)
    }

    function As(ss) {
      return ks.copyBuffers ? Uint8Array.prototype.slice.call(ns, Es, Es += ss) : ns.subarray(Es, Es += ss)
    }

    function ds(ss) {
      let ws = ns[Es++];
      if (ls[ws]) {
        let Gs;
        return ls[ws](ns.subarray(Es, Gs = Es += ss), (ss => {
          Es = ss;
          try {
            return Bs()
          } finally {
            Es = Gs
          }
        }))
      }
      throw new Error("Unknown extension type " + ws)
    }
    var is = new Array(4096);

    function sw() {
      let ss = ns[Es++];
      if (!(ss >= 160 && ss < 192)) return Es--, ww(Bs());
      if (ss -= 160, Ms >= Es) return os.slice(Es - Qs, (Es += ss) - Qs);
      if (!(0 == Ms && cs < 180)) return ts(ss);
      let ws, Gs = 4095 & (ss << 5 ^ (ss > 1 ? Ps.getUint16(Es) : ss > 0 ? ns[Es] : 0)),
        us = is[Gs],
        Ks = Es,
        bs = Es + ss - 3,
        Zs = 0;
      if (us && us.bytes == ss) {
        for (; Ks < bs;) {
          if (ws = Ps.getUint32(Ks), ws != us[Zs++]) {
            Ks = 1879048192;
            break
          }
          Ks += 4
        }
        for (bs += 3; Ks < bs;)
          if (ws = ns[Ks++], ws != us[Zs++]) {
            Ks = 1879048192;
            break
          } if (Ks === bs) return Es = Ks, us.string;
        bs -= 3, Ks = Es
      }
      for (us = [], is[Gs] = us, us.bytes = ss; Ks < bs;) ws = Ps.getUint32(Ks), us.push(ws), Ks += 4;
      for (bs += 3; Ks < bs;) ws = ns[Ks++], us.push(ws);
      let Us = ss < 16 ? Ns(ss) : fs(ss);
      return us.string = null != Us ? Us : ts(ss)
    }

    function ww(ss) {
      if ("string" === typeof ss) return ss;
      if ("number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss) return ss.toString();
      if (null == ss) return ss + "";
      if (ks.allowArraysInMapKeys && Array.isArray(ss) && ss.flat().every((ss => ["string", "number", "boolean", "bigint"].includes(typeof ss)))) return ss.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ss)
    }
    const Gw = (ss, ws) => {
      let Gs = Bs().map(ww),
        us = ss;
      void 0 !== ws && (ss = ss < 32 ? -((ws << 5) + ss) : (ws << 5) + ss, Gs.highByte = ws);
      let ns = bs[ss];
      return ns && (ns.isShared || Fs) && ((bs.restoreStructures || (bs.restoreStructures = []))[ss] = ns), bs[ss] = Gs, Gs.read = Ts(Gs, us), Gs.read()
    };
    ls[0] = () => {}, ls[0].noBuffer = !0, ls[66] = ss => {
      let ws = ss.length,
        Gs = BigInt(128 & ss[0] ? ss[0] - 256 : ss[0]);
      for (let us = 1; us < ws; us++) Gs <<= BigInt(8), Gs += BigInt(ss[us]);
      return Gs
    };
    let uw = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    ls[101] = () => {
      let ss = Bs();
      return (uw[ss[0]] || Error)(ss[1], {
        cause: ss[2]
      })
    }, ls[105] = ss => {
      if (!1 === ks.structuredClone) throw new Error("Structured clone extension is disabled");
      let ws = Ps.getUint32(Es - 4);
      Us || (Us = new Map);
      let Gs, us = ns[Es];
      Gs = us >= 144 && us < 160 || 220 == us || 221 == us ? [] : {};
      let cs = {
        target: Gs
      };
      Us.set(ws, cs);
      let Ks = Bs();
      return cs.used ? Object.assign(Gs, Ks) : (cs.target = Ks, Ks)
    }, ls[112] = ss => {
      if (!1 === ks.structuredClone) throw new Error("Structured clone extension is disabled");
      let ws = Ps.getUint32(Es - 4),
        Gs = Us.get(ws);
      return Gs.used = !0, Gs.target
    }, ls[115] = () => new Set(Bs());
    const nw = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ss => ss + "Array"));
    let Ew = "object" === typeof globalThis ? globalThis : window;
    ls[116] = ss => {
      let ws = ss[0],
        Gs = nw[ws];
      if (!Gs) {
        if (16 === ws) {
          let ws = new ArrayBuffer(ss.length - 1);
          return new Uint8Array(ws).set(ss.subarray(1)), ws
        }
        throw new Error("Could not find typed array for code " + ws)
      }
      return new Ew[Gs](Uint8Array.prototype.slice.call(ss, 1).buffer)
    }, ls[120] = () => {
      let ss = Bs();
      return new RegExp(ss[0], ss[1])
    };
    const Jw = [];

    function Kw(ss) {
      ys && ys();
      let ws = cs,
        Gs = Es,
        us = qs,
        Ks = Qs,
        ls = Ms,
        Cs = os,
        ms = xs,
        gs = Us,
        rs = Zs,
        Ds = new Uint8Array(ns.slice(0, cs)),
        zs = bs,
        Os = bs.slice(0, bs.length),
        Is = ks,
        es = Fs,
        Bs = ss();
      return cs = ws, Es = Gs, qs = us, Qs = Ks, Ms = ls, os = Cs, xs = ms, Us = gs, Zs = rs, ns = Ds, Fs = es, (bs = zs).splice(0, bs.length, ...Os), ks = Is, Ps = new DataView(ns.buffer, ns.byteOffset, ns.byteLength), Bs
    }

    function jw() {
      ns = null, Us = null, bs = null
    }
    ls[98] = ss => {
      let ws = (ss[0] << 24) + (ss[1] << 16) + (ss[2] << 8) + ss[3],
        Gs = Es;
      return Es += ws - ss.length, Zs = Jw, (Zs = [Xs(), Xs()]).position0 = 0, Zs.position1 = 0, Zs.postBundlePosition = Es, Es = Gs, Bs()
    }, ls[255] = ss => 4 == ss.length ? new Date(1e3 * (16777216 * ss[0] + (ss[1] << 16) + (ss[2] << 8) + ss[3])) : 8 == ss.length ? new Date(((ss[0] << 22) + (ss[1] << 14) + (ss[2] << 6) + (ss[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ss[3]) + 16777216 * ss[4] + (ss[5] << 16) + (ss[6] << 8) + ss[7])) : 12 == ss.length ? new Date(((ss[0] << 24) + (ss[1] << 16) + (ss[2] << 8) + ss[3]) / 1e6 + 1e3 * ((128 & ss[4] ? -281474976710656 : 0) + 1099511627776 * ss[6] + 4294967296 * ss[7] + 16777216 * ss[8] + (ss[9] << 16) + (ss[10] << 8) + ss[11])) : new Date("invalid");
    const bw = new Array(147);
    for (let JG = 0; JG < 256; JG++) bw[JG] = +("1e" + Math.floor(45.15 - .30103 * JG));
    const ow = Os;
    var Zw = new Os({
      useRecords: !1
    });
    const Uw = Zw.unpack,
      Pw = Zw.unpackMultiple,
      xw = Zw.unpack,
      qw = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let kw, Qw, Mw, lw = new Float32Array(1),
      Cw = new Uint8Array(lw.buffer, 0, 4);

    function mw(ss) {
      lw[0] = ss;
      let ws = bw[(127 & Cw[3]) << 1 | Cw[2] >> 7];
      return (ws * ss + (ss > 0 ? .5 : -.5) | 0) / ws
    }
    try {
      kw = new TextEncoder
    } catch (EG) {}
    const gw = "undefined" !== typeof Buffer,
      rw = gw ? function(ss) {
        return Buffer.allocUnsafeSlow(ss)
      } : Uint8Array,
      Dw = gw ? Buffer : Uint8Array,
      yw = gw ? 4294967296 : 2144337920;
    let Fw, zw, Ow, Iw, ew, Bw = 0,
      Hw = null;
    const Tw = /[\u0080-\uFFFF]/,
      hw = Symbol("record-id");
    class Sw extends Os {
      constructor(ss) {
        let ws, Gs, us, ns;
        super(ss), this.offset = 0;
        let cs = Dw.prototype.utf8Write ? function(ss, ws) {
            return Fw.utf8Write(ss, ws, Fw.byteLength - ws)
          } : !(!kw || !kw.encodeInto) && function(ss, ws) {
            return kw.encodeInto(ss, Fw.subarray(ws)).written
          },
          Es = this;
        ss || (ss = {});
        let Ks = ss && ss.sequential,
          bs = ss.structures || ss.saveStructures,
          os = ss.maxSharedStructures;
        if (null == os && (os = bs ? 32 : 0), os > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ss.structuredClone && void 0 == ss.moreTypes && (this.moreTypes = !0);
        let Zs = ss.maxOwnStructures;
        null == Zs && (Zs = bs ? 32 : 64), this.structures || 0 == ss.useRecords || (this.structures = []);
        let Us = os > 32 || Zs + os > 64,
          Ps = os + 64,
          xs = os + Zs + 64;
        if (xs > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let qs = [],
          ks = 0,
          Qs = 0;
        this.pack = this.encode = function(ss, cs) {
          if (Fw || (Fw = new rw(8192), Ow = Fw.dataView || (Fw.dataView = new DataView(Fw.buffer, 0, 8192)), Bw = 0), Iw = Fw.length - 10, Iw - Bw < 2048 ? (Fw = new rw(Fw.length), Ow = Fw.dataView || (Fw.dataView = new DataView(Fw.buffer, 0, Fw.length)), Iw = Fw.length - 10, Bw = 0) : Bw = Bw + 7 & 2147483640, ws = Bw, cs & wG && (Bw += 255 & cs), ns = Es.structuredClone ? new Map : null, Es.bundleStrings && "string" !== typeof ss ? (Hw = [], Hw.size = 1 / 0) : Hw = null, us = Es.structures, us) {
            us.uninitialized && (us = Es._mergeStructures(Es.getStructures()));
            let ss = us.sharedLength || 0;
            if (ss > os) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + us.sharedLength);
            if (!us.transitions) {
              us.transitions = Object.create(null);
              for (let ws = 0; ws < ss; ws++) {
                let ss = us[ws];
                if (!ss) continue;
                let Gs, ns = us.transitions;
                for (let ws = 0, us = ss.length; ws < us; ws++) {
                  let us = ss[ws];
                  Gs = ns[us], Gs || (Gs = ns[us] = Object.create(null)), ns = Gs
                }
                ns[hw] = ws + 64
              }
              this.lastNamedStructuresLength = ss
            }
            Ks || (us.nextId = ss + 64)
          }
          let bs;
          Gs && (Gs = !1);
          try {
            Es.randomAccessStructure && ss && ss.constructor && ss.constructor === Object ? Os(ss) : Cs(ss);
            let Gs = Hw;
            if (Hw && Vw(ws, Cs, 0), ns && ns.idsToInsert) {
              let ss = ns.idsToInsert.sort(((ss, ws) => ss.offset > ws.offset ? 1 : -1)),
                us = ss.length,
                cs = -1;
              for (; Gs && us > 0;) {
                let ns = ss[--us].offset + ws;
                ns < Gs.stringsPosition + ws && -1 === cs && (cs = 0), ns > Gs.position + ws ? cs >= 0 && (cs += 6) : (cs >= 0 && (Ow.setUint32(Gs.position + ws, Ow.getUint32(Gs.position + ws) + cs), cs = -1), Gs = Gs.previous, us++)
              }
              cs >= 0 && Gs && Ow.setUint32(Gs.position + ws, Ow.getUint32(Gs.position + ws) + cs), Bw += 6 * ss.length, Bw > Iw && ys(Bw), Es.offset = Bw;
              let Ks = function(ss, ws) {
                let Gs, us = 6 * ws.length,
                  ns = ss.length - us;
                for (; Gs = ws.pop();) {
                  let ws = Gs.offset,
                    cs = Gs.id;
                  ss.copyWithin(ws + us, ws, ns), us -= 6;
                  let Es = ws + us;
                  ss[Es++] = 214, ss[Es++] = 105, ss[Es++] = cs >> 24, ss[Es++] = cs >> 16 & 255, ss[Es++] = cs >> 8 & 255, ss[Es++] = 255 & cs, ns = ws
                }
                return ss
              }(Fw.subarray(ws, Bw), ss);
              return ns = null, Ks
            }
            return Es.offset = Bw, cs & iw ? (Fw.start = ws, Fw.end = Bw, Fw) : Fw.subarray(ws, Bw)
          } catch (EG) {
            throw bs = EG, EG
          } finally {
            if (us && (Ms(), Gs && Es.saveStructures)) {
              let Gs = us.sharedLength || 0,
                ns = Fw.subarray(ws, Bw),
                Ks = pw(us, Es);
              if (!bs) return !1 === Es.saveStructures(Ks, Ks.isCompatible) ? Es.pack(ss, cs) : (Es.lastNamedStructuresLength = Gs, Fw.length > 1073741824 && (Fw = null), ns)
            }
            Fw.length > 1073741824 && (Fw = null), cs & sG && (Bw = ws)
          }
        };
        const Ms = () => {
            Qs < 10 && Qs++;
            let ss = us.sharedLength || 0;
            if (us.length > ss && !Ks && (us.length = ss), ks > 1e4) us.transitions = null, Qs = 0, ks = 0, qs.length > 0 && (qs = []);
            else if (qs.length > 0 && !Ks) {
              for (let ss = 0, ws = qs.length; ss < ws; ss++) qs[ss][hw] = 0;
              qs = []
            }
          },
          ls = ss => {
            var ws = ss.length;
            ws < 16 ? Fw[Bw++] = 144 | ws : ws < 65536 ? (Fw[Bw++] = 220, Fw[Bw++] = ws >> 8, Fw[Bw++] = 255 & ws) : (Fw[Bw++] = 221, Ow.setUint32(Bw, ws), Bw += 4);
            for (let Gs = 0; Gs < ws; Gs++) Cs(ss[Gs])
          },
          Cs = ss => {
            Bw > Iw && (Fw = ys(Bw));
            var Gs, us = typeof ss;
            if ("string" === us) {
              let us, ns = ss.length;
              if (Hw && ns >= 4 && ns < 4096) {
                if ((Hw.size += ns) > 21760) {
                  let ss, Gs, us = (Hw[0] ? 3 * Hw[0].length + Hw[1].length : 0) + 10;
                  Bw + us > Iw && (Fw = ys(Bw + us)), Hw.position ? (Gs = Hw, Fw[Bw] = 200, Bw += 3, Fw[Bw++] = 98, ss = Bw - ws, Bw += 4, Vw(ws, Cs, 0), Ow.setUint16(ss + ws - 3, Bw - ws - ss)) : (Fw[Bw++] = 214, Fw[Bw++] = 98, ss = Bw - ws, Bw += 4), Hw = ["", ""], Hw.previous = Gs, Hw.size = 0, Hw.position = ss
                }
                let Gs = Tw.test(ss);
                return Hw[Gs ? 0 : 1] += ss, Fw[Bw++] = 193, void Cs(Gs ? -ns : ns)
              }
              us = ns < 32 ? 1 : ns < 256 ? 2 : ns < 65536 ? 3 : 5;
              let Es = 3 * ns;
              if (Bw + Es > Iw && (Fw = ys(Bw + Es)), ns < 64 || !cs) {
                let ws, cs, Es, Ks = Bw + us;
                for (ws = 0; ws < ns; ws++) cs = ss.charCodeAt(ws), cs < 128 ? Fw[Ks++] = cs : cs < 2048 ? (Fw[Ks++] = cs >> 6 | 192, Fw[Ks++] = 63 & cs | 128) : 55296 === (64512 & cs) && 56320 === (64512 & (Es = ss.charCodeAt(ws + 1))) ? (cs = 65536 + ((1023 & cs) << 10) + (1023 & Es), ws++, Fw[Ks++] = cs >> 18 | 240, Fw[Ks++] = cs >> 12 & 63 | 128, Fw[Ks++] = cs >> 6 & 63 | 128, Fw[Ks++] = 63 & cs | 128) : (Fw[Ks++] = cs >> 12 | 224, Fw[Ks++] = cs >> 6 & 63 | 128, Fw[Ks++] = 63 & cs | 128);
                Gs = Ks - Bw - us
              } else Gs = cs(ss, Bw + us);
              Gs < 32 ? Fw[Bw++] = 160 | Gs : Gs < 256 ? (us < 2 && Fw.copyWithin(Bw + 2, Bw + 1, Bw + 1 + Gs), Fw[Bw++] = 217, Fw[Bw++] = Gs) : Gs < 65536 ? (us < 3 && Fw.copyWithin(Bw + 3, Bw + 2, Bw + 2 + Gs), Fw[Bw++] = 218, Fw[Bw++] = Gs >> 8, Fw[Bw++] = 255 & Gs) : (us < 5 && Fw.copyWithin(Bw + 5, Bw + 3, Bw + 3 + Gs), Fw[Bw++] = 219, Ow.setUint32(Bw, Gs), Bw += 4), Bw += Gs
            } else if ("number" === us)
              if (ss >>> 0 === ss) ss < 32 || ss < 128 && !1 === this.useRecords || ss < 64 && !this.randomAccessStructure ? Fw[Bw++] = ss : ss < 256 ? (Fw[Bw++] = 204, Fw[Bw++] = ss) : ss < 65536 ? (Fw[Bw++] = 205, Fw[Bw++] = ss >> 8, Fw[Bw++] = 255 & ss) : (Fw[Bw++] = 206, Ow.setUint32(Bw, ss), Bw += 4);
              else if ((ss | 0) === ss) ss >= -32 ? Fw[Bw++] = 256 + ss : ss >= -128 ? (Fw[Bw++] = 208, Fw[Bw++] = ss + 256) : ss >= -32768 ? (Fw[Bw++] = 209, Ow.setInt16(Bw, ss), Bw += 2) : (Fw[Bw++] = 210, Ow.setInt32(Bw, ss), Bw += 4);
            else {
              let ws;
              if ((ws = this.useFloat32) > 0 && ss < 4294967296 && ss >= -2147483648) {
                let Gs;
                if (Fw[Bw++] = 202, Ow.setFloat32(Bw, ss), ws < 4 || ((Gs = ss * bw[(127 & Fw[Bw]) << 1 | Fw[Bw + 1] >> 7]) | 0) === Gs) return void(Bw += 4);
                Bw--
              }
              Fw[Bw++] = 203, Ow.setFloat64(Bw, ss), Bw += 8
            } else if ("object" === us || "function" === us)
              if (ss) {
                if (ns) {
                  let Gs = ns.get(ss);
                  if (Gs) {
                    if (!Gs.id) {
                      let ss = ns.idsToInsert || (ns.idsToInsert = []);
                      Gs.id = ss.push(Gs)
                    }
                    return Fw[Bw++] = 214, Fw[Bw++] = 112, Ow.setUint32(Bw, Gs.id), void(Bw += 4)
                  }
                  ns.set(ss, {
                    offset: Bw - ws
                  })
                }
                let cs = ss.constructor;
                if (cs === Object) Ds(ss);
                else if (cs === Array) ls(ss);
                else if (cs === Map)
                  if (this.mapAsEmptyObject) Fw[Bw++] = 128;
                  else {
                    (Gs = ss.size) < 16 ? Fw[Bw++] = 128 | Gs : Gs < 65536 ? (Fw[Bw++] = 222, Fw[Bw++] = Gs >> 8, Fw[Bw++] = 255 & Gs) : (Fw[Bw++] = 223, Ow.setUint32(Bw, Gs), Bw += 4);
                    for (let [ws, Gs] of ss) Cs(ws), Cs(Gs)
                  }
                else {
                  for (let ws = 0, Gs = Qw.length; ws < Gs; ws++) {
                    if (ss instanceof Mw[ws]) {
                      let Gs = Qw[ws];
                      if (Gs.write) {
                        Gs.type && (Fw[Bw++] = 212, Fw[Bw++] = Gs.type, Fw[Bw++] = 0);
                        let ws = Gs.write.call(this, ss);
                        return void(ws === ss ? Array.isArray(ss) ? ls(ss) : Ds(ss) : Cs(ws))
                      }
                      let us, ns = Fw,
                        cs = Ow,
                        Es = Bw;
                      Fw = null;
                      try {
                        us = Gs.pack.call(this, ss, (ss => (Fw = ns, ns = null, Bw += ss, Bw > Iw && ys(Bw), {
                          target: Fw,
                          targetView: Ow,
                          position: Bw - ss
                        })), Cs)
                      } finally {
                        ns && (Fw = ns, Ow = cs, Bw = Es, Iw = Fw.length - 10)
                      }
                      return void(us && (us.length + Bw > Iw && ys(us.length + Bw), Bw = Ww(us, Fw, Bw, Gs.type)))
                    }
                  }
                  if (Array.isArray(ss)) ls(ss);
                  else {
                    if (ss.toJSON) {
                      const ws = ss.toJSON();
                      if (ws !== ss) return Cs(ws)
                    }
                    if ("function" === us) return Cs(this.writeFunction && this.writeFunction(ss));
                    Ds(ss)
                  }
                }
              } else Fw[Bw++] = 192;
            else if ("boolean" === us) Fw[Bw++] = ss ? 195 : 194;
            else if ("bigint" === us) {
              if (ss < BigInt(1) << BigInt(63) && ss >= -(BigInt(1) << BigInt(63))) Fw[Bw++] = 211, Ow.setBigInt64(Bw, ss);
              else if (ss < BigInt(1) << BigInt(64) && ss > 0) Fw[Bw++] = 207, Ow.setBigUint64(Bw, ss);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return Cs(ss.toString());
                  if (this.useBigIntExtension && ss < BigInt(2) ** BigInt(1023) && ss > -(BigInt(2) ** BigInt(1023))) {
                    Fw[Bw++] = 199, Bw++, Fw[Bw++] = 66;
                    let ws, Gs = [];
                    do {
                      let us = ss & BigInt(255);
                      ws = (us & BigInt(128)) === (ss < BigInt(0) ? BigInt(128) : BigInt(0)), Gs.push(us), ss >>= BigInt(8)
                    } while (ss !== BigInt(0) && ss !== BigInt(-1) || !ws);
                    Fw[Bw - 2] = Gs.length;
                    for (let ss = Gs.length; ss > 0;) Fw[Bw++] = Number(Gs[--ss]);
                    return
                  }
                  throw new RangeError(ss + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Fw[Bw++] = 203, Ow.setFloat64(Bw, Number(ss))
              }
              Bw += 8
            } else {
              if ("undefined" !== us) throw new Error("Unknown type: " + us);
              this.encodeUndefinedAsNil ? Fw[Bw++] = 192 : (Fw[Bw++] = 212, Fw[Bw++] = 0, Fw[Bw++] = 0)
            }
          },
          ms = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ss => {
            let ws;
            if (this.skipValues) {
              ws = [];
              for (let Gs in ss) "function" === typeof ss.hasOwnProperty && !ss.hasOwnProperty(Gs) || this.skipValues.includes(ss[Gs]) || ws.push(Gs)
            } else ws = Object.keys(ss);
            let Gs, us = ws.length;
            if (us < 16 ? Fw[Bw++] = 128 | us : us < 65536 ? (Fw[Bw++] = 222, Fw[Bw++] = us >> 8, Fw[Bw++] = 255 & us) : (Fw[Bw++] = 223, Ow.setUint32(Bw, us), Bw += 4), this.coercibleKeyAsNumber)
              for (let ns = 0; ns < us; ns++) {
                Gs = ws[ns];
                let us = Number(Gs);
                Cs(isNaN(us) ? Gs : us), Cs(ss[Gs])
              } else
                for (let ns = 0; ns < us; ns++) Cs(Gs = ws[ns]), Cs(ss[Gs])
          } : ss => {
            Fw[Bw++] = 222;
            let Gs = Bw - ws;
            Bw += 2;
            let us = 0;
            for (let ws in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(ws)) && (Cs(ws), Cs(ss[ws]), us++);
            if (us > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Fw[Gs++ + ws] = us >> 8, Fw[Gs + ws] = 255 & us
          },
          gs = !1 === this.useRecords ? ms : ss.progressiveRecords && !Us ? ss => {
            let Gs, ns, cs = us.transitions || (us.transitions = Object.create(null)),
              Es = Bw++ - ws;
            for (let Ks in ss)
              if ("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(Ks)) {
                if (Gs = cs[Ks], Gs) cs = Gs;
                else {
                  let bs = Object.keys(ss),
                    os = cs;
                  cs = us.transitions;
                  let Zs = 0;
                  for (let ss = 0, ws = bs.length; ss < ws; ss++) {
                    let ws = bs[ss];
                    Gs = cs[ws], Gs || (Gs = cs[ws] = Object.create(null), Zs++), cs = Gs
                  }
                  Es + ws + 1 == Bw ? (Bw--, Fs(cs, bs, Zs)) : zs(cs, bs, Es, Zs), ns = !0, cs = os[Ks]
                }
                Cs(ss[Ks])
              } if (!ns) {
              let Gs = cs[hw];
              Gs ? Fw[Es + ws] = Gs : zs(cs, Object.keys(ss), Es, 0)
            }
          } : ss => {
            let ws, Gs = us.transitions || (us.transitions = Object.create(null)),
              ns = 0;
            for (let us in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(us)) && (ws = Gs[us], ws || (ws = Gs[us] = Object.create(null), ns++), Gs = ws);
            let cs = Gs[hw];
            cs ? cs >= 96 && Us ? (Fw[Bw++] = 96 + (31 & (cs -= 96)), Fw[Bw++] = cs >> 5) : Fw[Bw++] = cs : Fs(Gs, Gs.__keys__ || Object.keys(ss), ns);
            for (let us in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(us)) && Cs(ss[us])
          },
          rs = "function" == typeof this.useRecords && this.useRecords,
          Ds = rs ? ss => {
            rs(ss) ? gs(ss) : ms(ss)
          } : gs,
          ys = ss => {
            let Gs;
            if (ss > 16777216) {
              if (ss - ws > yw) throw new Error("Packed buffer would be larger than maximum buffer size");
              Gs = Math.min(yw, 4096 * Math.round(Math.max((ss - ws) * (ss > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Gs = 1 + (Math.max(ss - ws << 2, Fw.length - 1) >> 12) << 12;
            let us = new rw(Gs);
            return Ow = us.dataView || (us.dataView = new DataView(us.buffer, 0, Gs)), ss = Math.min(ss, Fw.length), Fw.copy ? Fw.copy(us, 0, ws, ss) : us.set(Fw.slice(ws, ss)), Bw -= ws, ws = 0, Iw = us.length - 10, Fw = us
          },
          Fs = (ss, ws, ns) => {
            let cs = us.nextId;
            cs || (cs = 64), cs < Ps && this.shouldShareStructure && !this.shouldShareStructure(ws) ? (cs = us.nextOwnId, cs < xs || (cs = Ps), us.nextOwnId = cs + 1) : (cs >= xs && (cs = Ps), us.nextId = cs + 1);
            let Es = ws.highByte = cs >= 96 && Us ? cs - 96 >> 5 : -1;
            ss[hw] = cs, ss.__keys__ = ws, us[cs - 64] = ws, cs < Ps ? (ws.isShared = !0, us.sharedLength = cs - 63, Gs = !0, Es >= 0 ? (Fw[Bw++] = 96 + (31 & cs), Fw[Bw++] = Es) : Fw[Bw++] = cs) : (Es >= 0 ? (Fw[Bw++] = 213, Fw[Bw++] = 114, Fw[Bw++] = 96 + (31 & cs), Fw[Bw++] = Es) : (Fw[Bw++] = 212, Fw[Bw++] = 114, Fw[Bw++] = cs), ns && (ks += Qs * ns), qs.length >= Zs && (qs.shift()[hw] = 0), qs.push(ss), Cs(ws))
          },
          zs = (ss, Gs, us, ns) => {
            let cs = Fw,
              Es = Bw,
              Ks = Iw,
              bs = ws;
            Fw = zw, Bw = 0, ws = 0, Fw || (zw = Fw = new rw(8192)), Iw = Fw.length - 10, Fs(ss, Gs, ns), zw = Fw;
            let os = Bw;
            if (Fw = cs, Bw = Es, Iw = Ks, ws = bs, os > 1) {
              let ss = Bw + os - 1;
              ss > Iw && ys(ss);
              let Gs = us + ws;
              Fw.copyWithin(Gs + os, Gs + 1, Bw), Fw.set(zw.slice(0, os), Gs), Bw = ss
            } else Fw[us + ws] = zw[0]
          },
          Os = ss => {
            let ns = ew(ss, Fw, ws, Bw, us, ys, ((ss, ws, us) => {
              if (us) return Gs = !0;
              Bw = ws;
              let ns = Fw;
              return Cs(ss), Ms(), ns !== Fw ? {
                position: Bw,
                targetView: Ow,
                target: Fw
              } : Bw
            }), this);
            if (0 === ns) return Ds(ss);
            Bw = ns
          }
      }
      useBuffer(ss) {
        Fw = ss, Ow = Fw.dataView || (Fw.dataView = new DataView(Fw.buffer, Fw.byteOffset, Fw.byteLength)), Bw = 0
      }
      set position(ss) {
        Bw = ss
      }
      get position() {
        return Bw
      }
      set buffer(ss) {
        Fw = ss
      }
      get buffer() {
        return Fw
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function tw(ss, ws, Gs, us) {
      let ns = ss.byteLength;
      if (ns + 1 < 256) {
        var {
          target: cs,
          position: Es
        } = Gs(4 + ns);
        cs[Es++] = 199, cs[Es++] = ns + 1
      } else if (ns + 1 < 65536) {
        var {
          target: cs,
          position: Es
        } = Gs(5 + ns);
        cs[Es++] = 200, cs[Es++] = ns + 1 >> 8, cs[Es++] = ns + 1 & 255
      } else {
        var {
          target: cs,
          position: Es,
          targetView: Ks
        } = Gs(7 + ns);
        cs[Es++] = 201, Ks.setUint32(Es, ns + 1), Es += 4
      }
      cs[Es++] = 116, cs[Es++] = ws, ss.buffer || (ss = new Uint8Array(ss)), cs.set(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength), Es)
    }

    function Rw(ss, ws) {
      let Gs = ss.byteLength;
      var us, ns;
      if (Gs < 256) {
        var {
          target: us,
          position: ns
        } = ws(Gs + 2);
        us[ns++] = 196, us[ns++] = Gs
      } else if (Gs < 65536) {
        var {
          target: us,
          position: ns
        } = ws(Gs + 3);
        us[ns++] = 197, us[ns++] = Gs >> 8, us[ns++] = 255 & Gs
      } else {
        var {
          target: us,
          position: ns,
          targetView: cs
        } = ws(Gs + 5);
        us[ns++] = 198, cs.setUint32(ns, Gs), ns += 4
      }
      us.set(ss, ns)
    }

    function Ww(ss, ws, Gs, us) {
      let ns = ss.length;
      switch (ns) {
        case 1:
          ws[Gs++] = 212;
          break;
        case 2:
          ws[Gs++] = 213;
          break;
        case 4:
          ws[Gs++] = 214;
          break;
        case 8:
          ws[Gs++] = 215;
          break;
        case 16:
          ws[Gs++] = 216;
          break;
        default:
          ns < 256 ? (ws[Gs++] = 199, ws[Gs++] = ns) : ns < 65536 ? (ws[Gs++] = 200, ws[Gs++] = ns >> 8, ws[Gs++] = 255 & ns) : (ws[Gs++] = 201, ws[Gs++] = ns >> 24, ws[Gs++] = ns >> 16 & 255, ws[Gs++] = ns >> 8 & 255, ws[Gs++] = 255 & ns)
      }
      return ws[Gs++] = us, ws.set(ss, Gs), Gs += ns
    }

    function Vw(ss, ws, Gs) {
      if (Hw.length > 0) {
        Ow.setUint32(Hw.position + ss, Bw + Gs - Hw.position - ss), Hw.stringsPosition = Bw - ss;
        let us = Hw;
        Hw = null, ws(us[0]), ws(us[1])
      }
    }

    function Lw(ss) {
      if (ss.Class) {
        if (!ss.pack && !ss.write) throw new Error("Extension has no pack or write function");
        if (ss.pack && !ss.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Mw.unshift(ss.Class), Qw.unshift(ss)
      }! function(ss) {
        ss.unpack ? ls[ss.type] = ss.unpack : ls[ss.type] = ss
      }(ss)
    }

    function pw(ss, ws) {
      return ss.isCompatible = ss => {
        let Gs = !ss || (ws.lastNamedStructuresLength || 0) === ss.length;
        return Gs || ws._mergeStructures(ss), Gs
      }, ss
    }
    Mw = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, ms], Qw = [{
      pack(ss, ws, Gs) {
        let us = ss.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ss.getMilliseconds()) && us >= 0 && us < 4294967296) {
          let {
            target: ss,
            targetView: Gs,
            position: ns
          } = ws(6);
          ss[ns++] = 214, ss[ns++] = 255, Gs.setUint32(ns, us)
        } else if (us > 0 && us < 4294967296) {
          let {
            target: Gs,
            targetView: ns,
            position: cs
          } = ws(10);
          Gs[cs++] = 215, Gs[cs++] = 255, ns.setUint32(cs, 4e6 * ss.getMilliseconds() + (us / 1e3 / 4294967296 | 0)), ns.setUint32(cs + 4, us)
        } else if (isNaN(us)) {
          if (this.onInvalidDate) return ws(0), Gs(this.onInvalidDate());
          let {
            target: ss,
            targetView: us,
            position: ns
          } = ws(3);
          ss[ns++] = 212, ss[ns++] = 255, ss[ns++] = 255
        } else {
          let {
            target: Gs,
            targetView: ns,
            position: cs
          } = ws(15);
          Gs[cs++] = 199, Gs[cs++] = 12, Gs[cs++] = 255, ns.setUint32(cs, 1e6 * ss.getMilliseconds()), ns.setBigInt64(cs + 4, BigInt(Math.floor(us)))
        }
      }
    }, {
      pack(ss, ws, Gs) {
        if (this.setAsEmptyObject) return ws(0), Gs({});
        let us = Array.from(ss),
          {
            target: ns,
            position: cs
          } = ws(this.moreTypes ? 3 : 0);
        this.moreTypes && (ns[cs++] = 212, ns[cs++] = 115, ns[cs++] = 0), Gs(us)
      }
    }, {
      pack(ss, ws, Gs) {
        let {
          target: us,
          position: ns
        } = ws(this.moreTypes ? 3 : 0);
        this.moreTypes && (us[ns++] = 212, us[ns++] = 101, us[ns++] = 0), Gs([ss.name, ss.message, ss.cause])
      }
    }, {
      pack(ss, ws, Gs) {
        let {
          target: us,
          position: ns
        } = ws(this.moreTypes ? 3 : 0);
        this.moreTypes && (us[ns++] = 212, us[ns++] = 120, us[ns++] = 0), Gs([ss.source, ss.flags])
      }
    }, {
      pack(ss, ws) {
        this.moreTypes ? tw(ss, 16, ws) : Rw(gw ? Buffer.from(ss) : new Uint8Array(ss), ws)
      }
    }, {
      pack(ss, ws) {
        let Gs = ss.constructor;
        Gs !== Dw && this.moreTypes ? tw(ss, nw.indexOf(Gs.name), ws) : Rw(ss, ws)
      }
    }, {
      pack(ss, ws) {
        let {
          target: Gs,
          position: us
        } = ws(1);
        Gs[us] = 193
      }
    }];
    let vw = new Sw({
      useRecords: !1
    });
    const Yw = vw.pack,
      aw = vw.pack,
      fw = Sw,
      {
        NEVER: Nw,
        ALWAYS: Xw,
        DECIMAL_ROUND: Aw,
        DECIMAL_FIT: dw
      } = qw,
      iw = 512,
      sG = 1024,
      wG = 2048;
    const GG = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ss || "object" !== typeof ss) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Gs = new Os(ws);
        let us;
        const ns = ss => {
          let ws;
          us && (ss = Buffer.concat([us, ss]), us = void 0);
          try {
            ws = Gs.unpackMultiple(ss)
          } catch (ns) {
            if (!ns.incomplete) throw ns;
            us = ss.slice(ns.lastPosition), ws = ns.values
          }
          return ws
        };
        return "function" === typeof ss[Symbol.iterator] ? function*() {
          for (const ws of ss) yield* ns(ws)
        }() : "function" === typeof ss[Symbol.asyncIterator] ? async function*() {
          for await (const ws of ss) yield* ns(ws)
        }(): void 0
      },
      uG = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ss && "object" === typeof ss) {
          if ("function" === typeof ss[Symbol.iterator]) return function*(ss, ws) {
            const Gs = new Sw(ws);
            for (const us of ss) yield Gs.pack(us)
          }(ss, ws);
          if ("function" === typeof ss.then || "function" === typeof ss[Symbol.asyncIterator]) return async function*(ss, ws) {
            const Gs = new Sw(ws);
            for await (const us of ss) yield Gs.pack(us)
          }(ss, ws);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      nG = !1,
      cG = !0
  },
  11761: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      $changes: () => ks,
      $childType: () => Qs,
      $decoder: () => Zs,
      $deleteByIndex: () => xs,
      $encoder: () => os,
      $filter: () => Us,
      $getByIndex: () => Ps,
      $numFields: () => zs,
      $refId: () => Ks,
      $track: () => bs,
      $values: () => gs,
      ArraySchema: () => cu,
      Callbacks: () => cn,
      ChangeTree: () => BG,
      CollectionSchema: () => Ku,
      Decoder: () => Au,
      Encoder: () => au,
      FieldBuilder: () => ou,
      MapSchema: () => Ju,
      Metadata: () => Aw,
      OPERATION: () => ns,
      Reflection: () => wn,
      ReflectionField: () => iu,
      ReflectionType: () => sn,
      Root: () => Hu,
      Schema: () => eu,
      SetSchema: () => ju,
      StateCallbackStrategy: () => nn,
      StateView: () => Ru,
      StreamSchema: () => bu,
      TypeContext: () => pw,
      createPool: () => Jn,
      decode: () => mw,
      decodeKeyValueOperation: () => iG,
      decodeSchemaOperation: () => dG,
      defineCustomTypes: () => yw,
      defineTypes: () => zu,
      deprecated: () => yu,
      dumpChanges: () => Iu,
      encode: () => uw,
      encodeArray: () => VG,
      encodeIndexedEntry: () => RG,
      encodeKeyValueOperation: () => WG,
      encodeMapEntry: () => tG,
      encodeSchemaOperation: () => SG,
      IP: () => Qu,
      fullStateOnly: () => mu,
      getDecoderStateCallbacks: () => Gn,
      getEncodeDescriptor: () => uG,
      getRawChangesCallback: () => un,
      isBuilder: () => Zu,
      patchOnly: () => Cu,
      registerType: () => Dw,
      schema: () => Ou,
      t: () => qu,
      type: () => gu,
      unreliable: () => lu,
      view: () => Mu
    });
    const us = 255;
    var ns;

    function cs(ss) {
      Object.defineProperty(ss, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ss) {
      ss[ss.ADD = 128] = "ADD", ss[ss.REPLACE = 0] = "REPLACE", ss[ss.DELETE = 64] = "DELETE", ss[ss.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ss[ss.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ss[ss.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ss[ss.CLEAR = 10] = "CLEAR", ss[ss.REVERSE = 15] = "REVERSE", ss[ss.MOVE = 32] = "MOVE", ss[ss.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ss[ss.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(ns || (ns = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Es = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ss = "colyseus.symbolRegistry",
        ws = Es[ss] || (Es[ss] = Object.create(null));
      Symbol.for = function(ss) {
        return ws[ss] || (ws[ss] = Symbol(ss))
      }, Symbol.keyFor = function(ss) {
        for (const Gs in ws)
          if (ws[Gs] === ss) return Gs
      }
    }
    const Ks = Symbol.for("$refId"),
      bs = "~track",
      os = "~encoder",
      Zs = "~decoder",
      Us = "~filter",
      Ps = "~getByIndex",
      xs = "~deleteByIndex",
      qs = "~resyncPrune",
      ks = Symbol.for("$changes"),
      Qs = Symbol.for("$childType"),
      Ms = Symbol.for("$proxyTarget"),
      ls = "~onEncodeEnd",
      Cs = "~reset",
      ms = "~onDecodeEnd",
      gs = Symbol.for("$values"),
      rs = "~builder",
      Ds = "~descriptors",
      ys = "~__encodeDescriptor",
      Fs = "~encoders",
      zs = "~__numFields",
      Os = "~__refTypeFieldIndexes",
      Is = "~__viewFieldIndexes",
      es = "$__fieldIndexesByViewTag",
      Bs = "~__unreliableFieldIndexes",
      Hs = "~__patchOnlyFieldIndexes",
      Ts = "~__fullSyncSkipIndexes",
      hs = "~__fullStateOnlyFieldIndexes",
      Ss = "~__streamFieldIndexes",
      ts = "~__streamPriorities";
    let Rs;
    try {
      Rs = new TextEncoder
    } catch (Kn) {}
    const Ws = new ArrayBuffer(8),
      Vs = new Int32Array(Ws),
      Ls = new Float32Array(Ws),
      ps = new Float64Array(Ws),
      vs = new BigInt64Array(Ws),
      Ys = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ss, ws) {
        for (var Gs = 0, us = 0, ns = 0, cs = ss.length; ns < cs; ns++)(Gs = ss.charCodeAt(ns)) < 128 ? us += 1 : Gs < 2048 ? us += 2 : Gs < 55296 || Gs >= 57344 ? us += 3 : (ns++, us += 4);
        return us
      };

    function as(ss, ws, Gs) {
      for (var us = 0, ns = 0, cs = ws.length; ns < cs; ns++)(us = ws.charCodeAt(ns)) < 128 ? ss[Gs.offset++] = us : us < 2048 ? (ss[Gs.offset] = 192 | us >> 6, ss[Gs.offset + 1] = 128 | 63 & us, Gs.offset += 2) : us < 55296 || us >= 57344 ? (ss[Gs.offset] = 224 | us >> 12, ss[Gs.offset + 1] = 128 | us >> 6 & 63, ss[Gs.offset + 2] = 128 | 63 & us, Gs.offset += 3) : (ns++, us = 65536 + ((1023 & us) << 10 | 1023 & ws.charCodeAt(ns)), ss[Gs.offset] = 240 | us >> 18, ss[Gs.offset + 1] = 128 | us >> 12 & 63, ss[Gs.offset + 2] = 128 | us >> 6 & 63, ss[Gs.offset + 3] = 128 | 63 & us, Gs.offset += 4)
    }

    function fs(ss, ws, Gs) {
      ss[Gs.offset++] = 255 & ws
    }

    function Ns(ss, ws, Gs) {
      ss[Gs.offset++] = 255 & ws, ss[Gs.offset++] = ws >> 8 & 255
    }

    function Xs(ss, ws, Gs) {
      ss[Gs.offset++] = 255 & ws, ss[Gs.offset++] = ws >> 8 & 255
    }

    function As(ss, ws, Gs) {
      ss[Gs.offset++] = 255 & ws, ss[Gs.offset++] = ws >> 8 & 255, ss[Gs.offset++] = ws >> 16 & 255, ss[Gs.offset++] = ws >> 24 & 255
    }

    function ds(ss, ws, Gs) {
      const us = ws >> 24,
        ns = ws >> 16,
        cs = ws >> 8,
        Es = ws;
      ss[Gs.offset++] = 255 & Es, ss[Gs.offset++] = 255 & cs, ss[Gs.offset++] = 255 & ns, ss[Gs.offset++] = 255 & us
    }

    function is(ss, ws, Gs) {
      const us = Math.floor(ws / Math.pow(2, 32));
      ds(ss, ws >>> 0, Gs), ds(ss, us, Gs)
    }

    function sw(ss, ws, Gs) {
      const us = ws / Math.pow(2, 32) | 0;
      ds(ss, ws >>> 0, Gs), ds(ss, us, Gs)
    }

    function ww(ss, ws, Gs) {
      Ls[0] = ws, As(ss, Vs[0], Gs)
    }

    function Gw(ss, ws, Gs) {
      ps[0] = ws, As(ss, Vs[0], Gs), As(ss, Vs[1], Gs)
    }
    const uw = {
        int8: fs,
        uint8: function(ss, ws, Gs) {
          ss[Gs.offset++] = 255 & ws
        },
        int16: Ns,
        uint16: Xs,
        int32: As,
        uint32: ds,
        int64: is,
        uint64: sw,
        bigint64: function(ss, ws, Gs) {
          vs[0] = BigInt.asIntN(64, ws), As(ss, Vs[0], Gs), As(ss, Vs[1], Gs)
        },
        biguint64: function(ss, ws, Gs) {
          vs[0] = BigInt.asIntN(64, ws), As(ss, Vs[0], Gs), As(ss, Vs[1], Gs)
        },
        float32: ww,
        float64: Gw,
        boolean: function(ss, ws, Gs) {
          ss[Gs.offset++] = ws ? 1 : 0
        },
        string: function(ss, ws, Gs) {
          ws || (ws = "");
          let us = Ys(ws, "utf8"),
            ns = 0;
          if (us < 32) ss[Gs.offset++] = 160 | us, ns = 1;
          else if (us < 256) ss[Gs.offset++] = 217, ss[Gs.offset++] = us, ns = 2;
          else if (us < 65536) ss[Gs.offset++] = 218, Xs(ss, us, Gs), ns = 3;
          else {
            if (!(us < 4294967296)) throw new Error("String too long");
            ss[Gs.offset++] = 219, ds(ss, us, Gs), ns = 5
          }
          return as(ss, ws, Gs), ns + us
        },
        number: function ss(ws, Gs, us) {
          return isNaN(Gs) ? ss(ws, 0, us) : isFinite(Gs) ? Gs !== (0 | Gs) ? Math.abs(Gs) <= 34028235e31 && (Ls[0] = Gs, Math.abs(Math.abs(Ls[0]) - Math.abs(Gs)) < 1e-4) ? (ws[us.offset++] = 202, ww(ws, Gs, us), 5) : (ws[us.offset++] = 203, Gw(ws, Gs, us), 9) : Gs >= 0 ? Gs < 128 ? (ws[us.offset++] = 255 & Gs, 1) : Gs < 256 ? (ws[us.offset++] = 204, ws[us.offset++] = 255 & Gs, 2) : Gs < 65536 ? (ws[us.offset++] = 205, Xs(ws, Gs, us), 3) : Gs < 4294967296 ? (ws[us.offset++] = 206, ds(ws, Gs, us), 5) : (ws[us.offset++] = 207, sw(ws, Gs, us), 9) : Gs >= -32 ? (ws[us.offset++] = 224 | Gs + 32, 1) : Gs >= -128 ? (ws[us.offset++] = 208, fs(ws, Gs, us), 2) : Gs >= -32768 ? (ws[us.offset++] = 209, Ns(ws, Gs, us), 3) : Gs >= -2147483648 ? (ws[us.offset++] = 210, As(ws, Gs, us), 5) : (ws[us.offset++] = 211, is(ws, Gs, us), 9) : ss(ws, Gs > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, us)
        },
        utf8Write: as,
        utf8Length: Ys
      },
      nw = new ArrayBuffer(8),
      Ew = new Int32Array(nw),
      Jw = new Float32Array(nw),
      Kw = new Float64Array(nw),
      jw = new BigUint64Array(nw),
      bw = new BigInt64Array(nw);

    function ow(ss, ws, Gs) {
      Gs > ss.length - ws.offset && (Gs = ss.length - ws.offset);
      for (var us = "", ns = 0, cs = ws.offset, Es = ws.offset + Gs; cs < Es; cs++) {
        var Ks = ss[cs];
        if (0 !== (128 & Ks))
          if (192 !== (224 & Ks))
            if (224 !== (240 & Ks)) {
              if (240 !== (248 & Ks)) {
                console.error("decode.utf8Read(): Invalid byte " + Ks + " at offset " + cs + ". Skip to end of string: " + (ws.offset + Gs));
                break
              }(ns = (7 & Ks) << 18 | (63 & ss[++cs]) << 12 | (63 & ss[++cs]) << 6 | 63 & ss[++cs]) >= 65536 ? (ns -= 65536, us += String.fromCharCode(55296 + (ns >>> 10), 56320 + (1023 & ns))) : us += String.fromCharCode(ns)
            } else us += String.fromCharCode((15 & Ks) << 12 | (63 & ss[++cs]) << 6 | 63 & ss[++cs]);
        else us += String.fromCharCode((31 & Ks) << 6 | 63 & ss[++cs]);
        else us += String.fromCharCode(Ks)
      }
      return ws.offset += Gs, us
    }

    function Zw(ss, ws) {
      return Uw(ss, ws) << 24 >> 24
    }

    function Uw(ss, ws) {
      return ss[ws.offset++]
    }

    function Pw(ss, ws) {
      return xw(ss, ws) << 16 >> 16
    }

    function xw(ss, ws) {
      return ss[ws.offset++] | ss[ws.offset++] << 8
    }

    function qw(ss, ws) {
      return ss[ws.offset++] | ss[ws.offset++] << 8 | ss[ws.offset++] << 16 | ss[ws.offset++] << 24
    }

    function kw(ss, ws) {
      return qw(ss, ws) >>> 0
    }

    function Qw(ss, ws) {
      return Ew[0] = qw(ss, ws), Jw[0]
    }

    function Mw(ss, ws) {
      return Ew[0] = qw(ss, ws), Ew[1] = qw(ss, ws), Kw[0]
    }

    function lw(ss, ws) {
      const Gs = kw(ss, ws);
      return qw(ss, ws) * Math.pow(2, 32) + Gs
    }

    function Cw(ss, ws) {
      const Gs = kw(ss, ws);
      return kw(ss, ws) * Math.pow(2, 32) + Gs
    }
    const mw = {
        utf8Read: ow,
        int8: Zw,
        uint8: Uw,
        int16: Pw,
        uint16: xw,
        int32: qw,
        uint32: kw,
        float32: Qw,
        float64: Mw,
        int64: lw,
        uint64: Cw,
        bigint64: function(ss, ws) {
          return Ew[0] = qw(ss, ws), Ew[1] = qw(ss, ws), bw[0]
        },
        biguint64: function(ss, ws) {
          return Ew[0] = qw(ss, ws), Ew[1] = qw(ss, ws), jw[0]
        },
        boolean: function(ss, ws) {
          return Uw(ss, ws) > 0
        },
        string: function(ss, ws) {
          const Gs = ss[ws.offset++];
          let us;
          return Gs < 192 ? us = 31 & Gs : 217 === Gs ? us = Uw(ss, ws) : 218 === Gs ? us = xw(ss, ws) : 219 === Gs && (us = kw(ss, ws)), ow(ss, ws, us)
        },
        number: function(ss, ws) {
          const Gs = ss[ws.offset++];
          return Gs < 128 ? Gs : 202 === Gs ? Qw(ss, ws) : 203 === Gs ? Mw(ss, ws) : 204 === Gs ? Uw(ss, ws) : 205 === Gs ? xw(ss, ws) : 206 === Gs ? kw(ss, ws) : 207 === Gs ? Cw(ss, ws) : 208 === Gs ? Zw(ss, ws) : 209 === Gs ? Pw(ss, ws) : 210 === Gs ? qw(ss, ws) : 211 === Gs ? lw(ss, ws) : Gs > 223 ? -1 * (255 - Gs + 1) : void 0
        },
        stringCheck: function(ss, ws) {
          const Gs = ss[ws.offset];
          return Gs < 192 && Gs > 160 || 217 === Gs || 218 === Gs || 219 === Gs
        }
      },
      gw = {},
      rw = new Map;

    function Dw(ss, ws) {
      ws.constructor && (Object.prototype.hasOwnProperty.call(ws, "constructor") && null == ws.constructor[Symbol.metadata] && cs(ws.constructor), rw.set(ws.constructor, ss), gw[ss] = ws), ws.encode && (uw[ss] = ws.encode), ws.decode && (mw[ss] = ws.decode)
    }

    function yw(ss) {
      for (const ws in ss) Dw(ws, ss[ws]);
      return ss => gu(ss)
    }
    const Fw = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function zw() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Ow(ss) {
      return ss._stream ??= zw()
    }

    function Iw(ss, ws, Gs) {
      0 === ws.activeViews.size && Ow(ss).broadcastPending.add(Gs)
    }

    function ew(ss, ws, Gs, us) {
      const cs = ss._stream;
      if (void 0 === cs) return !0;
      let Es = !1;
      return cs.broadcastPending.delete(us) ? Es = !0 : cs.sentBroadcast.delete(us) && cs.broadcastDeletes.add(us), ws.forEachActiveView((ss => {
        const ws = cs.pendingByView.get(ss.id);
        if (ws?.has(us)) return ws.delete(us), void(Es = !0);
        const Ks = cs.sentByView.get(ss.id);
        if (Ks?.has(us)) {
          Ks.delete(us);
          let ws = ss.changes.get(Gs);
          void 0 === ws && (ws = new Map, ss.changes.set(Gs, ws)), ws.set(us, ns.DELETE)
        }
      })), Es
    }

    function Bw(ss, ws) {
      const Gs = ss._stream?.pendingByView;
      if (void 0 === Gs) return !1;
      for (const [us, ns] of Gs)
        if (ns.size > 0 && void 0 !== ws.activeViews.get(us)?.deref()) return !0;
      return !1
    }

    function Hw(ss) {
      const ws = ss._stream;
      return void 0 !== ws && (ws.broadcastPending.size > 0 || ws.broadcastDeletes.size > 0)
    }

    function Tw(ss, ws, Gs) {
      const us = Ow(ss);
      let ns = us.pendingByView.get(ws);
      void 0 === ns && (ns = new Set, us.pendingByView.set(ws, ns)), ns.add(Gs)
    }

    function hw(ss, ws) {
      const Gs = ss._stream;
      void 0 !== Gs && (Gs.pendingByView.delete(ws), Gs.sentByView.delete(ws), Gs.priorityByView?.delete(ws))
    }
    const Sw = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function tw(ss) {
      if (null == ss || "object" !== typeof ss) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: ws,
        max: Gs
      } = ss;
      if ("number" !== typeof ws || "number" !== typeof Gs || !(Gs > ws) || !Number.isFinite(ws) || !Number.isFinite(Gs)) throw new Error(`t.quantized(): require finite min < max (got min=${ws}, max=${Gs}).`);
      const us = ss.bits ?? 16;
      if (8 !== us && 16 !== us && 32 !== us) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${us}).`);
      const ns = ss.mode ?? "clamp";
      if ("clamp" !== ns && "wrap" !== ns) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(ns)}).`);
      const cs = "wrap" === ns,
        Es = Math.pow(2, us);
      return {
        min: ws,
        max: Gs,
        bits: us,
        wrap: cs,
        wire: Sw[us],
        range: Gs - ws,
        span: cs ? Es : ws === -Gs ? Es - 2 : Es - 1
      }
    }

    function Rw(ss) {
      return null !== ss && "object" === typeof ss && void 0 !== ss.quantized
    }

    function Ww(ss, ws) {
      if (ss.wrap) {
        if (!Number.isFinite(ws)) return 0;
        const Gs = ss.range;
        let us = (ws - ss.min) % Gs;
        us < 0 && (us += Gs);
        const ns = ss.span;
        return Math.floor(us / Gs * ns + .5) % ns
      }
      if (ws !== ws) return 0;
      const Gs = ws < ss.min ? ss.min : ws > ss.max ? ss.max : ws;
      return Math.floor((Gs - ss.min) / ss.range * ss.span + .5)
    }

    function Vw(ss, ws) {
      return ss.min + ws / ss.span * ss.range
    }

    function Lw(ss) {
      const ws = uw[ss.wire];
      return (Gs, us, ns) => ws(Gs, Ww(ss, us), ns)
    }
    class pw {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ss) {
        const ws = Object.getPrototypeOf(ss);
        if (ws !== eu) {
          let Gs = pw.inheritedTypes.get(ws);
          Gs || (Gs = new Set, pw.inheritedTypes.set(ws, Gs)), Gs.add(ss)
        }
      }
      static cache(ss) {
        let ws = pw.cachedContexts.get(ss);
        return ws || (ws = new pw(ss), pw.cachedContexts.set(ss, ws)), ws
      }
      constructor(ss) {
        ss && this.discoverTypes(ss)
      }
      has(ss) {
        return this.schemas.has(ss)
      }
      get(ss) {
        return this.types[ss]
      }
      add(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ss) && (this.types[ws] = ss, null == ss[Symbol.metadata] && Aw.initialize(ss), this.schemas.set(ss, ws), !0)
      }
      getTypeId(ss) {
        return this.schemas.get(ss)
      }
      discoverTypes(ss) {
        if (!this.add(ss)) return;
        pw.inheritedTypes.get(ss)?.forEach((ss => {
          this.discoverTypes(ss)
        }));
        let ws = ss;
        for (;
          (ws = Object.getPrototypeOf(ws)) && ws !== eu && ws !== Function.prototype;) this.discoverTypes(ws);
        const Gs = ss[Symbol.metadata];
        (Gs[Is] || Gs[Ss]) && (this.hasFilters = !0);
        for (const us in Gs) {
          const ss = Gs[us].type;
          if ("string" !== typeof ss && !Rw(ss))
            if ("function" === typeof ss) this.discoverTypes(ss);
            else {
              const ws = Object.values(ss)[0];
              if ("string" === typeof ws) continue;
              this.discoverTypes(ws)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function vw(ss) {
      const ws = aw(ss);
      return ws ? {
        complexTypeKlass: gw[ws],
        childType: ss[ws]
      } : {
        complexTypeKlass: !1,
        childType: ss
      }
    }

    function Yw(ss, ws) {
      const Gs = fw(ss),
        us = aw(Gs),
        ns = us && aw(Gs[us]);
      if (ns) throw new Error(`${ws?`${ws}: `:""}@colyseus/schema: nested collections are not supported ("${us}" of "${ns}"). Collections can only hold primitive types or Schema classes, wrap the inner ${ns} in a Schema class.`);
      return Gs
    }

    function aw(ss) {
      return "object" === typeof ss && null !== ss ? Object.keys(ss).find((ss => void 0 !== gw[ss])) : void 0
    }

    function fw(ss) {
      if ("object" !== typeof ss || null === ss) return ss;
      if (Array.isArray(ss)) return {
        array: fw(ss[0])
      };
      const ws = function(ss) {
        const ws = Object.keys(ss),
          Gs = ws.filter((ss => /\d+/.test(ss)));
        if (Gs.length > 0 && Gs.length === ws.length / 2 && ss[ss[Gs[0]]] == Gs[0]) return "number";
        if (ws.length > 0 && ws.every((ws => ss[ws] === ws))) return "string"
      }(ss);
      if (ws) return ws;
      if (Rw(ss)) return "string" === typeof ss.quantized.wire ? ss : {
        quantized: tw(ss.quantized)
      };
      if (void 0 !== ss.type) return fw(ss.type);
      const Gs = aw(ss);
      return Gs && (ss[Gs] = fw(ss[Gs])), ss
    }
    const Nw = [Os, Bs, Hs, Ts, hs, Ss, Fs];

    function Xw(ss, ws, Gs) {
      ss[ws] || Object.defineProperty(ss, ws, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ss[ws].push(Gs)
    }
    const Aw = {
        addField(ss, ws, Gs, us, ns) {
          if (ws >= 63) throw new Error(`Can't define field '${Gs}'.\nSchema instances may only have up to 63 fields.`);
          ss[ws] = Object.assign(ss[ws] || {}, {
            type: us,
            index: ws,
            name: Gs
          }), Object.defineProperty(ss, Ds, {
            value: ss[Ds] || {},
            enumerable: !1,
            configurable: !0
          }), ss[Ds][Gs] = ns || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ss, zs, {
            value: ws,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ss, Gs, {
            value: ws,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ss[ws].type || Rw(ss[ws].type) || (void 0 === ss[Os] && Object.defineProperty(ss, Os, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ss[Os].push(ws));
          const cs = ss[ws].type;
          if (cs && "object" === typeof cs && void 0 !== cs.stream) {
            if (void 0 !== cs.array) throw new Error(Fw);
            ss[ws].stream = !0, ss[Ss] || Object.defineProperty(ss, Ss, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ss[Ss].includes(ws) || ss[Ss].push(ws);
            const ns = us?.priority;
            "function" === typeof ns && Aw.setStreamPriority(ss, Gs, ns)
          }
        },
        setTag(ss, ws, Gs) {
          const us = ss[ws];
          if (ss[us].tag = Gs, ss[Is] || (Object.defineProperty(ss, Is, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ss, es, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ss[Is].push(us), Gs < 0) ss[es][Gs] || (ss[es][Gs] = []), ss[es][Gs].push(us);
          else
            for (let ns = Gs; ns > 0; ns &= ns - 1) {
              const ws = ns & -ns;
              ss[es][ws] || (ss[es][ws] = []), ss[es][ws].push(us)
            }
        },
        setUnreliable(ss, ws) {
          const Gs = ss[ws];
          if ("string" !== typeof ss[Gs].type) throw new Error(`@unreliable cannot be applied to ref-type field "${ws}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ss[Gs].unreliable = !0, ss[Bs] || Object.defineProperty(ss, Bs, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[Bs].push(Gs)
        },
        setPatchOnly(ss, ws) {
          const Gs = ss[ws];
          if (ss[Gs].fullStateOnly) throw new Error(`field "${ws}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ss[Gs].patchOnly = !0, Xw(ss, Hs, Gs), Xw(ss, Ts, Gs)
        },
        setDeprecated(ss, ws) {
          const Gs = ss[ws];
          ss[Gs].deprecated = !0, Xw(ss, Ts, Gs), Object.defineProperty(ss, Gs, {
            value: ss[Gs],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ss, ws) {
          const Gs = ss[ws];
          if (ss[Gs].patchOnly) throw new Error(`field "${ws}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ss[Gs].fullStateOnly = !0, Xw(ss, hs, Gs)
        },
        setStream(ss, ws) {
          const Gs = ss[ws];
          ss[Gs].stream = !0, ss[Ss] || Object.defineProperty(ss, Ss, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[Ss].push(Gs)
        },
        setStreamPriority(ss, ws, Gs) {
          const us = ss[ws];
          ss[ts] || Object.defineProperty(ss, ts, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[ts][us] = Gs
        },
        getStreamPriority: (ss, ws) => ss?.[ts]?.[ws],
        defineField(ss, ws, Gs, us, ns) {
          const cs = Yw(ns, `${ss.name}.${us}`),
            {
              complexTypeKlass: Es,
              childType: Ks
            } = vw(cs);
          Aw.addField(ws, Gs, us, cs, Du(us, Gs, Ks, Es)), ws[Ds][us] && Object.defineProperty(ss.prototype, us, ws[Ds][us]), ("string" === typeof cs || Rw(cs)) && (ws[Fs] || Object.defineProperty(ws, Fs, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ws[Fs][Gs] = "string" === typeof cs ? uw[cs] : Lw(cs.quantized))
        },
        setFields(ss, ws) {
          const Gs = ss.prototype.constructor;
          pw.register(Gs);
          const us = Object.getPrototypeOf(Gs),
            ns = us && us[Symbol.metadata],
            cs = Aw.initialize(Gs);
          Gs[bs] || (Gs[bs] = eu[bs]), Gs[os] || (Gs[os] = eu[os]), Gs[Zs] || (Gs[Zs] = eu[Zs]), Gs.prototype.toJSON || (Gs.prototype.toJSON = eu.prototype.toJSON);
          let Es = cs[zs] ?? (ns && ns[zs]) ?? -1;
          Es++, cs[Fs] || Object.defineProperty(cs, Fs, {
            value: ns?.[Fs] ? [...ns[Fs]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Ks in ws) {
            if (void 0 !== cs[Ks]) throw new Error(`@colyseus/schema: Duplicate '${Ks}' definition on '${Gs.name||"(anonymous)"}'.`);
            Aw.defineField(Gs, cs, Es, Ks, ws[Ks]), Es++
          }
          return ss
        },
        isDeprecated: (ss, ws) => !0 === ss[ws].deprecated,
        initialize(ss) {
          const ws = Object.getPrototypeOf(ss),
            Gs = ws[Symbol.metadata];
          let us = ss[Symbol.metadata] ?? Object.create(null);
          if (ws !== eu && us === Gs && (us = Object.create(null), Gs)) {
            Object.setPrototypeOf(us, Gs), Object.defineProperty(us, zs, {
              value: Gs[zs],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Gs[Is] && (Object.defineProperty(us, Is, {
              value: [...Gs[Is]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(us, es, {
              value: {
                ...Gs[es]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ss of Nw) {
              const ws = Gs[ss];
              void 0 !== ws && Object.defineProperty(us, ss, {
                value: [...ws],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(us, Ds, {
              value: {
                ...Gs[Ds]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ss, Symbol.metadata, {
            value: us,
            writable: !1,
            configurable: !0
          }), us
        },
        isValidInstance: ss => ss.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ss.constructor[Symbol.metadata], zs),
        getFields(ss) {
          const ws = ss[Symbol.metadata],
            Gs = {};
          for (let us = 0; us <= ws[zs]; us++) Gs[ws[us].name] = ws[us].type;
          return Gs
        },
        hasViewTagAtIndex: (ss, ws) => ss?.[Is]?.includes(ws),
        hasUnreliableAtIndex: (ss, ws) => ss?.[Bs]?.includes(ws),
        hasPatchOnlyAtIndex: (ss, ws) => ss?.[Hs]?.includes(ws),
        hasFullStateOnlyAtIndex: (ss, ws) => ss?.[hs]?.includes(ws),
        hasStreamAtIndex: (ss, ws) => ss?.[Ss]?.includes(ws)
      },
      dw = (ss, ws, Gs) => ss(ws, Gs);
    class iw {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ss) {
        this.ops = new Uint8Array(Math.max(ss + 1, 1))
      }
      record(ss, ws) {
        const Gs = this.ops[ss];
        0 === Gs ? this.ops[ss] = ws : (Gs === ns.DELETE || Gs === ns.ADD && ws === ns.DELETE_AND_ADD) && (this.ops[ss] = ns.DELETE_AND_ADD), ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      recordDelete(ss, ws) {
        this.ops[ss] = ws, ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      recordRaw(ss, ws) {
        this.record(ss, ws)
      }
      operationAt(ss) {
        const ws = this.ops[ss];
        return 0 === ws ? void 0 : ws
      }
      setOperationAt(ss, ws) {
        this.ops[ss] = ws
      }
      forEach(ss) {
        this.forEachWithCtx(ss, dw)
      }
      forEachWithCtx(ss, ws) {
        let Gs = this.dirtyLow,
          us = this.dirtyHigh;
        const ns = this.ops;
        for (; 0 !== Gs;) {
          const us = Gs & -Gs,
            cs = 31 - Math.clz32(us);
          Gs ^= us, ws(ss, cs, ns[cs])
        }
        for (; 0 !== us;) {
          const Gs = us & -us,
            cs = 31 - Math.clz32(Gs) + 32;
          us ^= Gs, ws(ss, cs, ns[cs])
        }
      }
      size() {
        return wG(this.dirtyLow) + wG(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class sG {
      Gx = new Map;
      pureOps = [];
      record(ss, ws) {
        const Gs = this.Gx.get(ss);
        void 0 === Gs ? this.Gx.set(ss, ws) : (Gs === ns.DELETE || Gs === ns.ADD && ws === ns.DELETE_AND_ADD) && this.Gx.set(ss, ns.DELETE_AND_ADD)
      }
      recordDelete(ss, ws) {
        this.Gx.set(ss, ws)
      }
      recordRaw(ss, ws) {
        this.Gx.set(ss, ws)
      }
      recordPure(ss) {
        this.pureOps.push([this.Gx.size, ss])
      }
      operationAt(ss) {
        return this.Gx.get(ss)
      }
      setOperationAt(ss, ws) {
        this.Gx.has(ss) && this.Gx.set(ss, ws)
      }
      forEach(ss) {
        this.forEachWithCtx(ss, dw)
      }
      forEachWithCtx(ss, ws) {
        const Gs = this.pureOps;
        if (Gs.length > 0) {
          let us = 0,
            ns = 0;
          for (const [cs, Es] of this.Gx) {
            for (; us < Gs.length && Gs[us][0] <= ns;) {
              const ns = Gs[us++][1];
              ws(ss, -ns, ns)
            }
            ws(ss, cs, Es), ns++
          }
          for (; us < Gs.length;) {
            const ns = Gs[us++][1];
            ws(ss, -ns, ns)
          }
        } else
          for (const [us, ns] of this.Gx) ws(ss, us, ns)
      }
      size() {
        return this.Gx.size + this.pureOps.length
      }
      has() {
        return this.Gx.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.Gx.clear(), this.pureOps.length = 0
      }
      shift(ss) {
        const ws = new Map;
        for (const [Gs, us] of this.Gx) ws.set(Gs + ss, us);
        this.Gx = ws
      }
    }

    function wG(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }

    function GG(ss) {
      if (void 0 === ss) return 0;
      let ws = 0;
      for (let Gs = 0, us = ss.length; Gs < us; Gs++) {
        const us = ss[Gs];
        us < 32 && (ws |= 1 << us)
      }
      return ws
    }

    function uG(ss) {
      const ws = ss.constructor;
      if (Object.prototype.hasOwnProperty.call(ws, ys)) return ws[ys];
      const Gs = ws[Symbol.metadata],
        us = Aw.isValidInstance(ss),
        ns = (Gs?.[Is]?.length ?? 0) > 0,
        cs = function(ss) {
          const ws = [],
            Gs = [],
            us = [],
            ns = [],
            cs = ss?.[zs];
          if (void 0 === cs) return {
            names: ws,
            types: Gs,
            tags: us,
            encoders: ns
          };
          const Es = ss[Fs];
          for (let Ks = 0; Ks <= cs; Ks++) {
            const cs = ss[Ks];
            void 0 !== cs ? (ws[Ks] = cs.name, Gs[Ks] = cs.type, us[Ks] = cs.tag, ns[Ks] = Es?.[Ks]) : (ws[Ks] = void 0, Gs[Ks] = void 0, us[Ks] = void 0, ns[Ks] = void 0)
          }
          return {
            names: ws,
            types: Gs,
            tags: us,
            encoders: ns
          }
        }(Gs),
        Es = us && !ns ? void 0 : ws[Us],
        Ks = {
          encoder: ws[os],
          filter: Es,
          metadata: Gs,
          isSchema: us,
          filterBitmask: us ? GG(Gs?.[Is]) : 0,
          hasAnyFullStateOnly: (Gs?.[hs]?.length ?? 0) > 0,
          hasAnyUnreliable: (Gs?.[Bs]?.length ?? 0) > 0,
          hasAnyStream: (Gs?.[Ss]?.length ?? 0) > 0,
          hasAnyView: ns,
          fullStateOnlyBitmask: GG(Gs?.[hs]),
          unreliableBitmask: GG(Gs?.[Bs]),
          streamBitmask: GG(Gs?.[Ss]),
          names: cs.names,
          types: cs.types,
          tags: cs.tags,
          encoders: cs.encoders
        };
      return Object.defineProperty(ws, ys, {
        value: Ks,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Ks
    }

    function nG(ss, ws) {
      if (void 0 !== ss.parentRef && ws(ss.parentRef, ss._parentIndex)) return !0;
      for (let Gs = ss.extraParents; void 0 !== Gs; Gs = Gs.next)
        if (ws(Gs.ref, Gs.index)) return !0;
      return !1
    }
    const cG = (ss, ws) => {
        ss.isFieldUnreliable(ws) ? ss.ensureUnreliableRecorder().record(ws, ns.ADD) : ss.record(ws, ns.ADD)
      },
      EG = (ss, ws) => ss(ws);

    function JG(ss, ws, Gs) {
      const us = ss.refTarget;
      if (void 0 !== us[Qs]) {
        if (ss.isPatchOnly) return;
        if (Array.isArray(us.items)) {
          const ss = us.items;
          for (let us = 0, ns = ss.length; us < ns; us++) void 0 !== ss[us] && Gs(ws, us)
        } else if (void 0 !== us.journal)
          for (const [ss, ns] of us.journal.keyByIndex) us.$items.has(ns) && Gs(ws, ss);
        else if (void 0 !== us.$items)
          for (const ss of us.$items.keys()) Gs(ws, ss)
      } else {
        const ns = ss.metadata;
        if (!ns) return;
        const cs = ns[zs] ?? -1,
          Es = ns[Ts],
          Ks = ss.encDescriptor.names;
        for (let ss = 0; ss <= cs; ss++) {
          const ns = Ks[ss];
          if (void 0 === ns) continue;
          if (Es && Es.includes(ss)) continue;
          const cs = us[ns];
          void 0 !== cs && null !== cs && Gs(ws, ss)
        }
      }
    }

    function KG(ss, ws, Gs, us) {
      ! function(ss, ws, Gs) {
        if (!ws) return;
        const us = ws[ks],
          ns = !us._isSchema;
        let cs;
        ns ? (ws = us.parent, Gs = us.parentIndex, cs = ws?.[ks].metadata) : cs = us.metadata;
        const Es = (cs?.[Hs]?.includes(Gs) ? FG : 0) | (cs?.[hs]?.includes(Gs) ? zG : 0),
          Ks = us.flags & eG | Es,
          bs = ss.flags;
        ss.flags = bs | Ks;
        Ks & ~bs & zG && (ss.reset(), ss.unreliableRecorder?.reset());
        const os = ss.root?.types;
        if (!os?.hasFilters) return;
        const Zs = cs?.[Is]?.includes(Gs) ?? !1,
          Us = cs?.[Ss]?.includes(Gs) ?? !1,
          Ps = us.isFiltered || Zs || Us;
        if (ss.isFiltered = Ps, Us && !ns) {
          ss.isStreamCollection = !0;
          const ws = Ow(ss.ref);
          if (void 0 === ws.priority) {
            const ss = Aw.getStreamPriority(cs, Gs);
            void 0 !== ss && (ws.priority = ss)
          }
          ss.root?.registerStream(ss.ref)
        }
        if (Ps) {
          const ws = bG(ss);
          ss.isVisibilitySharedWithParent = us.isFiltered && ws && !Us && (!Zs || ns && cs[Gs].tag !== ku)
        }
      }(ss, ws, Gs), ss.isFullStateOnly || (ss.has() && ss.root?.enqueueChangeTree(ss), ss.unreliableRecorder?.has() && ss.root?.enqueueUnreliable(ss), ss.has() || ss.unreliableRecorder?.has() || ss.root?.enqueueChangeTree(ss))
    }

    function jG(ss) {
      const ws = ss.pendingFilterRefresh;
      for (let Gs = 0; Gs < ws.length; Gs++) {
        const ss = ws[Gs];
        0 !== (ss.flags & IG) && oG(ss)
      }
      ws.length = 0
    }

    function bG(ss) {
      return ss._isSchema || "string" !== typeof ss.refTarget[Qs]
    }

    function oG(ss) {
      ss.flags &= ~IG;
      const ws = ss.root;
      if (void 0 === ws || void 0 === ss.parentRef) return;
      const Gs = bG(ss);
      let us = qG(ss, ss.parentRef, ss._parentIndex, Gs);
      for (let cs = ss.extraParents; void 0 !== cs && us !== xG; cs = cs.next) us |= qG(ss, cs.ref, cs.index, Gs);
      if (0 === us) return;
      ss.isVisibilitySharedWithParent = 0 !== (us & PG);
      const ns = 0 === (us & UG);
      ns !== ss.isFiltered && (ss.isFiltered = ns, ns || ss.isFullStateOnly || (ss.forEachLiveWithCtx(ss, cG), ss.has() && ws.enqueueChangeTree(ss), ss.unreliableRecorder?.has() && ws.enqueueUnreliable(ss)), ss.forEachChildWithCtx(ss, kG))
    }
    const ZG = 1,
      UG = 2,
      PG = 4,
      xG = ZG | UG | PG;

    function qG(ss, ws, Gs, us) {
      const ns = ws[ks];
      if (ns.root !== ss.root || ! function(ss, ws, Gs) {
          const us = ws.refTarget;
          if (ws.isArray) {
            const ws = us.items,
              ns = ws[Gs];
            if (void 0 !== ns && ns[ks] === ss) return !0;
            for (let Gs = 0, us = ws.length; Gs < us; Gs++) {
              const us = ws[Gs];
              if (void 0 !== us && us[ks] === ss) return !0
            }
            return !1
          }
          const ns = ws.getValue(Gs);
          return void 0 !== ns && ns[ks] === ss
        }(ss, ns, Gs)) return 0;
      ns.flags & IG && oG(ns);
      let cs = ZG;
      if (ns._isSchema) {
        void 0 !== ns.encDescriptor.tags[Gs] || ns.isFieldStream(Gs) || (ns.isFiltered ? us && (cs |= PG) : cs |= UG)
      } else if (ns.isFiltered) {
        if (us && !ns.isStreamCollection) {
          const ss = ns.parent?.[ks];
          (ss?._isSchema ? ss.encDescriptor.tags[ns.parentIndex] : void 0) !== ku && (cs |= PG)
        }
      } else cs |= UG;
      return cs
    }
    const kG = (ss, ws, Gs) => {
      oG(ws)
    };

    function QG(ss, ws, Gs, us) {
      if (ss.addParent(ws, us), !Gs) return;
      const ns = Gs.add(ss);
      Gs !== ss.root && (ss.root = Gs, KG(ss, ws, us));
      const cs = ws?.[ks];
      if (void 0 !== cs && void 0 !== cs.subscribedViews && void 0 !== ws[Qs] && function(ss, ws, Gs, us) {
          const ns = ss.subscribedViews;
          if (void 0 === ns) return;
          const cs = ss.isStreamCollection,
            Es = cs ? ss.ref : void 0,
            Ks = cs ? void 0 : Gs[ks];
          for (let bs = 0, os = ns.length; bs < os; bs++) {
            let ss = ns[bs];
            for (; 0 !== ss;) {
              const Gs = ss & -ss;
              ss ^= Gs;
              const os = 32 * bs + (31 - Math.clz32(Gs)),
                Zs = us.activeViews.get(os),
                Us = Zs?.deref();
              void 0 !== Us ? cs ? Tw(Es, os, ws) : void 0 !== Ks && Us.markVisible(Ks) : ns[bs] &= ~Gs
            }
          }
        }(cs, us, ss.ref, Gs), ns) {
        let ws = mG[gG];
        void 0 === ws && (ws = {
          parentRef: void 0,
          root: void 0
        }, mG[gG] = ws), ws.parentRef = ss.ref, ws.root = Gs, gG++, lG(ss, ws, rG), gG--
      }
    }

    function MG(ss, ws, Gs) {
      ss(ws, Gs)
    }

    function lG(ss, ws, Gs) {
      const us = ss.refTarget;
      if (us[Qs]) {
        if ("string" !== typeof us[Qs]) {
          const ss = us.items;
          if (void 0 !== ss)
            for (let us = 0, ns = ss.length; us < ns; us++) {
              const ns = ss[us];
              ns && Gs(ws, ns[ks], us)
            } else {
              const ss = us.$items,
                ns = us._collectionIndexes;
              for (const us of ss.keys()) {
                const cs = ss.get(us);
                cs && Gs(ws, cs[ks], ns?.[us] ?? us)
              }
            }
        }
      } else {
        const ns = ss.metadata,
          cs = ns?.[Os];
        if (!cs) return;
        const Es = ss.encDescriptor.names;
        for (let ss = 0, Ks = cs.length; ss < Ks; ss++) {
          const ns = cs[ss],
            Ks = us[Es[ns]];
          Ks && Gs(ws, Ks[ks], ns)
        }
      }
    }

    function CG(ss, ws, Gs) {
      ws.root !== ss ? ws.setRoot(ss) : ss.add(ws)
    }
    const mG = [];
    let gG = 0;

    function rG(ss, ws, Gs) {
      if (ws.root === ss.root) return ss.root.add(ws), void ss.root.moveNextToParent(ws);
      ws.setParent(ss.parentRef, ss.root, Gs)
    }

    function DG(ss, ws, Gs) {
      const us = (3 & Gs) << 3;
      return Gs < 4 ? ss >>> us & 255 : ws >>> us & 255
    }
    const yG = (ss, ws, Gs) => ss(ws, Gs);
    const FG = 16,
      zG = 32,
      OG = 128,
      IG = 256,
      eG = FG | zG;
    class BG {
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
      set isFiltered(ss) {
        this.flags = ss ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(ss) {
        this.flags = ss ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(ss) {
        this.flags = ss ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(ss) {
        this.flags = ss ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & FG)
      }
      set isPatchOnly(ss) {
        this.flags = ss ? this.flags | FG : this.flags & ~FG
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & zG)
      }
      set isFullStateOnly(ss) {
        this.flags = ss ? this.flags | zG : this.flags & ~zG
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ss) {
        this.flags = ss ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & OG)
      }
      set needsRestage(ss) {
        this.flags = ss ? this.flags | OG : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new iw(this.metadata?.[zs] ?? 0) : new sG), this.unreliableRecorder
      }
      isFieldUnreliable(ss) {
        const ws = this.encDescriptor;
        return !!ws.hasAnyUnreliable && (ss < 32 ? 0 !== (ws.unreliableBitmask & 1 << ss) : Aw.hasUnreliableAtIndex(this.metadata, ss))
      }
      isFieldFullStateOnly(ss) {
        if (this.isFullStateOnly) return !0;
        const ws = this.encDescriptor;
        return !!ws.hasAnyFullStateOnly && (ss < 32 ? 0 !== (ws.fullStateOnlyBitmask & 1 << ss) : Aw.hasFullStateOnlyAtIndex(this.metadata, ss))
      }
      isFieldStream(ss) {
        const ws = this.encDescriptor;
        return !!ws.hasAnyStream && (ss < 32 ? 0 !== (ws.streamBitmask & 1 << ss) : Aw.hasStreamAtIndex(this.metadata, ss))
      }
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        this.ref = ss, this.refTarget = ws;
        const Gs = uG(ss);
        this.encDescriptor = Gs, this.metadata = Gs.metadata;
        const us = Gs.isSchema;
        if (this._isSchema = us, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, us) {
          const ss = this.metadata?.[zs] ?? 0;
          ss > 7 && (this.ops = new Uint8Array(ss + 1))
        } else this.collDirty = new Map
      }
      _opAt(ss) {
        const ws = this.ops;
        if (void 0 !== ws) return ws[ss];
        const Gs = (3 & ss) << 3;
        return ss < 4 ? this.opsLow >>> Gs & 255 : this.opsHigh >>> Gs & 255
      }
      _opPut(ss, ws) {
        const Gs = this.ops;
        if (void 0 !== Gs) return void(Gs[ss] = ws);
        const us = (3 & ss) << 3,
          ns = ~(255 << us);
        ss < 4 ? this.opsLow = this.opsLow & ns | ws << us : this.opsHigh = this.opsHigh & ns | ws << us
      }
      _markDirty(ss) {
        ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      record(ss, ws) {
        if (this._isSchema) {
          const Gs = this._opAt(ss);
          0 === Gs ? this._opPut(ss, ws) : (Gs === ns.DELETE || Gs === ns.ADD && ws === ns.DELETE_AND_ADD) && this._opPut(ss, ns.DELETE_AND_ADD), this._markDirty(ss)
        } else {
          const Gs = this.collDirty,
            us = Gs.get(ss);
          let cs;
          cs = void 0 === us ? ws : us === ns.DELETE || us === ns.ADD && ws === ns.DELETE_AND_ADD ? ns.DELETE_AND_ADD : us, Gs.set(ss, cs)
        }
      }
      recordDelete(ss, ws) {
        this._isSchema ? (this._opPut(ss, ws), this._markDirty(ss)) : this.collDirty.set(ss, ws)
      }
      recordRaw(ss, ws) {
        this._isSchema ? (this._opPut(ss, ws), this._markDirty(ss)) : this.collDirty.set(ss, ws)
      }
      recordPure(ss) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ss])
      }
      operationAt(ss) {
        if (this._isSchema) {
          const ws = this._opAt(ss);
          return 0 === ws ? void 0 : ws
        }
        return this.collDirty.get(ss)
      }
      setOperationAt(ss, ws) {
        if (this._isSchema) this._opPut(ss, ws);
        else {
          const Gs = this.collDirty;
          Gs.has(ss) && Gs.set(ss, ws)
        }
      }
      forEach(ss) {
        this.forEachWithCtx(ss, yG)
      }
      forEachWithCtx(ss, ws) {
        if (this._isSchema) {
          let Gs = this.dirtyLow,
            us = this.dirtyHigh;
          const ns = this.ops;
          if (void 0 !== ns) {
            for (; 0 !== Gs;) {
              const us = Gs & -Gs,
                cs = 31 - Math.clz32(us);
              Gs ^= us, ws(ss, cs, ns[cs])
            }
            for (; 0 !== us;) {
              const Gs = us & -us,
                cs = 31 - Math.clz32(Gs) + 32;
              us ^= Gs, ws(ss, cs, ns[cs])
            }
          } else {
            const us = this.opsLow,
              ns = this.opsHigh;
            for (; 0 !== Gs;) {
              const cs = Gs & -Gs,
                Es = 31 - Math.clz32(cs);
              Gs ^= cs, ws(ss, Es, DG(us, ns, Es))
            }
          }
          return
        }
        const Gs = this.collDirty,
          us = this.collPureOps;
        if (void 0 !== us && us.length > 0) {
          let ns = 0,
            cs = 0;
          for (const [Es, Ks] of Gs) {
            for (; ns < us.length && us[ns][0] <= cs;) {
              const Gs = us[ns++][1];
              ws(ss, -Gs, Gs)
            }
            ws(ss, Es, Ks), cs++
          }
          for (; ns < us.length;) {
            const Gs = us[ns++][1];
            ws(ss, -Gs, Gs)
          }
        } else
          for (const [ns, cs] of Gs) ws(ss, ns, cs)
      }
      size() {
        return this._isSchema ? wG(this.dirtyLow) + wG(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(ss, ws) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Gs = this.collDirty,
          us = new Map,
          cs = !this.paused && !this.isFullStateOnly;
        if (ss > 0)
          for (const [ns, Es] of Gs) ns < ss && us.set(ns, Es);
        if (cs)
          for (let Es = 0; Es < ws; Es++) us.set(ss + Es, ns.ADD);
        for (const [ns, Es] of Gs) ns >= ss && us.set(ns + ws, Es);
        this.collDirty = us, cs && this.root?.enqueueChangeTree(this)
      }
      removeAt(ss, ws) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Gs = this.collDirty,
          us = ss + ws;
        let ns = !1;
        for (const Es of Gs.keys())
          if (Es >= us) {
            ns = !0;
            break
          } if (!ns) {
          for (let ws = ss; ws < us; ws++) Gs.delete(ws);
          return
        }
        const cs = new Map;
        for (const [Es, Ks] of Gs) Es < ss ? cs.set(Es, Ks) : Es >= us && cs.set(Es - ws, Ks);
        this.collDirty = cs
      }
      unshift(ss) {
        this.insertAt(0, ss)
      }
      setRoot(ss) {
        ! function(ss, ws) {
          ss.root = ws;
          const Gs = ws.add(ss);
          KG(ss, ss.parent, ss.parentIndex), Gs && lG(ss, ws, CG)
        }(this, ss)
      }
      setParent(ss, ws, Gs) {
        QG(this, ss, ws, Gs)
      }
      forEachChild(ss) {
        lG(this, ss, MG)
      }
      forEachChildWithCtx(ss, ws) {
        lG(this, ss, ws)
      }
      forEachLive(ss) {
        JG(this, ss, EG)
      }
      forEachLiveWithCtx(ss, ws) {
        JG(this, ss, ws)
      }
      operation(ss) {
        this.paused || this.isFullStateOnly || (this.recordPure(ss), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ss, ws, Gs) {
        if (!this.paused && !this.isFieldFullStateOnly(ss)) {
          if (this.isFieldUnreliable(ss) && !this.isNew) {
            const us = this.ensureUnreliableRecorder();
            return Gs ? us.recordRaw(ss, ws) : us.record(ss, ws), void this.root?.enqueueUnreliable(this)
          }
          Gs ? this.recordRaw(ss, ws) : this.record(ss, ws), this.root?.enqueueChangeTree(this)
        }
      }
      change(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns.ADD;
        this._routeAndRecord(ss, ws, !1)
      }
      indexedOperation(ss, ws) {
        this._routeAndRecord(ss, ws, !0)
      }
      getChange(ss) {
        return this.operationAt(ss)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(ss) {
        const ws = this.paused;
        this.paused = !0;
        try {
          return ss()
        } finally {
          this.paused = ws
        }
      }
      markDirty(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns.ADD;
        const Gs = this.paused;
        this.paused = !1;
        try {
          this.change(ss, ws)
        } finally {
          this.paused = Gs
        }
      }
      getValue(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[Ps](ss, ws)
      }
      delete(ss, ws) {
        if (void 0 === ss) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ss}'`)
          } catch (Kn) {
            console.warn(Kn)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ss)) return this.getValue(ss);
        const Gs = this.isFieldUnreliable(ss) && !this.isNew;
        Gs ? this.ensureUnreliableRecorder().recordDelete(ss, ws ?? ns.DELETE) : this.recordDelete(ss, ws ?? ns.DELETE);
        const us = this.getValue(ss);
        return us && us[ks] && this.root?.remove(us[ks]), Gs ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), us
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[ls]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[ls]?.()
      }
      discard() {
        this._isSchema || this.refTarget[ls]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ss = ss => {
          if (ss < 0) return;
          const ws = this.getValue(ss);
          ws && ws[ks] && ws[ks].discardAll()
        };
        this.forEach(ss), this.unreliableRecorder?.forEach(ss), this.discard()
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
      addParent(ss, ws) {
        ! function(ss, ws, Gs) {
          if (ss.parentRef) {
            if (ss.parentRef[ks] === ws[ks]) return void(ss._parentIndex = Gs);
            if (nG(ss, ((ss, Gs) => ss[ks] === ws[ks]))) return void(ss._parentIndex = Gs)
          }
          void 0 === ss.parentRef ? (ss.parentRef = ws, ss._parentIndex = Gs) : (ss.extraParents = {
            ref: ss.parentRef,
            index: ss._parentIndex,
            next: ss.extraParents
          }, ss.parentRef = ws, ss._parentIndex = Gs)
        }(this, ss, ws)
      }
      setParentIndex(ss, ws) {
        ! function(ss, ws, Gs) {
          if (void 0 !== ss.extraParents)
            if (ss.parentRef[ks] !== ws[ks]) {
              for (let us = ss.extraParents; void 0 !== us; us = us.next)
                if (us.ref[ks] === ws[ks]) return void(us.index = Gs)
            } else ss._parentIndex = Gs;
          else ss._parentIndex = Gs
        }(this, ss, ws)
      }
      removeParent() {
        return function(ss, ws) {
          if (ss.parentRef && ss.parentRef[ks] === ws[ks]) return ss.extraParents ? (ss.parentRef = ss.extraParents.ref, ss._parentIndex = ss.extraParents.index, ss.extraParents = ss.extraParents.next) : (ss.parentRef = void 0, ss._parentIndex = void 0), !0;
          let Gs = ss.extraParents,
            us = null;
          for (; Gs;) {
            if (Gs.ref[ks] === ws[ks]) return us ? us.next = Gs.next : ss.extraParents = Gs.next, !0;
            us = Gs, Gs = Gs.next
          }
          return void 0 === ss.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ss) {
        return function(ss, ws) {
          if (void 0 !== ss.parentRef && ws(ss.parentRef, ss._parentIndex)) return {
            ref: ss.parentRef,
            index: ss._parentIndex
          };
          for (let Gs = ss.extraParents; void 0 !== Gs; Gs = Gs.next)
            if (ws(Gs.ref, Gs.index)) return {
              ref: Gs.ref,
              index: Gs.index
            }
        }(this, ss)
      }
      hasParent(ss) {
        return nG(this, ss)
      }
      indexInParent(ss) {
        return function(ss, ws) {
          if (ss.parentRef && ss.parentRef[ks] === ws[ks]) return ss._parentIndex;
          for (let Gs = ss.extraParents; void 0 !== Gs; Gs = Gs.next)
            if (Gs.ref[ks] === ws[ks]) return Gs.index
        }(this, ss)
      }
      getAllParents() {
        return function(ss) {
          const ws = [];
          ss.parentRef && ws.push({
            ref: ss.parentRef,
            index: ss._parentIndex
          });
          let Gs = ss.extraParents;
          for (; Gs;) ws.push({
            ref: Gs.ref,
            index: Gs.index
          }), Gs = Gs.next;
          return ws
        }(this)
      }
    }
    class HG {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(ss) {
        this.ref = ss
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
      untracked(ss) {
        return ss()
      }
      markDirty() {}
      forEachChild(ss) {
        const ws = this.ref;
        if (ws[Qs]) {
          if ("string" !== typeof ws[Qs])
            for (const [Gs, us] of ws.entries()) us && ss(us[ks], ws._collectionIndexes?.[Gs] ?? Gs);
          return
        }
        const Gs = ws.constructor,
          us = Gs?.[Symbol.metadata];
        if (!us) return;
        const ns = us[Os] ?? [];
        for (let cs = 0; cs < ns.length; cs++) {
          const Gs = ns[cs],
            Es = ws[us[Gs].name];
          Es && ss(Es[ks], Gs)
        }
      }
      forEachChildWithCtx(ss, ws) {
        this.forEachChild(((Gs, us) => ws(ss, Gs, us)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function TG(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
      var Gs;
      Object.defineProperty(ss, ks, {
        value: (Gs = ws, new HG(Gs)),
        enumerable: !1,
        writable: !0
      })
    }

    function hG(ss, ws, Gs, us, cs, Es, bs) {
      void 0 !== bs ? bs(ws, us, Es) : "string" === typeof Gs ? uw[Gs]?.(ws, us, Es) : null != Gs[Symbol.metadata] ? (uw.number(ws, us[Ks], Es), (cs & ns.ADD) === ns.ADD && ss.tryEncodeTypeId(ws, Gs, us.constructor, Es)) : uw.number(ws, us[Ks], Es)
    }
    const SG = function(ss, ws, Gs, us, cs, Es, Ks, bs) {
        if (ws[Es.offset++] = 255 & (us | cs), cs === ns.DELETE) return;
        const os = Gs.encDescriptor,
          Zs = Gs.ref,
          Us = Zs[gs][us] ?? Zs[os.names[us]];
        hG(ss, ws, os.types[us], Us, cs, Es, os.encoders[us])
      },
      tG = function(ss, ws, Gs, us, cs, Es) {
        if (ws[Es.offset++] = 255 & cs, uw.number(ws, us, Es), cs === ns.DELETE) return;
        const Ks = Gs.ref;
        if ((cs & ns.ADD) === ns.ADD) {
          const ss = Ks.$indexes.get(us);
          uw.string(ws, ss, Es)
        }
        hG(ss, ws, Ks[Qs], Ks[Ps](us), cs, Es)
      },
      RG = function(ss, ws, Gs, us, cs, Es) {
        if (ws[Es.offset++] = 255 & cs, uw.number(ws, us, Es), cs === ns.DELETE) return;
        const Ks = Gs.ref;
        hG(ss, ws, Ks[Qs], Ks[Ps](us), cs, Es)
      },
      WG = function(ss, ws, Gs, us, cs, Es) {
        const Ks = Gs.ref;
        (cs & ns.ADD) === ns.ADD && "function" === typeof Ks.set ? tG(ss, ws, Gs, us, cs, Es) : RG(ss, ws, Gs, us, cs, Es)
      },
      VG = function(ss, ws, Gs, us, cs, Es, bs, os) {
        const Zs = Gs.refTarget,
          Us = Zs[Qs],
          xs = "string" !== typeof Us;
        let qs;
        if (os && Gs.isFiltered && xs) {
          const ss = Zs.tmpItems[us];
          if (!ss) return;
          if (qs = ss[Ks], cs === ns.DELETE) cs = ns.DELETE_BY_REFID;
          else if ((cs & ns.ADD) === ns.ADD) cs = ns.ADD_BY_REFID;
          else if ((cs & ns.MOVE) === ns.MOVE) return
        } else if (cs === ns.DELETE && xs) {
          const ss = Zs.tmpItems[us];
          if (!ss) return;
          qs = ss[Ks], cs = ns.DELETE_BY_REFID
        } else qs = us;
        if (ws[Es.offset++] = 255 & cs, uw.number(ws, qs, Es), cs === ns.DELETE || cs === ns.DELETE_BY_REFID) return;
        hG(ss, ws, Us, Zs[Ps](us, bs), cs, Es)
      };

    function LG(ss, ws, Gs, us, cs, Es, bs) {
      const os = ss.resyncVisited;
      let Zs = os.get(ss.currentRefId);
      if (void 0 === Zs && os.set(ss.currentRefId, Zs = new Set), Zs.add(us), void 0 !== cs && Gs === ns.ADD && cs !== Es) {
        const Gs = cs[Ks];
        void 0 !== Gs && (ss.root.removeRef(Gs), bs?.push({
          ref: ws,
          refId: ss.currentRefId,
          op: ns.DELETE,
          dynamicIndex: us,
          value: void 0,
          previousValue: cs
        }))
      }
    }

    function pG(ss, ws, Gs, us) {
      const ns = ws[Ks];
      if (void 0 === ns || Gs.has(ns)) return;
      Gs.add(ns);
      const cs = ws.constructor[Symbol.metadata],
        Es = cs?.[Os];
      if (void 0 === Es) return;
      const bs = cs[Hs];
      for (let Ks = 0; Ks < Es.length; Ks++) {
        const ns = Es[Ks];
        if (void 0 !== bs && bs.includes(ns)) continue;
        const os = cs[ns],
          Zs = ws[os.name];
        Zs && (eu.is(os.type) ? pG(ss, Zs, Gs, us) : vG(ss, Zs, Gs, us))
      }
    }

    function vG(ss, ws, Gs, us) {
      const cs = ws[Ms] ?? ws,
        Es = cs[Ks];
      if (void 0 === Es || Gs.has(Es)) return;
      Gs.add(Es);
      const bs = ss.resyncVisited.get(Es);
      if (void 0 === bs) return;
      const os = ss.root;
      cs[qs](bs, ((ss, Gs) => {
        us?.push({
          ref: ws,
          refId: Es,
          op: ns.DELETE,
          dynamicIndex: Gs,
          value: void 0,
          previousValue: ss
        });
        const cs = ss?.[Ks];
        void 0 !== cs && os.removeRef(cs)
      }), (ws => {
        eu.isSchema(ws) && pG(ss, ws, Gs, us)
      }))
    }
    const YG = 1,
      aG = 2,
      fG = 3,
      NG = 4,
      XG = 5;

    function AG(ss, ws, Gs, us, cs, Es, bs, os, Zs) {
      const Us = ss.root;
      let Ps;
      if ((ws & ns.DELETE) === ns.DELETE) {
        const ss = cs?.[Ks];
        void 0 !== ss && Us.removeRef(ss), ws !== ns.DELETE_AND_ADD && Gs[xs](us), Ps = void 0
      }
      if (ws === ns.DELETE);
      else if ("string" === typeof Es) Ps = mw[Es](bs, os);
      else if (Rw(Es)) Ps = function(ss, ws, Gs) {
        return Vw(ss, (0, mw[ss.wire])(ws, Gs))
      }(Es.quantized, bs, os);
      else if (eu.is(Es)) {
        const Gs = mw.number(bs, os);
        if (Ps = Us.refs.get(Gs), (ws & ns.ADD) === ns.ADD) {
          const us = ss.getInstanceType(bs, os, Es);
          Ps || (Ps = ss.createInstanceOfType(us)), Us.addRef(Gs, Ps, Ps !== cs || ws === ns.DELETE_AND_ADD && Ps === cs)
        }
      } else {
        const Gs = (qs = Object.keys(Es)[0], gw[qs]),
          us = mw.number(bs, os);
        null !== ss.resyncVisited && function(ss, ws) {
          const Gs = ss.resyncVisited;
          Gs.has(ws) || Gs.set(ws, new Set)
        }(ss, us);
        const xs = Us.refs.has(us) ? cs || Us.refs.get(us) : Gs.constructor.initializeForDecoder();
        if (Ps = xs.clone(!0), Ps[Qs] = Object.values(Es)[0], cs) {
          let ss = cs[Ks];
          if (void 0 !== ss && us !== ss) {
            (ws & ns.DELETE) !== ns.DELETE && Us.removeRef(ss);
            const Gs = cs.entries();
            let us;
            for (;
              (us = Gs.next()) && !us.done;) {
              const [ws, Gs] = us.value;
              "object" === typeof Gs && (ss = Gs[Ks]), Zs?.push({
                ref: cs,
                refId: ss,
                op: ns.DELETE,
                field: ws,
                value: void 0,
                previousValue: Gs
              })
            }
          }
        }
        Us.addRef(us, Ps, xs !== cs || ws === ns.DELETE_AND_ADD && xs === cs)
      }
      var qs;
      return Ps
    }
    const dG = function(ss, ws, Gs, us, ns) {
        const cs = ws[Gs.offset++],
          Es = us.constructor[Symbol.metadata],
          Ks = cs >> 6 << 6,
          bs = cs % (Ks || 255),
          os = Es[bs];
        if (void 0 === os) return console.warn("@colyseus/schema: field not defined at", {
          index: bs,
          ref: us.constructor.name,
          metadata: Es
        }), -1;
        const Zs = !0 === os.deprecated,
          Us = Zs ? void 0 : us[Ps](bs),
          xs = AG(ss, Ks, us, bs, Us, os.type, ws, Gs, ns);
        Zs || (null !== xs && void 0 !== xs && (us[os.name] = xs), Us !== xs && ns?.push({
          ref: us,
          refId: ss.currentRefId,
          op: Ks,
          field: os.name,
          value: xs,
          previousValue: Us
        }))
      },
      iG = function(ss, ws, Gs, us, cs) {
        const Es = us[Ms] ?? us,
          Ks = ws[Gs.offset++];
        if (Ks === ns.CLEAR) return ss.removeChildRefs(Es, cs), void Es.clear();
        const bs = mw.number(ws, Gs),
          os = Es[Qs],
          Zs = Es.constructor.COLLECTION_KIND;
        let Us;
        (Ks & ns.ADD) === ns.ADD ? Zs === YG ? (Us = mw.string(ws, Gs), Es.setIndex(bs, Us)) : Us = bs : Us = Es.getIndex(bs);
        const xs = Es[Ps](bs),
          qs = AG(ss, Ks, us, bs, xs, os, ws, Gs, cs);
        if (null !== ss.resyncVisited && LG(ss, us, Ks, Us, xs, qs, cs), null !== qs && void 0 !== qs) switch (Zs) {
          case YG:
            Es.$items.set(Us, qs);
            break;
          case aG:
            Es.$setAt(bs, qs, null !== ss.resyncVisited && Ks === ns.ADD ? ns.REPLACE : Ks);
            break;
          case fG:
          case NG:
          case XG:
            Es.$items.has(bs) || (Es.$items.set(bs, qs), "number" === typeof Es.$refId && bs >= Es.$refId && (Es.$refId = bs + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Es.constructor?.name} \u2014 item at index ${bs} was not stored.`)
        }
        xs !== qs && cs?.push({
          ref: us,
          refId: ss.currentRefId,
          op: Ks,
          dynamicIndex: Us,
          value: qs,
          previousValue: xs
        })
      },
      su = function(ss, ws, Gs, us, cs) {
        const Es = us[Ms] ?? us;
        let Ks, bs = ws[Gs.offset++];
        if (bs === ns.CLEAR) return ss.removeChildRefs(Es, cs), void Es.clear();
        if (bs === ns.REVERSE) return void Es.items.reverse();
        if (bs === ns.DELETE_BY_REFID) {
          const bs = mw.number(ws, Gs),
            os = ss.root.refs.get(bs);
          if (void 0 === os) return;
          if (ss.root.removeRef(bs), Ks = Es.findIndex((ss => ss === os)), -1 === Ks) return;
          return Es[xs](Ks), void cs?.push({
            ref: us,
            refId: ss.currentRefId,
            op: ns.DELETE,
            dynamicIndex: Ks,
            value: void 0,
            previousValue: os
          })
        }
        if (bs === ns.ADD_BY_REFID) {
          const us = mw.number(ws, Gs),
            ns = ss.root.refs.get(us);
          ns && (Ks = Es.findIndex((ss => ss === ns))), -1 !== Ks && void 0 !== Ks || (Ks = Es.length)
        } else Ks = mw.number(ws, Gs);
        const os = Es[Qs];
        let Zs = Ks;
        const Us = Es.items[Ks],
          Ps = AG(ss, bs, us, Ks, Us, os, ws, Gs, cs);
        null !== ss.resyncVisited && LG(ss, us, bs, Ks, Us, Ps, cs), null !== Ps && void 0 !== Ps && Ps !== Us && Es.$setAt(Ks, Ps, null !== ss.resyncVisited && bs === ns.ADD ? ns.REPLACE : bs), Us !== Ps && cs?.push({
          ref: us,
          refId: ss.currentRefId,
          op: bs,
          dynamicIndex: Zs,
          value: Ps,
          previousValue: Us
        })
      };
    class wu extends Error {}

    function Gu(ss, ws, Gs, us) {
      if (!(ss instanceof ws)) throw new wu(`a '${ws.name}' was expected, but '${ss&&ss.constructor.name}' was provided in ${Gs.constructor.name}#${us}`)
    }
    const uu = (ss, ws) => {
        const Gs = ss.toString(),
          us = ws.toString();
        return Gs < us ? -1 : Gs > us ? 1 : 0
      },
      nu = {
        get: (ss, ws) => "symbol" === typeof ws || isNaN(ws) ? Reflect.get(ss, ws) : ss.items[ws],
        set: (ss, ws, Gs) => {
          if ("symbol" !== typeof ws && !isNaN(ws)) {
            if (void 0 === Gs || null === Gs) ss.$deleteAt(ws);
            else {
              let us;
              if (Gs[ks]) {
                Gu(Gs, ss[Qs], ss, ws);
                const cs = ss.items[ws];
                ss.isMovingItems ? (us = ss.$wireIndex(Number(ws)), void 0 !== cs ? Gs[ks].isNew ? ss[ks].indexedOperation(us, ns.MOVE_AND_ADD) : (ss[ks].getChange(us) & ns.DELETE) === ns.DELETE ? ss[ks].indexedOperation(us, ns.DELETE_AND_MOVE) : ss[ks].indexedOperation(us, ns.MOVE) : Gs[ks].isNew && ss[ks].indexedOperation(us, ns.ADD), Gs[ks].setParent(ss, ss[ks].root, us)) : us = ss.$changeAt(Number(ws), Gs), void 0 !== cs && cs[ks].root?.remove(cs[ks])
              } else us = ss.$changeAt(Number(ws), Gs);
              ss.items[ws] = Gs, void 0 !== us && (ss.tmpItems[us] = Gs)
            }
            return !0
          }
          return Reflect.set(ss, ws, Gs)
        },
        deleteProperty: (ss, ws) => ("number" === typeof ws ? ss.$deleteAt(ws) : delete ss[ws], !0),
        has: (ss, ws) => "symbol" === typeof ws || isNaN(Number(ws)) ? Reflect.has(ss, ws) : Reflect.has(ss.items, ws)
      };
    class cu {
      [ks];
      [Ks];
      [Ms];
      [Qs];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[os] = VG;
      static[Zs] = su;
      static COLLECTION_KIND = aG;
      static[Us](ss, ws, Gs) {
        if (!Gs) return !0;
        const us = ss[Ms] ?? ss;
        return "string" === typeof us[Qs] || Gs.isChangeTreeVisible(us.tmpItems[ws]?.[ks])
      }
      static is(ss) {
        return Array.isArray(ss) || void 0 !== ss.array
      }
      static from(ss) {
        return new cu(...Array.from(ss))
      }
      constructor() {
        this[Qs] = void 0, this[Ms] = this;
        const ss = new Proxy(this, nu);
        return Object.defineProperty(this, ks, {
          value: new BG(ss, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ss
      }
      static initializeForDecoder() {
        const ss = Object.create(cu.prototype);
        ss.items = [], ss.isMovingItems = !1, ss._needsCompaction = !1, ss[Qs] = void 0, ss[Ms] = ss;
        const ws = new Proxy(ss, nu);
        return TG(ss, ws), ws
      }
      set length(ss) {
        0 === ss ? this.clear() : ss < this.items.length ? this.splice(ss, this.length - ss) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[ks].pause()
      }
      resumeTracking() {
        this[ks].resume()
      }
      untracked(ss) {
        return this[ks].untracked(ss)
      }
      get isTrackingPaused() {
        return this[ks].paused
      }
      push() {
        const ss = this[Ms],
          ws = ss.items,
          Gs = ss.tmpItems,
          us = ss[ks],
          cs = ss[Qs];
        let Es = Gs.length;
        for (let Ks = 0, bs = arguments.length; Ks < bs; Ks++, Es++) {
          const bs = Ks < 0 || arguments.length <= Ks ? void 0 : arguments[Ks];
          if (void 0 === bs || null === bs) return;
          "object" === typeof bs && cs && Gu(bs, cs, ss, Ks), us.indexedOperation(Es, ns.ADD), ws.push(bs), Gs.push(bs), bs[ks]?.setParent(this, us.root, Es)
        }
        return Es
      }
      pop() {
        const ss = this[Ms],
          ws = ss.tmpItems,
          Gs = ss.deletedIndexes;
        let us = -1;
        for (let cs = ws.length - 1; cs >= 0; cs--)
          if (!0 !== Gs[cs]) {
            us = cs;
            break
          } if (us < 0) return;
        const ns = ss.$isUnsentAdd(us);
        return ss[ks].delete(us), ns ? ss.$cancelAdd(us) : Gs[us] = !0, ss.items.pop()
      }
      at(ss) {
        return ss < 0 && (ss += this.length), this.items[ss]
      }
      $wireIndex(ss) {
        const ws = this.deletedIndexes;
        if (0 === ws.length) return ss;
        const Gs = this.tmpItems;
        let us = 0;
        for (let ns = 0; ns < Gs.length; ns++)
          if (!0 !== ws[ns]) {
            if (us === ss) return ns;
            us++
          } return Gs.length + (ss - us)
      }
      $isUnsentAdd(ss) {
        const ws = this[ks];
        return 0 === (576 & ws.flags) && !ws.paused && "string" !== typeof this[Qs] && ws.operationAt(ss) === ns.ADD
      }
      $cancelAdd(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Gs = this[ks],
          us = this.tmpItems[ss];
        this.tmpItems.splice(ss, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ss, 1), Gs.removeAt(ss, 1);
        const ns = us?.[ks];
        void 0 !== ns && void 0 === ns.root && ns.removeParent(this), ws && this.$reindexChildren(ss)
      }
      $reindexChildren(ss, ws) {
        if (!this[ks].hasFilteredFields) return;
        if ("string" === typeof this[Qs]) return;
        const Gs = this.tmpItems,
          us = Gs.length;
        if (void 0 !== ws)
          for (; ss < us && Gs[ss] === ws[ss];) ss++;
        for (let ns = ss; ns < us; ns++) Gs[ns]?.[ks]?.setParentIndex(this, ns)
      }
      $changeAt(ss, ws) {
        if (void 0 === ws || null === ws) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ss] === ws) return;
        const Gs = void 0 !== this.items[ss] ? "object" === typeof ws ? ns.DELETE_AND_ADD : ns.REPLACE : ns.ADD,
          us = this.$wireIndex(ss),
          cs = this[ks];
        return cs.change(us, Gs), ws[ks]?.setParent(this, cs.root, us), us
      }
      $deleteAt(ss, ws) {
        this[ks].delete(this.$wireIndex(ss), ws)
      }
      $setAt(ss, ws, Gs) {
        Gs === ns.ADD && void 0 !== this.items[ss] ? this.items.splice(ss, 0, ws) : Gs === ns.DELETE_AND_MOVE ? (this.items.splice(ss, 1), this.items[ss] = ws) : (ss > this.items.length && (this._needsCompaction = !0), this.items[ss] = ws)
      }
      clear() {
        const ss = this[Ms];
        if (0 === ss.items.length) return;
        const ws = ss[ks];
        ws.forEachChild(((ss, Gs) => {
          ws.root?.remove(ss)
        })), ws.discard(), ws.operation(ns.CLEAR), ss.items.length = 0, ss.tmpItems.length = 0
      } [Cs]() {
        const ss = this[Ms] ?? this,
          ws = ss[ks];
        if (ws.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Gs = ss.items;
        for (let us = 0; us < Gs.length; us++) Gs[us]?.[Cs]?.();
        ss.items.length = 0, ss.tmpItems.length = 0, ss.deletedIndexes.length = 0, ws.recycle(), ss[Ks] = void 0
      }
      concat() {
        return new cu(...this.items.concat(...arguments))
      }
      join(ss) {
        return this.items.join(ss)
      }
      reverse() {
        const ss = this[Ms],
          ws = ss[ks];
        if (ws.has() || ss.deletedIndexes.length > 0) {
          const ws = ss.items.slice().reverse();
          return this.clear(), this.push(...ws), this
        }
        return ws.operation(ns.REVERSE), ss.items.reverse(), ss.tmpItems.reverse(), ss.$reindexChildren(0), this
      }
      shift() {
        const ss = this[Ms],
          ws = ss.items;
        if (0 === ws.length) return;
        const Gs = ss[ks],
          us = ss.deletedIndexes;
        let cs = 0;
        for (; !0 === us[cs];) cs++;
        const Es = ss.$isUnsentAdd(cs);
        return Gs.delete(cs, ns.DELETE), Es ? ss.$cancelAdd(cs) : us[cs] = !0, ws.shift()
      }
      slice(ss, ws) {
        const Gs = new cu;
        return Gs.push(...this.items.slice(ss, ws)), Gs
      }
      sort() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uu;
        const ws = this[Ms];
        ws.isMovingItems = !0;
        const Gs = ws[ks];
        return ws.items.sort(ss).forEach(((ss, ws) => Gs.change(ws, ns.REPLACE))), ws.tmpItems.sort(ss), ws.$reindexChildren(0), ws.isMovingItems = !1, this
      }
      splice(ss, ws) {
        const Gs = this[Ms],
          us = Gs[ks],
          cs = Gs.items,
          Es = Gs.tmpItems,
          Ks = Gs.deletedIndexes,
          bs = cs.length,
          os = Es.length;
        for (var Zs = arguments.length, Us = new Array(Zs > 2 ? Zs - 2 : 0), Ps = 2; Ps < Zs; Ps++) Us[Ps - 2] = arguments[Ps];
        const xs = Us.length,
          qs = [];
        for (let ns = 0; ns < os; ns++) !0 !== Ks[ns] && qs.push(ns);
        let Qs;
        if (bs > ss) {
          void 0 === ws && (ws = bs - ss);
          for (let cs = ss; cs < ss + ws; cs++) {
            const ss = qs[cs],
              ws = Gs.$isUnsentAdd(ss);
            us.delete(ss, ns.DELETE), ws ? (Qs ??= []).push(ss) : Ks[ss] = !0
          }
        } else ws = 0;
        if (xs > 0) {
          const cs = qs[ss] ?? bs,
            os = Math.min(xs, ws);
          for (let ss = 0; ss < os; ss++) {
            const ws = cs + ss;
            let Gs;
            const bs = void 0 !== Qs ? Qs.indexOf(ws) : -1; - 1 !== bs ? (Qs.splice(bs, 1), Gs = ns.ADD) : Gs = Ks[ws] ? ns.DELETE_AND_ADD : ns.ADD, us.indexedOperation(ws, Gs), Es[ws] = Us[ss], Ks[ws] = !1, Us[ss][ks]?.setParent(this, us.root, ws)
          }
          const Zs = xs - os;
          if (Zs > 0) {
            const ss = cs + os;
            us.insertAt(ss, Zs);
            for (let ws = 0; ws < Zs; ws++) Us[os + ws][ks]?.setParent(this, us.root, ss + ws);
            Ks.length > 0 && Ks.splice(ss, 0, ...new Array(Zs).fill(!1)), Es.splice(ss, 0, ...Us.slice(os)), Gs.$reindexChildren(ss + Zs)
          }
        }
        if (void 0 !== Qs && Qs.length > 0) {
          for (let ss = Qs.length - 1; ss >= 0; ss--) Gs.$cancelAdd(Qs[ss], !1);
          Gs.$reindexChildren(Qs[0])
        }
        return us.root?.enqueueChangeTree(us), cs.splice(ss, ws, ...Us)
      }
      unshift() {
        const ss = this[Ms],
          ws = ss[ks];
        ws.unshift(arguments.length);
        for (let us = 0; us < arguments.length; us++)(us < 0 || arguments.length <= us ? void 0 : arguments[us])?.[ks]?.setParent(this, ws.root, us);
        const Gs = ss.deletedIndexes;
        return Gs.length > 0 && Gs.unshift(...new Array(arguments.length).fill(!1)), ss.tmpItems.unshift(...arguments), ss.$reindexChildren(arguments.length), ss.items.unshift(...arguments)
      }
      indexOf(ss, ws) {
        return this.items.indexOf(ss, ws)
      }
      lastIndexOf(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ss, ws)
      }
      every(ss, ws) {
        return this.items.every(ss, ws)
      }
      some(ss, ws) {
        return this.items.some(ss, ws)
      }
      forEach(ss, ws) {
        return this.items.forEach(ss, ws)
      }
      map(ss, ws) {
        return this.items.map(ss, ws)
      }
      filter(ss, ws) {
        return this.items.filter(ss, ws)
      }
      reduce(ss, ws) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ss, ws) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ss, ws) {
        return this.items.find(ss, ws)
      }
      findIndex(ss, ws) {
        return this.items.findIndex(ss, ws)
      }
      fill(ss, ws, Gs) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ss, ws, Gs) {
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
        return cu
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
      includes(ss, ws) {
        return this.items.includes(ss, ws)
      }
      flatMap(ss, ws) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ss) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ss, ws) {
        const Gs = this.items.slice();
        return ss < 0 && (ss += this.length), Gs[ss] = ws, new cu(...Gs)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ss) {
        return this.items.slice().sort(ss)
      }
      toSpliced(ss, ws) {
        for (var Gs = arguments.length, us = new Array(Gs > 2 ? Gs - 2 : 0), ns = 2; ns < Gs; ns++) us[ns - 2] = arguments[ns];
        const cs = this.items.slice();
        return cs.splice.apply(cs, arguments), cs
      }
      shuffle() {
        return this.move((ss => {
          let ws = this.items.length;
          for (; 0 != ws;) {
            let ss = Math.floor(Math.random() * ws);
            ws--, [this[ws], this[ss]] = [this[ss], this[ws]]
          }
        }))
      }
      move(ss) {
        return this.isMovingItems = !0, ss(this), this.isMovingItems = !1, this
      } [Ps](ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = this[Ms] ?? this;
        return ws || Gs.deletedIndexes[ss] ? Gs.items[ss] : Gs.tmpItems[ss] || Gs.items[ss]
      } [xs](ss) {
        const ws = this[Ms] ?? this;
        ws.items[ss] = void 0, ws._needsCompaction = !0
      } [ls]() {
        const ss = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ss), this.deletedIndexes.length = 0)
      } [ms]() {
        const ss = this[Ms] ?? this;
        ss._needsCompaction && (ss._needsCompaction = !1, ss.items = ss.items.filter((ss => void 0 !== ss)))
      } [qs](ss, ws, Gs) {
        const us = this[Ms] ?? this,
          ns = us.items;
        let cs = !1;
        for (let Es = 0; Es < ns.length; Es++) {
          const Ks = ns[Es];
          ss.has(Es) ? Gs(Ks) : (cs = !0, ws(Ks, Es), us[xs](Es))
        }
        cs && us[ms]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ss => "function" === typeof ss.toJSON ? ss.toJSON() : ss))
      }
      clone(ss) {
        let ws;
        return ss ? (ws = new cu, ws.push(...this.items)) : ws = new cu(...this.map((ss => ss[ks] ? ss.clone() : ss))), ws
      }
    }
    Dw("array", {
      constructor: cu
    });
    class Eu {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ss) {
        const ws = this.indexByKey[ss];
        return void 0 === ws ? void 0 : ws
      }
      assign(ss) {
        const ws = this.nextIndex++;
        return this.indexByKey[ss] = ws, this.keyByIndex.set(ws, ss), ws
      }
      snapshot(ss, ws) {
        (this.snapshots ??= new Map).set(ss, ws)
      }
      forgetSnapshot(ss) {
        this.snapshots?.delete(ss)
      }
      snapshotAt(ss) {
        return this.snapshots?.get(ss)
      }
      setIndex(ss, ws) {
        this.keyByIndex.set(ss, ws), this.indexByKey[ws] = ss
      }
      keyOf(ss) {
        return this.keyByIndex.get(ss)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ss] of this.snapshots) {
            const ws = this.keyByIndex.get(ss);
            void 0 !== ws && (delete this.indexByKey[ws], this.keyByIndex.delete(ss))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Ju {
      [ks];
      [Ks];
      childType;
      [Qs];
      $items = new Map;
      journal = new Eu;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= zw()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= zw()).priority = ss
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[os] = tG;
      static[Zs] = iG;
      static COLLECTION_KIND = YG;
      static[Us](ss, ws, Gs) {
        if (!Gs || "string" === typeof ss[Qs]) return !0;
        const us = ss[Ps](ws) ?? ss.journal.snapshotAt(ws);
        return Gs.isChangeTreeVisible(us[ks])
      }
      static is(ss) {
        return void 0 !== ss.map
      }
      constructor(ss) {
        if (Object.defineProperty(this, ks, {
            value: new BG(this),
            enumerable: !1,
            writable: !0
          }), this[Qs] = void 0, ss)
          if (ss instanceof Map || ss instanceof Ju) ss.forEach(((ss, ws) => this.set(ws, ss)));
          else
            for (const ws in ss) this.set(ws, ss[ws])
      }
      static initializeForDecoder() {
        const ss = Object.create(Ju.prototype);
        return ss.$items = new Map, ss.journal = new Eu, ss[Qs] = void 0, TG(ss), ss
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Ju
      }
      set(ss, ws) {
        if (void 0 === ws || null === ws) throw new Error(`MapSchema#set('${ss}', ${ws}): trying to set ${ws} value on '${ss}'.`);
        "object" === typeof ws && this[Qs] && Gu(ws, this[Qs], this, ss), ss = ss.toString();
        const Gs = this[ks],
          us = void 0 !== ws[ks],
          cs = this.journal;
        let Es, Ks = cs.indexOf(ss);
        if (void 0 !== Ks) {
          Es = ns.REPLACE;
          const Gs = this.$items.get(ss);
          if (Gs === ws) return;
          us && (Es = ns.DELETE_AND_ADD, void 0 !== Gs && Gs[ks].root?.remove(Gs[ks])), void 0 !== cs.snapshotAt(Ks) && cs.forgetSnapshot(Ks)
        } else Ks = cs.assign(ss), Es = ns.ADD;
        return this.$items.set(ss, ws), Es === ns.ADD && Gs.isStreamCollection ? void 0 !== Gs.root && Iw(this, Gs.root, Ks) : Gs.change(Ks, Es), us && ws[ks].setParent(this, Gs.root, Ks), this
      }
      get(ss) {
        return this.$items.get(ss)
      }
      getOrInsert(ss, ws) {
        return this.$items.has(ss) ? this.$items.get(ss) : (this.set(ss, ws), ws)
      }
      getOrInsertComputed(ss, ws) {
        if (this.$items.has(ss)) return this.$items.get(ss);
        const Gs = ws(ss);
        return this.set(ss, Gs), Gs
      }
      delete(ss) {
        if (!this.$items.has(ss)) return !1;
        const ws = this.journal.indexOf(ss),
          Gs = this.$items.get(ss),
          us = this[ks];
        if (us.isStreamCollection) {
          const ns = us.root;
          let cs = !1;
          return void 0 !== ns && (cs = ew(this, ns, this[Ks], ws)), void 0 !== Gs?.[ks] && ns?.remove(Gs[ks]), this.$items.delete(ss), cs || this.journal.snapshot(ws, Gs), !0
        }
        return this.journal.snapshot(ws, Gs), us.delete(ws), this.$items.delete(ss)
      }
      clear() {
        const ss = this[ks];
        ss.discard(), ss.forEachChild(((ws, Gs) => {
          ss.root?.remove(ws)
        })), this.journal.reset(), this.$items.clear(), ss.operation(ns.CLEAR)
      } [Cs]() {
        const ss = this[ks];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[Cs]?.())), this.$items.clear(), this.journal.reset(), ss.recycle(), this[Ks] = void 0
      }
      has(ss) {
        return this.$items.has(ss)
      }
      forEach(ss) {
        this.$items.forEach(ss)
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
        this[ks].pause()
      }
      resumeTracking() {
        this[ks].resume()
      }
      untracked(ss) {
        return this[ks].untracked(ss)
      }
      get isTrackingPaused() {
        return this[ks].paused
      }
      setIndex(ss, ws) {
        this.journal.setIndex(ss, ws)
      }
      getIndex(ss) {
        return this.journal.keyOf(ss)
      } [Ps](ss) {
        const ws = this.journal.keyOf(ss);
        return void 0 !== ws ? this.$items.get(ws) : void 0
      } [xs](ss) {
        const ws = this.journal.keyOf(ss);
        void 0 !== ws && (this.$items.delete(ws), this.journal.keyByIndex.delete(ss))
      } [qs](ss, ws, Gs) {
        let us = null;
        if (this.$items.forEach(((ns, cs) => {
            ss.has(cs) ? Gs(ns) : ((us ??= new Set).add(cs), ws(ns, cs))
          })), null !== us) {
          us.forEach((ss => {
            this.$items.delete(ss), delete this.journal.indexByKey[ss]
          }));
          const ss = [];
          this.journal.keyByIndex.forEach(((ws, Gs) => {
            us.has(ws) && ss.push(Gs)
          }));
          for (let ws = 0; ws < ss.length; ws++) this.journal.keyByIndex.delete(ss[ws])
        }
      } [ls]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ss) {
        hw(this, ss)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ss => {
          let [ws, Gs] = ss;
          return [ws, "function" === typeof Gs.toJSON ? Gs.toJSON() : Gs]
        })))
      }
      clone(ss) {
        let ws;
        return ss ? ws = Object.assign(new Ju, this) : (ws = new Ju, this.forEach(((ss, Gs) => {
          ss[ks] ? ws.set(Gs, ss.clone()) : ws.set(Gs, ss)
        }))), ws
      }
    }
    Dw("map", {
      constructor: Ju
    });
    class Ku {
      [ks];
      [Ks];
      [Qs];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= zw()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= zw()).priority = ss
      }
      static[os] = RG;
      static[Zs] = iG;
      static COLLECTION_KIND = NG;
      static[Us](ss, ws, Gs) {
        return !Gs || "string" === typeof ss[Qs] || Gs.isChangeTreeVisible((ss[Ps](ws) ?? ss.deletedItems[ws])[ks])
      }
      static is(ss) {
        return void 0 !== ss.collection
      }
      constructor(ss) {
        Object.defineProperty(this, ks, {
          value: new BG(this),
          enumerable: !1,
          writable: !0
        }), this[Qs] = void 0, ss && ss.forEach((ss => this.add(ss)))
      }
      static initializeForDecoder() {
        const ss = Object.create(Ku.prototype);
        return ss.$items = new Map, ss.deletedItems = {}, ss.$refId = 0, ss[Qs] = void 0, TG(ss), ss
      }
      add(ss) {
        const ws = this.$refId++,
          Gs = this[ks];
        return this.$items.set(ws, ss), Gs.isStreamCollection ? void 0 !== Gs.root && Iw(this, Gs.root, ws) : Gs.change(ws), void 0 !== ss[ks] && ss[ks].setParent(this, Gs.root, ws), ws
      }
      at(ss) {
        const ws = Array.from(this.$items.keys())[ss];
        return this.$items.get(ws)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ss) {
        const ws = this.$items.entries();
        let Gs, us;
        for (;
          (us = ws.next()) && !us.done;)
          if (ss === us.value[1]) {
            Gs = us.value[0];
            break
          } if (void 0 === Gs) return !1;
        const ns = this[ks];
        if (ns.isStreamCollection) {
          const ss = ns.root,
            ws = this.$items.get(Gs);
          return void 0 !== ss && ew(this, ss, this[Ks], Gs), void 0 !== ws?.[ks] && ss?.remove(ws[ks]), this.deletedItems[Gs] = ws, this.$items.delete(Gs)
        }
        return this.deletedItems[Gs] = ns.delete(Gs), this.$items.delete(Gs)
      }
      clear() {
        const ss = this[ks];
        ss.discard(), ss.forEachChild(((ws, Gs) => {
          ss.root?.remove(ws)
        })), this.$items.clear(), ss.operation(ns.CLEAR)
      } [Cs]() {
        const ss = this[ks];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[Cs]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ss.recycle(), this[Ks] = void 0
      }
      has(ss) {
        return Array.from(this.$items.values()).some((ws => ws === ss))
      }
      forEach(ss) {
        this.$items.forEach(((ws, Gs, us) => ss(ws, Gs, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[ks].pause()
      }
      resumeTracking() {
        this[ks].resume()
      }
      untracked(ss) {
        return this[ks].untracked(ss)
      }
      get isTrackingPaused() {
        return this[ks].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ss, ws) {}
      getIndex(ss) {
        return ss
      } [Ps](ss) {
        return this.$items.get(ss)
      } [xs](ss) {
        this.$items.delete(ss)
      } [qs](ss, ws, Gs) {
        let us = null;
        if (this.$items.forEach(((ns, cs) => {
            ss.has(cs) ? Gs(ns) : ((us ??= []).push(cs), ws(ns, cs))
          })), null !== us)
          for (let ns = 0; ns < us.length; ns++) this[xs](us[ns])
      } [ls]() {
        for (const ss in this.deletedItems) delete this.deletedItems[ss]
      }
      _dropView(ss) {
        hw(this, ss)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach(((ws, Gs) => {
          ss.push("function" === typeof ws.toJSON ? ws.toJSON() : ws)
        })), ss
      }
      clone(ss) {
        let ws;
        return ss ? ws = Object.assign(new Ku, this) : (ws = new Ku, this.forEach((ss => {
          ss[ks] ? ws.add(ss.clone()) : ws.add(ss)
        }))), ws
      }
    }
    Dw("collection", {
      constructor: Ku
    });
    class ju {
      [ks];
      [Ks];
      [Qs];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= zw()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= zw()).priority = ss
      }
      static[os] = RG;
      static[Zs] = iG;
      static COLLECTION_KIND = fG;
      static[Us](ss, ws, Gs) {
        return !Gs || "string" === typeof ss[Qs] || Gs.isVisible((ss[Ps](ws) ?? ss.deletedItems[ws])[ks])
      }
      static is(ss) {
        return void 0 !== ss.set
      }
      constructor(ss) {
        Object.defineProperty(this, ks, {
          value: new BG(this),
          enumerable: !1,
          writable: !0
        }), this[Qs] = void 0, ss && ss.forEach((ss => this.add(ss)))
      }
      static initializeForDecoder() {
        const ss = Object.create(ju.prototype);
        return ss.$items = new Map, ss.deletedItems = {}, ss.$refId = 0, ss[Qs] = void 0, TG(ss), ss
      }
      add(ss) {
        if (this.has(ss)) return !1;
        const ws = this.$refId++,
          Gs = this[ks];
        return this.$items.set(ws, ss), Gs.isStreamCollection ? void 0 !== Gs.root && Iw(this, Gs.root, ws) : Gs.change(ws, ns.ADD), void 0 !== ss[ks] && ss[ks].setParent(this, Gs.root, ws), ws
      }
      entries() {
        return this.$items.entries()
      }
      delete(ss) {
        const ws = this.$items.entries();
        let Gs, us;
        for (;
          (us = ws.next()) && !us.done;)
          if (ss === us.value[1]) {
            Gs = us.value[0];
            break
          } if (void 0 === Gs) return !1;
        const ns = this[ks];
        if (ns.isStreamCollection) {
          const ss = ns.root,
            ws = this.$items.get(Gs);
          return void 0 !== ss && ew(this, ss, this[Ks], Gs), void 0 !== ws?.[ks] && ss?.remove(ws[ks]), this.deletedItems[Gs] = ws, this.$items.delete(Gs)
        }
        return this.deletedItems[Gs] = ns.delete(Gs), this.$items.delete(Gs)
      }
      clear() {
        const ss = this[ks];
        ss.discard(), this.$items.clear(), ss.operation(ns.CLEAR)
      } [Cs]() {
        const ss = this[ks];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[Cs]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ss.recycle(), this[Ks] = void 0
      }
      has(ss) {
        const ws = this.$items.values();
        let Gs, us = !1;
        for (;
          (Gs = ws.next()) && !Gs.done;)
          if (ss === Gs.value) {
            us = !0;
            break
          } return us
      }
      forEach(ss) {
        this.$items.forEach(((ws, Gs, us) => ss(ws, Gs, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[ks].pause()
      }
      resumeTracking() {
        this[ks].resume()
      }
      untracked(ss) {
        return this[ks].untracked(ss)
      }
      get isTrackingPaused() {
        return this[ks].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ss, ws) {}
      getIndex(ss) {
        return ss
      } [Ps](ss) {
        return this.$items.get(ss)
      } [xs](ss) {
        this.$items.delete(ss)
      } [qs](ss, ws, Gs) {
        let us = null;
        if (this.$items.forEach(((ns, cs) => {
            ss.has(cs) ? Gs(ns) : ((us ??= []).push(cs), ws(ns, cs))
          })), null !== us)
          for (let ns = 0; ns < us.length; ns++) this[xs](us[ns])
      } [ls]() {
        for (const ss in this.deletedItems) delete this.deletedItems[ss]
      }
      _dropView(ss) {
        hw(this, ss)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach(((ws, Gs) => {
          ss.push("function" === typeof ws.toJSON ? ws.toJSON() : ws)
        })), ss
      }
      clone(ss) {
        let ws;
        return ss ? ws = Object.assign(new ju, this) : (ws = new ju, this.forEach((ss => {
          ss[ks] ? ws.add(ss.clone()) : ws.add(ss)
        }))), ws
      }
    }
    Dw("set", {
      constructor: ju
    });
    class bu {
      [ks];
      [Ks];
      [Qs];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= zw()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= zw()).priority = ss
      }
      static $isStream = !0;
      static[os] = RG;
      static[Zs] = iG;
      static COLLECTION_KIND = XG;
      static[Us](ss, ws, Gs) {
        if (!Gs) return !0;
        const us = ss[Ps](ws);
        return void 0 !== us && Gs.isVisible(us[ks])
      }
      static is(ss) {
        return ss && void 0 !== ss.stream
      }
      constructor() {
        Object.defineProperty(this, ks, {
          value: new BG(this),
          enumerable: !1,
          writable: !0
        }), this[Qs] = void 0
      }
      static initializeForDecoder() {
        const ss = Object.create(bu.prototype);
        return ss.$items = new Map, ss.$nextPosition = 0, ss._itemIndex = new Map, ss[Qs] = void 0, TG(ss), ss
      }
      add(ss) {
        if (this._itemIndex.has(ss)) return -1;
        const ws = this.$nextPosition++;
        this.$items.set(ws, ss), this._itemIndex.set(ss, ws);
        const Gs = this[ks].root;
        return void 0 !== ss[ks] && ss[ks].setParent(this, Gs, ws), void 0 !== Gs && Iw(this, Gs, ws), ws
      }
      remove(ss) {
        const ws = this._itemIndex.get(ss);
        if (void 0 === ws) return !1;
        this._itemIndex.delete(ss), this.$items.delete(ws);
        const Gs = this[ks].root;
        return void 0 !== Gs && (ew(this, Gs, this[Ks], ws), void 0 !== ss[ks] && Gs.remove(ss[ks])), !0
      }
      has(ss) {
        return this._itemIndex.has(ss)
      }
      clear() {
        const ss = this[ks].root;
        if (void 0 !== ss) {
          ! function(ss, ws, Gs) {
            const us = ss._stream;
            if (void 0 !== us) {
              us.broadcastPending.clear();
              for (const ss of us.sentBroadcast) us.broadcastDeletes.add(ss);
              us.sentBroadcast.clear(), ws.forEachActiveView((ss => {
                us.pendingByView.get(ss.id)?.clear();
                const ws = us.sentByView.get(ss.id);
                if (void 0 !== ws && ws.size > 0) {
                  let us = ss.changes.get(Gs);
                  void 0 === us && (us = new Map, ss.changes.set(Gs, us));
                  for (const ss of ws) us.set(ss, ns.DELETE);
                  ws.clear()
                }
              }))
            }
          }(this, ss, this[Ks]);
          for (const ws of this.$items.values()) void 0 !== ws[ks] && ss.remove(ws[ks])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ss) {
        for (const [ws, Gs] of this.$items) ss(Gs, ws, this)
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
      setIndex(ss, ws) {}
      getIndex(ss) {
        return ss
      } [Ps](ss) {
        return this.$items.get(ss)
      } [xs](ss) {
        const ws = this.$items.get(ss);
        void 0 !== ws && (this._itemIndex.delete(ws), this.$items.delete(ss))
      } [qs]() {} [ls]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach((ws => {
          ss.push("function" === typeof ws?.toJSON ? ws.toJSON() : ws)
        })), ss
      }
      clone(ss) {
        if (ss) {
          return Object.assign(new bu, this)
        }
        const ws = new bu;
        return ws.maxPerTick = this.maxPerTick, this.forEach((ss => {
          ws.add("function" === typeof ss?.clone ? ss.clone() : ss)
        })), ws
      }
      _dropView(ss) {
        hw(this, ss)
      }
      _unregister() {}
    }
    Dw("stream", {
      constructor: bu
    });
    class ou {
      [rs] = !0;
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
      constructor(ss) {
        this._type = ss
      }
      default (ss) {
        return this._default = ss, this._hasDefault = !0, this
      }
      view(ss) {
        return this._view = ss ?? -1, this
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
        const ss = this._type;
        if (ss && "object" === typeof ss && void 0 !== ss.array) throw new Error(Fw);
        return this._stream = !0, this
      }
      priority(ss) {
        return this._streamPriority = ss, this
      }
      deprecated() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = ss, this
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

    function Zu(ss) {
      return null != ss && !0 === ss[rs]
    }

    function Uu(ss) {
      return () => new ou(ss)
    }

    function Pu(ss) {
      if (Zu(ss)) {
        const ws = ss._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof ws?`use the type name instead: t.array("${ws}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ss
    }

    function xu(ss) {
      return new ou({
        quantized: tw(ss)
      })
    }
    const qu = Object.freeze({
        string: Uu("string"),
        number: Uu("number"),
        boolean: Uu("boolean"),
        int8: Uu("int8"),
        uint8: Uu("uint8"),
        int16: Uu("int16"),
        uint16: Uu("uint16"),
        int32: Uu("int32"),
        uint32: Uu("uint32"),
        int64: Uu("int64"),
        uint64: Uu("uint64"),
        float32: Uu("float32"),
        float64: Uu("float64"),
        bigint64: Uu("bigint64"),
        biguint64: Uu("biguint64"),
        ref: ss => new ou(ss),
        array: ss => new ou({
          array: Pu(ss)
        }),
        map: ss => new ou({
          map: Pu(ss)
        }),
        set: ss => new ou({
          set: Pu(ss)
        }),
        collection: ss => new ou({
          collection: Pu(ss)
        }),
        stream: ss => {
          const ws = new ou({
            stream: Pu(ss)
          });
          return ws._stream = !0, ws
        },
        quantized: xu,
        angle: ss => xu({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ss?.bits ?? 16
        })
      }),
      ku = -1;

    function Qu(ss) {
      return pw.register(ss), ss
    }

    function Mu() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ku;
      return function(ws, Gs) {
        const us = Aw.initialize(ws.constructor);
        Aw.setTag(us, Gs, ss)
      }
    }

    function lu(ss, ws) {
      const Gs = Aw.initialize(ss.constructor);
      Aw.setUnreliable(Gs, ws)
    }

    function Cu(ss, ws) {
      const Gs = Aw.initialize(ss.constructor);
      Aw.setPatchOnly(Gs, ws)
    }

    function mu(ss, ws) {
      const Gs = Aw.initialize(ss.constructor);
      Aw.setFullStateOnly(Gs, ws)
    }

    function gu(ss, ws) {
      return function(Gs, us) {
        const ns = Gs.constructor;
        if (!ss) throw new Error(`${ns.name}: @type() reference provided for "${us}" is undefined. Make sure you don't have any circular dependencies.`);
        ss = Yw(ss, `${ns.name}.${us}`), pw.register(ns);
        const cs = Object.getPrototypeOf(ns)[Symbol.metadata],
          Es = Aw.initialize(ns);
        let Ks = Es[us];
        if (void 0 !== Es[Ks]) {
          if (Es[Ks].deprecated) return;
          if (void 0 !== Es[Ks].type) {
            const ss = new Error(`@colyseus/schema: Duplicate '${us}' definition on '${ns.name}'.\nCheck @type() annotation`);
            throw new Error(`${ss.message} ${ss.stack.split("\n")[4].trim()}`)
          }
        } else Ks = Es[zs] ?? (cs && cs[zs]) ?? -1, Ks++;
        if (ws && ws.manual) Aw.addField(Es, Ks, us, ss, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: ws,
            childType: Gs
          } = vw(ss);
          Aw.addField(Es, Ks, us, ss, Du(us, Ks, Gs, ws))
        }
        Es[Ds][us] && Object.defineProperty(Gs, us, Es[Ds][us]), ("string" === typeof ss || Rw(ss)) && (Es[Fs] || Object.defineProperty(Es, Fs, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Es[Fs][Ks] = "string" === typeof ss ? uw[ss] : Lw(ss.quantized))
      }
    }
    const ru = {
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

    function Du(ss, ws, Gs, us) {
      let cs;
      return cs = us ? function(ss, ws, Gs, us) {
        const cs = us.constructor === cu,
          Es = us.constructor === Ju;
        return function(ss) {
          const us = this[gs],
            Ks = us[ws];
          if (ss !== Ks) {
            if (void 0 !== ss && null !== ss) {
              if (!cs || ss instanceof cu)
                if (!Es || ss instanceof Ju) ss[Qs] = Gs;
                else {
                  const ws = new Ju;
                  if (ws[Qs] = Gs, ss instanceof Map) ss.forEach(((ss, Gs) => ws.set(Gs, ss)));
                  else
                    for (const Gs in ss) ws.set(Gs, ss[Gs]);
                  ss = ws
                }
              else {
                const ws = new cu;
                ws[Qs] = Gs, ws.push(...ss), ss = ws
              }
              const us = this[ks],
                os = this.constructor;
              void 0 !== Ks && null !== Ks && Ks[ks] ? (us.root?.remove(Ks[ks]), os[bs](us, ws, ns.DELETE_AND_ADD)) : os[bs](us, ws, ns.ADD), ss[ks]?.setParent(this, us.root, ws)
            } else void 0 !== Ks && null !== Ks && this[ks].delete(ws);
            us[ws] = ss
          }
        }
      }(0, ws, Gs, us) : "string" === typeof Gs ? function(ss, ws, Gs) {
        const us = ru[Gs],
          cs = "string" === Gs,
          Es = "boolean" === Gs;
        return function(Gs) {
          const Ks = this[gs],
            os = Ks[ws];
          if (Gs !== os) {
            if (void 0 !== Gs && null !== Gs) {
              if (!Es && void 0 !== us && typeof Gs !== us && (!cs || null !== Gs)) {
                const ws = Gs && Gs.constructor ? ` (${Gs.constructor.name})` : "";
                throw new wu(`a '${us}' was expected, but '${JSON.stringify(Gs)}'${ws} was provided in ${this.constructor.name}#${ss}`)
              }
              this.constructor[bs](this[ks], ws, ns.ADD)
            } else void 0 !== os && null !== os && this[ks].delete(ws);
            Ks[ws] = Gs
          }
        }
      }(ss, ws, Gs) : Rw(Gs) ? function(ss, ws, Gs) {
        return function(us) {
          const cs = this[gs],
            Es = cs[ws];
          if (void 0 !== us && null !== us) {
            if ("number" !== typeof us) throw new wu(`a 'number' was expected, but '${JSON.stringify(us)}' was provided in ${this.constructor.name}#${ss}`);
            if ((us = Vw(Gs, Ww(Gs, us))) === Es) return;
            this.constructor[bs](this[ks], ws, ns.ADD)
          } else {
            if (us === Es) return;
            void 0 !== Es && null !== Es && this[ks].delete(ws)
          }
          cs[ws] = us
        }
      }(ss, ws, Gs.quantized) : function(ss, ws, Gs) {
        return function(us) {
          const cs = this[gs],
            Es = cs[ws];
          if (us !== Es) {
            if (void 0 !== us && null !== us) {
              Gu(us, Gs, this, ss);
              const cs = this[ks],
                Ks = this.constructor;
              void 0 !== Es && null !== Es && Es[ks] ? (cs.root?.remove(Es[ks]), Ks[bs](cs, ws, ns.DELETE_AND_ADD)) : Ks[bs](cs, ws, ns.ADD), us[ks]?.setParent(this, cs.root, ws)
            } else void 0 !== Es && null !== Es && this[ks].delete(ws);
            cs[ws] = us
          }
        }
      }(ss, ws, Gs), {
        get: function() {
          return this[gs][ws]
        },
        set: cs,
        enumerable: !0,
        configurable: !0
      }
    }

    function yu() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(ws, Gs) {
        const us = Aw.initialize(ws.constructor);
        Aw.setDeprecated(us, Gs), ss && (us[Ds] ??= {}, us[Ds][Gs] = {
          get: function() {
            throw new Error(`${Gs} is deprecated.`)
          },
          set: function(ss) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(ws, Gs, us[Ds][Gs]))
      }
    }
    let Fu = !1;

    function zu(ss, ws, Gs) {
      Fu || (Fu = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let us in ws) gu(ws[us], Gs)(ss.prototype, us);
      return ss
    }

    function Ou(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eu;
      if (null == ss || "object" !== typeof ss) throw new Error(`schema(): first argument must be a fields object (got ${typeof ss}).`);
      const us = {},
        ns = {},
        cs = {},
        Es = {},
        Ks = (ss, ws) => {
          if (ws.hasDefault)((ss, ws) => {
            "function" === typeof ws ? Es[ss] = ws : ws && "function" === typeof ws.clone ? Es[ss] = () => ws.clone() : cs[ss] = ws
          })(ss, ws.default);
          else if (!ws.optional) {
            const Gs = function(ss) {
              if (ss && "object" === typeof ss) {
                if (void 0 !== ss.array) return () => new cu;
                if (void 0 !== ss.map) return () => new Ju;
                if (void 0 !== ss.set) return () => new ju;
                if (void 0 !== ss.collection) return () => new Ku;
                if (void 0 !== ss.stream) return () => new bu
              } else if ("function" === typeof ss && eu.is(ss) && (!ss.prototype.initialize || 0 === ss.prototype.initialize.length)) return () => new ss
            }(ws.type);
            Gs && (Es[ss] = Gs)
          }
        },
        bs = {},
        os = [],
        Zs = [],
        Us = {},
        Ps = [],
        xs = [],
        qs = {},
        ks = [];
      for (const gs in ss) {
        const Gs = ss[gs],
          cs = `schema(${ws?`'${ws}'`:""}): field '${gs}'`;
        if (Zu(Gs)) {
          const ss = Gs.toDefinition();
          if (ss.noSync) {
            if (void 0 !== ss.view || ss.unreliable || ss.patchOnly || ss.fullStateOnly || ss.stream) throw new Error(`${cs} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Ks(gs, ss);
            continue
          }
          if (ss.patchOnly && ss.fullStateOnly) throw new Error(`${cs} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const ws = Yw(ss.type, cs);
          if ("function" === typeof ws && !eu.is(ws)) throw new Error(`${cs} is a synced ref to non-Schema class '${ws.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          us[gs] = ws, void 0 !== ss.view && (bs[gs] = ss.view), ss.unreliable && os.push(gs), ss.patchOnly && Zs.push(gs), ss.deprecated && (Us[gs] = ss.deprecatedThrows), ss.fullStateOnly && Ps.push(gs), ss.stream && xs.push(gs), void 0 !== ss.streamPriority && (qs[gs] = ss.streamPriority), ss.optional && ks.push(gs), Ks(gs, ss)
        } else {
          if ("function" !== typeof Gs) throw new Error(`${cs} must be a t.* builder, Schema subclass, or method (got ${typeof Gs}).`);
          eu.is(Gs) ? (us[gs] = Gs, Gs.prototype.initialize && 0 !== Gs.prototype.initialize.length || (Es[gs] = () => new Gs)) : ns[gs] = Gs
        }
      }
      const Qs = ss => {
          for (const ws in cs) ss[ws] = cs[ws];
          for (const ws in Es) ss[ws] = Es[ws]()
        },
        Ms = () => {
          const ss = {};
          return Qs(ss), ss
        },
        ls = "function" === typeof ns.initialize,
        Cs = ns.initialize ?? Gs._initialize,
        ms = class extends Gs {
          constructor() {
            for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
            const ns = ws[0];
            void 0 === ns ? (super(), Qs(this)) : super(Object.assign(Ms(), ls ? (ss => {
              const ws = Object.keys(us),
                Gs = {};
              for (const us in ss) ws.includes(us) || (Gs[us] = ss[us]);
              return Gs
            })(ns) : ns)), Cs && new.target === ms && Cs.apply(this, ws)
          }
        };
      ws && Object.defineProperty(ms, "name", {
        value: ws
      }), Aw.setFields(ms, us), ms._getDefaultValues = Ms, ms._initialize = Cs, Object.assign(ms.prototype, ns);
      for (const gs in bs) Mu(bs[gs])(ms.prototype, gs);
      for (const gs of os) lu(ms.prototype, gs);
      for (const gs of Zs) Cu(ms.prototype, gs);
      for (const gs in Us) yu(Us[gs])(ms.prototype, gs);
      if (Ps.length > 0 || xs.length > 0) {
        const ss = ms[Symbol.metadata];
        for (const ws of Ps) Aw.setFullStateOnly(ss, ws);
        for (const ws of xs) Aw.setStream(ss, ws);
        for (const ws in qs) Aw.setStreamPriority(ss, ws, qs[ws])
      }
      if (ks.length > 0) {
        const ss = ms[Symbol.metadata];
        for (const ws of ks) ss[ss[ws]].optional = !0
      }
      return ms.extend = (ss, ws) => Ou(ss, ws, ms), ms
    }

    function Iu(ss) {
      const ws = ss[ks].root,
        Gs = {
          ops: {},
          refs: []
        };
      let us = ws.changes.next;
      for (; us;) {
        const ss = us.changeTree;
        void 0 !== ss ? (Gs.refs.push(`refId#${ss.ref[Ks]}`), ss.forEach(((ss, ws) => {
          if (ss < 0 || !ws) return;
          const us = ns[ws];
          Gs.ops[us] || (Gs.ops[us] = 0), Gs.ops[us]++
        })), us = us.next) : us = us.next
      }
      return Gs
    }
    class eu {
      static[os] = SG;
      static[Zs] = dG;
      [Ks];
      [gs];
      static initialize(ss) {
        Object.defineProperty(ss, ks, {
          value: new BG(ss),
          enumerable: !1,
          writable: !0
        }), ss[gs] = []
      }
      static initializeForDecoder() {
        const ss = Object.create(this.prototype);
        return TG(ss), ss[gs] = [], ss
      }
      static reset(ss) {
        const ws = ss?.[ks];
        if (void 0 === ws || "function" !== typeof ws.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== ws.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ss.constructor.name}) with multiple parents.`);
        ss[Cs]()
      } [Cs]() {
        const ss = this.constructor[Symbol.metadata],
          ws = ss?.[Os] ?? [],
          Gs = this[gs];
        for (let us = 0; us < ws.length; us++) {
          const ss = Gs[ws[us]];
          ss?.[Cs]?.()
        }
        this[ks].recycle(), this[Ks] = void 0
      }
      static is(ss) {
        const ws = ss[Symbol.metadata];
        return "object" === typeof ws && null !== ws
      }
      static isSchema(ss) {
        return "function" === typeof ss?.assign
      }
      static[bs](ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ns.ADD;
        ss.change(ws, Gs)
      }
      static[Us](ss, ws, Gs) {
        const us = ss.constructor[Symbol.metadata],
          ns = us[ws]?.tag;
        return void 0 === Gs ? void 0 === ns : void 0 === ns || (ns === ku ? Gs.isChangeTreeVisible(ss[ks]) : Gs.hasTagOnTree(ss[ks], ns))
      }
      constructor(ss) {
        eu.initialize(this), ss && eu.assignProps(this, ss)
      }
      assign(ss) {
        return eu.assignProps(this, ss), this
      }
      static assignProps(ss, ws) {
        const Gs = ss.constructor[Symbol.metadata];
        if (Gs && void 0 !== Gs[zs])
          for (let ns = 0; ns <= Gs[zs]; ns++) {
            const us = Gs[ns];
            if (!us) continue;
            const cs = ws[us.name];
            void 0 !== cs && (ss[us.name] = cs)
          }
        const us = Object.keys(ws);
        for (let ns = 0; ns < us.length; ns++) {
          const cs = us[ns];
          Gs && void 0 !== Gs[cs] || (ss[cs] = ws[cs])
        }
      }
      restore(ss) {
        const ws = this.constructor[Symbol.metadata];
        for (const Gs in ws) {
          const us = ws[Gs],
            ns = us.name,
            cs = us.type,
            Es = ss[ns];
          if (void 0 !== Es && null !== Es)
            if ("string" === typeof cs) this[ns] = Es;
            else if (eu.is(cs)) {
            const ss = new cs;
            ss.restore(Es), this[ns] = ss
          } else if ("object" === typeof cs) {
            const ss = Object.keys(cs)[0],
              ws = cs[ss];
            if ("map" === ss) {
              const ss = this[ns];
              for (const Gs in Es)
                if (eu.is(ws)) {
                  const us = new ws;
                  us.restore(Es[Gs]), ss.set(Gs, us)
                } else ss.set(Gs, Es[Gs])
            } else if ("array" === ss) {
              const ss = this[ns];
              for (let Gs = 0; Gs < Es.length; Gs++)
                if (eu.is(ws)) {
                  const us = new ws;
                  us.restore(Es[Gs]), ss.push(us)
                } else ss.push(Es[Gs])
            }
          }
        }
        return this
      }
      setDirty(ss, ws) {
        const Gs = this.constructor[Symbol.metadata];
        this[ks].change(Gs[Gs[ss]].index, ws)
      }
      pauseTracking() {
        this[ks].pause()
      }
      resumeTracking() {
        this[ks].resume()
      }
      untracked(ss) {
        return this[ks].untracked(ss)
      }
      get isTrackingPaused() {
        return this[ks].paused
      }
      clone() {
        const ss = Object.create(this.constructor.prototype);
        eu.initialize(ss);
        const ws = this.constructor[Symbol.metadata];
        for (const Gs in ws) {
          const us = ws[Gs].name;
          "object" === typeof this[us] && "function" === typeof this[us]?.clone ? ss[us] = this[us].clone() : ss[us] = this[us]
        }
        return ss
      }
      toJSON() {
        const ss = {},
          ws = this.constructor[Symbol.metadata];
        for (const Gs in ws) {
          const us = ws[Gs],
            ns = us.name;
          us.deprecated || null === this[ns] || "undefined" === typeof this[ns] || (ss[ns] = "function" === typeof this[ns].toJSON ? this[ns].toJSON() : this[ns])
        }
        return ss
      }
      discardAllChanges() {
        this[ks].discardAll()
      } [Ps](ss) {
        return this[this.constructor[Symbol.metadata][ss].name]
      } [xs](ss) {
        this[this.constructor[Symbol.metadata][ss].name] = void 0
      }
      static debugRefIds(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 ? arguments[3] : void 0,
          ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const cs = ws ? ` - ${JSON.stringify(ss.toJSON())}` : "",
          Es = ss[ks],
          bs = ss[Ks],
          os = us ? us.root.refCount[bs] : Es.refCount,
          Zs = os > 1 ? ` [\xd7${os}]` : "";
        let Us = `${function(ss){return new Array(ss).fill(0).map(((ws,Gs)=>Gs===ss-1?"\u2514\u2500 ":"   ")).join("")}(Gs)}${ns}${ss.constructor.name} (refId: ${bs})${Zs}${cs}\n`;
        return Es.forEachChild(((ns, cs) => {
          let Es = cs;
          "number" === typeof cs && ss.$indexes && (Es = ss.$indexes.get(cs) ?? cs);
          const Ks = void 0 !== ss.forEach && void 0 !== Es ? `["${Es}"]: ` : "";
          Us += this.debugRefIds(ns.ref, ws, Gs + 1, us, Ks)
        })), Us
      }
      static debugRefIdEncodingOrder(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Gs = [],
          us = ss[ks];
        if ("changes" === ws) {
          let ss = us.root.changes?.next;
          for (; ss;) ss.changeTree && Gs.push(ss.changeTree.ref[Ks]), ss = ss.next;
          return Gs
        }
        const ns = "allFilteredChanges" === ws,
          cs = new Set,
          Es = ss => {
            cs.has(ss) || (cs.add(ss), ss.isFiltered === ns && Gs.push(ss.ref[Ks]), ss.forEachChild(((ss, ws) => Es(ss))))
          };
        return Es(us), Gs
      }
      static debugRefIdsFromDecoder(ss) {
        return this.debugRefIds(ss.state, !1, 0, ss)
      }
      static debugChanges(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = ss[ks],
          us = ws ? "allChanges" : "changes";
        let cs = `${ss.constructor.name} (${ss[Ks]}) -> .${us}:\n`;
        return ws ? Gs.forEachLive((ss => {
          cs += `- [${ss}]: ADD (${JSON.stringify(Gs.getValue(Number(ss),!0))})\n`
        })) : Gs.forEach(((ss, ws) => {
          ss < 0 || !ws || (cs += `- [${ss}]: ${ns[ws]} (${JSON.stringify(Gs.getValue(Number(ss),!1))})\n`)
        })), cs
      }
    }
    cs(eu);
    const Bu = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Hu {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ss = {};
        for (const ws in this.changeTrees) ss[ws] = this.changeTrees[ws].refCount;
        return ss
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
      enqueueFilterRefresh(ss) {
        this.types.hasFilters && (ss.flags & IG || (ss.flags |= IG, this.pendingFilterRefresh.push(ss)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(ss) {
        this._freeViewIds.push(ss)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(ss) {
        this.activeViews.set(ss.id, new WeakRef(ss))
      }
      unregisterView(ss) {
        this.activeViews.delete(ss.id);
        const ws = ss.id;
        for (const Gs of this.streamTrees) Gs._dropView(ws)
      }
      forEachActiveView(ss) {
        for (const [ws, Gs] of this.activeViews) {
          const us = Gs.deref();
          if (void 0 !== us) ss(us);
          else {
            this.activeViews.delete(ws);
            for (const ss of this.streamTrees) ss._dropView(ws)
          }
        }
      }
      registerStream(ss) {
        this.streamTrees.add(ss)
      }
      unregisterStream(ss) {
        this.streamTrees.delete(ss)
      }
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ss, this.nextUniqueId = ws
      }
      add(ss) {
        const ws = ss.ref;
        void 0 === ws[Ks] && (Bu.value = this.nextUniqueId++, Object.defineProperty(ws, Ks, Bu));
        const Gs = ws[Ks],
          us = void 0 === this.changeTrees[Gs];
        us && (this.changeTrees[Gs] = ss), ss.needsRestage && (ss.needsRestage = !1, ss.forEachLiveWithCtx(ss, cG));
        const ns = us ? 0 : ss.refCount;
        return ss.refCount = ns + 1, ns > 0 && this.enqueueFilterRefresh(ss), us
      }
      remove(ss) {
        const ws = ss.refCount - 1;
        if (ws <= 0) {
          if (ss.root = void 0, delete this.changeTrees[ss.ref[Ks]], ss.isStreamCollection) {
            const ws = ss.ref;
            ws._unregister?.(), this.unregisterStream(ws)
          }
          this.removeFromQueue(ss), this.removeFromUnreliableQueue(ss), ss.refCount = 0, ss.needsRestage = !0, ss.forEachChild(((ws, Gs) => {
            ws.removeParent(ss.ref) && (void 0 === ws.parentRef || ws.refCount > 0 ? this.remove(ws) : this.moveNextToParent(ws))
          }))
        } else ss.refCount = ws, this.enqueueFilterRefresh(ss), this.recursivelyMoveNextToParent(ss);
        return ws
      }
      recursivelyMoveNextToParent(ss) {
        this.moveNextToParent(ss), ss.forEachChild(((ss, ws) => this.recursivelyMoveNextToParent(ss)))
      }
      moveNextToParent(ss) {
        ss.changesNode && this._moveNextToParentInList(this.changes, ss, ss.changesNode, "changesNode"), ss.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ss, ss.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ss, ws, Gs, us) {
        const ns = ws.parent;
        if (!ns || !ns[ks]) return;
        const cs = ns[ks][us];
        cs && cs !== Gs && (Gs.position > cs.position || (Gs.prev ? Gs.prev.next = Gs.next : ss.next = Gs.next, Gs.next ? Gs.next.prev = Gs.prev : ss.tail = Gs.prev, Gs.prev = ss.tail, Gs.next = void 0, ss.tail.next = Gs, ss.tail = Gs, Gs.position = ss.nextPosition++))
      }
      enqueueChangeTree(ss) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.changesNode) || (ss.changesNode = this._appendToList(this.changes, ss))
      }
      enqueueUnreliable(ss) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.unreliableChangesNode) || (ss.unreliableChangesNode = this._appendToList(this.unreliableChanges, ss))
      }
      _appendToList(ss, ws) {
        const Gs = this._nodePool;
        let us;
        return Gs.length > 0 ? (us = Gs.pop(), us.changeTree = ws, us.next = void 0, us.prev = void 0) : us = {
          changeTree: ws,
          next: void 0,
          prev: void 0,
          position: 0
        }, ss.next ? (us.prev = ss.tail, ss.tail.next = us, ss.tail = us) : (ss.nextPosition = 0, ss.next = us, ss.tail = us), us.position = ss.nextPosition++, us
      }
      releaseNode(ss) {
        ss.changeTree = void 0, ss.prev = void 0, ss.next = void 0, this._nodePool.push(ss)
      }
      removeFromQueue(ss) {
        return this._removeNode(this.changes, ss, ss.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(ss) {
        return this._removeNode(this.unreliableChanges, ss, ss.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(ss, ws, Gs, us) {
        return !(!Gs || Gs.changeTree !== ws) && (Gs.prev ? Gs.prev.next = Gs.next : ss.next = Gs.next, Gs.next ? Gs.next.prev = Gs.prev : ss.tail = Gs.prev, ws[us] = void 0, this.releaseNode(Gs), !0)
      }
    }

    function Tu(ss, ws) {
      if (-1 === ws || ws >= ss.length) return !1;
      const Gs = ss.length - 1;
      for (let us = ws; us < Gs; us++) ss[us] = ss[us + 1];
      return ss.length = Gs, !0
    }

    function hu(ss, ws, Gs) {
      const us = ~Gs,
        ns = ss.changeTrees;
      for (const cs in ns) {
        const ss = ns[cs],
          Gs = ss.visibleViews;
        void 0 !== Gs && ws < Gs.length && (Gs[ws] &= us);
        const Es = ss.subscribedViews;
        void 0 !== Es && ws < Es.length && (Es[ws] &= us);
        const Ks = ss.tagViews;
        void 0 !== Ks && Ks.forEach((ss => {
          ws < ss.length && (ss[ws] &= us)
        }))
      }
    }
    const Su = new FinalizationRegistry((ss => {
      let {
        root: ws,
        id: Gs,
        slot: us,
        bit: ns
      } = ss;
      hu(ws, us, ns), ws.activeViews.delete(Gs);
      for (const cs of ws.streamTrees) cs._dropView(Gs);
      ws.releaseViewId(Gs)
    }));

    function tu(ss) {
      if (void 0 === ss) return "undefined";
      if (null === ss) return "null";
      const ws = typeof ss;
      return "string" === ws ? JSON.stringify(ss.length > 30 ? `${ss.slice(0,30)}\u2026` : ss) : "object" !== ws && "function" !== ws ? `${ws} ${String(ss)}` : Array.isArray(ss) ? `Array(${ss.length})` : ss.constructor?.name ?? "Object"
    }
    class Ru {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = ss, ss && (this.items = [])
      }
      _bindRoot(ss) {
        void 0 === this._root && (this._root = ss, this.id = ss.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ss.registerView(this), Su.register(this, {
          root: ss,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), hu(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Su.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ss) {
        const ws = ss.visibleViews,
          Gs = this._slot;
        return void 0 !== ws && Gs < ws.length && 0 !== (ws[Gs] & this._bit)
      }
      markVisible(ss) {
        const ws = this._slot;
        let Gs = ss.visibleViews;
        for (void 0 === Gs && (Gs = ss.visibleViews = []); Gs.length <= ws;) Gs.push(0);
        Gs[ws] |= this._bit
      }
      unmarkVisible(ss) {
        const ws = ss.visibleViews;
        if (void 0 === ws) return;
        const Gs = this._slot;
        Gs < ws.length && (ws[Gs] &= ~this._bit)
      }
      isSubscribed(ss) {
        const ws = ss.subscribedViews,
          Gs = this._slot;
        return void 0 !== ws && Gs < ws.length && 0 !== (ws[Gs] & this._bit)
      }
      _setSubscribed(ss) {
        const ws = this._slot;
        let Gs = ss.subscribedViews;
        for (void 0 === Gs && (Gs = ss.subscribedViews = []); Gs.length <= ws;) Gs.push(0);
        Gs[ws] |= this._bit
      }
      _clearSubscribed(ss) {
        const ws = ss.subscribedViews;
        if (void 0 === ws) return;
        const Gs = this._slot;
        Gs < ws.length && (ws[Gs] &= ~this._bit)
      }
      hasTagOnTree(ss, ws) {
        const Gs = ss.tagViews;
        if (void 0 === Gs) return !1;
        const us = this._slot,
          ns = this._bit;
        for (let cs = ws; 0 !== cs; cs &= cs - 1) {
          const ss = Gs.get(cs & -cs);
          if (void 0 !== ss && us < ss.length && 0 !== (ss[us] & ns)) return !0
        }
        return !1
      }
      addTag(ss, ws) {
        if (ws === ku) return;
        let Gs = ss.tagViews;
        void 0 === Gs && (Gs = ss.tagViews = new Map);
        const us = this._slot,
          ns = this._bit;
        for (let cs = ws; cs > 0; cs &= cs - 1) {
          const ss = cs & -cs;
          let ws = Gs.get(ss);
          for (void 0 === ws && (ws = [], Gs.set(ss, ws)); ws.length <= us;) ws.push(0);
          ws[us] |= ns
        }
      }
      removeTag(ss, ws) {
        if (ws === ku) return;
        const Gs = ss.tagViews;
        if (void 0 === Gs) return;
        const us = this._slot,
          ns = ~this._bit;
        for (let cs = ws; cs > 0; cs &= cs - 1) {
          const ss = Gs.get(cs & -cs);
          void 0 !== ss && us < ss.length && (ss[us] &= ns)
        }
      }
      removeAllTagsOnTree(ss) {
        const ws = ss.tagViews;
        if (void 0 === ws) return;
        const Gs = this._slot,
          us = ~this._bit;
        ws.forEach((ss => {
          Gs < ss.length && (ss[Gs] &= us)
        }))
      }
      add(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ku,
          Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ss, ws, Gs, !1)
      }
      _addImmediate(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ku;
        this._add(ss, ws, !0, !0)
      }
      _add(ss, ws, Gs, us) {
        const cs = ss?.[ks];
        if (!cs) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${tu(ss)}`), !1;
        const Es = cs.parent;
        if (!Es && 0 !== ss[Ks]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${cs.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== cs.root && this._bindRoot(cs.root);
        const bs = Es?.[ks];
        if (!us && bs?.isStreamCollection) return Tw(Es, this.id, cs.parentIndex), !0;
        const os = ss.constructor[Symbol.metadata],
          Zs = this.isVisible(cs);
        if (!this.iterable || !Gs || Zs && -1 !== this.items.indexOf(ss) || this.items.push(ss), this.markVisible(cs), Gs && Es && this.addParentOf(cs, ws), !us && cs.isStreamCollection) return !0;
        if (ws === ku && cs.isNew) return this._markSubtreeVisible(cs, ws), !1;
        let Us = this.changes.get(ss[Ks]);
        void 0 === Us && (Us = new Map, this.changes.set(ss[Ks], Us));
        let Ps = !1;
        const xs = cs.encDescriptor.tags;
        if (cs.forEachChild(((ss, Gs) => {
            const us = xs[Gs];
            if (void 0 !== us) {
              if (!(us === ku || ws !== ku && 0 !== (us & ws))) return
            }
            this.add(ss.ref, ws, !1) && (Ps = !0)
          })), ws !== ku) {
          this.addTag(cs, ws);
          const ss = os?.[es];
          if (void 0 !== ss)
            for (let Gs = ws; Gs > 0; Gs &= Gs - 1) ss[Gs & -Gs]?.forEach((ss => {
              cs.getChange(ss) !== ns.DELETE && Us.set(ss, ns.ADD)
            }))
        }
        if ((ws === ku || !Zs) && (!cs.isNew || Ps))
          if (cs.isArray && "string" !== typeof cs.refTarget[Qs]) cs.refTarget.items.length > 0 && (Us.set(-1, ns.ADD), Ps = !0);
          else {
            const ss = cs.encDescriptor.tags;
            cs.forEachLive((Gs => {
              const us = ss[Gs];
              (void 0 === us || us === ku || ws !== ku && 0 !== (us & ws)) && (Us.set(Gs, ns.ADD), Ps = !0)
            }))
          } return Ps
      }
      _markSubtreeVisible(ss, ws) {
        const Gs = ss.encDescriptor.tags;
        ss.forEachChild(((ss, us) => {
          const ns = Gs[us];
          if (void 0 !== ns) {
            if (!(ns === ku || ws !== ku && 0 !== (ns & ws))) return
          }
          ss.isNew ? (this.markVisible(ss), this._markSubtreeVisible(ss, ws)) : this._add(ss.ref, ws, !1, !1)
        }))
      }
      addParentOf(ss, ws) {
        const Gs = ss.parent[ks],
          us = ss.parentIndex;
        this.isVisible(Gs) || this.markVisible(Gs);
        const cs = Gs.parent?.[ks];
        if (cs && this.addParentOf(Gs, ws), Gs.hasFilteredFields && Gs.getChange(us) !== ns.DELETE) {
          let cs = this.changes.get(Gs.ref[Ks]);
          void 0 === cs && (cs = new Map, this.changes.set(Gs.ref[Ks], cs));
          const Es = Gs.encDescriptor.tags[us];
          void 0 !== Es && Es !== ku && 0 !== (Es & ws) && this.addTag(Gs, ws), cs.set(Gs.isArray ? ss : us, ns.ADD)
        }
      }
      _touchAncestorsOf(ss) {
        let ws = ss.parent?.[ks];
        if (void 0 === ws) return;
        const Gs = [];
        for (; void 0 !== ws;) {
          if (ws.hasFilteredFields) {
            const ss = ws.ref[Ks];
            if (this.changes.has(ss)) break;
            Gs.push(ws)
          }
          ws = ws.parent?.[ks]
        }
        for (let us = Gs.length - 1; us >= 0; us--) this.changes.set(Gs[us].ref[Ks], new Map)
      }
      remove(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ku,
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = ss?.[ks];
        if (!us) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${tu(ss)}`), this;
        const cs = us.parent?.[ks];
        if (cs?.isStreamCollection) return this.unmarkVisible(us), this.iterable && !Gs && Tu(this.items, this.items.indexOf(ss)),
          function(ss, ws, Gs, us, cs) {
            const Es = ss._stream;
            if (void 0 === Es) return !1;
            const Ks = Es.pendingByView.get(ws);
            if (Ks?.has(us)) return Ks.delete(us), !1;
            const bs = Es.sentByView.get(ws);
            if (bs?.has(us)) {
              bs.delete(us);
              let ss = cs.get(Gs);
              return void 0 === ss && (ss = new Map, cs.set(Gs, ss)), ss.set(us, ns.DELETE), !0
            }
          }(us.parent, this.id, us.parent[Ks], us.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(us), this;
        if (us.isStreamCollection) {
          this.unmarkVisible(us), this.iterable && !Gs && Tu(this.items, this.items.indexOf(ss));
          const ws = us.ref,
            cs = ws._stream;
          if (void 0 !== cs) {
            cs.pendingByView.get(this.id)?.clear();
            const ss = cs.sentByView.get(this.id);
            if (void 0 !== ss && ss.size > 0) {
              const Gs = ws[Ks];
              let us = this.changes.get(Gs);
              void 0 === us && (us = new Map, this.changes.set(Gs, us));
              for (const ws of ss) us.set(ws, ns.DELETE);
              ss.clear()
            }
          }
          return this
        }
        this.unmarkVisible(us), this.iterable && !Gs && Tu(this.items, this.items.indexOf(ss));
        const Es = us.ref,
          bs = Es.constructor[Symbol.metadata],
          os = Es[Ks];
        this._touchAncestorsOf(us);
        let Zs = this.changes.get(os);
        if (void 0 === Zs && (Zs = new Map, this.changes.set(os, Zs)), ws === ku) {
          const ss = us.parent;
          if (ss && !Aw.isValidInstance(ss) && us.isFiltered) {
            const ws = cs.isArray ? us : us.parentIndex,
              Gs = ss[Ks];
            let Es = this.changes.get(Gs);
            void 0 === Es ? (Es = new Map, this.changes.set(Gs, Es)) : Es.get(ws) === ns.ADD && this._dropPendingEntries(us), Es.set(ws, ns.DELETE), this._recursiveDeleteVisibleChangeTree(us)
          } else bs?.[Is]?.forEach((ss => this._removeViewField(us, Zs, ss)))
        } else {
          const ss = bs?.[es];
          if (void 0 !== ss)
            for (let Gs = ws; Gs > 0; Gs &= Gs - 1) ss[Gs & -Gs]?.forEach((ss => this._removeViewField(us, Zs, ss)))
        }
        return void 0 === ws ? this.removeAllTagsOnTree(us) : this.removeTag(us, ws), this
      }
      has(ss) {
        return this.isVisible(ss[ks])
      }
      hasTag(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ku;
        return this.hasTagOnTree(ss[ks], ws)
      }
      subscribe(ss, ws) {
        const Gs = ss?.[ks];
        if (!Gs) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${tu(ss)}`), this;
        if (void 0 === this._root && void 0 !== Gs.root && this._bindRoot(Gs.root), void 0 !== ws)
          if (Gs.isStreamCollection) {
            const Gs = Ow(ss);
            null === ws ? Gs.priorityByView?.delete(this.id) : (Gs.priorityByView ??= new Map).set(this.id, ws)
          } else {
            const ws = ss?.constructor?.name ?? "collection",
              us = Gs.parent;
            if (void 0 === us) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${ws} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ss = us?.constructor?.[Symbol.metadata]?.[Gs.parentIndex]?.name,
                ns = ss ? `${us.constructor.name}#${ss}` : ws;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${ns} is a ${ws}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Gs)) return this;
        const us = void 0 !== Gs.parent && !this.isVisible(Gs);
        if (us ? (this.addParentOf(Gs, ku), this._add(ss, ku, !1, !1)) : this.markVisible(Gs), this._setSubscribed(Gs), Gs.isStreamCollection) {
          const ws = ss;
          Gs.forEachChild(((ss, Gs) => {
            Tw(ws, this.id, Gs)
          }))
        } else us || Gs.forEachChild((ss => {
          this.markVisible(ss)
        }));
        return this
      }
      unsubscribe(ss) {
        const ws = ss?.[ks];
        if (!ws) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${tu(ss)}`), this;
        if (!this.isSubscribed(ws)) return this;
        this._clearSubscribed(ws);
        const Gs = ws.ref[Ks];
        if (ws.isStreamCollection) {
          const ws = ss._stream;
          if (void 0 !== ws) {
            ws.pendingByView.get(this.id)?.clear();
            const ss = ws.sentByView.get(this.id);
            if (void 0 !== ss && ss.size > 0) {
              let ws = this.changes.get(Gs);
              void 0 === ws && (ws = new Map, this.changes.set(Gs, ws));
              for (const Gs of ss) ws.set(Gs, ns.DELETE);
              ss.clear()
            }
          }
        } else {
          const ss = ws.isArray;
          let us = this.changes.get(Gs);
          ws.forEachChild(((ws, cs) => {
            void 0 === us && (us = new Map, this.changes.set(Gs, us)), us.set(ss ? ws : cs, ns.DELETE), this.unmarkVisible(ws)
          }))
        }
        return this.unmarkVisible(ws), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ss = 0, ws = this.items.length; ss < ws; ss++) this.remove(this.items[ss], ku, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ss) {
        let ws = this.isVisible(ss);
        if (!ws && ss.isVisibilitySharedWithParent)
          if (this.isVisible(ss.parent[ks])) this.markVisible(ss), ws = !0;
          else
            for (let Gs = ss.extraParents; void 0 !== Gs; Gs = Gs.next) {
              const us = Gs.ref[ks];
              if (us.isFiltered && this.isVisible(us)) {
                this.markVisible(ss), ws = !0;
                break
              }
            }
        return ws
      }
      _recursiveDeleteVisibleChangeTree(ss) {
        ss.forEachChild((ss => {
          this.unmarkVisible(ss), this._recursiveDeleteVisibleChangeTree(ss)
        }))
      }
      _dropPendingEntries(ss) {
        this.changes.delete(ss.ref[Ks]), ss.forEachChild((ss => this._dropPendingEntries(ss)))
      }
      _removeViewField(ss, ws, Gs) {
        const us = ws.get(Gs) === ns.ADD;
        ws.set(Gs, ns.DELETE);
        const cs = ss.ref[ss.encDescriptor.names[Gs]],
          Es = cs?.[ks];
        Es && (this.unmarkVisible(Es), this._recursiveDeleteVisibleChangeTree(Es), us && this._dropPendingEntries(Es))
      }
    }

    function Wu(ss) {
      ss.structSwitchEmitted || (ss.shouldEmitSwitch && (ss.buffer[ss.it.offset++] = 255, uw.number(ss.buffer, ss.ref[Ks], ss.it)), ss.structSwitchEmitted = !0)
    }

    function Vu(ss, ws) {
      vu(ss, ws, ns.ADD)
    }

    function Lu(ss, ws) {
      if (ws._fullSyncGen === ss.gen) return;
      ws._fullSyncGen = ss.gen;
      if (!ss.hasView || ss.view.isChangeTreeVisible(ws)) {
        const Gs = ws.encDescriptor;
        ss.changeTree = ws, ss.ref = ws.ref, ss.encoder = Gs.encoder, ss.filter = Gs.filter, ss.metadata = Gs.metadata, ss.treeIsFiltered = ws.isFiltered, ss.isSchema = Gs.isSchema, ss.filterBitmask = Gs.filterBitmask, ss.tags = Gs.tags, ss.structSwitchEmitted = !1, ss.shouldEmitSwitch = ss.hasView || ss.it.offset > ss.initialOffset || ws !== ss.rootChangeTree, ws.isArray && ws.collDirty.size > 0 && (ws.flags |= 512), JG(ws, ss, Vu)
      }
      lG(ws, ss, pu)
    }

    function pu(ss, ws, Gs) {
      Lu(ss, ws)
    }

    function vu(ss, ws, Gs) {
      if (ws < 0) {
        if (ss.treeIsFiltered !== ss.emitFiltered) return;
        return Wu(ss), void(ss.buffer[ss.it.offset++] = 255 & Math.abs(ws))
      }
      if ((ss.isSchema ? ss.treeIsFiltered || (ws < 32 ? 0 !== (ss.filterBitmask & 1 << ws) : void 0 !== ss.tags[ws]) : ss.treeIsFiltered) !== ss.emitFiltered) return;
      const us = ss.isEncodeAll ? ns.ADD : Gs;
      void 0 !== us && (void 0 === ss.filter || ss.filter(ss.ref, ws, ss.view)) && (Wu(ss), ss.encoder(ss.self, ss.buffer, ss.changeTree, ws, us, ss.it, ss.isEncodeAll, ss.hasView, ss.metadata))
    }

    function Yu(ss, ws) {
      const Gs = new Uint8Array(ss.length + ws.length);
      return Gs.set(ss, 0), Gs.set(ws, ss.length), Gs
    }
    class au {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(au.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ss, ws) {
        this.context = pw.cache(ss.constructor), this.root = ws ?? new Hu(this.context), this.setState(ss)
      }
      setState(ss) {
        this.state = ss, this.state[ks].setRoot(this.root)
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
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.offset;
        return this._encodeChannel(ss, ws, Gs, us, !1)
      }
      encodeUnreliable() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.offset;
        return this._encodeChannel(ss, ws, Gs, us, !0)
      }
      _encodeChannel(ss, ws, Gs, us, ns) {
        this.root.pendingFilterRefresh.length > 0 && jG(this.root);
        const cs = void 0 !== ws,
          Es = this.state[ks],
          Ks = this._encodeCtx;
        Ks.self = this, Ks.buffer = Gs, Ks.it = ss, Ks.view = ws, Ks.isEncodeAll = !1, Ks.hasView = cs, Ks.emitFiltered = cs;
        let bs = ns ? this.root.unreliableChanges : this.root.changes;
        for (; bs = bs.next;) {
          const Gs = bs.changeTree;
          if (cs && !ws.isChangeTreeVisible(Gs)) continue;
          const os = ns ? Gs.unreliableRecorder : Gs;
          if (!os || !os.has()) continue;
          const Zs = Gs.encDescriptor;
          Ks.changeTree = Gs, Ks.ref = Gs.ref, Ks.encoder = Zs.encoder, Ks.filter = Zs.filter, Ks.metadata = Zs.metadata, Ks.treeIsFiltered = Gs.isFiltered, Ks.isSchema = Zs.isSchema, Ks.filterBitmask = Zs.filterBitmask, Ks.tags = Zs.tags, Ks.structSwitchEmitted = !1, Ks.isRootTree = Gs === Es, Ks.shouldEmitSwitch = cs || ss.offset > us || !Ks.isRootTree, os.forEachWithCtx(Ks, vu)
        }
        return ns || cs || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Gs, ss), ss.offset > Gs.byteLength ? (Gs = this._resizeBuffer(Gs, ss.offset), ss.offset = us, this._encodeChannel(ss, ws, Gs, us, ns)) : Gs.subarray(0, ss.offset)
      }
      encodeFullSync(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.offset;
        this.root.pendingFilterRefresh.length > 0 && jG(this.root);
        const cs = void 0 !== us,
          Es = this.state[ks],
          Ks = this._encodeCtx;
        return Ks.self = this, Ks.buffer = ws, Ks.it = ss, Ks.view = us, Ks.isEncodeAll = !0, Ks.hasView = cs, Ks.emitFiltered = Gs, Ks.gen = ++this._fullSyncGen, Ks.initialOffset = ns, Ks.rootChangeTree = Es, Lu(Ks, Es), ss.offset > ws.byteLength ? (ws = this._resizeBuffer(ws, ss.offset), ss.offset = ns, this.encodeFullSync(ss, ws, Gs, us, ns)) : ws.subarray(0, ss.offset)
      }
      _resizeBuffer(ss, ws) {
        const Gs = Math.ceil(ws / au.BUFFER_SIZE) * au.BUFFER_SIZE,
          us = new Uint8Array(Gs);
        return us.set(ss), ss === this.sharedBuffer && (this.sharedBuffer = us), us
      }
      encodeAll() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ss, ws, !1)
      }
      encodeAllView(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const ns = Gs.offset;
        return us = this.encodeFullSync(Gs, us, !0, ss, ns), Yu(us.subarray(0, ws), us.subarray(ns, Gs.offset))
      }
      ensureCapacity(ss, ws) {
        if (ws + au.BUFFER_SIZE <= ss.byteLength) return ss;
        const Gs = Math.ceil((ws + au.BUFFER_SIZE) / au.BUFFER_SIZE) * au.BUFFER_SIZE,
          us = new Uint8Array(Gs);
        return us.set(ss.subarray(0, ws)), ss === this.sharedBuffer && (this.sharedBuffer = us), us
      }
      encodeView(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          cs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Es = Gs.offset;
        this._emitStreamPriority(ss);
        for (const bs of ss.changes.keys()) {
          const ws = ss.changes.get(bs),
            cs = this.root.changeTrees[bs];
          if (void 0 === cs) {
            ss.changes.delete(bs);
            continue
          }
          if (0 === ws.size) continue;
          const Es = cs.encDescriptor,
            os = Es.encoder,
            Zs = Es.metadata,
            Us = cs.ref,
            xs = cs.refTarget;
          us = this.ensureCapacity(us, Gs.offset), us[Gs.offset++] = 255, uw.number(us, Us[Ks], Gs);
          for (const [bs, qs] of ws) {
            let ws;
            if (-1 === bs) {
              const ss = xs.tmpItems,
                ws = xs.deletedIndexes;
              for (let Es = 0; Es < ss.length; Es++) void 0 !== ss[Es] && !0 !== ws[Es] && os(this, us, cs, Es, ns.ADD, Gs, !1, !0, Zs);
              continue
            }
            if ("number" === typeof bs) ws = bs;
            else {
              const Gs = bs.indexInParent(Us);
              if (void 0 === Gs) continue;
              if (ws = Gs, qs === ns.ADD && cs.getChange(ws) === ns.DELETE) {
                ss.changes.delete(bs.ref[Ks]);
                continue
              }
            }
            os(this, us, cs, ws, void 0 !== xs[Ps](ws) && qs || ns.DELETE, Gs, !1, !0, Zs)
          }
        }
        return ss.changes.clear(), us = this.encode(Gs, ss, us), cs ? Yu(us.subarray(0, ws), us.subarray(Es, Gs.offset)) : us.subarray(Es, Gs.offset)
      }
      encodeUnreliableView(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const ns = Gs.offset;
        return us = this.encodeUnreliable(Gs, ss, us, ns), Yu(us.subarray(0, ws), us.subarray(ns, Gs.offset))
      }
      _emitStreamBroadcast(ss, ws) {
        const Gs = this.root.streamTrees;
        for (const us of Gs) {
          const Gs = us,
            cs = Gs[ks],
            Es = Gs[Ks];
          if (void 0 === Es) continue;
          const bs = Gs._stream,
            os = bs.broadcastDeletes,
            Zs = bs.broadcastPending,
            Us = bs.sentBroadcast,
            xs = os.size > 0,
            qs = Zs.size > 0,
            Qs = cs.encDescriptor,
            Ms = Qs.encoder,
            ls = Qs.metadata;
          if (xs || qs) {
            if (ss[ws.offset++] = 255, uw.number(ss, Es, ws), xs) {
              for (const Gs of os) Ms(this, ss, cs, Gs, ns.DELETE, ws, !1, !1, ls);
              os.clear()
            }
            const us = bs.maxPerTick,
              qs = [];
            let Qs = 0;
            const Cs = [];
            for (const Es of Zs) {
              if (Qs >= us) break;
              const Ks = Gs[Ps](Es);
              void 0 !== Ks ? (Ms(this, ss, cs, Es, ns.ADD, ws, !1, !1, ls), Us.add(Es), qs.push(Ks), Cs.push(Es), Qs++) : Cs.push(Es)
            }
            for (const ss of Cs) Zs.delete(ss);
            for (const Gs of qs) {
              const us = Gs[ks];
              if (void 0 === us) continue;
              const cs = Gs[Ks];
              if (void 0 === cs) continue;
              ss[ws.offset++] = 255, uw.number(ss, cs, ws);
              const Es = us.encDescriptor,
                bs = Es.encoder,
                os = Es.metadata;
              us.forEachLive((Gs => {
                Aw.hasUnreliableAtIndex(os, Gs) || bs(this, ss, us, Gs, ns.ADD, ws, !1, !1, os)
              }))
            }
          }
          for (const us of Us) {
            const ns = Gs[Ps](us);
            if (void 0 === ns) continue;
            const cs = ns[ks];
            if (void 0 === cs || !cs.has()) continue;
            const Es = ns[Ks];
            if (void 0 === Es) continue;
            ss[ws.offset++] = 255, uw.number(ss, Es, ws);
            const bs = cs.encDescriptor,
              os = bs.encoder,
              Zs = bs.metadata;
            cs.forEach(((Gs, us) => {
              Gs < 0 || Aw.hasUnreliableAtIndex(Zs, Gs) || os(this, ss, cs, Gs, us, ws, !1, !1, Zs)
            }))
          }
        }
      }
      _emitStreamPriority(ss) {
        const ws = this.root.streamTrees;
        if (0 === ws.size) return;
        const Gs = ss.id;
        for (const us of ws) {
          const ws = us,
            cs = ws._stream,
            Es = cs.pendingByView.get(Gs);
          if (void 0 === Es || 0 === Es.size) continue;
          const bs = cs.priorityByView?.get(Gs),
            os = void 0 !== bs,
            Zs = cs.priority,
            Us = cs.maxPerTick,
            xs = [],
            qs = [];
          if (os || void 0 !== Zs) {
            const Gs = [],
              us = [];
            let ns = 0;
            for (const cs of Es) {
              const Es = ws[Ps](cs);
              if (void 0 === Es) {
                qs.push(cs);
                continue
              }
              const Ks = os ? bs(Es) : Zs(ss, Es);
              if (ns < Us) {
                let ss = ns++;
                for (; ss > 0 && us[ss - 1] < Ks;) us[ss] = us[ss - 1], Gs[ss] = Gs[ss - 1], ss--;
                us[ss] = Ks, Gs[ss] = cs
              } else if (Ks > us[Us - 1]) {
                let ss = Us - 1;
                for (; ss > 0 && us[ss - 1] < Ks;) us[ss] = us[ss - 1], Gs[ss] = Gs[ss - 1], ss--;
                us[ss] = Ks, Gs[ss] = cs
              }
            }
            for (let ss = 0; ss < ns; ss++) xs.push(Gs[ss])
          } else
            for (const ss of Es) {
              if (xs.length >= Us) break;
              xs.push(ss)
            }
          for (const ss of qs) Es.delete(ss);
          const Qs = xs.length;
          let Ms = cs.sentByView.get(Gs);
          void 0 === Ms && (Ms = new Set, cs.sentByView.set(Gs, Ms));
          for (let Gs = 0; Gs < Qs; Gs++) {
            const us = xs[Gs],
              cs = ws[Ps](us);
            if (void 0 === cs) {
              Es.delete(us);
              continue
            }
            ss._addImmediate(cs);
            const bs = cs[ks];
            if (void 0 !== bs) {
              const ws = cs[Ks];
              let Gs = ss.changes.get(ws);
              void 0 === Gs && (Gs = new Map, ss.changes.set(ws, Gs));
              const us = bs.metadata;
              bs.forEachLive((ss => {
                Aw.hasUnreliableAtIndex(us, ss) || Gs.set(ss, ns.ADD)
              }))
            }
            Es.delete(us), Ms.add(us)
          }
        }
      }
      discardChanges() {
        const ss = this.root.changes;
        let ws = ss.next;
        const Gs = this.root;
        for (; ws;) {
          const ss = ws.next;
          ws.changeTree.endEncode(), Gs.releaseNode(ws), ws = ss
        }
        ss.next = void 0, ss.tail = void 0
      }
      discardUnreliableChanges() {
        const ss = this.root.unreliableChanges;
        let ws = ss.next;
        const Gs = this.root;
        for (; ws;) {
          const ss = ws.next;
          ws.changeTree.endEncodeUnreliable(), Gs.releaseNode(ws), ws = ss
        }
        ss.next = void 0, ss.tail = void 0
      }
      tryEncodeTypeId(ss, ws, Gs, us) {
        const ns = this.context.getTypeId(ws),
          cs = this.context.getTypeId(Gs);
        void 0 !== cs ? ns !== cs && (ss[us.offset++] = 213, uw.number(ss, cs, us)) : console.warn(`@colyseus/schema WARNING: Class "${Gs.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const ss = this.root;
        if (0 === ss.streamTrees.size) return !1;
        const ws = 0 === ss.activeViews.size;
        for (const Gs of ss.streamTrees)
          if (ws ? Hw(Gs) : Bw(Gs, ss)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class fu extends Error {
      constructor(ss) {
        super(ss), this.name = "DecodingWarning"
      }
    }
    const Nu = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Xu {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ss, ws), void 0 === ws[Ks] ? (Nu.value = ss, Object.defineProperty(ws, Ks, Nu)) : ws[Ks] !== ss && (ws[Ks] = ss), Gs && (this.refCount[ss] = (this.refCount[ss] || 0) + 1), this.deletedRefs.has(ss) && this.deletedRefs.delete(ss)
      }
      removeRef(ss) {
        const ws = this.refCount[ss];
        if (void 0 !== ws)
          if (0 !== ws)(this.refCount[ss] = ws - 1) <= 0 && this.deletedRefs.add(ss);
          else try {
            const ws = this.refs.get(ss);
            throw new fu(`trying to remove refId '${ss}' with 0 refCount (${ws.constructor.name}: ${JSON.stringify(ws)})`)
          } catch (Kn) {
            console.warn(Kn)
          } else try {
            throw new fu("trying to remove refId that doesn't exist: " + ss)
          } catch (Kn) {
            console.warn(Kn)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ss => {
          if (this.refCount[ss] > 0) return;
          const ws = this.refs.get(ss),
            Gs = ws.constructor[Symbol.metadata];
          if (null != Gs)
            for (const us in Gs) {
              const ss = ws[Gs[us].name];
              if ("object" === typeof ss && ss) {
                const ws = ss[Ks];
                void 0 === ws || this.deletedRefs.has(ws) || this.removeRef(ws)
              }
            } else "function" === typeof ws[Qs] && Array.from(ws.values()).forEach((ss => {
              const ws = ss[Ks];
              void 0 === ws || this.deletedRefs.has(ws) || this.removeRef(ws)
            }));
          this.refs.delete(ss), delete this.refCount[ss], delete this.callbacks[ss]
        })), this.deletedRefs.clear()
      }
      addCallback(ss, ws, Gs) {
        if (void 0 === ss) {
          const ss = "number" === typeof ws ? ns[ws] : ws;
          throw new Error(`Can't addCallback on '${ss}' (refId is undefined)`)
        }
        return this.callbacks[ss] || (this.callbacks[ss] = {}), this.callbacks[ss][ws] || (this.callbacks[ss][ws] = []), this.callbacks[ss][ws].push(Gs), () => this.removeCallback(ss, ws, Gs)
      }
      removeCallback(ss, ws, Gs) {
        const us = this.callbacks?.[ss]?.[ws]?.indexOf(Gs);
        void 0 !== us && -1 !== us && Tu(this.callbacks[ss][ws], us)
      }
    }
    class Au {
      context;
      state;
      root;
      currentRefId = 0;
      dL;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ss, ws) {
        this.setState(ss), this.context = ws || new pw(ss.constructor)
      }
      setState(ss) {
        this.state = ss, this.root = new Xu, this.root.addRef(0, ss)
      }
      decode(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const ns = void 0 !== this.dL ? [] : null,
          cs = this.root,
          Es = ss.byteLength;
        let Ks = Gs.constructor[Zs];
        for (this.currentRefId = 0; ws.offset < Es;) {
          if (ss[ws.offset] == us) {
            ws.offset++, Gs[ms]?.();
            const us = mw.number(ss, ws),
              ns = cs.refs.get(us);
            ns ? (Gs = ns, Ks = Gs.constructor[Zs], this.currentRefId = us) : (console.error(`"refId" not found: ${us}`, {
              previousRef: Gs,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ss, ws, Es));
            continue
          } - 1 !== Ks(this, ss, ws, Gs, ns) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ss, ws, Es))
        }
        return Gs[ms]?.(), null !== this.resyncVisited && function(ss, ws) {
          ss.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : pG(ss, ss.state, new Set, ws)
        }(this, ns), null !== ns && this.dL?.(ns), cs.garbageCollectDeletedRefs(), ns
      }
      decodeResync(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ss, ws)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ss, ws, Gs) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const ns = {
          offset: ws.offset
        };
        for (; ws.offset < Gs && (ss[ws.offset] !== us || (ns.offset = ws.offset + 1, !this.root.refs.has(mw.number(ss, ns))));) ws.offset++
      }
      getInstanceType(ss, ws, Gs) {
        let us;
        if (213 === ss[ws.offset]) {
          ws.offset++;
          const Gs = mw.number(ss, ws);
          us = this.context.get(Gs)
        }
        return us || Gs
      }
      createInstanceOfType(ss) {
        return ss.initializeForDecoder()
      }
      removeChildRefs(ss, ws) {
        const Gs = "string" !== typeof ss[Qs],
          us = ss[Ks];
        ss.forEach(((cs, Es) => {
          ws?.push({
            ref: ss,
            refId: us,
            op: ns.DELETE,
            field: Es,
            value: void 0,
            previousValue: cs
          }), Gs && this.root.removeRef(cs[Ks])
        }))
      }
    }
    const du = Ou({
        min: qu.float64(),
        max: qu.float64(),
        bits: qu.uint8(),
        mode: qu.uint8()
      }, "QuantizedDescriptor"),
      iu = Ou({
        name: qu.string(),
        type: qu.string(),
        referencedType: qu.number(),
        childPrimitive: qu.string(),
        quantized: qu.ref(du).optional()
      }, "ReflectionField"),
      sn = Ou({
        id: qu.number(),
        extendsId: qu.number(),
        fields: qu.array(iu)
      }, "ReflectionType"),
      wn = Ou({
        types: qu.array(sn),
        rootType: qu.number()
      }, "Reflection");

    function Gn(ss) {
      const ws = ss.root,
        Gs = ws.callbacks,
        us = new WeakMap;
      let cs;

      function Es(ss, Gs) {
        let os = Gs.instance?.constructor[Symbol.metadata] || ss,
          Zs = Gs.instance && "function" === typeof Gs.instance.forEach || ss && !eu.is(ss);
        if (os && !Zs) {
          const ss = function(ss, ns, Es, bs) {
            return bs && void 0 !== Gs.instance[ns] && !us.has(cs) && Es(Gs.instance[ns], void 0), ws.addCallback(ss[Ks], ns, Es)
          };
          return new Proxy({
            listen: function(ws, ns) {
              let Es = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Gs.instance) return ss(Gs.instance, ws, ns, Es);
              {
                let Ks = () => {};
                return Gs.onInstanceAvailable(((Gs, bs) => {
                  Ks = ss(Gs, ws, ns, Es && bs && !us.has(cs))
                })), () => Ks()
              }
            },
            onChange: function(ss) {
              return ws.addCallback(Gs.instance[Ks], ns.REPLACE, ss)
            },
            bindTo: function(ss, us) {
              return us || (us = Object.keys(os).map((ss => os[ss].name))), ws.addCallback(Gs.instance[Ks], ns.REPLACE, (() => {
                us.forEach((ws => ss[ws] = Gs.instance[ws]))
              }))
            }
          }, {
            get(ss, ws) {
              const us = os[os[ws]];
              if (us) {
                const ss = Gs.instance?.[ws],
                  ns = us => {
                    const ns = bs(Gs.instance).listen(ws, ((ss, ws) => {
                      us(ss, !1), ns?.()
                    }), !1);
                    void 0 !== ss?.[Ks] && us(ss, !0)
                  };
                return Es(us.type, {
                  instance: void 0 !== ss?.[Ks] && ss,
                  parentInstance: Gs.instance,
                  onInstanceAvailable: ns
                })
              }
              return ss[ws]
            },
            has: (ss, ws) => void 0 !== os[ws],
            set(ss, ws, Gs) {
              throw new Error("not allowed")
            },
            deleteProperty(ss, ws) {
              throw new Error("not allowed")
            }
          })
        } {
          const ss = function(ss, Gs, Es) {
              return Es && ss.forEach(((ss, ws) => Gs(ss, ws))), ws.addCallback(ss[Ks], ns.ADD, ((ss, ws) => {
                us.set(Gs, !0), cs = Gs, Gs(ss, ws), us.delete(Gs), cs = void 0
              }))
            },
            Es = function(ss, Gs) {
              return ws.addCallback(ss[Ks], ns.DELETE, Gs)
            },
            bs = function(ss, Gs) {
              return ws.addCallback(ss[Ks], ns.REPLACE, Gs)
            };
          return new Proxy({
            uF: function(ws) {
              let ns = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Gs.instance) return ss(Gs.instance, ws, ns && !us.has(cs));
              if (Gs.onInstanceAvailable) {
                let Es = () => {};
                return Gs.onInstanceAvailable(((Gs, Ks) => {
                  Es = ss(Gs, ws, ns && Ks && !us.has(cs))
                })), () => Es()
              }
            },
            uL: function(ss) {
              if (Gs.instance) return Es(Gs.instance, ss);
              if (Gs.onInstanceAvailable) {
                let ws = () => {};
                return Gs.onInstanceAvailable((Gs => {
                  ws = Es(Gs, ss)
                })), () => ws()
              }
            },
            onChange: function(ss) {
              if (Gs.instance) return bs(Gs.instance, ss);
              if (Gs.onInstanceAvailable) {
                let ws = () => {};
                return Gs.onInstanceAvailable((Gs => {
                  ws = bs(Gs, ss)
                })), () => ws()
              }
            }
          }, {
            get(ss, ws) {
              if (!ss[ws]) throw new Error(`Can't access '${ws}' through callback proxy. access the instance directly.`);
              return ss[ws]
            },
            has: (ss, ws) => void 0 !== ss[ws],
            set(ss, ws, Gs) {
              throw new Error("not allowed")
            },
            deleteProperty(ss, ws) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function bs(ss) {
        return Es(void 0, {
          instance: ss
        })
      }
      return ss.dL = function(ss) {
        const ws = new Set;
        for (let us = 0, cs = ss.length; us < cs; us++) {
          const cs = ss[us],
            Es = cs.refId,
            bs = cs.ref,
            os = Gs[Es];
          if (os) {
            if ((cs.op & ns.DELETE) === ns.DELETE && eu.isSchema(cs.previousValue)) {
              const ss = Gs[cs.previousValue[Ks]]?.[ns.DELETE];
              for (let ws = ss?.length - 1; ws >= 0; ws--) ss[ws]()
            }
            if (eu.isSchema(bs)) {
              if (!ws.has(Es)) {
                const ss = os?.[ns.REPLACE];
                for (let ws = ss?.length - 1; ws >= 0; ws--) ss[ws]()
              }
              if (os.hasOwnProperty(cs.field)) {
                const ss = os[cs.field];
                for (let ws = ss?.length - 1; ws >= 0; ws--) ss[ws](cs.value, cs.previousValue)
              }
            } else {
              if ((cs.op & ns.DELETE) === ns.DELETE) {
                if (void 0 !== cs.previousValue) {
                  const ss = os[ns.DELETE];
                  for (let ws = ss?.length - 1; ws >= 0; ws--) ss[ws](cs.previousValue, cs.dynamicIndex ?? cs.field)
                }
                if ((cs.op & ns.ADD) === ns.ADD) {
                  const ss = os[ns.ADD];
                  for (let ws = ss?.length - 1; ws >= 0; ws--) ss[ws](cs.value, cs.dynamicIndex ?? cs.field)
                }
              } else if ((cs.op & ns.ADD) === ns.ADD && cs.previousValue !== cs.value) {
                const ss = os[ns.ADD];
                for (let ws = ss?.length - 1; ws >= 0; ws--) ss[ws](cs.value, cs.dynamicIndex ?? cs.field)
              }
              if (cs.value !== cs.previousValue && (void 0 !== cs.value || void 0 !== cs.previousValue)) {
                const ss = os[ns.REPLACE];
                for (let ws = ss?.length - 1; ws >= 0; ws--) ss[ws](cs.value, cs.dynamicIndex ?? cs.field)
              }
            }
            ws.add(Es)
          }
        }
      }, bs
    }

    function un(ss, ws) {
      ss.dL = ws
    }
    wn.encode = function(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Gs = ss.context,
        us = new wn,
        ns = new au(us),
        cs = Gs.schemas.get(ss.state.constructor);
      cs > 0 && (us.rootType = cs);
      const Es = new Set,
        Ks = {},
        bs = ss => {
          if (void 0 === ss.extendsId || Es.has(ss.extendsId)) {
            Es.add(ss.id), us.types.push(ss);
            const ws = Ks[ss.id];
            void 0 !== ws && (delete Ks[ss.id], ws.forEach((ss => bs(ss))))
          } else void 0 === Ks[ss.extendsId] && (Ks[ss.extendsId] = []), Ks[ss.extendsId].push(ss)
        };
      Gs.schemas.forEach(((ss, ws) => {
        const us = new sn;
        us.id = Number(ss);
        const ns = Object.getPrototypeOf(ws);
        ns !== eu && (us.extendsId = Gs.schemas.get(ns));
        const cs = ws[Symbol.metadata];
        if (cs !== ns[Symbol.metadata]) {
          const ss = cs[zs] ?? -1;
          for (let ws = 0; ws <= ss; ws++) {
            const ss = cs[ws];
            if (void 0 === ss) continue;
            const ns = ss.name;
            if (!Object.prototype.hasOwnProperty.call(cs, ns)) continue;
            const Es = new iu;
            let Ks;
            if (Es.name = ns, "string" === typeof ss.type) Ks = ss.type;
            else if (Rw(ss.type)) {
              const ws = ss.type.quantized;
              Ks = "quantized";
              const Gs = new du;
              Gs.min = ws.min, Gs.max = ws.max, Gs.bits = ws.bits, Gs.mode = ws.wrap ? 1 : 0, Es.quantized = Gs
            } else {
              let ws;
              eu.is(ss.type) ? (Ks = "ref", ws = ss.type) : (Ks = Object.keys(ss.type)[0], "string" === typeof ss.type[Ks] ? Es.childPrimitive = ss.type[Ks] : ws = ss.type[Ks]), Es.referencedType = ws ? Gs.getTypeId(ws) : -1
            }
            Es.type = Ks, us.fields.push(Es)
          }
        }
        bs(us)
      }));
      for (const os in Ks) Ks[os].forEach((ss => us.types.push(ss)));
      return ns.encodeAll(ws).slice(0, ws.offset)
    }, wn.decode = function(ss, ws) {
      const Gs = new wn;
      new Au(Gs).decode(ss, ws);
      const us = new pw;
      Gs.types.forEach((ss => {
        const ws = us.get(ss.extendsId) ?? eu,
          Gs = class extends ws {};
        pw.register(Gs), us.add(Gs, ss.id)
      }), {});
      Gs.types.forEach((ss => {
        const ws = us.get(ss.id),
          ns = Aw.initialize(ws),
          cs = [];
        let Es = ss;
        do {
          cs.push(Es), Es = Gs.types.find((ss => ss.id === Es.extendsId))
        } while (Es);
        let Ks = 0;
        cs.reverse().forEach((ss => {
          ((ss, ws, Gs) => {
            ws.fields.forEach(((ws, ns) => {
              const cs = Gs + ns;
              if (void 0 !== ws.quantized) {
                const Gs = ws.quantized;
                Aw.addField(ss, cs, ws.name, {
                  quantized: tw({
                    min: Gs.min,
                    max: Gs.max,
                    bits: Gs.bits,
                    mode: 1 === Gs.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== ws.referencedType) {
                const Gs = ws.type,
                  ns = us.get(ws.referencedType) ?? ws.childPrimitive;
                "ref" === Gs ? Aw.addField(ss, cs, ws.name, ns) : Aw.addField(ss, cs, ws.name, {
                  [Gs]: ns
                })
              } else Aw.addField(ss, cs, ws.name, ws.type)
            }))
          })(ns, ss, Ks), Ks += ss.fields.length
        }))
      }));
      const ns = new(us.get(Gs.rootType || 0));
      return new Au(ns, us)
    }, wn.makeEncodable = function(ss) {
      const ws = ss[Symbol.metadata];
      if (!ws) return ss;
      const Gs = ws[zs];
      if (void 0 === Gs) return ss;
      for (let us = 0; us <= Gs; us++) {
        const Gs = ws[us];
        Gs && Aw.defineField(ss, ws, us, Gs.name, Gs.type)
      }
      return Object.prototype.hasOwnProperty.call(ss, ys) && delete ss[ys], ss
    };
    class nn {
      Mo;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ss) {
        this.Mo = ss, this.Mo.dL = this.dL.bind(this)
      }
      get callbacks() {
        return this.Mo.root.callbacks
      }
      get state() {
        return this.Mo.state
      }
      addCallback(ss, ws, Gs) {
        return this.Mo.root.addCallback(ss, ws, Gs)
      }
      addCallbackOrWaitCollectionAvailable(ss, ws, Gs, us) {
        let cs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Es = () => {};
        const bs = () => Es(),
          os = ss[ws];
        if (os && void 0 !== os[Ks]) return cs = cs && !1 === this.isTriggering, Gs === ns.ADD && cs && os.forEach(((ss, ws) => {
          us(ss, ws)
        })), this.addCallback(os[Ks], Gs, us);
        {
          let ns;
          return ns = this.addCallback(ss[Ks], ws, ((ss, ws) => {
            null !== ss && void 0 !== ss && (ns(), Es = this.addCallback(ss[Ks], Gs, us))
          })), Es = ns, bs
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ss, ws, Gs) {
        let us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        us = us && !1 === this.isTriggering;
        const ns = ss[ws];
        return us && null !== ns && void 0 !== ns && Gs(ns, void 0), this.addCallback(ss[Ks], ws, Gs)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ss = arguments.length <= 0 ? void 0 : arguments[0],
            ws = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ss[Ks], ns.REPLACE, ws)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], ns.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], ns.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      uF() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], ns.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], ns.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      uL() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], ns.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], ns.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ss, ws, Gs) {
        let us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const cs = ss.constructor[Symbol.metadata];
        Gs || (Gs = Object.keys(cs).filter((ss => !isNaN(Number(ss)))).map((ss => cs[ss].name)));
        const Es = () => {
          for (const us of Gs) {
            const Gs = ss[us];
            void 0 !== Gs && (ws[us] = Gs)
          }
        };
        return us && Es(), this.addCallback(ss[Ks], ns.REPLACE, Es)
      }
      dL(ss) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let ws = 0, Gs = ss.length; ws < Gs; ws++) {
          const Gs = ss[ws],
            us = Gs.refId,
            cs = Gs.ref,
            Es = this.callbacks[us];
          if (Es) {
            if ((Gs.op & ns.DELETE) === ns.DELETE && eu.isSchema(Gs.previousValue)) {
              const ss = Gs.previousValue[Ks],
                ws = this.callbacks[ss]?.[ns.DELETE];
              if (ws)
                for (let Gs = ws.length - 1; Gs >= 0; Gs--) try {
                  ws[Gs]()
                } catch (Kn) {
                  console.error(Kn)
                }
            }
            if (eu.isSchema(cs)) {
              if (!this.uniqueRefIds.has(us)) {
                const ss = Es[ns.REPLACE];
                if (ss)
                  for (let ws = ss.length - 1; ws >= 0; ws--) try {
                    ss[ws]()
                  } catch (Kn) {
                    console.error(Kn)
                  }
              }
              const ss = Es[Gs.field];
              if (ss)
                for (let ws = ss.length - 1; ws >= 0; ws--) try {
                  ss[ws](Gs.value, Gs.previousValue)
                } catch (Kn) {
                  console.error(Kn)
                }
            } else {
              const ss = Gs.dynamicIndex ?? Gs.field;
              if ((Gs.op & ns.DELETE) === ns.DELETE) {
                if (void 0 !== Gs.previousValue) {
                  const ws = Es[ns.DELETE];
                  if (ws)
                    for (let us = ws.length - 1; us >= 0; us--) try {
                      ws[us](Gs.previousValue, ss)
                    } catch (Kn) {
                      console.error(Kn)
                    }
                }
                if ((Gs.op & ns.ADD) === ns.ADD) {
                  const ws = Es[ns.ADD];
                  if (ws)
                    for (let us = ws.length - 1; us >= 0; us--) try {
                      ws[us](Gs.value, ss)
                    } catch (Kn) {
                      console.error(Kn)
                    }
                }
              } else if ((Gs.op & ns.ADD) === ns.ADD && Gs.previousValue !== Gs.value) {
                const ws = Es[ns.ADD];
                if (ws)
                  for (let us = ws.length - 1; us >= 0; us--) try {
                    ws[us](Gs.value, ss)
                  } catch (Kn) {
                    console.error(Kn)
                  }
              }
              if (Gs.value !== Gs.previousValue) {
                const ws = Es[ns.REPLACE];
                if (ws)
                  for (let us = ws.length - 1; us >= 0; us--) try {
                    ws[us](ss, Gs.value)
                  } catch (Kn) {
                    console.error(Kn)
                  }
              }
            }
            this.uniqueRefIds.add(us)
          }
        }
        this.isTriggering = !1
      }
    }
    const cn = {
      get(ss) {
        if (ss instanceof Au) return new nn(ss);
        if ("Mo" in ss.pM) return new nn(ss.pM.Mo);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ss) {
        if (ss instanceof Au) return Gn(ss);
        if ("Mo" in ss.pM) return Gn(ss.pM.Mo);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ss, ws) => un(ss, ws)
    };
    class En {
      _free = [];
      _factory;
      _maxSize;
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ss, this._maxSize = ws.maxSize ?? 1 / 0;
        const Gs = ws.preallocate ?? 0;
        for (let us = 0; us < Gs; us++) this._free.push(ss())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ss) {
        eu.reset(ss), this._free.length < this._maxSize && this._free.push(ss)
      }
      get size() {
        return this._free.length
      }
    }

    function Jn(ss) {
      return new En((() => new ss), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Dw("map", {
      constructor: Ju
    }), Dw("array", {
      constructor: cu
    }), Dw("set", {
      constructor: ju
    }), Dw("collection", {
      constructor: Ku
    })
  },
  11739: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      __addDisposableResource: () => ts,
      __assign: () => cs,
      __asyncDelegator: () => Fs,
      __asyncGenerator: () => ys,
      __asyncValues: () => zs,
      __await: () => Ds,
      __awaiter: () => qs,
      __classPrivateFieldGet: () => Ts,
      __classPrivateFieldIn: () => Ss,
      __classPrivateFieldSet: () => hs,
      __createBinding: () => Qs,
      __decorate: () => Ks,
      __disposeResources: () => Ws,
      __esDecorate: () => os,
      __exportStar: () => Ms,
      __extends: () => ns,
      __generator: () => ks,
      __importDefault: () => Hs,
      __importStar: () => Bs,
      __makeTemplateObject: () => Os,
      __metadata: () => xs,
      __param: () => bs,
      __propKey: () => Us,
      __read: () => Cs,
      __rest: () => Es,
      __rewriteRelativeImportExtension: () => Vs,
      __runInitializers: () => Zs,
      __setFunctionName: () => Ps,
      __spread: () => ms,
      __spreadArray: () => rs,
      __spreadArrays: () => gs,
      __values: () => ls,
      default: () => Ls
    });
    var us = function(ss, ws) {
      return us = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ss, ws) {
        ss.__proto__ = ws
      } || function(ss, ws) {
        for (var Gs in ws) Object.prototype.hasOwnProperty.call(ws, Gs) && (ss[Gs] = ws[Gs])
      }, us(ss, ws)
    };

    function ns(ss, ws) {
      if ("function" !== typeof ws && null !== ws) throw new TypeError("Class extends value " + String(ws) + " is not a constructor or null");

      function Gs() {
        this.constructor = ss
      }
      us(ss, ws), ss.prototype = null === ws ? Object.create(ws) : (Gs.prototype = ws.prototype, new Gs)
    }
    var cs = function() {
      return cs = Object.assign || function(ss) {
        for (var ws, Gs = 1, us = arguments.length; Gs < us; Gs++)
          for (var ns in ws = arguments[Gs]) Object.prototype.hasOwnProperty.call(ws, ns) && (ss[ns] = ws[ns]);
        return ss
      }, cs.apply(this, arguments)
    };

    function Es(ss, ws) {
      var Gs = {};
      for (var us in ss) Object.prototype.hasOwnProperty.call(ss, us) && ws.indexOf(us) < 0 && (Gs[us] = ss[us]);
      if (null != ss && "function" === typeof Object.getOwnPropertySymbols) {
        var ns = 0;
        for (us = Object.getOwnPropertySymbols(ss); ns < us.length; ns++) ws.indexOf(us[ns]) < 0 && Object.prototype.propertyIsEnumerable.call(ss, us[ns]) && (Gs[us[ns]] = ss[us[ns]])
      }
      return Gs
    }

    function Ks(ss, ws, Gs, us) {
      var ns, cs = arguments.length,
        Es = cs < 3 ? ws : null === us ? us = Object.getOwnPropertyDescriptor(ws, Gs) : us;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Es = Reflect.decorate(ss, ws, Gs, us);
      else
        for (var Ks = ss.length - 1; Ks >= 0; Ks--)(ns = ss[Ks]) && (Es = (cs < 3 ? ns(Es) : cs > 3 ? ns(ws, Gs, Es) : ns(ws, Gs)) || Es);
      return cs > 3 && Es && Object.defineProperty(ws, Gs, Es), Es
    }

    function bs(ss, ws) {
      return function(Gs, us) {
        ws(Gs, us, ss)
      }
    }

    function os(ss, ws, Gs, us, ns, cs) {
      function Es(ss) {
        if (void 0 !== ss && "function" !== typeof ss) throw new TypeError("Function expected");
        return ss
      }
      for (var Ks, bs = us.kind, os = "getter" === bs ? "get" : "setter" === bs ? "set" : "value", Zs = !ws && ss ? us.static ? ss : ss.prototype : null, Us = ws || (Zs ? Object.getOwnPropertyDescriptor(Zs, us.name) : {}), Ps = !1, xs = Gs.length - 1; xs >= 0; xs--) {
        var qs = {};
        for (var ks in us) qs[ks] = "access" === ks ? {} : us[ks];
        for (var ks in us.access) qs.access[ks] = us.access[ks];
        qs.addInitializer = function(ss) {
          if (Ps) throw new TypeError("Cannot add initializers after decoration has completed");
          cs.push(Es(ss || null))
        };
        var Qs = (0, Gs[xs])("accessor" === bs ? {
          get: Us.get,
          set: Us.set
        } : Us[os], qs);
        if ("accessor" === bs) {
          if (void 0 === Qs) continue;
          if (null === Qs || "object" !== typeof Qs) throw new TypeError("Object expected");
          (Ks = Es(Qs.get)) && (Us.get = Ks), (Ks = Es(Qs.set)) && (Us.set = Ks), (Ks = Es(Qs.init)) && ns.unshift(Ks)
        } else(Ks = Es(Qs)) && ("field" === bs ? ns.unshift(Ks) : Us[os] = Ks)
      }
      Zs && Object.defineProperty(Zs, us.name, Us), Ps = !0
    }

    function Zs(ss, ws, Gs) {
      for (var us = arguments.length > 2, ns = 0; ns < ws.length; ns++) Gs = us ? ws[ns].call(ss, Gs) : ws[ns].call(ss);
      return us ? Gs : void 0
    }

    function Us(ss) {
      return "symbol" === typeof ss ? ss : "".concat(ss)
    }

    function Ps(ss, ws, Gs) {
      return "symbol" === typeof ws && (ws = ws.description ? "[".concat(ws.description, "]") : ""), Object.defineProperty(ss, "name", {
        configurable: !0,
        value: Gs ? "".concat(Gs, " ", ws) : ws
      })
    }

    function xs(ss, ws) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ss, ws)
    }

    function qs(ss, ws, Gs, us) {
      return new(Gs || (Gs = Promise))((function(ns, cs) {
        function Es(ss) {
          try {
            bs(us.next(ss))
          } catch (ws) {
            cs(ws)
          }
        }

        function Ks(ss) {
          try {
            bs(us.throw(ss))
          } catch (ws) {
            cs(ws)
          }
        }

        function bs(ss) {
          var ws;
          ss.done ? ns(ss.value) : (ws = ss.value, ws instanceof Gs ? ws : new Gs((function(ss) {
            ss(ws)
          }))).then(Es, Ks)
        }
        bs((us = us.apply(ss, ws || [])).next())
      }))
    }

    function ks(ss, ws) {
      var Gs, us, ns, cs = {
          label: 0,
          sent: function() {
            if (1 & ns[0]) throw ns[1];
            return ns[1]
          },
          trys: [],
          ops: []
        },
        Es = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Es.next = Ks(0), Es.throw = Ks(1), Es.return = Ks(2), "function" === typeof Symbol && (Es[Symbol.iterator] = function() {
        return this
      }), Es;

      function Ks(Ks) {
        return function(bs) {
          return function(Ks) {
            if (Gs) throw new TypeError("Generator is already executing.");
            for (; Es && (Es = 0, Ks[0] && (cs = 0)), cs;) try {
              if (Gs = 1, us && (ns = 2 & Ks[0] ? us.return : Ks[0] ? us.throw || ((ns = us.return) && ns.call(us), 0) : us.next) && !(ns = ns.call(us, Ks[1])).done) return ns;
              switch (us = 0, ns && (Ks = [2 & Ks[0], ns.value]), Ks[0]) {
                case 0:
                case 1:
                  ns = Ks;
                  break;
                case 4:
                  return cs.label++, {
                    value: Ks[1],
                    done: !1
                  };
                case 5:
                  cs.label++, us = Ks[1], Ks = [0];
                  continue;
                case 7:
                  Ks = cs.ops.pop(), cs.trys.pop();
                  continue;
                default:
                  if (!(ns = (ns = cs.trys).length > 0 && ns[ns.length - 1]) && (6 === Ks[0] || 2 === Ks[0])) {
                    cs = 0;
                    continue
                  }
                  if (3 === Ks[0] && (!ns || Ks[1] > ns[0] && Ks[1] < ns[3])) {
                    cs.label = Ks[1];
                    break
                  }
                  if (6 === Ks[0] && cs.label < ns[1]) {
                    cs.label = ns[1], ns = Ks;
                    break
                  }
                  if (ns && cs.label < ns[2]) {
                    cs.label = ns[2], cs.ops.push(Ks);
                    break
                  }
                  ns[2] && cs.ops.pop(), cs.trys.pop();
                  continue
              }
              Ks = ws.call(ss, cs)
            } catch (bs) {
              Ks = [6, bs], us = 0
            } finally {
              Gs = ns = 0
            }
            if (5 & Ks[0]) throw Ks[1];
            return {
              value: Ks[0] ? Ks[1] : void 0,
              done: !0
            }
          }([Ks, bs])
        }
      }
    }
    var Qs = Object.create ? function(ss, ws, Gs, us) {
      void 0 === us && (us = Gs);
      var ns = Object.getOwnPropertyDescriptor(ws, Gs);
      ns && !("get" in ns ? !ws.__esModule : ns.writable || ns.configurable) || (ns = {
        enumerable: !0,
        get: function() {
          return ws[Gs]
        }
      }), Object.defineProperty(ss, us, ns)
    } : function(ss, ws, Gs, us) {
      void 0 === us && (us = Gs), ss[us] = ws[Gs]
    };

    function Ms(ss, ws) {
      for (var Gs in ss) "default" === Gs || Object.prototype.hasOwnProperty.call(ws, Gs) || Qs(ws, ss, Gs)
    }

    function ls(ss) {
      var ws = "function" === typeof Symbol && Symbol.iterator,
        Gs = ws && ss[ws],
        us = 0;
      if (Gs) return Gs.call(ss);
      if (ss && "number" === typeof ss.length) return {
        next: function() {
          return ss && us >= ss.length && (ss = void 0), {
            value: ss && ss[us++],
            done: !ss
          }
        }
      };
      throw new TypeError(ws ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function Cs(ss, ws) {
      var Gs = "function" === typeof Symbol && ss[Symbol.iterator];
      if (!Gs) return ss;
      var us, ns, cs = Gs.call(ss),
        Es = [];
      try {
        for (;
          (void 0 === ws || ws-- > 0) && !(us = cs.next()).done;) Es.push(us.value)
      } catch (Ks) {
        ns = {
          error: Ks
        }
      } finally {
        try {
          us && !us.done && (Gs = cs.return) && Gs.call(cs)
        } finally {
          if (ns) throw ns.error
        }
      }
      return Es
    }

    function ms() {
      for (var ss = [], ws = 0; ws < arguments.length; ws++) ss = ss.concat(Cs(arguments[ws]));
      return ss
    }

    function gs() {
      for (var ss = 0, ws = 0, Gs = arguments.length; ws < Gs; ws++) ss += arguments[ws].length;
      var us = Array(ss),
        ns = 0;
      for (ws = 0; ws < Gs; ws++)
        for (var cs = arguments[ws], Es = 0, Ks = cs.length; Es < Ks; Es++, ns++) us[ns] = cs[Es];
      return us
    }

    function rs(ss, ws, Gs) {
      if (Gs || 2 === arguments.length)
        for (var us, ns = 0, cs = ws.length; ns < cs; ns++) !us && ns in ws || (us || (us = Array.prototype.slice.call(ws, 0, ns)), us[ns] = ws[ns]);
      return ss.concat(us || Array.prototype.slice.call(ws))
    }

    function Ds(ss) {
      return this instanceof Ds ? (this.v = ss, this) : new Ds(ss)
    }

    function ys(ss, ws, Gs) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var us, ns = Gs.apply(ss, ws || []),
        cs = [];
      return us = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Es("next"), Es("throw"), Es("return", (function(ss) {
        return function(ws) {
          return Promise.resolve(ws).then(ss, os)
        }
      })), us[Symbol.asyncIterator] = function() {
        return this
      }, us;

      function Es(ss, ws) {
        ns[ss] && (us[ss] = function(ws) {
          return new Promise((function(Gs, us) {
            cs.push([ss, ws, Gs, us]) > 1 || Ks(ss, ws)
          }))
        }, ws && (us[ss] = ws(us[ss])))
      }

      function Ks(ss, ws) {
        try {
          (Gs = ns[ss](ws)).value instanceof Ds ? Promise.resolve(Gs.value.v).then(bs, os) : Zs(cs[0][2], Gs)
        } catch (us) {
          Zs(cs[0][3], us)
        }
        var Gs
      }

      function bs(ss) {
        Ks("next", ss)
      }

      function os(ss) {
        Ks("throw", ss)
      }

      function Zs(ss, ws) {
        ss(ws), cs.shift(), cs.length && Ks(cs[0][0], cs[0][1])
      }
    }

    function Fs(ss) {
      var ws, Gs;
      return ws = {}, us("next"), us("throw", (function(ss) {
        throw ss
      })), us("return"), ws[Symbol.iterator] = function() {
        return this
      }, ws;

      function us(us, ns) {
        ws[us] = ss[us] ? function(ws) {
          return (Gs = !Gs) ? {
            value: Ds(ss[us](ws)),
            done: !1
          } : ns ? ns(ws) : ws
        } : ns
      }
    }

    function zs(ss) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var ws, Gs = ss[Symbol.asyncIterator];
      return Gs ? Gs.call(ss) : (ss = ls(ss), ws = {}, us("next"), us("throw"), us("return"), ws[Symbol.asyncIterator] = function() {
        return this
      }, ws);

      function us(Gs) {
        ws[Gs] = ss[Gs] && function(ws) {
          return new Promise((function(us, ns) {
            (function(ss, ws, Gs, us) {
              Promise.resolve(us).then((function(ws) {
                ss({
                  value: ws,
                  done: Gs
                })
              }), ws)
            })(us, ns, (ws = ss[Gs](ws)).done, ws.value)
          }))
        }
      }
    }

    function Os(ss, ws) {
      return Object.defineProperty ? Object.defineProperty(ss, "raw", {
        value: ws
      }) : ss.raw = ws, ss
    }
    var Is = Object.create ? function(ss, ws) {
        Object.defineProperty(ss, "default", {
          enumerable: !0,
          value: ws
        })
      } : function(ss, ws) {
        ss.default = ws
      },
      es = function(ss) {
        return es = Object.getOwnPropertyNames || function(ss) {
          var ws = [];
          for (var Gs in ss) Object.prototype.hasOwnProperty.call(ss, Gs) && (ws[ws.length] = Gs);
          return ws
        }, es(ss)
      };

    function Bs(ss) {
      if (ss && ss.__esModule) return ss;
      var ws = {};
      if (null != ss)
        for (var Gs = es(ss), us = 0; us < Gs.length; us++) "default" !== Gs[us] && Qs(ws, ss, Gs[us]);
      return Is(ws, ss), ws
    }

    function Hs(ss) {
      return ss && ss.__esModule ? ss : {
        default: ss
      }
    }

    function Ts(ss, ws, Gs, us) {
      if ("a" === Gs && !us) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof ws ? ss !== ws || !us : !ws.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Gs ? us : "a" === Gs ? us.call(ss) : us ? us.value : ws.get(ss)
    }

    function hs(ss, ws, Gs, us, ns) {
      if ("m" === us) throw new TypeError("Private method is not writable");
      if ("a" === us && !ns) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof ws ? ss !== ws || !ns : !ws.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === us ? ns.call(ss, Gs) : ns ? ns.value = Gs : ws.set(ss, Gs), Gs
    }

    function Ss(ss, ws) {
      if (null === ws || "object" !== typeof ws && "function" !== typeof ws) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ss ? ws === ss : ss.has(ws)
    }

    function ts(ss, ws, Gs) {
      if (null !== ws && void 0 !== ws) {
        if ("object" !== typeof ws && "function" !== typeof ws) throw new TypeError("Object expected.");
        var us, ns;
        if (Gs) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          us = ws[Symbol.asyncDispose]
        }
        if (void 0 === us) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          us = ws[Symbol.dispose], Gs && (ns = us)
        }
        if ("function" !== typeof us) throw new TypeError("Object not disposable.");
        ns && (us = function() {
          try {
            ns.call(this)
          } catch (ss) {
            return Promise.reject(ss)
          }
        }), ss.stack.push({
          value: ws,
          dispose: us,
          async: Gs
        })
      } else Gs && ss.stack.push({
        async: !0
      });
      return ws
    }
    var Rs = "function" === typeof SuppressedError ? SuppressedError : function(ss, ws, Gs) {
      var us = new Error(Gs);
      return us.name = "SuppressedError", us.error = ss, us.suppressed = ws, us
    };

    function Ws(ss) {
      function ws(ws) {
        ss.error = ss.hasError ? new Rs(ws, ss.error, "An error was suppressed during disposal.") : ws, ss.hasError = !0
      }
      var Gs, us = 0;
      return function ns() {
        for (; Gs = ss.stack.pop();) try {
          if (!Gs.async && 1 === us) return us = 0, ss.stack.push(Gs), Promise.resolve().then(ns);
          if (Gs.dispose) {
            var cs = Gs.dispose.call(Gs.value);
            if (Gs.async) return us |= 2, Promise.resolve(cs).then(ns, (function(ss) {
              return ws(ss), ns()
            }))
          } else us |= 1
        } catch (Es) {
          ws(Es)
        }
        if (1 === us) return ss.hasError ? Promise.reject(ss.error) : Promise.resolve();
        if (ss.hasError) throw ss.error
      }()
    }

    function Vs(ss, ws) {
      return "string" === typeof ss && /^\.\.?\//.test(ss) ? ss.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ss, Gs, us, ns, cs) {
        return Gs ? ws ? ".jsx" : ".js" : !us || ns && cs ? us + ns + "." + cs.toLowerCase() + "js" : ss
      })) : ss
    }
    const Ls = {
      __extends: ns,
      __assign: cs,
      __rest: Es,
      __decorate: Ks,
      __param: bs,
      __esDecorate: os,
      __runInitializers: Zs,
      __propKey: Us,
      __setFunctionName: Ps,
      __metadata: xs,
      __awaiter: qs,
      __generator: ks,
      __createBinding: Qs,
      __exportStar: Ms,
      __values: ls,
      __read: Cs,
      __spread: ms,
      __spreadArrays: gs,
      __spreadArray: rs,
      __await: Ds,
      __asyncGenerator: ys,
      __asyncDelegator: Fs,
      __asyncValues: zs,
      __makeTemplateObject: Os,
      __importStar: Bs,
      __importDefault: Hs,
      __classPrivateFieldGet: Ts,
      __classPrivateFieldSet: hs,
      __classPrivateFieldIn: Ss,
      __addDisposableResource: ts,
      __disposeResources: Ws,
      __rewriteRelativeImportExtension: Vs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);