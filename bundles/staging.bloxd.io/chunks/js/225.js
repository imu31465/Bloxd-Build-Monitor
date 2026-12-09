export const id = 225;
export const ids = [225];
export const modules = {
  11902: (tt, pt) => {
    pt.discordURLBuilder = function(tt) {
      var pt;
      const ht = (null === (pt = null === window || void 0 === window ? void 0 : window.location) || void 0 === pt ? void 0 : pt.hostname) || "localhost",
        Lt = tt.hostname.split("."),
        Rt = !tt.hostname.includes("trycloudflare.com") && !tt.hostname.includes("discordsays.com") && Lt.length > 2 ? `/${Lt[0]}` : "";
      return tt.pathname.startsWith("/.proxy") ? `${tt.protocol}//${ht}${Rt}${tt.pathname}${tt.search}` : `${tt.protocol}//${ht}/.proxy/colyseus${Rt}${tt.pathname}${tt.search}`
    }
  },
  11888: (tt, pt, ht) => {
    var Lt, Rt, At, bt, Ut = ht(11809),
      Gt = ht(11893),
      et = ht(11850);
    Lt = new WeakMap, Rt = new WeakMap, At = new WeakMap, bt = new WeakMap, pt.Auth = class {
      constructor(tt) {
        this.http = tt, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, Lt.set(this, !1), Rt.set(this, void 0), At.set(this, void 0), bt.set(this, et.createNanoEvents()), Gt.getItem(this.settings.key, (tt => this.token = tt))
      }
      set token(tt) {
        this.http.authToken = tt
      }
      get token() {
        return this.http.authToken
      }
      onChange(tt) {
        const pt = Ut.__classPrivateFieldGet(this, bt, "f").on("change", tt);
        return Ut.__classPrivateFieldGet(this, Lt, "f") || Ut.__classPrivateFieldSet(this, Rt, new Promise(((tt, pt) => {
          this.getUserData().then((tt => {
            this.emitChange(Object.assign(Object.assign({}, tt), {
              token: this.token
            }))
          })).catch((tt => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            tt()
          }))
        })), "f"), Ut.__classPrivateFieldSet(this, Lt, !0, "f"), pt
      }
      getUserData() {
        return Ut.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(tt, pt, ht) {
        return Ut.__awaiter(this, void 0, void 0, (function*() {
          const Lt = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: tt,
              password: pt,
              options: ht
            }
          })).data;
          return this.emitChange(Lt), Lt
        }))
      }
      signInWithEmailAndPassword(tt, pt) {
        return Ut.__awaiter(this, void 0, void 0, (function*() {
          const ht = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: tt,
              password: pt
            }
          })).data;
          return this.emitChange(ht), ht
        }))
      }
      signInAnonymously(tt) {
        return Ut.__awaiter(this, void 0, void 0, (function*() {
          const pt = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: tt
            }
          })).data;
          return this.emitChange(pt), pt
        }))
      }
      sendPasswordResetEmail(tt) {
        return Ut.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: tt
            }
          })).data
        }))
      }
      signInWithProvider(tt) {
        return Ut.__awaiter(this, arguments, void 0, (function*(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((ht, Lt) => {
            const Rt = pt.width || 480,
              bt = pt.height || 768,
              Gt = this.token ? `?token=${this.token}` : "",
              et = `Login with ${tt[0].toUpperCase()+tt.substring(1)}`,
              kt = this.http.client.getHttpEndpoint(`${pt.prefix||`${this.settings.path}/provider`}/${tt}${Gt}`),
              mt = screen.width / 2 - Rt / 2,
              Tt = screen.height / 2 - bt / 2;
            Ut.__classPrivateFieldSet(this, At, window.open(kt, et, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Rt + ", height=" + bt + ", top=" + Tt + ", left=" + mt), "f");
            const Ot = tt => {
                void 0 === tt.data.user && void 0 === tt.data.token || (clearInterval(rt), Ut.__classPrivateFieldGet(this, At, "f").close(), Ut.__classPrivateFieldSet(this, At, void 0, "f"), window.removeEventListener("message", Ot), void 0 !== tt.data.error ? Lt(tt.data.error) : (ht(tt.data), this.emitChange(tt.data)))
              },
              rt = setInterval((() => {
                Ut.__classPrivateFieldGet(this, At, "f") && !Ut.__classPrivateFieldGet(this, At, "f").closed || (Ut.__classPrivateFieldSet(this, At, void 0, "f"), Lt("pA"), window.removeEventListener("message", Ot))
              }), 200);
            window.addEventListener("message", Ot)
          }))
        }))
      }
      signOut() {
        return Ut.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(tt) {
        void 0 !== tt.token && (this.token = tt.token, null === tt.token ? Gt.removeItem(this.settings.key) : Gt.setItem(this.settings.key, tt.token)), Ut.__classPrivateFieldGet(this, bt, "f").emit("change", tt)
      }
    }
  },
  11805: (tt, pt, ht) => {
    var Lt, Rt = ht(11809),
      At = ht(11818),
      bt = ht(11820),
      Ut = ht(11876),
      Gt = ht(11888),
      et = ht(11902);
    class kt extends Error {
      constructor(tt, pt) {
        super(tt), this.code = pt, this.name = "MatchMakeError", Object.setPrototypeOf(this, kt.prototype)
      }
    }
    const mt = "undefined" !== typeof window && "undefined" !== typeof(null === (Lt = null === window || void 0 === window ? void 0 : window.location) || void 0 === Lt ? void 0 : Lt.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class Tt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mt,
          pt = arguments.length > 1 ? arguments[1] : void 0;
        var ht, Lt;
        if ("string" === typeof tt) {
          const pt = tt.startsWith("/") ? new URL(tt, mt) : new URL(tt),
            ht = "https:" === pt.protocol || "wss:" === pt.protocol,
            Lt = Number(pt.port || (ht ? 443 : 80));
          this.settings = {
            hostname: pt.hostname,
            pathname: pt.pathname,
            port: Lt,
            secure: ht,
            searchParams: pt.searchParams.toString() || void 0
          }
        } else void 0 === tt.port && (tt.port = tt.secure ? 443 : 80), void 0 === tt.pathname && (tt.pathname = ""), this.settings = tt;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Ut.HTTP(this, (null === pt || void 0 === pt ? void 0 : pt.headers) || {}), this.auth = new Gt.Auth(this.http), this.urlBuilder = null === pt || void 0 === pt ? void 0 : pt.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (Lt = null === (ht = null === window || void 0 === window ? void 0 : window.location) || void 0 === ht ? void 0 : ht.hostname) || void 0 === Lt ? void 0 : Lt.includes("discordsays.com")) && (this.urlBuilder = et.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(tt) {
        return Rt.__awaiter(this, arguments, void 0, (function*(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ht = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", tt, pt, ht)
        }))
      }
      create(tt) {
        return Rt.__awaiter(this, arguments, void 0, (function*(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ht = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", tt, pt, ht)
        }))
      }
      join(tt) {
        return Rt.__awaiter(this, arguments, void 0, (function*(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ht = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", tt, pt, ht)
        }))
      }
      joinById(tt) {
        return Rt.__awaiter(this, arguments, void 0, (function*(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ht = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", tt, pt, ht)
        }))
      }
      reconnect(tt, pt) {
        return Rt.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof tt && "string" === typeof pt) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [ht, Lt] = tt.split(":");
          if (!ht || !Lt) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", ht, {
            reconnectionToken: Lt
          }, pt)
        }))
      }
      consumeSeatReservation(tt, pt, ht) {
        return Rt.__awaiter(this, void 0, void 0, (function*() {
          const Lt = this.createRoom(tt.room.name, pt);
          Lt.roomId = tt.room.roomId, Lt.sessionId = tt.sessionId;
          const bt = {
            sessionId: Lt.sessionId
          };
          tt.reconnectionToken && (bt.reconnectionToken = tt.reconnectionToken);
          const Ut = ht || Lt;
          return Lt.connect(this.buildEndpoint(tt.room, bt, tt.protocol), tt.devMode && (() => Rt.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${Lt.roomId}'...`);
            let ht = 0;
            const At = () => Rt.__awaiter(this, void 0, void 0, (function*() {
              ht++;
              try {
                yield this.consumeSeatReservation(tt, pt, Ut), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${Lt.roomId}'`)
              } catch (Rt) {
                ht < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${ht} out of 8)`), setTimeout(At, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(At, 2e3)
          }))), Ut, tt, this.http.headers), new Promise(((tt, pt) => {
            const ht = (tt, ht) => pt(new At.ServerError(tt, ht));
            Ut.onError.once(ht), Ut.onJoin.once((() => {
              Ut.onError.remove(ht), setTimeout((() => {
                try {
                  const tt = [0, 219, 45, 208, 66, 221, 182, 144, 180, 9, 127, 245, 153, 158, 134, 217, 235, 45, 137, 239];
                  tt && Ut.zD(128, new Uint8Array(tt))
                } catch {}
              }), 3e3), tt(Ut)
            }))
          }))
        }))
      }
      createMatchMakeRequest(tt, pt) {
        return Rt.__awaiter(this, arguments, void 0, (function*(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Lt = arguments.length > 3 ? arguments[3] : void 0,
            Rt = arguments.length > 4 ? arguments[4] : void 0;
          const At = (yield this.http.post(`matchmake/${tt}/${pt}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(ht)
          })).data;
          if (At.error) throw new kt(At.error, At.code);
          return "reconnect" === tt && (At.reconnectionToken = ht.reconnectionToken), yield this.consumeSeatReservation(At, Lt, Rt)
        }))
      }
      createRoom(tt, pt) {
        return new bt.YT(tt, pt)
      }
      buildEndpoint(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          Lt = this.settings.searchParams || "";
        this.http.authToken && (pt._authToken = this.http.authToken);
        for (const bt in pt) pt.hasOwnProperty(bt) && (Lt += (Lt ? "&" : "") + `${bt}=${pt[bt]}`);
        "h3" === ht && (ht = "http");
        let Rt = this.settings.secure ? `${ht}s://` : `${ht}://`;
        tt.publicAddress ? Rt += `${tt.publicAddress}` : Rt += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const At = `${Rt}/${tt.processId}/${tt.roomId}?${Lt}`;
        return this.urlBuilder ? this.urlBuilder(new URL(At)) : At
      }
      getHttpEndpoint() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const pt = tt.startsWith("/") ? tt : `/${tt}`;
        let ht = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${pt}`;
        return this.settings.searchParams && (ht += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(ht)) : ht
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    Tt.VERSION = "0.16.22", pt.Client = Tt, pt.MatchMakeError = kt
  },
  11825: (tt, pt, ht) => {
    var Lt = ht(11829),
      Rt = ht(11835);
    pt.Connection = class {
      constructor(tt) {
        if (this.events = {}, "h3" === tt) this.transport = new Lt.H3TransportTransport(this.events);
        else this.transport = new Rt.WebSocketTransport(this.events)
      }
      connect(tt, pt) {
        this.transport.connect.call(this.transport, tt, pt)
      }
      send(tt) {
        this.transport.send(tt)
      }
      sendUnreliable(tt) {
        this.transport.sendUnreliable(tt)
      }
      close(tt, pt) {
        this.transport.close(tt, pt)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11876: (tt, pt, ht) => {
    var Lt = ht(11818);

    function Rt(tt) {
      var pt = Object.create(null);
      return tt && Object.keys(tt).forEach((function(ht) {
        if ("default" !== ht) {
          var Lt = Object.getOwnPropertyDescriptor(tt, ht);
          Object.defineProperty(pt, ht, Lt.get ? Lt : {
            enumerable: !0,
            get: function() {
              return tt[ht]
            }
          })
        }
      })), pt.default = tt, Object.freeze(pt)
    }
    var At = Rt(ht(11884));
    pt.HTTP = class {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = tt, this.headers = pt
      }
      get(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", tt, pt)
      }
      post(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", tt, pt)
      }
      del(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", tt, pt)
      }
      put(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", tt, pt)
      }
      request(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return At[tt](this.client.getHttpEndpoint(pt), this.getOptions(ht)).catch((tt => {
          var pt;
          if (tt.aborted) throw new Lt.AbortError("Request aborted");
          const ht = tt.statusCode,
            Rt = (null === (pt = tt.data) || void 0 === pt ? void 0 : pt.error) || tt.statusMessage || tt.message;
          if (!ht && !Rt) throw tt;
          throw new Lt.ServerError(ht, Rt)
        }))
      }
      getOptions(tt) {
        return tt.headers = Object.assign({}, this.headers, tt.headers), this.authToken && (tt.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (tt.withCredentials = !0), tt
      }
    }
  },
  11845: (tt, pt) => {
    var ht, Lt;
    pt.Protocol = void 0, (ht = pt.Protocol || (pt.Protocol = {}))[ht.HANDSHAKE = 9] = "HANDSHAKE", ht[ht.JOIN_ROOM = 10] = "JOIN_ROOM", ht[ht.ERROR = 11] = "ERROR", ht[ht.LEAVE_ROOM = 12] = "LEAVE_ROOM", ht[ht.ROOM_DATA = 13] = "ROOM_DATA", ht[ht.ROOM_STATE = 14] = "ROOM_STATE", ht[ht.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", ht[ht.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", ht[ht.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", pt.ErrorCode = void 0, (Lt = pt.ErrorCode || (pt.ErrorCode = {}))[Lt.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", Lt[Lt.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", Lt[Lt.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", Lt[Lt.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", Lt[Lt.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", Lt[Lt.AUTH_FAILED = 4215] = "AUTH_FAILED", Lt[Lt.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11820: (tt, pt, ht) => {
    var Lt = ht(11825),
      Rt = ht(11845),
      At = ht(11848),
      bt = ht(11850),
      Ut = ht(11858),
      Gt = ht(11833),
      et = ht(11862),
      kt = ht(11818),
      mt = ht(11870);
    class Tt {
      constructor(tt, pt) {
        this.onStateChange = Ut.createSignal(), this.onError = Ut.createSignal(), this.pB = Ut.createSignal(), this.onJoin = Ut.createSignal(), this.hasJoined = !1, this.onMessageHandlers = bt.createNanoEvents(), this.roomId = null, this.name = tt, this.packr = new mt.Packr, this.packr.encode(void 0), pt && (this.xI = new(At.getSerializer("schema")), this.rootSchema = pt, this.xI.state = new pt), this.onError(((tt, pt) => {
          var ht;
          return null === (ht = console.warn) || void 0 === ht ? void 0 : ht.call(console, `colyseus.js - onError => (${tt}) ${pt}`)
        })), this.pB((() => this.JK()))
      }
      connect(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Rt = arguments.length > 3 ? arguments[3] : void 0,
          At = arguments.length > 4 ? arguments[4] : void 0;
        const bt = new Lt.Connection(Rt.protocol);
        if (ht.connection = bt, bt.events.onmessage = Tt.prototype.onMessageCallback.bind(ht), bt.events.onclose = function(tt) {
            var Lt;
            if (!ht.hasJoined) return null === (Lt = console.warn) || void 0 === Lt || Lt.call(console, `Room connection was closed unexpectedly (${tt.code}): ${tt.reason}`), void ht.onError.invoke(tt.code, tt.reason);
            tt.code === kt.CloseCode.DEVMODE_RESTART && pt ? pt() : (ht.pB.invoke(tt.code, tt.reason), ht.destroy())
          }, bt.events.onerror = function(tt) {
            var pt;
            null === (pt = console.warn) || void 0 === pt || pt.call(console, `Room, onError (${tt.code}): ${tt.reason}`), ht.onError.invoke(tt.code, tt.reason)
          }, "h3" === Rt.protocol) {
          const pt = new URL(tt);
          bt.connect(pt.origin, Rt)
        } else bt.connect(tt, At)
      }
      leave() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((pt => {
          this.pB((tt => pt(tt))), this.connection ? tt ? (this.packr.buffer[0] = Rt.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.pB.invoke(kt.CloseCode.CONSENTED)
        }))
      }
      SK(tt, pt) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(tt), pt)
      }
      send(tt, pt) {
        const ht = {
          offset: 1
        };
        this.packr.buffer[0] = Rt.Protocol.ROOM_DATA, "string" === typeof tt ? Gt.encode.string(this.packr.buffer, tt, ht) : Gt.encode.number(this.packr.buffer, tt, ht), this.packr.position = 0;
        const Lt = void 0 !== pt ? this.packr.pack(pt, 2048 + ht.offset) : this.packr.buffer.subarray(0, ht.offset);
        this.connection.send(Lt)
      }
      sendUnreliable(tt, pt) {
        const ht = {
          offset: 1
        };
        this.packr.buffer[0] = Rt.Protocol.ROOM_DATA, "string" === typeof tt ? Gt.encode.string(this.packr.buffer, tt, ht) : Gt.encode.number(this.packr.buffer, tt, ht), this.packr.position = 0;
        const Lt = void 0 !== pt ? this.packr.pack(pt, 2048 + ht.offset) : this.packr.buffer.subarray(0, ht.offset);
        this.connection.sendUnreliable(Lt)
      }
      zD(tt, pt) {
        const ht = {
          offset: 1
        };
        if (this.packr.buffer[0] = Rt.Protocol.ROOM_DATA_BYTES, "string" === typeof tt ? Gt.encode.string(this.packr.buffer, tt, ht) : Gt.encode.number(this.packr.buffer, tt, ht), pt.byteLength + ht.offset > this.packr.buffer.byteLength) {
          const tt = new Uint8Array(ht.offset + pt.byteLength);
          tt.set(this.packr.buffer), this.packr.useBuffer(tt)
        }
        this.packr.buffer.set(pt, ht.offset), this.connection.send(this.packr.buffer.subarray(0, ht.offset + pt.byteLength))
      }
      get state() {
        return this.xI.getState()
      }
      JK() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.pB.clear(), this.onMessageHandlers.events = {}, this.xI instanceof et.YV && (this.xI.im.root.callbacks = {})
      }
      onMessageCallback(tt) {
        const pt = new Uint8Array(tt.data),
          ht = {
            offset: 1
          },
          Lt = pt[0];
        if (Lt === Rt.Protocol.JOIN_ROOM) {
          const tt = Gt.decode.utf8Read(pt, ht, pt[ht.offset++]);
          if (this.serializerId = Gt.decode.utf8Read(pt, ht, pt[ht.offset++]), !this.xI) {
            const tt = At.getSerializer(this.serializerId);
            this.xI = new tt
          }
          pt.byteLength > ht.offset && this.xI.handshake && this.xI.handshake(pt, ht), this.reconnectionToken = `${this.roomId}:${tt}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Rt.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (Lt === Rt.Protocol.ERROR) {
          const tt = Gt.decode.number(pt, ht),
            Lt = Gt.decode.string(pt, ht);
          this.onError.invoke(tt, Lt)
        } else if (Lt === Rt.Protocol.LEAVE_ROOM) this.leave();
        else if (Lt === Rt.Protocol.ROOM_STATE) this.xI.setState(pt, ht), this.onStateChange.invoke(this.xI.getState());
        else if (Lt === Rt.Protocol.ROOM_STATE_PATCH) this.xI.patch(pt, ht), this.onStateChange.invoke(this.xI.getState());
        else if (Lt === Rt.Protocol.ROOM_DATA) {
          const tt = Gt.decode.stringCheck(pt, ht) ? Gt.decode.string(pt, ht) : Gt.decode.number(pt, ht),
            Lt = pt.byteLength > ht.offset ? mt.unpack(pt, {
              start: ht.offset
            }) : void 0;
          this.dispatchMessage(tt, Lt)
        } else if (Lt === Rt.Protocol.ROOM_DATA_BYTES) {
          const tt = Gt.decode.stringCheck(pt, ht) ? Gt.decode.string(pt, ht) : Gt.decode.number(pt, ht);
          this.dispatchMessage(tt, pt.subarray(ht.offset))
        }
      }
      dispatchMessage(tt, pt) {
        var ht;
        const Lt = this.getMessageHandlerKey(tt);
        this.onMessageHandlers.events[Lt] ? this.onMessageHandlers.emit(Lt, pt) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", tt, pt) : null === (ht = console.warn) || void 0 === ht || ht.call(console, `colyseus.js: onMessage() not registered for type '${tt}'.`)
      }
      destroy() {
        this.xI && this.xI.teardown()
      }
      getMessageHandlerKey(tt) {
        switch (typeof tt) {
          case "string":
            return tt;
          case "number":
            return `i${tt}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    pt.YT = Tt
  },
  11893: (tt, pt, ht) => {
    var Lt = ht(11809);
    let Rt;

    function At() {
      if (!Rt) try {
        Rt = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (tt) {}
      return Rt || "undefined" === typeof globalThis.indexedDB || (Rt = new bt), Rt || (Rt = {
        cache: {},
        setItem: function(tt, pt) {
          this.cache[tt] = pt
        },
        getItem: function(tt) {
          this.cache[tt]
        },
        removeItem: function(tt) {
          delete this.cache[tt]
        }
      }), Rt
    }
    class bt {
      constructor() {
        this.dbPromise = new Promise((tt => {
          const pt = indexedDB.open("_colyseus_storage", 1);
          pt.onupgradeneeded = () => pt.result.createObjectStore("store"), pt.onsuccess = () => tt(pt.result)
        }))
      }
      tx(tt, pt) {
        return Lt.__awaiter(this, void 0, void 0, (function*() {
          const ht = (yield this.dbPromise).transaction("store", tt).objectStore("store");
          return pt(ht)
        }))
      }
      setItem(tt, pt) {
        return this.tx("readwrite", (ht => ht.put(pt, tt))).then()
      }
      getItem(tt) {
        return Lt.__awaiter(this, void 0, void 0, (function*() {
          const pt = yield this.tx("readonly", (pt => pt.get(tt)));
          return new Promise((tt => {
            pt.onsuccess = () => tt(pt.result)
          }))
        }))
      }
      removeItem(tt) {
        return this.tx("readwrite", (pt => pt.delete(tt))).then()
      }
    }
    pt.getItem = function(tt, pt) {
      const ht = At().getItem(tt);
      "undefined" !== typeof Promise && ht instanceof Promise ? ht.then((tt => pt(tt))) : pt(ht)
    }, pt.removeItem = function(tt) {
      At().removeItem(tt)
    }, pt.setItem = function(tt, pt) {
      At().setItem(tt, pt)
    }
  },
  11850: (tt, pt) => {
    pt.createNanoEvents = () => ({
      emit(tt) {
        let pt = this.events[tt] || [];
        for (var ht = arguments.length, Lt = new Array(ht > 1 ? ht - 1 : 0), Rt = 1; Rt < ht; Rt++) Lt[Rt - 1] = arguments[Rt];
        for (let At = 0, bt = pt.length; At < bt; At++) pt[At](...Lt)
      },
      events: {},
      on(tt, pt) {
        var ht;
        return (null === (ht = this.events[tt]) || void 0 === ht ? void 0 : ht.push(pt)) || (this.events[tt] = [pt]), () => {
          var ht;
          this.events[tt] = null === (ht = this.events[tt]) || void 0 === ht ? void 0 : ht.filter((tt => pt !== tt))
        }
      }
    })
  },
  11858: (tt, pt) => {
    class ht {
      constructor() {
        this.handlers = []
      }
      register(tt) {
        return this.handlers.push(tt), this
      }
      invoke() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        this.handlers.forEach((tt => tt.apply(this, pt)))
      }
      invokeAsync() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        return Promise.all(this.handlers.map((tt => tt.apply(this, pt))))
      }
      remove(tt) {
        const pt = this.handlers.indexOf(tt);
        this.handlers[pt] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    pt.EventEmitter = ht, pt.createSignal = function() {
      const tt = new ht;

      function pt(pt) {
        return tt.register(pt, null === this)
      }
      return pt.once = pt => {
        const ht = function() {
          for (var Lt = arguments.length, Rt = new Array(Lt), At = 0; At < Lt; At++) Rt[At] = arguments[At];
          pt.apply(this, Rt), tt.remove(ht)
        };
        tt.register(ht)
      }, pt.remove = pt => tt.remove(pt), pt.invoke = function() {
        return tt.invoke(...arguments)
      }, pt.invokeAsync = function() {
        return tt.invokeAsync(...arguments)
      }, pt.clear = () => tt.clear(), pt
    }
  },
  11818: (tt, pt) => {
    var ht;
    pt.CloseCode = void 0, (ht = pt.CloseCode || (pt.CloseCode = {}))[ht.CONSENTED = 4e3] = "CONSENTED", ht[ht.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class Lt extends Error {
      constructor(tt, pt) {
        super(pt), this.name = "ServerError", this.code = tt
      }
    }
    class Rt extends Error {
      constructor(tt) {
        super(tt), this.name = "AbortError"
      }
    }
    pt.AbortError = Rt, pt.ServerError = Lt
  },
  11800: (tt, pt, ht) => {
    ht(11803);
    var Lt = ht(11805),
      Rt = ht(11845),
      At = ht(11820),
      bt = ht(11888),
      Ut = ht(11818),
      Gt = ht(11862),
      et = ht(11907),
      kt = ht(11848);
    kt.registerSerializer("schema", Gt.YV), kt.registerSerializer("none", et.NoneSerializer), pt.Client = Lt.Client, pt.MatchMakeError = Lt.MatchMakeError, Object.defineProperty(pt, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Rt.ErrorCode
      }
    }), Object.defineProperty(pt, "Protocol", {
      enumerable: !0,
      get: function() {
        return Rt.Protocol
      }
    }), pt.YT = At.YT, pt.Auth = bt.Auth, pt.ServerError = Ut.ServerError, pt.YV = Gt.YV, pt.getStateCallbacks = Gt.getStateCallbacks, pt.registerSerializer = kt.registerSerializer
  },
  11803: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = tt => null !== tt && "object" === typeof tt && tt.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11907: (tt, pt) => {
    pt.NoneSerializer = class {
      setState(tt) {}
      getState() {
        return null
      }
      patch(tt) {}
      teardown() {}
      handshake(tt) {}
    }
  },
  11862: (tt, pt, ht) => {
    var Lt = ht(11833);
    pt.YV = class {
      setState(tt, pt) {
        this.im.decode(tt, pt)
      }
      getState() {
        return this.state
      }
      patch(tt, pt) {
        return this.im.decode(tt, pt)
      }
      teardown() {
        this.im.root.clearRefs()
      }
      handshake(tt, pt) {
        this.state ? (Lt.Reflection.decode(tt, pt), this.im = new Lt.Decoder(this.state)) : (this.im = Lt.Reflection.decode(tt, pt), this.state = this.im.state)
      }
    }, pt.getStateCallbacks = function(tt) {
      try {
        return Lt.getDecoderStateCallbacks(tt.xI.im)
      } catch (pt) {
        return
      }
    }
  },
  11848: (tt, pt) => {
    const ht = {};
    pt.getSerializer = function(tt) {
      const pt = ht[tt];
      if (!pt) throw new Error("missing serializer: " + tt);
      return pt
    }, pt.registerSerializer = function(tt, pt) {
      ht[tt] = pt
    }
  },
  11829: (tt, pt, ht) => {
    var Lt = ht(11809),
      Rt = ht(11833);
    pt.H3TransportTransport = class {
      constructor(tt) {
        this.events = tt, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ht = pt.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(pt.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(tt, ht), this.wt.ready.then((tt => {
          console.log("WebTransport ready!", tt), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((tt => {
            this.reader = tt.value.readable.getReader(), this.writer = tt.value.writable.getWriter(), this.sendSeatReservation(pt.room.roomId, pt.sessionId, pt.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((tt => {
            console.error("failed to read incoming stream", tt), console.error("TODO: close the connection")
          }))
        })).catch((tt => {
          console.log("WebTransport not ready!", tt), this._close()
        })), this.wt.closed.then((tt => {
          console.log("WebTransport closed w/ success", tt), this.events.onclose({
            code: tt.closeCode,
            reason: tt.reason
          })
        })).catch((tt => {
          console.log("WebTransport closed w/ error", tt), this.events.onerror(tt), this.events.onclose({
            code: tt.closeCode,
            reason: tt.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(tt) {
        const pt = Rt.encode.number(this.lengthPrefixBuffer, tt.length, {
            offset: 0
          }),
          ht = new Uint8Array(pt + tt.length);
        ht.set(this.lengthPrefixBuffer.subarray(0, pt), 0), ht.set(tt, pt), this.writer.write(ht)
      }
      sendUnreliable(tt) {
        const pt = Rt.encode.number(this.lengthPrefixBuffer, tt.length, {
            offset: 0
          }),
          ht = new Uint8Array(pt + tt.length);
        ht.set(this.lengthPrefixBuffer.subarray(0, pt), 0), ht.set(tt, pt), this.unreliableWriter.write(ht)
      }
      close(tt, pt) {
        try {
          this.wt.close({
            closeCode: tt,
            reason: pt
          })
        } catch (ht) {
          console.error(ht)
        }
      }
      readIncomingData() {
        return Lt.__awaiter(this, void 0, void 0, (function*() {
          let tt;
          for (; this.isOpen;) {
            try {
              tt = yield this.reader.read();
              const pt = tt.value,
                ht = {
                  offset: 0
                };
              do {
                const tt = Rt.decode.number(pt, ht);
                this.events.onmessage({
                  data: pt.subarray(ht.offset, ht.offset + tt)
                }), ht.offset += tt
              } while (ht.offset < pt.length)
            } catch (pt) {
              -1 === pt.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", pt);
              break
            }
            if (tt.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return Lt.__awaiter(this, void 0, void 0, (function*() {
          let tt;
          for (; this.isOpen;) {
            try {
              tt = yield this.unreliableReader.read();
              const pt = tt.value,
                ht = {
                  offset: 0
                };
              do {
                const tt = Rt.decode.number(pt, ht);
                this.events.onmessage({
                  data: pt.subarray(ht.offset, ht.offset + tt)
                }), ht.offset += tt
              } while (ht.offset < pt.length)
            } catch (pt) {
              -1 === pt.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", pt);
              break
            }
            if (tt.done) break
          }
        }))
      }
      sendSeatReservation(tt, pt, ht) {
        const Lt = {
            offset: 0
          },
          At = [];
        Rt.encode.string(At, tt, Lt), Rt.encode.string(At, pt, Lt), ht && Rt.encode.string(At, ht, Lt), this.writer.write(new Uint8Array(At).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11835: (tt, pt, ht) => {
    var Lt = ht(11839);
    const Rt = globalThis.WebSocket || Lt;
    pt.WebSocketTransport = class {
      constructor(tt) {
        this.events = tt
      }
      send(tt) {
        this.ws.send(tt)
      }
      sendUnreliable(tt) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(tt, pt) {
        try {
          this.ws = new Rt(tt, {
            headers: pt,
            protocols: this.protocols
          })
        } catch (ht) {
          this.ws = new Rt(tt, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(tt, pt) {
        this.ws.close(tt, pt)
      }
      get isOpen() {
        return this.ws.readyState === Rt.OPEN
      }
    }
  },
  11839: tt => {
    tt.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11884: (tt, pt, ht) => {
    function Lt(tt, pt) {
      pt.headers = tt.headers || {}, pt.statusMessage = tt.statusText, pt.statusCode = tt.status, pt.data = tt.response
    }

    function Rt(tt, pt, ht) {
      return new Promise((function(Rt, At) {
        ht = ht || {};
        var bt, Ut, Gt, et = new XMLHttpRequest,
          kt = ht.body,
          mt = ht.headers || {};
        for (bt in ht.timeout && (et.timeout = ht.timeout), et.ontimeout = et.onerror = function(tt) {
            tt.timeout = "timeout" == tt.type, At(tt)
          }, et.onabort = function(tt) {
            tt.aborted = !0, At(tt)
          }, et.open(tt, pt.href || pt), et.onload = function() {
            for (Gt = et.getAllResponseHeaders().trim().split(/[\r\n]+/), Lt(et, et); Ut = Gt.shift();) Ut = Ut.split(": "), et.headers[Ut.shift().toLowerCase()] = Ut.join(": ");
            if ((Ut = et.headers["content-type"]) && ~Ut.indexOf("application/json")) try {
              et.data = JSON.parse(et.data, ht.reviver)
            } catch (tt) {
              return Lt(et, tt), At(tt)
            }(et.status >= 400 ? At : Rt)(et)
          }, typeof FormData < "u" && kt instanceof FormData || kt && "object" == typeof kt && (mt["content-type"] = "application/json", kt = JSON.stringify(kt)), et.withCredentials = !!ht.withCredentials, mt) et.setRequestHeader(bt, mt[bt]);
        et.send(kt), ht.signal && ht.signal.addEventListener("abort", (function() {
          et.abort()
        }))
      }))
    }
    ht.r(pt), ht.d(pt, {
      del: () => Gt,
      get: () => At,
      patch: () => Ut,
      post: () => bt,
      put: () => et,
      send: () => Rt
    });
    var At = Rt.bind(Rt, "GET"),
      bt = Rt.bind(Rt, "POST"),
      Ut = Rt.bind(Rt, "PATCH"),
      Gt = Rt.bind(Rt, "DELETE"),
      et = Rt.bind(Rt, "PUT")
  },
  11870: (tt, pt, ht) => {
    var Lt, Rt, At;
    ht.r(pt), ht.d(pt, {
      ALWAYS: () => zp,
      C1: () => Qt,
      DECIMAL_FIT: () => Ep,
      DECIMAL_ROUND: () => ap,
      Decoder: () => ep,
      Encoder: () => Vp,
      FLOAT32_OPTIONS: () => rp,
      NEVER: () => cp,
      Packr: () => gp,
      RESERVE_START_SPACE: () => th,
      RESET_BUFFER_MODE: () => Jp,
      REUSE_BUFFER_MODE: () => Sp,
      Unpackr: () => jt,
      addExtension: () => yp,
      clearSource: () => Up,
      decode: () => Op,
      decodeIter: () => ph,
      encode: () => Hp,
      encodeIter: () => hh,
      isNativeAccelerationEnabled: () => Zt,
      mapsAsObjects: () => Rh,
      pack: () => xp,
      roundFloat32: () => Ip,
      unpack: () => mp,
      unpackMultiple: () => Tp,
      useRecords: () => Lh
    });
    try {
      Lt = new TextDecoder
    } catch (Ah) {}
    var bt = 0;
    const Ut = [];
    var Gt, et, kt, mt, Tt, Ot = Ut,
      rt = 0,
      ft = {},
      Kt = 0,
      it = 0,
      qt = [],
      ot = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class It {}
    const Qt = new It;
    Qt.name = "MessagePack 0xC1";
    var Yt, Bt, Dt, Mt = !1,
      Ct = 2;
    try {
      new Function("")
    } catch (Ah) {
      Ct = 1 / 0
    }
    class jt {
      constructor(tt) {
        tt && (!1 === tt.useRecords && void 0 === tt.mapsAsObjects && (tt.mapsAsObjects = !0), tt.sequential && !1 !== tt.trusted && (tt.trusted = !0, tt.structures || 0 == tt.useRecords || (tt.structures = [], tt.maxSharedStructures || (tt.maxSharedStructures = 0))), tt.structures ? tt.structures.sharedLength = tt.structures.length : tt.getStructures && ((tt.structures = []).uninitialized = !0, tt.structures.sharedLength = 0), tt.int64AsNumber && (tt.int64AsType = "number")), Object.assign(this, tt)
      }
      unpack(tt, pt) {
        if (Rt) return bp((() => (Up(), this ? this.unpack(tt, pt) : jt.prototype.unpack.call(ot, tt, pt))));
        tt.buffer || tt.constructor !== ArrayBuffer || (tt = "undefined" !== typeof Buffer ? Buffer.from(tt) : new Uint8Array(tt)), "object" === typeof pt ? (At = pt.end || tt.length, bt = pt.start || 0) : (bt = 0, At = pt > -1 ? pt : tt.length), rt = 0, it = 0, et = null, Ot = Ut, kt = null, Rt = tt;
        try {
          Tt = tt.dataView || (tt.dataView = new DataView(tt.buffer, tt.byteOffset, tt.byteLength))
        } catch (Ah) {
          if (Rt = null, tt instanceof Uint8Array) throw Ah;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (tt && "object" == typeof tt ? tt.constructor.name : typeof tt))
        }
        if (this instanceof jt) {
          if (ft = this, this.structures) return Gt = this.structures, lt(pt);
          (!Gt || Gt.length > 0) && (Gt = [])
        } else ft = ot, (!Gt || Gt.length > 0) && (Gt = []);
        return lt(pt)
      }
      unpackMultiple(tt, pt) {
        let ht, Lt = 0;
        try {
          Mt = !0;
          let Rt = tt.length,
            At = this ? this.unpack(tt, Rt) : kp.unpack(tt, Rt);
          if (!pt) {
            for (ht = [At]; bt < Rt;) Lt = bt, ht.push(lt());
            return ht
          }
          if (!1 === pt(At, Lt, bt)) return;
          for (; bt < Rt;)
            if (Lt = bt, !1 === pt(lt(), Lt, bt)) return
        } catch (Ah) {
          throw Ah.lastPosition = Lt, Ah.values = ht, Ah
        } finally {
          Mt = !1, Up()
        }
      }
      _mergeStructures(tt, pt) {
        Bt && (tt = Bt.call(this, tt)), tt = tt || [], Object.isFrozen(tt) && (tt = tt.map((tt => tt.slice(0))));
        for (let ht = 0, Lt = tt.length; ht < Lt; ht++) {
          let pt = tt[ht];
          pt && (pt.isShared = !0, ht >= 32 && (pt.highByte = ht - 32 >> 5))
        }
        tt.sharedLength = tt.length;
        for (let ht in pt || [])
          if (ht >= 0) {
            let Lt = tt[ht],
              Rt = pt[ht];
            Rt && (Lt && ((tt.restoreStructures || (tt.restoreStructures = []))[ht] = Lt), tt[ht] = Rt)
          } return this.structures = tt
      }
      decode(tt, pt) {
        return this.unpack(tt, pt)
      }
    }

    function lt(tt) {
      try {
        if (!ft.trusted && !Mt) {
          let tt = Gt.sharedLength || 0;
          tt < Gt.length && (Gt.length = tt)
        }
        let pt;
        if (ft.randomAccessStructure && Rt[bt] < 64 && Rt[bt] >= 32 && Yt ? (pt = Yt(Rt, bt, At, ft), Rt = null, tt && tt.lazy || !pt || (pt = pt.toJSON()), bt = At) : pt = st(), kt && (bt = kt.postBundlePosition, kt = null), Mt && (Gt.restoreStructures = null), bt == At) Gt && Gt.restoreStructures && Xt(), Gt = null, Rt = null, mt && (mt = null);
        else {
          if (bt > At) throw new Error("Unexpected end of MessagePack data");
          if (!Mt) {
            let tt;
            try {
              tt = JSON.stringify(pt, ((tt, pt) => "bigint" === typeof pt ? `${pt}n` : pt)).slice(0, 100)
            } catch (Ah) {
              tt = "(JSON view not available " + Ah + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + tt)
          }
        }
        return pt
      } catch (Ah) {
        throw Gt && Gt.restoreStructures && Xt(), Up(), (Ah instanceof RangeError || Ah.message.startsWith("Unexpected end of buffer") || bt > At) && (Ah.incomplete = !0), Ah
      }
    }

    function Xt() {
      for (let tt in Gt.restoreStructures) Gt[tt] = Gt.restoreStructures[tt];
      Gt.restoreStructures = null
    }

    function st() {
      let tt = Rt[bt++];
      if (tt < 160) {
        if (tt < 128) {
          if (tt < 64) return tt;
          {
            let pt = Gt[63 & tt] || ft.getStructures && Pt()[63 & tt];
            return pt ? (pt.read || (pt.read = Wt(pt, 63 & tt)), pt.read()) : tt
          }
        }
        if (tt < 144) {
          if (tt -= 128, ft.mapsAsObjects) {
            let pt = {};
            for (let ht = 0; ht < tt; ht++) {
              let tt = Jt();
              "__proto__" === tt && (tt = "__proto_"), pt[tt] = st()
            }
            return pt
          } {
            let pt = new Map;
            for (let ht = 0; ht < tt; ht++) pt.set(st(), st());
            return pt
          }
        } {
          tt -= 144;
          let pt = new Array(tt);
          for (let ht = 0; ht < tt; ht++) pt[ht] = st();
          return ft.freezeData ? Object.freeze(pt) : pt
        }
      }
      if (tt < 192) {
        let pt = tt - 160;
        if (it >= bt) return et.slice(bt - Kt, (bt += pt) - Kt);
        if (0 == it && At < 140) {
          let tt = pt < 16 ? Vt(pt) : Ht(pt);
          if (null != tt) return tt
        }
        return gt(pt)
      } {
        let pt;
        switch (tt) {
          case 192:
            return null;
          case 193:
            return kt ? (pt = st(), pt > 0 ? kt[1].slice(kt.position1, kt.position1 += pt) : kt[0].slice(kt.position0, kt.position0 -= pt)) : Qt;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (pt = Rt[bt++], void 0 === pt) throw new Error("Unexpected end of buffer");
            return zt(pt);
          case 197:
            return pt = Tt.getUint16(bt), bt += 2, zt(pt);
          case 198:
            return pt = Tt.getUint32(bt), bt += 4, zt(pt);
          case 199:
            return Et(Rt[bt++]);
          case 200:
            return pt = Tt.getUint16(bt), bt += 2, Et(pt);
          case 201:
            return pt = Tt.getUint32(bt), bt += 4, Et(pt);
          case 202:
            if (pt = Tt.getFloat32(bt), ft.useFloat32 > 2) {
              let tt = Gp[(127 & Rt[bt]) << 1 | Rt[bt + 1] >> 7];
              return bt += 4, (tt * pt + (pt > 0 ? .5 : -.5) | 0) / tt
            }
            return bt += 4, pt;
          case 203:
            return pt = Tt.getFloat64(bt), bt += 8, pt;
          case 204:
            return Rt[bt++];
          case 205:
            return pt = Tt.getUint16(bt), bt += 2, pt;
          case 206:
            return pt = Tt.getUint32(bt), bt += 4, pt;
          case 207:
            return "number" === ft.int64AsType ? (pt = 4294967296 * Tt.getUint32(bt), pt += Tt.getUint32(bt + 4)) : "string" === ft.int64AsType ? pt = Tt.getBigUint64(bt).toString() : "auto" === ft.int64AsType ? (pt = Tt.getBigUint64(bt), pt <= BigInt(2) << BigInt(52) && (pt = Number(pt))) : pt = Tt.getBigUint64(bt), bt += 8, pt;
          case 208:
            return Tt.getInt8(bt++);
          case 209:
            return pt = Tt.getInt16(bt), bt += 2, pt;
          case 210:
            return pt = Tt.getInt32(bt), bt += 4, pt;
          case 211:
            return "number" === ft.int64AsType ? (pt = 4294967296 * Tt.getInt32(bt), pt += Tt.getUint32(bt + 4)) : "string" === ft.int64AsType ? pt = Tt.getBigInt64(bt).toString() : "auto" === ft.int64AsType ? (pt = Tt.getBigInt64(bt), pt >= BigInt(-2) << BigInt(52) && pt <= BigInt(2) << BigInt(52) && (pt = Number(pt))) : pt = Tt.getBigInt64(bt), bt += 8, pt;
          case 212:
            if (pt = Rt[bt++], 114 == pt) return pp(63 & Rt[bt++]);
            {
              let tt = qt[pt];
              if (tt) return tt.read ? (bt++, tt.read(st())) : tt.noBuffer ? (bt++, tt()) : tt(Rt.subarray(bt, ++bt));
              throw new Error("Unknown extension " + pt)
            }
          case 213:
            return pt = Rt[bt], 114 == pt ? (bt++, pp(63 & Rt[bt++], Rt[bt++])) : Et(2);
          case 214:
            return Et(4);
          case 215:
            return Et(8);
          case 216:
            return Et(16);
          case 217:
            return pt = Rt[bt++], it >= bt ? et.slice(bt - Kt, (bt += pt) - Kt) : Ft(pt);
          case 218:
            return pt = Tt.getUint16(bt), it >= (bt += 2) ? et.slice(bt - Kt, (bt += pt) - Kt) : nt(pt);
          case 219:
            return pt = Tt.getUint32(bt), it >= (bt += 4) ? et.slice(bt - Kt, (bt += pt) - Kt) : vt(pt);
          case 220:
            return pt = Tt.getUint16(bt), bt += 2, Nt(pt);
          case 221:
            return pt = Tt.getUint32(bt), bt += 4, Nt(pt);
          case 222:
            return pt = Tt.getUint16(bt), bt += 2, wt(pt);
          case 223:
            return pt = Tt.getUint32(bt), bt += 4, wt(pt);
          default:
            if (tt >= 224) return tt - 256;
            if (void 0 === tt) {
              let tt = new Error("Unexpected end of MessagePack data");
              throw tt.incomplete = !0, tt
            }
            throw new Error("Unknown MessagePack token " + tt)
        }
      }
    }
    const dt = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function Wt(tt, pt) {
      function ht() {
        if (ht.count++ > Ct) {
          let ht = tt.read = new Function("r", "return function(){return " + (ft.freezeData ? "Object.freeze" : "") + "({" + tt.map((tt => "__proto__" === tt ? "__proto_:r()" : dt.test(tt) ? tt + ":r()" : "[" + JSON.stringify(tt) + "]:r()")).join(",") + "})}")(st);
          return 0 === tt.highByte && (tt.read = ut(pt, tt.read)), ht()
        }
        let Lt = {};
        for (let pt = 0, ht = tt.length; pt < ht; pt++) {
          let ht = tt[pt];
          "__proto__" === ht && (ht = "__proto_"), Lt[ht] = st()
        }
        return ft.freezeData ? Object.freeze(Lt) : Lt
      }
      return ht.count = 0, 0 === tt.highByte ? ut(pt, ht) : ht
    }
    const ut = (tt, pt) => function() {
      let ht = Rt[bt++];
      if (0 === ht) return pt();
      let Lt = tt < 32 ? -(tt + (ht << 5)) : tt + (ht << 5),
        At = Gt[Lt] || Pt()[Lt];
      if (!At) throw new Error("Record id is not defined for " + Lt);
      return At.read || (At.read = Wt(At, tt)), At.read()
    };

    function Pt() {
      let tt = bp((() => (Rt = null, ft.getStructures())));
      return Gt = ft._mergeStructures(tt, Gt)
    }
    var gt = yt,
      Ft = yt,
      nt = yt,
      vt = yt;
    let Zt = !1;

    function yt(tt) {
      let pt;
      if (tt < 16 && (pt = Vt(tt))) return pt;
      if (tt > 64 && Lt) return Lt.decode(Rt.subarray(bt, bt += tt));
      const ht = bt + tt,
        At = [];
      for (pt = ""; bt < ht;) {
        const tt = Rt[bt++];
        if (0 === (128 & tt)) At.push(tt);
        else if (192 === (224 & tt)) {
          const pt = 63 & Rt[bt++];
          At.push((31 & tt) << 6 | pt)
        } else if (224 === (240 & tt)) {
          const pt = 63 & Rt[bt++],
            ht = 63 & Rt[bt++];
          At.push((31 & tt) << 12 | pt << 6 | ht)
        } else if (240 === (248 & tt)) {
          let pt = (7 & tt) << 18 | (63 & Rt[bt++]) << 12 | (63 & Rt[bt++]) << 6 | 63 & Rt[bt++];
          pt > 65535 && (pt -= 65536, At.push(pt >>> 10 & 1023 | 55296), pt = 56320 | 1023 & pt), At.push(pt)
        } else At.push(tt);
        At.length >= 4096 && (pt += xt.apply(String, At), At.length = 0)
      }
      return At.length > 0 && (pt += xt.apply(String, At)), pt
    }

    function Nt(tt) {
      let pt = new Array(tt);
      for (let ht = 0; ht < tt; ht++) pt[ht] = st();
      return ft.freezeData ? Object.freeze(pt) : pt
    }

    function wt(tt) {
      if (ft.mapsAsObjects) {
        let pt = {};
        for (let ht = 0; ht < tt; ht++) {
          let tt = Jt();
          "__proto__" === tt && (tt = "__proto_"), pt[tt] = st()
        }
        return pt
      } {
        let pt = new Map;
        for (let ht = 0; ht < tt; ht++) pt.set(st(), st());
        return pt
      }
    }
    var xt = String.fromCharCode;

    function Ht(tt) {
      let pt = bt,
        ht = new Array(tt);
      for (let Lt = 0; Lt < tt; Lt++) {
        const tt = Rt[bt++];
        if ((128 & tt) > 0) return void(bt = pt);
        ht[Lt] = tt
      }
      return xt.apply(String, ht)
    }

    function Vt(tt) {
      if (tt < 4) {
        if (tt < 2) {
          if (0 === tt) return "";
          {
            let tt = Rt[bt++];
            return (128 & tt) > 1 ? void(bt -= 1) : xt(tt)
          }
        } {
          let pt = Rt[bt++],
            ht = Rt[bt++];
          if ((128 & pt) > 0 || (128 & ht) > 0) return void(bt -= 2);
          if (tt < 3) return xt(pt, ht);
          let Lt = Rt[bt++];
          return (128 & Lt) > 0 ? void(bt -= 3) : xt(pt, ht, Lt)
        }
      } {
        let pt = Rt[bt++],
          ht = Rt[bt++],
          Lt = Rt[bt++],
          At = Rt[bt++];
        if ((128 & pt) > 0 || (128 & ht) > 0 || (128 & Lt) > 0 || (128 & At) > 0) return void(bt -= 4);
        if (tt < 6) {
          if (4 === tt) return xt(pt, ht, Lt, At);
          {
            let tt = Rt[bt++];
            return (128 & tt) > 0 ? void(bt -= 5) : xt(pt, ht, Lt, At, tt)
          }
        }
        if (tt < 8) {
          let Ut = Rt[bt++],
            Gt = Rt[bt++];
          if ((128 & Ut) > 0 || (128 & Gt) > 0) return void(bt -= 6);
          if (tt < 7) return xt(pt, ht, Lt, At, Ut, Gt);
          let et = Rt[bt++];
          return (128 & et) > 0 ? void(bt -= 7) : xt(pt, ht, Lt, At, Ut, Gt, et)
        } {
          let Ut = Rt[bt++],
            Gt = Rt[bt++],
            et = Rt[bt++],
            kt = Rt[bt++];
          if ((128 & Ut) > 0 || (128 & Gt) > 0 || (128 & et) > 0 || (128 & kt) > 0) return void(bt -= 8);
          if (tt < 10) {
            if (8 === tt) return xt(pt, ht, Lt, At, Ut, Gt, et, kt);
            {
              let tt = Rt[bt++];
              return (128 & tt) > 0 ? void(bt -= 9) : xt(pt, ht, Lt, At, Ut, Gt, et, kt, tt)
            }
          }
          if (tt < 12) {
            let mt = Rt[bt++],
              Tt = Rt[bt++];
            if ((128 & mt) > 0 || (128 & Tt) > 0) return void(bt -= 10);
            if (tt < 11) return xt(pt, ht, Lt, At, Ut, Gt, et, kt, mt, Tt);
            let Ot = Rt[bt++];
            return (128 & Ot) > 0 ? void(bt -= 11) : xt(pt, ht, Lt, At, Ut, Gt, et, kt, mt, Tt, Ot)
          } {
            let mt = Rt[bt++],
              Tt = Rt[bt++],
              Ot = Rt[bt++],
              rt = Rt[bt++];
            if ((128 & mt) > 0 || (128 & Tt) > 0 || (128 & Ot) > 0 || (128 & rt) > 0) return void(bt -= 12);
            if (tt < 14) {
              if (12 === tt) return xt(pt, ht, Lt, At, Ut, Gt, et, kt, mt, Tt, Ot, rt);
              {
                let tt = Rt[bt++];
                return (128 & tt) > 0 ? void(bt -= 13) : xt(pt, ht, Lt, At, Ut, Gt, et, kt, mt, Tt, Ot, rt, tt)
              }
            } {
              let ft = Rt[bt++],
                Kt = Rt[bt++];
              if ((128 & ft) > 0 || (128 & Kt) > 0) return void(bt -= 14);
              if (tt < 15) return xt(pt, ht, Lt, At, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt);
              let it = Rt[bt++];
              return (128 & it) > 0 ? void(bt -= 15) : xt(pt, ht, Lt, At, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it)
            }
          }
        }
      }
    }

    function ct() {
      let tt, pt = Rt[bt++];
      if (pt < 192) tt = pt - 160;
      else switch (pt) {
        case 217:
          tt = Rt[bt++];
          break;
        case 218:
          tt = Tt.getUint16(bt), bt += 2;
          break;
        case 219:
          tt = Tt.getUint32(bt), bt += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return yt(tt)
    }

    function zt(tt) {
      return ft.copyBuffers ? Uint8Array.prototype.slice.call(Rt, bt, bt += tt) : Rt.subarray(bt, bt += tt)
    }

    function Et(tt) {
      let pt = Rt[bt++];
      if (qt[pt]) {
        let ht;
        return qt[pt](Rt.subarray(bt, ht = bt += tt), (tt => {
          bt = tt;
          try {
            return st()
          } finally {
            bt = ht
          }
        }))
      }
      throw new Error("Unknown extension type " + pt)
    }
    var St = new Array(4096);

    function Jt() {
      let tt = Rt[bt++];
      if (!(tt >= 160 && tt < 192)) return bt--, tp(st());
      if (tt -= 160, it >= bt) return et.slice(bt - Kt, (bt += tt) - Kt);
      if (!(0 == it && At < 180)) return gt(tt);
      let pt, ht = 4095 & (tt << 5 ^ (tt > 1 ? Tt.getUint16(bt) : tt > 0 ? Rt[bt] : 0)),
        Lt = St[ht],
        Ut = bt,
        Gt = bt + tt - 3,
        kt = 0;
      if (Lt && Lt.bytes == tt) {
        for (; Ut < Gt;) {
          if (pt = Tt.getUint32(Ut), pt != Lt[kt++]) {
            Ut = 1879048192;
            break
          }
          Ut += 4
        }
        for (Gt += 3; Ut < Gt;)
          if (pt = Rt[Ut++], pt != Lt[kt++]) {
            Ut = 1879048192;
            break
          } if (Ut === Gt) return bt = Ut, Lt.string;
        Gt -= 3, Ut = bt
      }
      for (Lt = [], St[ht] = Lt, Lt.bytes = tt; Ut < Gt;) pt = Tt.getUint32(Ut), Lt.push(pt), Ut += 4;
      for (Gt += 3; Ut < Gt;) pt = Rt[Ut++], Lt.push(pt);
      let mt = tt < 16 ? Vt(tt) : Ht(tt);
      return Lt.string = null != mt ? mt : gt(tt)
    }

    function tp(tt) {
      if ("string" === typeof tt) return tt;
      if ("number" === typeof tt || "boolean" === typeof tt || "bigint" === typeof tt) return tt.toString();
      if (null == tt) return tt + "";
      if (ft.allowArraysInMapKeys && Array.isArray(tt) && tt.flat().every((tt => ["string", "number", "boolean", "bigint"].includes(typeof tt)))) return tt.flat().toString();
      throw new Error("Invalid property type for record: " + typeof tt)
    }
    const pp = (tt, pt) => {
      let ht = st().map(tp),
        Lt = tt;
      void 0 !== pt && (tt = tt < 32 ? -((pt << 5) + tt) : (pt << 5) + tt, ht.highByte = pt);
      let Rt = Gt[tt];
      return Rt && (Rt.isShared || Mt) && ((Gt.restoreStructures || (Gt.restoreStructures = []))[tt] = Rt), Gt[tt] = ht, ht.read = Wt(ht, Lt), ht.read()
    };
    qt[0] = () => {}, qt[0].noBuffer = !0, qt[66] = tt => {
      let pt = tt.length,
        ht = BigInt(128 & tt[0] ? tt[0] - 256 : tt[0]);
      for (let Lt = 1; Lt < pt; Lt++) ht <<= BigInt(8), ht += BigInt(tt[Lt]);
      return ht
    };
    let hp = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    qt[101] = () => {
      let tt = st();
      return (hp[tt[0]] || Error)(tt[1], {
        cause: tt[2]
      })
    }, qt[105] = tt => {
      if (!1 === ft.structuredClone) throw new Error("Structured clone extension is disabled");
      let pt = Tt.getUint32(bt - 4);
      mt || (mt = new Map);
      let ht, Lt = Rt[bt];
      ht = Lt >= 144 && Lt < 160 || 220 == Lt || 221 == Lt ? [] : {};
      let At = {
        target: ht
      };
      mt.set(pt, At);
      let Ut = st();
      return At.used ? Object.assign(ht, Ut) : (At.target = Ut, Ut)
    }, qt[112] = tt => {
      if (!1 === ft.structuredClone) throw new Error("Structured clone extension is disabled");
      let pt = Tt.getUint32(bt - 4),
        ht = mt.get(pt);
      return ht.used = !0, ht.target
    }, qt[115] = () => new Set(st());
    const Lp = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((tt => tt + "Array"));
    let Rp = "object" === typeof globalThis ? globalThis : window;
    qt[116] = tt => {
      let pt = tt[0],
        ht = Lp[pt];
      if (!ht) {
        if (16 === pt) {
          let pt = new ArrayBuffer(tt.length - 1);
          return new Uint8Array(pt).set(tt.subarray(1)), pt
        }
        throw new Error("Could not find typed array for code " + pt)
      }
      return new Rp[ht](Uint8Array.prototype.slice.call(tt, 1).buffer)
    }, qt[120] = () => {
      let tt = st();
      return new RegExp(tt[0], tt[1])
    };
    const Ap = [];

    function bp(tt) {
      Dt && Dt();
      let pt = At,
        ht = bt,
        Lt = rt,
        Ut = Kt,
        qt = it,
        ot = et,
        It = Ot,
        Qt = mt,
        Yt = kt,
        Bt = new Uint8Array(Rt.slice(0, At)),
        Ct = Gt,
        jt = Gt.slice(0, Gt.length),
        lt = ft,
        Xt = Mt,
        st = tt();
      return At = pt, bt = ht, rt = Lt, Kt = Ut, it = qt, et = ot, Ot = It, mt = Qt, kt = Yt, Rt = Bt, Mt = Xt, (Gt = Ct).splice(0, Gt.length, ...jt), ft = lt, Tt = new DataView(Rt.buffer, Rt.byteOffset, Rt.byteLength), st
    }

    function Up() {
      Rt = null, mt = null, Gt = null
    }
    qt[98] = tt => {
      let pt = (tt[0] << 24) + (tt[1] << 16) + (tt[2] << 8) + tt[3],
        ht = bt;
      return bt += pt - tt.length, kt = Ap, (kt = [ct(), ct()]).position0 = 0, kt.position1 = 0, kt.postBundlePosition = bt, bt = ht, st()
    }, qt[255] = tt => 4 == tt.length ? new Date(1e3 * (16777216 * tt[0] + (tt[1] << 16) + (tt[2] << 8) + tt[3])) : 8 == tt.length ? new Date(((tt[0] << 22) + (tt[1] << 14) + (tt[2] << 6) + (tt[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & tt[3]) + 16777216 * tt[4] + (tt[5] << 16) + (tt[6] << 8) + tt[7])) : 12 == tt.length ? new Date(((tt[0] << 24) + (tt[1] << 16) + (tt[2] << 8) + tt[3]) / 1e6 + 1e3 * ((128 & tt[4] ? -281474976710656 : 0) + 1099511627776 * tt[6] + 4294967296 * tt[7] + 16777216 * tt[8] + (tt[9] << 16) + (tt[10] << 8) + tt[11])) : new Date("invalid");
    const Gp = new Array(147);
    for (let bh = 0; bh < 256; bh++) Gp[bh] = +("1e" + Math.floor(45.15 - .30103 * bh));
    const ep = jt;
    var kp = new jt({
      useRecords: !1
    });
    const mp = kp.unpack,
      Tp = kp.unpackMultiple,
      Op = kp.unpack,
      rp = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let fp, Kp, ip, qp = new Float32Array(1),
      op = new Uint8Array(qp.buffer, 0, 4);

    function Ip(tt) {
      qp[0] = tt;
      let pt = Gp[(127 & op[3]) << 1 | op[2] >> 7];
      return (pt * tt + (tt > 0 ? .5 : -.5) | 0) / pt
    }
    try {
      fp = new TextEncoder
    } catch (Ah) {}
    const Qp = "undefined" !== typeof Buffer,
      Yp = Qp ? function(tt) {
        return Buffer.allocUnsafeSlow(tt)
      } : Uint8Array,
      Bp = Qp ? Buffer : Uint8Array,
      Dp = Qp ? 4294967296 : 2144337920;
    let Mp, Cp, jp, lp, Xp, sp = 0,
      dp = null;
    const Wp = /[\u0080-\uFFFF]/,
      Pp = Symbol("record-id");
    class gp extends jt {
      constructor(tt) {
        let pt, ht, Lt, Rt;
        super(tt), this.offset = 0;
        let At = Bp.prototype.utf8Write ? function(tt, pt) {
            return Mp.utf8Write(tt, pt, Mp.byteLength - pt)
          } : !(!fp || !fp.encodeInto) && function(tt, pt) {
            return fp.encodeInto(tt, Mp.subarray(pt)).written
          },
          bt = this;
        tt || (tt = {});
        let Ut = tt && tt.sequential,
          Gt = tt.structures || tt.saveStructures,
          et = tt.maxSharedStructures;
        if (null == et && (et = Gt ? 32 : 0), et > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        tt.structuredClone && void 0 == tt.moreTypes && (this.moreTypes = !0);
        let kt = tt.maxOwnStructures;
        null == kt && (kt = Gt ? 32 : 64), this.structures || 0 == tt.useRecords || (this.structures = []);
        let mt = et > 32 || kt + et > 64,
          Tt = et + 64,
          Ot = et + kt + 64;
        if (Ot > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let rt = [],
          ft = 0,
          Kt = 0;
        this.pack = this.encode = function(tt, At) {
          if (Mp || (Mp = new Yp(8192), jp = Mp.dataView || (Mp.dataView = new DataView(Mp.buffer, 0, 8192)), sp = 0), lp = Mp.length - 10, lp - sp < 2048 ? (Mp = new Yp(Mp.length), jp = Mp.dataView || (Mp.dataView = new DataView(Mp.buffer, 0, Mp.length)), lp = Mp.length - 10, sp = 0) : sp = sp + 7 & 2147483640, pt = sp, At & th && (sp += 255 & At), Rt = bt.structuredClone ? new Map : null, bt.bundleStrings && "string" !== typeof tt ? (dp = [], dp.size = 1 / 0) : dp = null, Lt = bt.structures, Lt) {
            Lt.uninitialized && (Lt = bt._mergeStructures(bt.getStructures()));
            let tt = Lt.sharedLength || 0;
            if (tt > et) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + Lt.sharedLength);
            if (!Lt.transitions) {
              Lt.transitions = Object.create(null);
              for (let pt = 0; pt < tt; pt++) {
                let tt = Lt[pt];
                if (!tt) continue;
                let ht, Rt = Lt.transitions;
                for (let pt = 0, Lt = tt.length; pt < Lt; pt++) {
                  let Lt = tt[pt];
                  ht = Rt[Lt], ht || (ht = Rt[Lt] = Object.create(null)), Rt = ht
                }
                Rt[Pp] = pt + 64
              }
              this.lastNamedStructuresLength = tt
            }
            Ut || (Lt.nextId = tt + 64)
          }
          let Gt;
          ht && (ht = !1);
          try {
            bt.randomAccessStructure && tt && tt.constructor && tt.constructor === Object ? jt(tt) : ot(tt);
            let ht = dp;
            if (dp && Zp(pt, ot, 0), Rt && Rt.idsToInsert) {
              let tt = Rt.idsToInsert.sort(((tt, pt) => tt.offset > pt.offset ? 1 : -1)),
                Lt = tt.length,
                At = -1;
              for (; ht && Lt > 0;) {
                let Rt = tt[--Lt].offset + pt;
                Rt < ht.stringsPosition + pt && -1 === At && (At = 0), Rt > ht.position + pt ? At >= 0 && (At += 6) : (At >= 0 && (jp.setUint32(ht.position + pt, jp.getUint32(ht.position + pt) + At), At = -1), ht = ht.previous, Lt++)
              }
              At >= 0 && ht && jp.setUint32(ht.position + pt, jp.getUint32(ht.position + pt) + At), sp += 6 * tt.length, sp > lp && Dt(sp), bt.offset = sp;
              let Ut = function(tt, pt) {
                let ht, Lt = 6 * pt.length,
                  Rt = tt.length - Lt;
                for (; ht = pt.pop();) {
                  let pt = ht.offset,
                    At = ht.id;
                  tt.copyWithin(pt + Lt, pt, Rt), Lt -= 6;
                  let bt = pt + Lt;
                  tt[bt++] = 214, tt[bt++] = 105, tt[bt++] = At >> 24, tt[bt++] = At >> 16 & 255, tt[bt++] = At >> 8 & 255, tt[bt++] = 255 & At, Rt = pt
                }
                return tt
              }(Mp.subarray(pt, sp), tt);
              return Rt = null, Ut
            }
            return bt.offset = sp, At & Sp ? (Mp.start = pt, Mp.end = sp, Mp) : Mp.subarray(pt, sp)
          } catch (Ah) {
            throw Gt = Ah, Ah
          } finally {
            if (Lt && (it(), ht && bt.saveStructures)) {
              let ht = Lt.sharedLength || 0,
                Rt = Mp.subarray(pt, sp),
                Ut = Np(Lt, bt);
              if (!Gt) return !1 === bt.saveStructures(Ut, Ut.isCompatible) ? bt.pack(tt, At) : (bt.lastNamedStructuresLength = ht, Mp.length > 1073741824 && (Mp = null), Rt)
            }
            Mp.length > 1073741824 && (Mp = null), At & Jp && (sp = pt)
          }
        };
        const it = () => {
            Kt < 10 && Kt++;
            let tt = Lt.sharedLength || 0;
            if (Lt.length > tt && !Ut && (Lt.length = tt), ft > 1e4) Lt.transitions = null, Kt = 0, ft = 0, rt.length > 0 && (rt = []);
            else if (rt.length > 0 && !Ut) {
              for (let tt = 0, pt = rt.length; tt < pt; tt++) rt[tt][Pp] = 0;
              rt = []
            }
          },
          qt = tt => {
            var pt = tt.length;
            pt < 16 ? Mp[sp++] = 144 | pt : pt < 65536 ? (Mp[sp++] = 220, Mp[sp++] = pt >> 8, Mp[sp++] = 255 & pt) : (Mp[sp++] = 221, jp.setUint32(sp, pt), sp += 4);
            for (let ht = 0; ht < pt; ht++) ot(tt[ht])
          },
          ot = tt => {
            sp > lp && (Mp = Dt(sp));
            var ht, Lt = typeof tt;
            if ("string" === Lt) {
              let Lt, Rt = tt.length;
              if (dp && Rt >= 4 && Rt < 4096) {
                if ((dp.size += Rt) > 21760) {
                  let tt, ht, Lt = (dp[0] ? 3 * dp[0].length + dp[1].length : 0) + 10;
                  sp + Lt > lp && (Mp = Dt(sp + Lt)), dp.position ? (ht = dp, Mp[sp] = 200, sp += 3, Mp[sp++] = 98, tt = sp - pt, sp += 4, Zp(pt, ot, 0), jp.setUint16(tt + pt - 3, sp - pt - tt)) : (Mp[sp++] = 214, Mp[sp++] = 98, tt = sp - pt, sp += 4), dp = ["", ""], dp.previous = ht, dp.size = 0, dp.position = tt
                }
                let ht = Wp.test(tt);
                return dp[ht ? 0 : 1] += tt, Mp[sp++] = 193, void ot(ht ? -Rt : Rt)
              }
              Lt = Rt < 32 ? 1 : Rt < 256 ? 2 : Rt < 65536 ? 3 : 5;
              let bt = 3 * Rt;
              if (sp + bt > lp && (Mp = Dt(sp + bt)), Rt < 64 || !At) {
                let pt, At, bt, Ut = sp + Lt;
                for (pt = 0; pt < Rt; pt++) At = tt.charCodeAt(pt), At < 128 ? Mp[Ut++] = At : At < 2048 ? (Mp[Ut++] = At >> 6 | 192, Mp[Ut++] = 63 & At | 128) : 55296 === (64512 & At) && 56320 === (64512 & (bt = tt.charCodeAt(pt + 1))) ? (At = 65536 + ((1023 & At) << 10) + (1023 & bt), pt++, Mp[Ut++] = At >> 18 | 240, Mp[Ut++] = At >> 12 & 63 | 128, Mp[Ut++] = At >> 6 & 63 | 128, Mp[Ut++] = 63 & At | 128) : (Mp[Ut++] = At >> 12 | 224, Mp[Ut++] = At >> 6 & 63 | 128, Mp[Ut++] = 63 & At | 128);
                ht = Ut - sp - Lt
              } else ht = At(tt, sp + Lt);
              ht < 32 ? Mp[sp++] = 160 | ht : ht < 256 ? (Lt < 2 && Mp.copyWithin(sp + 2, sp + 1, sp + 1 + ht), Mp[sp++] = 217, Mp[sp++] = ht) : ht < 65536 ? (Lt < 3 && Mp.copyWithin(sp + 3, sp + 2, sp + 2 + ht), Mp[sp++] = 218, Mp[sp++] = ht >> 8, Mp[sp++] = 255 & ht) : (Lt < 5 && Mp.copyWithin(sp + 5, sp + 3, sp + 3 + ht), Mp[sp++] = 219, jp.setUint32(sp, ht), sp += 4), sp += ht
            } else if ("number" === Lt)
              if (tt >>> 0 === tt) tt < 32 || tt < 128 && !1 === this.useRecords || tt < 64 && !this.randomAccessStructure ? Mp[sp++] = tt : tt < 256 ? (Mp[sp++] = 204, Mp[sp++] = tt) : tt < 65536 ? (Mp[sp++] = 205, Mp[sp++] = tt >> 8, Mp[sp++] = 255 & tt) : (Mp[sp++] = 206, jp.setUint32(sp, tt), sp += 4);
              else if ((tt | 0) === tt) tt >= -32 ? Mp[sp++] = 256 + tt : tt >= -128 ? (Mp[sp++] = 208, Mp[sp++] = tt + 256) : tt >= -32768 ? (Mp[sp++] = 209, jp.setInt16(sp, tt), sp += 2) : (Mp[sp++] = 210, jp.setInt32(sp, tt), sp += 4);
            else {
              let pt;
              if ((pt = this.useFloat32) > 0 && tt < 4294967296 && tt >= -2147483648) {
                let ht;
                if (Mp[sp++] = 202, jp.setFloat32(sp, tt), pt < 4 || ((ht = tt * Gp[(127 & Mp[sp]) << 1 | Mp[sp + 1] >> 7]) | 0) === ht) return void(sp += 4);
                sp--
              }
              Mp[sp++] = 203, jp.setFloat64(sp, tt), sp += 8
            } else if ("object" === Lt || "function" === Lt)
              if (tt) {
                if (Rt) {
                  let ht = Rt.get(tt);
                  if (ht) {
                    if (!ht.id) {
                      let tt = Rt.idsToInsert || (Rt.idsToInsert = []);
                      ht.id = tt.push(ht)
                    }
                    return Mp[sp++] = 214, Mp[sp++] = 112, jp.setUint32(sp, ht.id), void(sp += 4)
                  }
                  Rt.set(tt, {
                    offset: sp - pt
                  })
                }
                let At = tt.constructor;
                if (At === Object) Bt(tt);
                else if (At === Array) qt(tt);
                else if (At === Map)
                  if (this.mapAsEmptyObject) Mp[sp++] = 128;
                  else {
                    (ht = tt.size) < 16 ? Mp[sp++] = 128 | ht : ht < 65536 ? (Mp[sp++] = 222, Mp[sp++] = ht >> 8, Mp[sp++] = 255 & ht) : (Mp[sp++] = 223, jp.setUint32(sp, ht), sp += 4);
                    for (let [pt, ht] of tt) ot(pt), ot(ht)
                  }
                else {
                  for (let pt = 0, ht = Kp.length; pt < ht; pt++) {
                    if (tt instanceof ip[pt]) {
                      let ht = Kp[pt];
                      if (ht.write) {
                        ht.type && (Mp[sp++] = 212, Mp[sp++] = ht.type, Mp[sp++] = 0);
                        let pt = ht.write.call(this, tt);
                        return void(pt === tt ? Array.isArray(tt) ? qt(tt) : Bt(tt) : ot(pt))
                      }
                      let Lt, Rt = Mp,
                        At = jp,
                        bt = sp;
                      Mp = null;
                      try {
                        Lt = ht.pack.call(this, tt, (tt => (Mp = Rt, Rt = null, sp += tt, sp > lp && Dt(sp), {
                          target: Mp,
                          targetView: jp,
                          position: sp - tt
                        })), ot)
                      } finally {
                        Rt && (Mp = Rt, jp = At, sp = bt, lp = Mp.length - 10)
                      }
                      return void(Lt && (Lt.length + sp > lp && Dt(Lt.length + sp), sp = vp(Lt, Mp, sp, ht.type)))
                    }
                  }
                  if (Array.isArray(tt)) qt(tt);
                  else {
                    if (tt.toJSON) {
                      const pt = tt.toJSON();
                      if (pt !== tt) return ot(pt)
                    }
                    if ("function" === Lt) return ot(this.writeFunction && this.writeFunction(tt));
                    Bt(tt)
                  }
                }
              } else Mp[sp++] = 192;
            else if ("boolean" === Lt) Mp[sp++] = tt ? 195 : 194;
            else if ("bigint" === Lt) {
              if (tt < BigInt(1) << BigInt(63) && tt >= -(BigInt(1) << BigInt(63))) Mp[sp++] = 211, jp.setBigInt64(sp, tt);
              else if (tt < BigInt(1) << BigInt(64) && tt > 0) Mp[sp++] = 207, jp.setBigUint64(sp, tt);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return ot(tt.toString());
                  if (this.useBigIntExtension && tt < BigInt(2) ** BigInt(1023) && tt > -(BigInt(2) ** BigInt(1023))) {
                    Mp[sp++] = 199, sp++, Mp[sp++] = 66;
                    let pt, ht = [];
                    do {
                      let Lt = tt & BigInt(255);
                      pt = (Lt & BigInt(128)) === (tt < BigInt(0) ? BigInt(128) : BigInt(0)), ht.push(Lt), tt >>= BigInt(8)
                    } while (tt !== BigInt(0) && tt !== BigInt(-1) || !pt);
                    Mp[sp - 2] = ht.length;
                    for (let tt = ht.length; tt > 0;) Mp[sp++] = Number(ht[--tt]);
                    return
                  }
                  throw new RangeError(tt + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Mp[sp++] = 203, jp.setFloat64(sp, Number(tt))
              }
              sp += 8
            } else {
              if ("undefined" !== Lt) throw new Error("Unknown type: " + Lt);
              this.encodeUndefinedAsNil ? Mp[sp++] = 192 : (Mp[sp++] = 212, Mp[sp++] = 0, Mp[sp++] = 0)
            }
          },
          It = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? tt => {
            let pt;
            if (this.skipValues) {
              pt = [];
              for (let ht in tt) "function" === typeof tt.hasOwnProperty && !tt.hasOwnProperty(ht) || this.skipValues.includes(tt[ht]) || pt.push(ht)
            } else pt = Object.keys(tt);
            let ht, Lt = pt.length;
            if (Lt < 16 ? Mp[sp++] = 128 | Lt : Lt < 65536 ? (Mp[sp++] = 222, Mp[sp++] = Lt >> 8, Mp[sp++] = 255 & Lt) : (Mp[sp++] = 223, jp.setUint32(sp, Lt), sp += 4), this.coercibleKeyAsNumber)
              for (let Rt = 0; Rt < Lt; Rt++) {
                ht = pt[Rt];
                let Lt = Number(ht);
                ot(isNaN(Lt) ? ht : Lt), ot(tt[ht])
              } else
                for (let Rt = 0; Rt < Lt; Rt++) ot(ht = pt[Rt]), ot(tt[ht])
          } : tt => {
            Mp[sp++] = 222;
            let ht = sp - pt;
            sp += 2;
            let Lt = 0;
            for (let pt in tt)("function" !== typeof tt.hasOwnProperty || tt.hasOwnProperty(pt)) && (ot(pt), ot(tt[pt]), Lt++);
            if (Lt > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Mp[ht++ + pt] = Lt >> 8, Mp[ht + pt] = 255 & Lt
          },
          Qt = !1 === this.useRecords ? It : tt.progressiveRecords && !mt ? tt => {
            let ht, Rt, At = Lt.transitions || (Lt.transitions = Object.create(null)),
              bt = sp++ - pt;
            for (let Ut in tt)
              if ("function" !== typeof tt.hasOwnProperty || tt.hasOwnProperty(Ut)) {
                if (ht = At[Ut], ht) At = ht;
                else {
                  let Gt = Object.keys(tt),
                    et = At;
                  At = Lt.transitions;
                  let kt = 0;
                  for (let tt = 0, pt = Gt.length; tt < pt; tt++) {
                    let pt = Gt[tt];
                    ht = At[pt], ht || (ht = At[pt] = Object.create(null), kt++), At = ht
                  }
                  bt + pt + 1 == sp ? (sp--, Mt(At, Gt, kt)) : Ct(At, Gt, bt, kt), Rt = !0, At = et[Ut]
                }
                ot(tt[Ut])
              } if (!Rt) {
              let ht = At[Pp];
              ht ? Mp[bt + pt] = ht : Ct(At, Object.keys(tt), bt, 0)
            }
          } : tt => {
            let pt, ht = Lt.transitions || (Lt.transitions = Object.create(null)),
              Rt = 0;
            for (let Lt in tt)("function" !== typeof tt.hasOwnProperty || tt.hasOwnProperty(Lt)) && (pt = ht[Lt], pt || (pt = ht[Lt] = Object.create(null), Rt++), ht = pt);
            let At = ht[Pp];
            At ? At >= 96 && mt ? (Mp[sp++] = 96 + (31 & (At -= 96)), Mp[sp++] = At >> 5) : Mp[sp++] = At : Mt(ht, ht.__keys__ || Object.keys(tt), Rt);
            for (let Lt in tt)("function" !== typeof tt.hasOwnProperty || tt.hasOwnProperty(Lt)) && ot(tt[Lt])
          },
          Yt = "function" == typeof this.useRecords && this.useRecords,
          Bt = Yt ? tt => {
            Yt(tt) ? Qt(tt) : It(tt)
          } : Qt,
          Dt = tt => {
            let ht;
            if (tt > 16777216) {
              if (tt - pt > Dp) throw new Error("Packed buffer would be larger than maximum buffer size");
              ht = Math.min(Dp, 4096 * Math.round(Math.max((tt - pt) * (tt > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else ht = 1 + (Math.max(tt - pt << 2, Mp.length - 1) >> 12) << 12;
            let Lt = new Yp(ht);
            return jp = Lt.dataView || (Lt.dataView = new DataView(Lt.buffer, 0, ht)), tt = Math.min(tt, Mp.length), Mp.copy ? Mp.copy(Lt, 0, pt, tt) : Lt.set(Mp.slice(pt, tt)), sp -= pt, pt = 0, lp = Lt.length - 10, Mp = Lt
          },
          Mt = (tt, pt, Rt) => {
            let At = Lt.nextId;
            At || (At = 64), At < Tt && this.shouldShareStructure && !this.shouldShareStructure(pt) ? (At = Lt.nextOwnId, At < Ot || (At = Tt), Lt.nextOwnId = At + 1) : (At >= Ot && (At = Tt), Lt.nextId = At + 1);
            let bt = pt.highByte = At >= 96 && mt ? At - 96 >> 5 : -1;
            tt[Pp] = At, tt.__keys__ = pt, Lt[At - 64] = pt, At < Tt ? (pt.isShared = !0, Lt.sharedLength = At - 63, ht = !0, bt >= 0 ? (Mp[sp++] = 96 + (31 & At), Mp[sp++] = bt) : Mp[sp++] = At) : (bt >= 0 ? (Mp[sp++] = 213, Mp[sp++] = 114, Mp[sp++] = 96 + (31 & At), Mp[sp++] = bt) : (Mp[sp++] = 212, Mp[sp++] = 114, Mp[sp++] = At), Rt && (ft += Kt * Rt), rt.length >= kt && (rt.shift()[Pp] = 0), rt.push(tt), ot(pt))
          },
          Ct = (tt, ht, Lt, Rt) => {
            let At = Mp,
              bt = sp,
              Ut = lp,
              Gt = pt;
            Mp = Cp, sp = 0, pt = 0, Mp || (Cp = Mp = new Yp(8192)), lp = Mp.length - 10, Mt(tt, ht, Rt), Cp = Mp;
            let et = sp;
            if (Mp = At, sp = bt, lp = Ut, pt = Gt, et > 1) {
              let tt = sp + et - 1;
              tt > lp && Dt(tt);
              let ht = Lt + pt;
              Mp.copyWithin(ht + et, ht + 1, sp), Mp.set(Cp.slice(0, et), ht), sp = tt
            } else Mp[Lt + pt] = Cp[0]
          },
          jt = tt => {
            let Rt = Xp(tt, Mp, pt, sp, Lt, Dt, ((tt, pt, Lt) => {
              if (Lt) return ht = !0;
              sp = pt;
              let Rt = Mp;
              return ot(tt), it(), Rt !== Mp ? {
                position: sp,
                targetView: jp,
                target: Mp
              } : sp
            }), this);
            if (0 === Rt) return Bt(tt);
            sp = Rt
          }
      }
      useBuffer(tt) {
        Mp = tt, jp = Mp.dataView || (Mp.dataView = new DataView(Mp.buffer, Mp.byteOffset, Mp.byteLength)), sp = 0
      }
      set position(tt) {
        sp = tt
      }
      get position() {
        return sp
      }
      set buffer(tt) {
        Mp = tt
      }
      get buffer() {
        return Mp
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Fp(tt, pt, ht, Lt) {
      let Rt = tt.byteLength;
      if (Rt + 1 < 256) {
        var {
          target: At,
          position: bt
        } = ht(4 + Rt);
        At[bt++] = 199, At[bt++] = Rt + 1
      } else if (Rt + 1 < 65536) {
        var {
          target: At,
          position: bt
        } = ht(5 + Rt);
        At[bt++] = 200, At[bt++] = Rt + 1 >> 8, At[bt++] = Rt + 1 & 255
      } else {
        var {
          target: At,
          position: bt,
          targetView: Ut
        } = ht(7 + Rt);
        At[bt++] = 201, Ut.setUint32(bt, Rt + 1), bt += 4
      }
      At[bt++] = 116, At[bt++] = pt, tt.buffer || (tt = new Uint8Array(tt)), At.set(new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength), bt)
    }

    function np(tt, pt) {
      let ht = tt.byteLength;
      var Lt, Rt;
      if (ht < 256) {
        var {
          target: Lt,
          position: Rt
        } = pt(ht + 2);
        Lt[Rt++] = 196, Lt[Rt++] = ht
      } else if (ht < 65536) {
        var {
          target: Lt,
          position: Rt
        } = pt(ht + 3);
        Lt[Rt++] = 197, Lt[Rt++] = ht >> 8, Lt[Rt++] = 255 & ht
      } else {
        var {
          target: Lt,
          position: Rt,
          targetView: At
        } = pt(ht + 5);
        Lt[Rt++] = 198, At.setUint32(Rt, ht), Rt += 4
      }
      Lt.set(tt, Rt)
    }

    function vp(tt, pt, ht, Lt) {
      let Rt = tt.length;
      switch (Rt) {
        case 1:
          pt[ht++] = 212;
          break;
        case 2:
          pt[ht++] = 213;
          break;
        case 4:
          pt[ht++] = 214;
          break;
        case 8:
          pt[ht++] = 215;
          break;
        case 16:
          pt[ht++] = 216;
          break;
        default:
          Rt < 256 ? (pt[ht++] = 199, pt[ht++] = Rt) : Rt < 65536 ? (pt[ht++] = 200, pt[ht++] = Rt >> 8, pt[ht++] = 255 & Rt) : (pt[ht++] = 201, pt[ht++] = Rt >> 24, pt[ht++] = Rt >> 16 & 255, pt[ht++] = Rt >> 8 & 255, pt[ht++] = 255 & Rt)
      }
      return pt[ht++] = Lt, pt.set(tt, ht), ht += Rt
    }

    function Zp(tt, pt, ht) {
      if (dp.length > 0) {
        jp.setUint32(dp.position + tt, sp + ht - dp.position - tt), dp.stringsPosition = sp - tt;
        let Lt = dp;
        dp = null, pt(Lt[0]), pt(Lt[1])
      }
    }

    function yp(tt) {
      if (tt.Class) {
        if (!tt.pack && !tt.write) throw new Error("Extension has no pack or write function");
        if (tt.pack && !tt.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        ip.unshift(tt.Class), Kp.unshift(tt)
      }! function(tt) {
        tt.unpack ? qt[tt.type] = tt.unpack : qt[tt.type] = tt
      }(tt)
    }

    function Np(tt, pt) {
      return tt.isCompatible = tt => {
        let ht = !tt || (pt.lastNamedStructuresLength || 0) === tt.length;
        return ht || pt._mergeStructures(tt), ht
      }, tt
    }
    ip = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, It], Kp = [{
      pack(tt, pt, ht) {
        let Lt = tt.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === tt.getMilliseconds()) && Lt >= 0 && Lt < 4294967296) {
          let {
            target: tt,
            targetView: ht,
            position: Rt
          } = pt(6);
          tt[Rt++] = 214, tt[Rt++] = 255, ht.setUint32(Rt, Lt)
        } else if (Lt > 0 && Lt < 4294967296) {
          let {
            target: ht,
            targetView: Rt,
            position: At
          } = pt(10);
          ht[At++] = 215, ht[At++] = 255, Rt.setUint32(At, 4e6 * tt.getMilliseconds() + (Lt / 1e3 / 4294967296 | 0)), Rt.setUint32(At + 4, Lt)
        } else if (isNaN(Lt)) {
          if (this.onInvalidDate) return pt(0), ht(this.onInvalidDate());
          let {
            target: tt,
            targetView: Lt,
            position: Rt
          } = pt(3);
          tt[Rt++] = 212, tt[Rt++] = 255, tt[Rt++] = 255
        } else {
          let {
            target: ht,
            targetView: Rt,
            position: At
          } = pt(15);
          ht[At++] = 199, ht[At++] = 12, ht[At++] = 255, Rt.setUint32(At, 1e6 * tt.getMilliseconds()), Rt.setBigInt64(At + 4, BigInt(Math.floor(Lt)))
        }
      }
    }, {
      pack(tt, pt, ht) {
        if (this.setAsEmptyObject) return pt(0), ht({});
        let Lt = Array.from(tt),
          {
            target: Rt,
            position: At
          } = pt(this.moreTypes ? 3 : 0);
        this.moreTypes && (Rt[At++] = 212, Rt[At++] = 115, Rt[At++] = 0), ht(Lt)
      }
    }, {
      pack(tt, pt, ht) {
        let {
          target: Lt,
          position: Rt
        } = pt(this.moreTypes ? 3 : 0);
        this.moreTypes && (Lt[Rt++] = 212, Lt[Rt++] = 101, Lt[Rt++] = 0), ht([tt.name, tt.message, tt.cause])
      }
    }, {
      pack(tt, pt, ht) {
        let {
          target: Lt,
          position: Rt
        } = pt(this.moreTypes ? 3 : 0);
        this.moreTypes && (Lt[Rt++] = 212, Lt[Rt++] = 120, Lt[Rt++] = 0), ht([tt.source, tt.flags])
      }
    }, {
      pack(tt, pt) {
        this.moreTypes ? Fp(tt, 16, pt) : np(Qp ? Buffer.from(tt) : new Uint8Array(tt), pt)
      }
    }, {
      pack(tt, pt) {
        let ht = tt.constructor;
        ht !== Bp && this.moreTypes ? Fp(tt, Lp.indexOf(ht.name), pt) : np(tt, pt)
      }
    }, {
      pack(tt, pt) {
        let {
          target: ht,
          position: Lt
        } = pt(1);
        ht[Lt] = 193
      }
    }];
    let wp = new gp({
      useRecords: !1
    });
    const xp = wp.pack,
      Hp = wp.pack,
      Vp = gp,
      {
        NEVER: cp,
        ALWAYS: zp,
        DECIMAL_ROUND: ap,
        DECIMAL_FIT: Ep
      } = rp,
      Sp = 512,
      Jp = 1024,
      th = 2048;
    const ph = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!tt || "object" !== typeof tt) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const ht = new jt(pt);
        let Lt;
        const Rt = tt => {
          let pt;
          Lt && (tt = Buffer.concat([Lt, tt]), Lt = void 0);
          try {
            pt = ht.unpackMultiple(tt)
          } catch (Rt) {
            if (!Rt.incomplete) throw Rt;
            Lt = tt.slice(Rt.lastPosition), pt = Rt.values
          }
          return pt
        };
        return "function" === typeof tt[Symbol.iterator] ? function*() {
          for (const pt of tt) yield* Rt(pt)
        }() : "function" === typeof tt[Symbol.asyncIterator] ? async function*() {
          for await (const pt of tt) yield* Rt(pt)
        }(): void 0
      },
      hh = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (tt && "object" === typeof tt) {
          if ("function" === typeof tt[Symbol.iterator]) return function*(tt, pt) {
            const ht = new gp(pt);
            for (const Lt of tt) yield ht.pack(Lt)
          }(tt, pt);
          if ("function" === typeof tt.then || "function" === typeof tt[Symbol.asyncIterator]) return async function*(tt, pt) {
            const ht = new gp(pt);
            for await (const Lt of tt) yield ht.pack(Lt)
          }(tt, pt);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Lh = !1,
      Rh = !0
  },
  11833: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      $changes: () => ft,
      $childType: () => Kt,
      $decoder: () => kt,
      $deleteByIndex: () => Ot,
      $encoder: () => et,
      $filter: () => mt,
      $getByIndex: () => Tt,
      $numFields: () => Ct,
      $refId: () => Ut,
      $track: () => Gt,
      $values: () => Qt,
      ArraySchema: () => RL,
      Callbacks: () => RR,
      ChangeTree: () => dh,
      CollectionSchema: () => UL,
      Decoder: () => aL,
      Encoder: () => HL,
      FieldBuilder: () => kL,
      MapSchema: () => bL,
      Metadata: () => ap,
      OPERATION: () => Rt,
      Reflection: () => tR,
      ReflectionField: () => SL,
      ReflectionType: () => JL,
      Root: () => WL,
      Schema: () => sL,
      SetSchema: () => GL,
      StateCallbackStrategy: () => LR,
      StateView: () => nL,
      StreamSchema: () => eL,
      TypeContext: () => Np,
      createPool: () => bR,
      decode: () => Ip,
      decodeKeyValueOperation: () => Sh,
      decodeSchemaOperation: () => Eh,
      defineCustomTypes: () => Dp,
      defineTypes: () => jL,
      deprecated: () => ML,
      dumpChanges: () => XL,
      encode: () => hp,
      encodeArray: () => Zh,
      encodeIndexedEntry: () => nh,
      encodeKeyValueOperation: () => vh,
      encodeMapEntry: () => Fh,
      encodeSchemaOperation: () => gh,
      Cr: () => iL,
      fullStateOnly: () => QL,
      getDecoderStateCallbacks: () => pR,
      getEncodeDescriptor: () => hh,
      getRawChangesCallback: () => hR,
      isBuilder: () => mL,
      patchOnly: () => IL,
      registerType: () => Bp,
      schema: () => lL,
      t: () => fL,
      type: () => YL,
      unreliable: () => oL,
      view: () => qL
    });
    const Lt = 255;
    var Rt;

    function At(tt) {
      Object.defineProperty(tt, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(tt) {
      tt[tt.ADD = 128] = "ADD", tt[tt.REPLACE = 0] = "REPLACE", tt[tt.DELETE = 64] = "DELETE", tt[tt.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", tt[tt.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", tt[tt.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", tt[tt.CLEAR = 10] = "CLEAR", tt[tt.REVERSE = 15] = "REVERSE", tt[tt.MOVE = 32] = "MOVE", tt[tt.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", tt[tt.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Rt || (Rt = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const bt = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const tt = "colyseus.symbolRegistry",
        pt = bt[tt] || (bt[tt] = Object.create(null));
      Symbol.for = function(tt) {
        return pt[tt] || (pt[tt] = Symbol(tt))
      }, Symbol.keyFor = function(tt) {
        for (const ht in pt)
          if (pt[ht] === tt) return ht
      }
    }
    const Ut = Symbol.for("$refId"),
      Gt = "~track",
      et = "~encoder",
      kt = "~decoder",
      mt = "~filter",
      Tt = "~getByIndex",
      Ot = "~deleteByIndex",
      rt = "~resyncPrune",
      ft = Symbol.for("$changes"),
      Kt = Symbol.for("$childType"),
      it = Symbol.for("$proxyTarget"),
      qt = "~onEncodeEnd",
      ot = "~reset",
      It = "~onDecodeEnd",
      Qt = Symbol.for("$values"),
      Yt = "~builder",
      Bt = "~descriptors",
      Dt = "~__encodeDescriptor",
      Mt = "~encoders",
      Ct = "~__numFields",
      jt = "~__refTypeFieldIndexes",
      lt = "~__viewFieldIndexes",
      Xt = "$__fieldIndexesByViewTag",
      st = "~__unreliableFieldIndexes",
      dt = "~__patchOnlyFieldIndexes",
      Wt = "~__fullSyncSkipIndexes",
      ut = "~__fullStateOnlyFieldIndexes",
      Pt = "~__streamFieldIndexes",
      gt = "~__streamPriorities";
    let Ft;
    try {
      Ft = new TextEncoder
    } catch (UR) {}
    const nt = new ArrayBuffer(8),
      vt = new Int32Array(nt),
      Zt = new Float32Array(nt),
      yt = new Float64Array(nt),
      Nt = new BigInt64Array(nt),
      wt = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(tt, pt) {
        for (var ht = 0, Lt = 0, Rt = 0, At = tt.length; Rt < At; Rt++)(ht = tt.charCodeAt(Rt)) < 128 ? Lt += 1 : ht < 2048 ? Lt += 2 : ht < 55296 || ht >= 57344 ? Lt += 3 : (Rt++, Lt += 4);
        return Lt
      };

    function xt(tt, pt, ht) {
      for (var Lt = 0, Rt = 0, At = pt.length; Rt < At; Rt++)(Lt = pt.charCodeAt(Rt)) < 128 ? tt[ht.offset++] = Lt : Lt < 2048 ? (tt[ht.offset] = 192 | Lt >> 6, tt[ht.offset + 1] = 128 | 63 & Lt, ht.offset += 2) : Lt < 55296 || Lt >= 57344 ? (tt[ht.offset] = 224 | Lt >> 12, tt[ht.offset + 1] = 128 | Lt >> 6 & 63, tt[ht.offset + 2] = 128 | 63 & Lt, ht.offset += 3) : (Rt++, Lt = 65536 + ((1023 & Lt) << 10 | 1023 & pt.charCodeAt(Rt)), tt[ht.offset] = 240 | Lt >> 18, tt[ht.offset + 1] = 128 | Lt >> 12 & 63, tt[ht.offset + 2] = 128 | Lt >> 6 & 63, tt[ht.offset + 3] = 128 | 63 & Lt, ht.offset += 4)
    }

    function Ht(tt, pt, ht) {
      tt[ht.offset++] = 255 & pt
    }

    function Vt(tt, pt, ht) {
      tt[ht.offset++] = 255 & pt, tt[ht.offset++] = pt >> 8 & 255
    }

    function ct(tt, pt, ht) {
      tt[ht.offset++] = 255 & pt, tt[ht.offset++] = pt >> 8 & 255
    }

    function zt(tt, pt, ht) {
      tt[ht.offset++] = 255 & pt, tt[ht.offset++] = pt >> 8 & 255, tt[ht.offset++] = pt >> 16 & 255, tt[ht.offset++] = pt >> 24 & 255
    }

    function Et(tt, pt, ht) {
      const Lt = pt >> 24,
        Rt = pt >> 16,
        At = pt >> 8,
        bt = pt;
      tt[ht.offset++] = 255 & bt, tt[ht.offset++] = 255 & At, tt[ht.offset++] = 255 & Rt, tt[ht.offset++] = 255 & Lt
    }

    function St(tt, pt, ht) {
      const Lt = Math.floor(pt / Math.pow(2, 32));
      Et(tt, pt >>> 0, ht), Et(tt, Lt, ht)
    }

    function Jt(tt, pt, ht) {
      const Lt = pt / Math.pow(2, 32) | 0;
      Et(tt, pt >>> 0, ht), Et(tt, Lt, ht)
    }

    function tp(tt, pt, ht) {
      Zt[0] = pt, zt(tt, vt[0], ht)
    }

    function pp(tt, pt, ht) {
      yt[0] = pt, zt(tt, vt[0], ht), zt(tt, vt[1], ht)
    }
    const hp = {
        int8: Ht,
        uint8: function(tt, pt, ht) {
          tt[ht.offset++] = 255 & pt
        },
        int16: Vt,
        uint16: ct,
        int32: zt,
        uint32: Et,
        int64: St,
        uint64: Jt,
        bigint64: function(tt, pt, ht) {
          Nt[0] = BigInt.asIntN(64, pt), zt(tt, vt[0], ht), zt(tt, vt[1], ht)
        },
        biguint64: function(tt, pt, ht) {
          Nt[0] = BigInt.asIntN(64, pt), zt(tt, vt[0], ht), zt(tt, vt[1], ht)
        },
        float32: tp,
        float64: pp,
        boolean: function(tt, pt, ht) {
          tt[ht.offset++] = pt ? 1 : 0
        },
        string: function(tt, pt, ht) {
          pt || (pt = "");
          let Lt = wt(pt, "utf8"),
            Rt = 0;
          if (Lt < 32) tt[ht.offset++] = 160 | Lt, Rt = 1;
          else if (Lt < 256) tt[ht.offset++] = 217, tt[ht.offset++] = Lt, Rt = 2;
          else if (Lt < 65536) tt[ht.offset++] = 218, ct(tt, Lt, ht), Rt = 3;
          else {
            if (!(Lt < 4294967296)) throw new Error("String too long");
            tt[ht.offset++] = 219, Et(tt, Lt, ht), Rt = 5
          }
          return xt(tt, pt, ht), Rt + Lt
        },
        number: function tt(pt, ht, Lt) {
          return isNaN(ht) ? tt(pt, 0, Lt) : isFinite(ht) ? ht !== (0 | ht) ? Math.abs(ht) <= 34028235e31 && (Zt[0] = ht, Math.abs(Math.abs(Zt[0]) - Math.abs(ht)) < 1e-4) ? (pt[Lt.offset++] = 202, tp(pt, ht, Lt), 5) : (pt[Lt.offset++] = 203, pp(pt, ht, Lt), 9) : ht >= 0 ? ht < 128 ? (pt[Lt.offset++] = 255 & ht, 1) : ht < 256 ? (pt[Lt.offset++] = 204, pt[Lt.offset++] = 255 & ht, 2) : ht < 65536 ? (pt[Lt.offset++] = 205, ct(pt, ht, Lt), 3) : ht < 4294967296 ? (pt[Lt.offset++] = 206, Et(pt, ht, Lt), 5) : (pt[Lt.offset++] = 207, Jt(pt, ht, Lt), 9) : ht >= -32 ? (pt[Lt.offset++] = 224 | ht + 32, 1) : ht >= -128 ? (pt[Lt.offset++] = 208, Ht(pt, ht, Lt), 2) : ht >= -32768 ? (pt[Lt.offset++] = 209, Vt(pt, ht, Lt), 3) : ht >= -2147483648 ? (pt[Lt.offset++] = 210, zt(pt, ht, Lt), 5) : (pt[Lt.offset++] = 211, St(pt, ht, Lt), 9) : tt(pt, ht > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, Lt)
        },
        utf8Write: xt,
        utf8Length: wt
      },
      Lp = new ArrayBuffer(8),
      Rp = new Int32Array(Lp),
      Ap = new Float32Array(Lp),
      bp = new Float64Array(Lp),
      Up = new BigUint64Array(Lp),
      Gp = new BigInt64Array(Lp);

    function ep(tt, pt, ht) {
      ht > tt.length - pt.offset && (ht = tt.length - pt.offset);
      for (var Lt = "", Rt = 0, At = pt.offset, bt = pt.offset + ht; At < bt; At++) {
        var Ut = tt[At];
        if (0 !== (128 & Ut))
          if (192 !== (224 & Ut))
            if (224 !== (240 & Ut)) {
              if (240 !== (248 & Ut)) {
                console.error("decode.utf8Read(): Invalid byte " + Ut + " at offset " + At + ". Skip to end of string: " + (pt.offset + ht));
                break
              }(Rt = (7 & Ut) << 18 | (63 & tt[++At]) << 12 | (63 & tt[++At]) << 6 | 63 & tt[++At]) >= 65536 ? (Rt -= 65536, Lt += String.fromCharCode(55296 + (Rt >>> 10), 56320 + (1023 & Rt))) : Lt += String.fromCharCode(Rt)
            } else Lt += String.fromCharCode((15 & Ut) << 12 | (63 & tt[++At]) << 6 | 63 & tt[++At]);
        else Lt += String.fromCharCode((31 & Ut) << 6 | 63 & tt[++At]);
        else Lt += String.fromCharCode(Ut)
      }
      return pt.offset += ht, Lt
    }

    function kp(tt, pt) {
      return mp(tt, pt) << 24 >> 24
    }

    function mp(tt, pt) {
      return tt[pt.offset++]
    }

    function Tp(tt, pt) {
      return Op(tt, pt) << 16 >> 16
    }

    function Op(tt, pt) {
      return tt[pt.offset++] | tt[pt.offset++] << 8
    }

    function rp(tt, pt) {
      return tt[pt.offset++] | tt[pt.offset++] << 8 | tt[pt.offset++] << 16 | tt[pt.offset++] << 24
    }

    function fp(tt, pt) {
      return rp(tt, pt) >>> 0
    }

    function Kp(tt, pt) {
      return Rp[0] = rp(tt, pt), Ap[0]
    }

    function ip(tt, pt) {
      return Rp[0] = rp(tt, pt), Rp[1] = rp(tt, pt), bp[0]
    }

    function qp(tt, pt) {
      const ht = fp(tt, pt);
      return rp(tt, pt) * Math.pow(2, 32) + ht
    }

    function op(tt, pt) {
      const ht = fp(tt, pt);
      return fp(tt, pt) * Math.pow(2, 32) + ht
    }
    const Ip = {
        utf8Read: ep,
        int8: kp,
        uint8: mp,
        int16: Tp,
        uint16: Op,
        int32: rp,
        uint32: fp,
        float32: Kp,
        float64: ip,
        int64: qp,
        uint64: op,
        bigint64: function(tt, pt) {
          return Rp[0] = rp(tt, pt), Rp[1] = rp(tt, pt), Gp[0]
        },
        biguint64: function(tt, pt) {
          return Rp[0] = rp(tt, pt), Rp[1] = rp(tt, pt), Up[0]
        },
        boolean: function(tt, pt) {
          return mp(tt, pt) > 0
        },
        string: function(tt, pt) {
          const ht = tt[pt.offset++];
          let Lt;
          return ht < 192 ? Lt = 31 & ht : 217 === ht ? Lt = mp(tt, pt) : 218 === ht ? Lt = Op(tt, pt) : 219 === ht && (Lt = fp(tt, pt)), ep(tt, pt, Lt)
        },
        number: function(tt, pt) {
          const ht = tt[pt.offset++];
          return ht < 128 ? ht : 202 === ht ? Kp(tt, pt) : 203 === ht ? ip(tt, pt) : 204 === ht ? mp(tt, pt) : 205 === ht ? Op(tt, pt) : 206 === ht ? fp(tt, pt) : 207 === ht ? op(tt, pt) : 208 === ht ? kp(tt, pt) : 209 === ht ? Tp(tt, pt) : 210 === ht ? rp(tt, pt) : 211 === ht ? qp(tt, pt) : ht > 223 ? -1 * (255 - ht + 1) : void 0
        },
        stringCheck: function(tt, pt) {
          const ht = tt[pt.offset];
          return ht < 192 && ht > 160 || 217 === ht || 218 === ht || 219 === ht
        }
      },
      Qp = {},
      Yp = new Map;

    function Bp(tt, pt) {
      pt.constructor && (Object.prototype.hasOwnProperty.call(pt, "constructor") && null == pt.constructor[Symbol.metadata] && At(pt.constructor), Yp.set(pt.constructor, tt), Qp[tt] = pt), pt.encode && (hp[tt] = pt.encode), pt.decode && (Ip[tt] = pt.decode)
    }

    function Dp(tt) {
      for (const pt in tt) Bp(pt, tt[pt]);
      return tt => YL(tt)
    }
    const Mp = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function Cp() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function jp(tt) {
      return tt._stream ??= Cp()
    }

    function lp(tt, pt, ht) {
      0 === pt.activeViews.size && jp(tt).broadcastPending.add(ht)
    }

    function Xp(tt, pt, ht, Lt) {
      const At = tt._stream;
      if (void 0 === At) return !0;
      let bt = !1;
      return At.broadcastPending.delete(Lt) ? bt = !0 : At.sentBroadcast.delete(Lt) && At.broadcastDeletes.add(Lt), pt.forEachActiveView((tt => {
        const pt = At.pendingByView.get(tt.id);
        if (pt?.has(Lt)) return pt.delete(Lt), void(bt = !0);
        const Ut = At.sentByView.get(tt.id);
        if (Ut?.has(Lt)) {
          Ut.delete(Lt);
          let pt = tt.changes.get(ht);
          void 0 === pt && (pt = new Map, tt.changes.set(ht, pt)), pt.set(Lt, Rt.DELETE)
        }
      })), bt
    }

    function sp(tt, pt) {
      const ht = tt._stream?.pendingByView;
      if (void 0 === ht) return !1;
      for (const [Lt, Rt] of ht)
        if (Rt.size > 0 && void 0 !== pt.activeViews.get(Lt)?.deref()) return !0;
      return !1
    }

    function dp(tt) {
      const pt = tt._stream;
      return void 0 !== pt && (pt.broadcastPending.size > 0 || pt.broadcastDeletes.size > 0)
    }

    function Wp(tt, pt, ht) {
      const Lt = jp(tt);
      let Rt = Lt.pendingByView.get(pt);
      void 0 === Rt && (Rt = new Set, Lt.pendingByView.set(pt, Rt)), Rt.add(ht)
    }

    function Pp(tt, pt) {
      const ht = tt._stream;
      void 0 !== ht && (ht.pendingByView.delete(pt), ht.sentByView.delete(pt), ht.priorityByView?.delete(pt))
    }
    const gp = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Fp(tt) {
      if (null == tt || "object" !== typeof tt) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: pt,
        max: ht
      } = tt;
      if ("number" !== typeof pt || "number" !== typeof ht || !(ht > pt) || !Number.isFinite(pt) || !Number.isFinite(ht)) throw new Error(`t.quantized(): require finite min < max (got min=${pt}, max=${ht}).`);
      const Lt = tt.bits ?? 16;
      if (8 !== Lt && 16 !== Lt && 32 !== Lt) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${Lt}).`);
      const Rt = tt.mode ?? "clamp";
      if ("clamp" !== Rt && "wrap" !== Rt) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Rt)}).`);
      const At = "wrap" === Rt,
        bt = Math.pow(2, Lt);
      return {
        min: pt,
        max: ht,
        bits: Lt,
        wrap: At,
        wire: gp[Lt],
        range: ht - pt,
        span: At ? bt : pt === -ht ? bt - 2 : bt - 1
      }
    }

    function np(tt) {
      return null !== tt && "object" === typeof tt && void 0 !== tt.quantized
    }

    function vp(tt, pt) {
      if (tt.wrap) {
        if (!Number.isFinite(pt)) return 0;
        const ht = tt.range;
        let Lt = (pt - tt.min) % ht;
        Lt < 0 && (Lt += ht);
        const Rt = tt.span;
        return Math.floor(Lt / ht * Rt + .5) % Rt
      }
      if (pt !== pt) return 0;
      const ht = pt < tt.min ? tt.min : pt > tt.max ? tt.max : pt;
      return Math.floor((ht - tt.min) / tt.range * tt.span + .5)
    }

    function Zp(tt, pt) {
      return tt.min + pt / tt.span * tt.range
    }

    function yp(tt) {
      const pt = hp[tt.wire];
      return (ht, Lt, Rt) => pt(ht, vp(tt, Lt), Rt)
    }
    class Np {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(tt) {
        const pt = Object.getPrototypeOf(tt);
        if (pt !== sL) {
          let ht = Np.inheritedTypes.get(pt);
          ht || (ht = new Set, Np.inheritedTypes.set(pt, ht)), ht.add(tt)
        }
      }
      static cache(tt) {
        let pt = Np.cachedContexts.get(tt);
        return pt || (pt = new Np(tt), Np.cachedContexts.set(tt, pt)), pt
      }
      constructor(tt) {
        tt && this.discoverTypes(tt)
      }
      has(tt) {
        return this.schemas.has(tt)
      }
      get(tt) {
        return this.types[tt]
      }
      add(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(tt) && (this.types[pt] = tt, null == tt[Symbol.metadata] && ap.initialize(tt), this.schemas.set(tt, pt), !0)
      }
      getTypeId(tt) {
        return this.schemas.get(tt)
      }
      discoverTypes(tt) {
        if (!this.add(tt)) return;
        Np.inheritedTypes.get(tt)?.forEach((tt => {
          this.discoverTypes(tt)
        }));
        let pt = tt;
        for (;
          (pt = Object.getPrototypeOf(pt)) && pt !== sL && pt !== Function.prototype;) this.discoverTypes(pt);
        const ht = tt[Symbol.metadata];
        (ht[lt] || ht[Pt]) && (this.hasFilters = !0);
        for (const Lt in ht) {
          const tt = ht[Lt].type;
          if ("string" !== typeof tt && !np(tt))
            if ("function" === typeof tt) this.discoverTypes(tt);
            else {
              const pt = Object.values(tt)[0];
              if ("string" === typeof pt) continue;
              this.discoverTypes(pt)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function wp(tt) {
      const pt = Hp(tt);
      return pt ? {
        complexTypeKlass: Qp[pt],
        childType: tt[pt]
      } : {
        complexTypeKlass: !1,
        childType: tt
      }
    }

    function xp(tt, pt) {
      const ht = Vp(tt),
        Lt = Hp(ht),
        Rt = Lt && Hp(ht[Lt]);
      if (Rt) throw new Error(`${pt?`${pt}: `:""}@colyseus/schema: nested collections are not supported ("${Lt}" of "${Rt}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Rt} in a Schema class.`);
      return ht
    }

    function Hp(tt) {
      return "object" === typeof tt && null !== tt ? Object.keys(tt).find((tt => void 0 !== Qp[tt])) : void 0
    }

    function Vp(tt) {
      if ("object" !== typeof tt || null === tt) return tt;
      if (Array.isArray(tt)) return {
        array: Vp(tt[0])
      };
      const pt = function(tt) {
        const pt = Object.keys(tt),
          ht = pt.filter((tt => /\d+/.test(tt)));
        if (ht.length > 0 && ht.length === pt.length / 2 && tt[tt[ht[0]]] == ht[0]) return "number";
        if (pt.length > 0 && pt.every((pt => tt[pt] === pt))) return "string"
      }(tt);
      if (pt) return pt;
      if (np(tt)) return "string" === typeof tt.quantized.wire ? tt : {
        quantized: Fp(tt.quantized)
      };
      if (void 0 !== tt.type) return Vp(tt.type);
      const ht = Hp(tt);
      return ht && (tt[ht] = Vp(tt[ht])), tt
    }
    const cp = [jt, st, dt, Wt, ut, Pt, Mt];

    function zp(tt, pt, ht) {
      tt[pt] || Object.defineProperty(tt, pt, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), tt[pt].push(ht)
    }
    const ap = {
        addField(tt, pt, ht, Lt, Rt) {
          if (pt >= 63) throw new Error(`Can't define field '${ht}'.\nSchema instances may only have up to 63 fields.`);
          tt[pt] = Object.assign(tt[pt] || {}, {
            type: Lt,
            index: pt,
            name: ht
          }), Object.defineProperty(tt, Bt, {
            value: tt[Bt] || {},
            enumerable: !1,
            configurable: !0
          }), tt[Bt][ht] = Rt || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(tt, Ct, {
            value: pt,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(tt, ht, {
            value: pt,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof tt[pt].type || np(tt[pt].type) || (void 0 === tt[jt] && Object.defineProperty(tt, jt, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), tt[jt].push(pt));
          const At = tt[pt].type;
          if (At && "object" === typeof At && void 0 !== At.stream) {
            if (void 0 !== At.array) throw new Error(Mp);
            tt[pt].stream = !0, tt[Pt] || Object.defineProperty(tt, Pt, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), tt[Pt].includes(pt) || tt[Pt].push(pt);
            const Rt = Lt?.priority;
            "function" === typeof Rt && ap.setStreamPriority(tt, ht, Rt)
          }
        },
        setTag(tt, pt, ht) {
          const Lt = tt[pt];
          if (tt[Lt].tag = ht, tt[lt] || (Object.defineProperty(tt, lt, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(tt, Xt, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), tt[lt].push(Lt), ht < 0) tt[Xt][ht] || (tt[Xt][ht] = []), tt[Xt][ht].push(Lt);
          else
            for (let Rt = ht; Rt > 0; Rt &= Rt - 1) {
              const pt = Rt & -Rt;
              tt[Xt][pt] || (tt[Xt][pt] = []), tt[Xt][pt].push(Lt)
            }
        },
        setUnreliable(tt, pt) {
          const ht = tt[pt];
          if ("string" !== typeof tt[ht].type) throw new Error(`@unreliable cannot be applied to ref-type field "${pt}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          tt[ht].unreliable = !0, tt[st] || Object.defineProperty(tt, st, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), tt[st].push(ht)
        },
        setPatchOnly(tt, pt) {
          const ht = tt[pt];
          if (tt[ht].fullStateOnly) throw new Error(`field "${pt}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          tt[ht].patchOnly = !0, zp(tt, dt, ht), zp(tt, Wt, ht)
        },
        setDeprecated(tt, pt) {
          const ht = tt[pt];
          tt[ht].deprecated = !0, zp(tt, Wt, ht), Object.defineProperty(tt, ht, {
            value: tt[ht],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(tt, pt) {
          const ht = tt[pt];
          if (tt[ht].patchOnly) throw new Error(`field "${pt}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          tt[ht].fullStateOnly = !0, zp(tt, ut, ht)
        },
        setStream(tt, pt) {
          const ht = tt[pt];
          tt[ht].stream = !0, tt[Pt] || Object.defineProperty(tt, Pt, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), tt[Pt].push(ht)
        },
        setStreamPriority(tt, pt, ht) {
          const Lt = tt[pt];
          tt[gt] || Object.defineProperty(tt, gt, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), tt[gt][Lt] = ht
        },
        getStreamPriority: (tt, pt) => tt?.[gt]?.[pt],
        defineField(tt, pt, ht, Lt, Rt) {
          const At = xp(Rt, `${tt.name}.${Lt}`),
            {
              complexTypeKlass: bt,
              childType: Ut
            } = wp(At);
          ap.addField(pt, ht, Lt, At, DL(Lt, ht, Ut, bt)), pt[Bt][Lt] && Object.defineProperty(tt.prototype, Lt, pt[Bt][Lt]), ("string" === typeof At || np(At)) && (pt[Mt] || Object.defineProperty(pt, Mt, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), pt[Mt][ht] = "string" === typeof At ? hp[At] : yp(At.quantized))
        },
        setFields(tt, pt) {
          const ht = tt.prototype.constructor;
          Np.register(ht);
          const Lt = Object.getPrototypeOf(ht),
            Rt = Lt && Lt[Symbol.metadata],
            At = ap.initialize(ht);
          ht[Gt] || (ht[Gt] = sL[Gt]), ht[et] || (ht[et] = sL[et]), ht[kt] || (ht[kt] = sL[kt]), ht.prototype.toJSON || (ht.prototype.toJSON = sL.prototype.toJSON);
          let bt = At[Ct] ?? (Rt && Rt[Ct]) ?? -1;
          bt++, At[Mt] || Object.defineProperty(At, Mt, {
            value: Rt?.[Mt] ? [...Rt[Mt]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Ut in pt) {
            if (void 0 !== At[Ut]) throw new Error(`@colyseus/schema: Duplicate '${Ut}' definition on '${ht.name||"(anonymous)"}'.`);
            ap.defineField(ht, At, bt, Ut, pt[Ut]), bt++
          }
          return tt
        },
        isDeprecated: (tt, pt) => !0 === tt[pt].deprecated,
        initialize(tt) {
          const pt = Object.getPrototypeOf(tt),
            ht = pt[Symbol.metadata];
          let Lt = tt[Symbol.metadata] ?? Object.create(null);
          if (pt !== sL && Lt === ht && (Lt = Object.create(null), ht)) {
            Object.setPrototypeOf(Lt, ht), Object.defineProperty(Lt, Ct, {
              value: ht[Ct],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== ht[lt] && (Object.defineProperty(Lt, lt, {
              value: [...ht[lt]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(Lt, Xt, {
              value: {
                ...ht[Xt]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const tt of cp) {
              const pt = ht[tt];
              void 0 !== pt && Object.defineProperty(Lt, tt, {
                value: [...pt],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(Lt, Bt, {
              value: {
                ...ht[Bt]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(tt, Symbol.metadata, {
            value: Lt,
            writable: !1,
            configurable: !0
          }), Lt
        },
        isValidInstance: tt => tt.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(tt.constructor[Symbol.metadata], Ct),
        getFields(tt) {
          const pt = tt[Symbol.metadata],
            ht = {};
          for (let Lt = 0; Lt <= pt[Ct]; Lt++) ht[pt[Lt].name] = pt[Lt].type;
          return ht
        },
        hasViewTagAtIndex: (tt, pt) => tt?.[lt]?.includes(pt),
        hasUnreliableAtIndex: (tt, pt) => tt?.[st]?.includes(pt),
        hasPatchOnlyAtIndex: (tt, pt) => tt?.[dt]?.includes(pt),
        hasFullStateOnlyAtIndex: (tt, pt) => tt?.[ut]?.includes(pt),
        hasStreamAtIndex: (tt, pt) => tt?.[Pt]?.includes(pt)
      },
      Ep = (tt, pt, ht) => tt(pt, ht);
    class Sp {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(tt) {
        this.ops = new Uint8Array(Math.max(tt + 1, 1))
      }
      record(tt, pt) {
        const ht = this.ops[tt];
        0 === ht ? this.ops[tt] = pt : (ht === Rt.DELETE || ht === Rt.ADD && pt === Rt.DELETE_AND_ADD) && (this.ops[tt] = Rt.DELETE_AND_ADD), tt < 32 ? this.dirtyLow |= 1 << tt : this.dirtyHigh |= 1 << tt - 32
      }
      recordDelete(tt, pt) {
        this.ops[tt] = pt, tt < 32 ? this.dirtyLow |= 1 << tt : this.dirtyHigh |= 1 << tt - 32
      }
      recordRaw(tt, pt) {
        this.record(tt, pt)
      }
      operationAt(tt) {
        const pt = this.ops[tt];
        return 0 === pt ? void 0 : pt
      }
      setOperationAt(tt, pt) {
        this.ops[tt] = pt
      }
      forEach(tt) {
        this.forEachWithCtx(tt, Ep)
      }
      forEachWithCtx(tt, pt) {
        let ht = this.dirtyLow,
          Lt = this.dirtyHigh;
        const Rt = this.ops;
        for (; 0 !== ht;) {
          const Lt = ht & -ht,
            At = 31 - Math.clz32(Lt);
          ht ^= Lt, pt(tt, At, Rt[At])
        }
        for (; 0 !== Lt;) {
          const ht = Lt & -Lt,
            At = 31 - Math.clz32(ht) + 32;
          Lt ^= ht, pt(tt, At, Rt[At])
        }
      }
      size() {
        return th(this.dirtyLow) + th(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Jp {
      pf = new Map;
      pureOps = [];
      record(tt, pt) {
        const ht = this.pf.get(tt);
        void 0 === ht ? this.pf.set(tt, pt) : (ht === Rt.DELETE || ht === Rt.ADD && pt === Rt.DELETE_AND_ADD) && this.pf.set(tt, Rt.DELETE_AND_ADD)
      }
      recordDelete(tt, pt) {
        this.pf.set(tt, pt)
      }
      recordRaw(tt, pt) {
        this.pf.set(tt, pt)
      }
      recordPure(tt) {
        this.pureOps.push([this.pf.size, tt])
      }
      operationAt(tt) {
        return this.pf.get(tt)
      }
      setOperationAt(tt, pt) {
        this.pf.has(tt) && this.pf.set(tt, pt)
      }
      forEach(tt) {
        this.forEachWithCtx(tt, Ep)
      }
      forEachWithCtx(tt, pt) {
        const ht = this.pureOps;
        if (ht.length > 0) {
          let Lt = 0,
            Rt = 0;
          for (const [At, bt] of this.pf) {
            for (; Lt < ht.length && ht[Lt][0] <= Rt;) {
              const Rt = ht[Lt++][1];
              pt(tt, -Rt, Rt)
            }
            pt(tt, At, bt), Rt++
          }
          for (; Lt < ht.length;) {
            const Rt = ht[Lt++][1];
            pt(tt, -Rt, Rt)
          }
        } else
          for (const [Lt, Rt] of this.pf) pt(tt, Lt, Rt)
      }
      size() {
        return this.pf.size + this.pureOps.length
      }
      has() {
        return this.pf.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.pf.clear(), this.pureOps.length = 0
      }
      shift(tt) {
        const pt = new Map;
        for (const [ht, Lt] of this.pf) pt.set(ht + tt, Lt);
        this.pf = pt
      }
    }

    function th(tt) {
      return 16843009 * ((tt = (858993459 & (tt -= tt >>> 1 & 1431655765)) + (tt >>> 2 & 858993459)) + (tt >>> 4) & 252645135) >>> 24
    }

    function ph(tt) {
      if (void 0 === tt) return 0;
      let pt = 0;
      for (let ht = 0, Lt = tt.length; ht < Lt; ht++) {
        const Lt = tt[ht];
        Lt < 32 && (pt |= 1 << Lt)
      }
      return pt
    }

    function hh(tt) {
      const pt = tt.constructor;
      if (Object.prototype.hasOwnProperty.call(pt, Dt)) return pt[Dt];
      const ht = pt[Symbol.metadata],
        Lt = ap.isValidInstance(tt),
        Rt = (ht?.[lt]?.length ?? 0) > 0,
        At = function(tt) {
          const pt = [],
            ht = [],
            Lt = [],
            Rt = [],
            At = tt?.[Ct];
          if (void 0 === At) return {
            names: pt,
            types: ht,
            tags: Lt,
            encoders: Rt
          };
          const bt = tt[Mt];
          for (let Ut = 0; Ut <= At; Ut++) {
            const At = tt[Ut];
            void 0 !== At ? (pt[Ut] = At.name, ht[Ut] = At.type, Lt[Ut] = At.tag, Rt[Ut] = bt?.[Ut]) : (pt[Ut] = void 0, ht[Ut] = void 0, Lt[Ut] = void 0, Rt[Ut] = void 0)
          }
          return {
            names: pt,
            types: ht,
            tags: Lt,
            encoders: Rt
          }
        }(ht),
        bt = Lt && !Rt ? void 0 : pt[mt],
        Ut = {
          encoder: pt[et],
          filter: bt,
          metadata: ht,
          isSchema: Lt,
          filterBitmask: Lt ? ph(ht?.[lt]) : 0,
          hasAnyFullStateOnly: (ht?.[ut]?.length ?? 0) > 0,
          hasAnyUnreliable: (ht?.[st]?.length ?? 0) > 0,
          hasAnyStream: (ht?.[Pt]?.length ?? 0) > 0,
          hasAnyView: Rt,
          fullStateOnlyBitmask: ph(ht?.[ut]),
          unreliableBitmask: ph(ht?.[st]),
          streamBitmask: ph(ht?.[Pt]),
          names: At.names,
          types: At.types,
          tags: At.tags,
          encoders: At.encoders
        };
      return Object.defineProperty(pt, Dt, {
        value: Ut,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Ut
    }

    function Lh(tt, pt) {
      if (void 0 !== tt.parentRef && pt(tt.parentRef, tt._parentIndex)) return !0;
      for (let ht = tt.extraParents; void 0 !== ht; ht = ht.next)
        if (pt(ht.ref, ht.index)) return !0;
      return !1
    }
    const Rh = (tt, pt) => {
        tt.isFieldUnreliable(pt) ? tt.ensureUnreliableRecorder().record(pt, Rt.ADD) : tt.record(pt, Rt.ADD)
      },
      Ah = (tt, pt) => tt(pt);

    function bh(tt, pt, ht) {
      const Lt = tt.refTarget;
      if (void 0 !== Lt[Kt]) {
        if (tt.isPatchOnly) return;
        if (Array.isArray(Lt.items)) {
          const tt = Lt.items;
          for (let Lt = 0, Rt = tt.length; Lt < Rt; Lt++) void 0 !== tt[Lt] && ht(pt, Lt)
        } else if (void 0 !== Lt.journal)
          for (const [tt, Rt] of Lt.journal.keyByIndex) Lt.$items.has(Rt) && ht(pt, tt);
        else if (void 0 !== Lt.$items)
          for (const tt of Lt.$items.keys()) ht(pt, tt)
      } else {
        const Rt = tt.metadata;
        if (!Rt) return;
        const At = Rt[Ct] ?? -1,
          bt = Rt[Wt],
          Ut = tt.encDescriptor.names;
        for (let tt = 0; tt <= At; tt++) {
          const Rt = Ut[tt];
          if (void 0 === Rt) continue;
          if (bt && bt.includes(tt)) continue;
          const At = Lt[Rt];
          void 0 !== At && null !== At && ht(pt, tt)
        }
      }
    }

    function Uh(tt, pt, ht, Lt) {
      ! function(tt, pt, ht) {
        if (!pt) return;
        const Lt = pt[ft],
          Rt = !Lt._isSchema;
        let At;
        Rt ? (pt = Lt.parent, ht = Lt.parentIndex, At = pt?.[ft].metadata) : At = Lt.metadata;
        const bt = (At?.[dt]?.includes(ht) ? Ch : 0) | (At?.[ut]?.includes(ht) ? jh : 0),
          Ut = Lt.flags & sh | bt,
          Gt = tt.flags;
        tt.flags = Gt | Ut;
        Ut & ~Gt & jh && (tt.reset(), tt.unreliableRecorder?.reset());
        const et = tt.root?.types;
        if (!et?.hasFilters) return;
        const kt = At?.[lt]?.includes(ht) ?? !1,
          mt = At?.[Pt]?.includes(ht) ?? !1,
          Tt = Lt.isFiltered || kt || mt;
        if (tt.isFiltered = Tt, mt && !Rt) {
          tt.isStreamCollection = !0;
          const pt = jp(tt.ref);
          if (void 0 === pt.priority) {
            const tt = ap.getStreamPriority(At, ht);
            void 0 !== tt && (pt.priority = tt)
          }
          tt.root?.registerStream(tt.ref)
        }
        if (Tt) {
          const pt = eh(tt);
          tt.isVisibilitySharedWithParent = Lt.isFiltered && pt && !mt && (!kt || Rt && At[ht].tag !== KL)
        }
      }(tt, pt, ht), tt.isFullStateOnly || (tt.has() && tt.root?.enqueueChangeTree(tt), tt.unreliableRecorder?.has() && tt.root?.enqueueUnreliable(tt), tt.has() || tt.unreliableRecorder?.has() || tt.root?.enqueueChangeTree(tt))
    }

    function Gh(tt) {
      const pt = tt.pendingFilterRefresh;
      for (let ht = 0; ht < pt.length; ht++) {
        const tt = pt[ht];
        0 !== (tt.flags & Xh) && kh(tt)
      }
      pt.length = 0
    }

    function eh(tt) {
      return tt._isSchema || "string" !== typeof tt.refTarget[Kt]
    }

    function kh(tt) {
      tt.flags &= ~Xh;
      const pt = tt.root;
      if (void 0 === pt || void 0 === tt.parentRef) return;
      const ht = eh(tt);
      let Lt = fh(tt, tt.parentRef, tt._parentIndex, ht);
      for (let At = tt.extraParents; void 0 !== At && Lt !== rh; At = At.next) Lt |= fh(tt, At.ref, At.index, ht);
      if (0 === Lt) return;
      tt.isVisibilitySharedWithParent = 0 !== (Lt & Oh);
      const Rt = 0 === (Lt & Th);
      Rt !== tt.isFiltered && (tt.isFiltered = Rt, Rt || tt.isFullStateOnly || (tt.forEachLiveWithCtx(tt, Rh), tt.has() && pt.enqueueChangeTree(tt), tt.unreliableRecorder?.has() && pt.enqueueUnreliable(tt)), tt.forEachChildWithCtx(tt, Kh))
    }
    const mh = 1,
      Th = 2,
      Oh = 4,
      rh = mh | Th | Oh;

    function fh(tt, pt, ht, Lt) {
      const Rt = pt[ft];
      if (Rt.root !== tt.root || ! function(tt, pt, ht) {
          const Lt = pt.refTarget;
          if (pt.isArray) {
            const pt = Lt.items,
              Rt = pt[ht];
            if (void 0 !== Rt && Rt[ft] === tt) return !0;
            for (let ht = 0, Lt = pt.length; ht < Lt; ht++) {
              const Lt = pt[ht];
              if (void 0 !== Lt && Lt[ft] === tt) return !0
            }
            return !1
          }
          const Rt = pt.getValue(ht);
          return void 0 !== Rt && Rt[ft] === tt
        }(tt, Rt, ht)) return 0;
      Rt.flags & Xh && kh(Rt);
      let At = mh;
      if (Rt._isSchema) {
        void 0 !== Rt.encDescriptor.tags[ht] || Rt.isFieldStream(ht) || (Rt.isFiltered ? Lt && (At |= Oh) : At |= Th)
      } else if (Rt.isFiltered) {
        if (Lt && !Rt.isStreamCollection) {
          const tt = Rt.parent?.[ft];
          (tt?._isSchema ? tt.encDescriptor.tags[Rt.parentIndex] : void 0) !== KL && (At |= Oh)
        }
      } else At |= Th;
      return At
    }
    const Kh = (tt, pt, ht) => {
      kh(pt)
    };

    function ih(tt, pt, ht, Lt) {
      if (tt.addParent(pt, Lt), !ht) return;
      const Rt = ht.add(tt);
      ht !== tt.root && (tt.root = ht, Uh(tt, pt, Lt));
      const At = pt?.[ft];
      if (void 0 !== At && void 0 !== At.subscribedViews && void 0 !== pt[Kt] && function(tt, pt, ht, Lt) {
          const Rt = tt.subscribedViews;
          if (void 0 === Rt) return;
          const At = tt.isStreamCollection,
            bt = At ? tt.ref : void 0,
            Ut = At ? void 0 : ht[ft];
          for (let Gt = 0, et = Rt.length; Gt < et; Gt++) {
            let tt = Rt[Gt];
            for (; 0 !== tt;) {
              const ht = tt & -tt;
              tt ^= ht;
              const et = 32 * Gt + (31 - Math.clz32(ht)),
                kt = Lt.activeViews.get(et),
                mt = kt?.deref();
              void 0 !== mt ? At ? Wp(bt, et, pt) : void 0 !== Ut && mt.markVisible(Ut) : Rt[Gt] &= ~ht
            }
          }
        }(At, Lt, tt.ref, ht), Rt) {
        let pt = Qh[Yh];
        void 0 === pt && (pt = {
          parentRef: void 0,
          root: void 0
        }, Qh[Yh] = pt), pt.parentRef = tt.ref, pt.root = ht, Yh++, oh(tt, pt, Bh), Yh--
      }
    }

    function qh(tt, pt, ht) {
      tt(pt, ht)
    }

    function oh(tt, pt, ht) {
      const Lt = tt.refTarget;
      if (Lt[Kt]) {
        if ("string" !== typeof Lt[Kt]) {
          const tt = Lt.items;
          if (void 0 !== tt)
            for (let Lt = 0, Rt = tt.length; Lt < Rt; Lt++) {
              const Rt = tt[Lt];
              Rt && ht(pt, Rt[ft], Lt)
            } else {
              const tt = Lt.$items,
                Rt = Lt._collectionIndexes;
              for (const Lt of tt.keys()) {
                const At = tt.get(Lt);
                At && ht(pt, At[ft], Rt?.[Lt] ?? Lt)
              }
            }
        }
      } else {
        const Rt = tt.metadata,
          At = Rt?.[jt];
        if (!At) return;
        const bt = tt.encDescriptor.names;
        for (let tt = 0, Ut = At.length; tt < Ut; tt++) {
          const Rt = At[tt],
            Ut = Lt[bt[Rt]];
          Ut && ht(pt, Ut[ft], Rt)
        }
      }
    }

    function Ih(tt, pt, ht) {
      pt.root !== tt ? pt.setRoot(tt) : tt.add(pt)
    }
    const Qh = [];
    let Yh = 0;

    function Bh(tt, pt, ht) {
      if (pt.root === tt.root) return tt.root.add(pt), void tt.root.moveNextToParent(pt);
      pt.setParent(tt.parentRef, tt.root, ht)
    }

    function Dh(tt, pt, ht) {
      const Lt = (3 & ht) << 3;
      return ht < 4 ? tt >>> Lt & 255 : pt >>> Lt & 255
    }
    const Mh = (tt, pt, ht) => tt(pt, ht);
    const Ch = 16,
      jh = 32,
      lh = 128,
      Xh = 256,
      sh = Ch | jh;
    class dh {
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
      set isFiltered(tt) {
        this.flags = tt ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(tt) {
        this.flags = tt ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(tt) {
        this.flags = tt ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(tt) {
        this.flags = tt ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Ch)
      }
      set isPatchOnly(tt) {
        this.flags = tt ? this.flags | Ch : this.flags & ~Ch
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & jh)
      }
      set isFullStateOnly(tt) {
        this.flags = tt ? this.flags | jh : this.flags & ~jh
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(tt) {
        this.flags = tt ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & lh)
      }
      set needsRestage(tt) {
        this.flags = tt ? this.flags | lh : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new Sp(this.metadata?.[Ct] ?? 0) : new Jp), this.unreliableRecorder
      }
      isFieldUnreliable(tt) {
        const pt = this.encDescriptor;
        return !!pt.hasAnyUnreliable && (tt < 32 ? 0 !== (pt.unreliableBitmask & 1 << tt) : ap.hasUnreliableAtIndex(this.metadata, tt))
      }
      isFieldFullStateOnly(tt) {
        if (this.isFullStateOnly) return !0;
        const pt = this.encDescriptor;
        return !!pt.hasAnyFullStateOnly && (tt < 32 ? 0 !== (pt.fullStateOnlyBitmask & 1 << tt) : ap.hasFullStateOnlyAtIndex(this.metadata, tt))
      }
      isFieldStream(tt) {
        const pt = this.encDescriptor;
        return !!pt.hasAnyStream && (tt < 32 ? 0 !== (pt.streamBitmask & 1 << tt) : ap.hasStreamAtIndex(this.metadata, tt))
      }
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        this.ref = tt, this.refTarget = pt;
        const ht = hh(tt);
        this.encDescriptor = ht, this.metadata = ht.metadata;
        const Lt = ht.isSchema;
        if (this._isSchema = Lt, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, Lt) {
          const tt = this.metadata?.[Ct] ?? 0;
          tt > 7 && (this.ops = new Uint8Array(tt + 1))
        } else this.collDirty = new Map
      }
      _opAt(tt) {
        const pt = this.ops;
        if (void 0 !== pt) return pt[tt];
        const ht = (3 & tt) << 3;
        return tt < 4 ? this.opsLow >>> ht & 255 : this.opsHigh >>> ht & 255
      }
      _opPut(tt, pt) {
        const ht = this.ops;
        if (void 0 !== ht) return void(ht[tt] = pt);
        const Lt = (3 & tt) << 3,
          Rt = ~(255 << Lt);
        tt < 4 ? this.opsLow = this.opsLow & Rt | pt << Lt : this.opsHigh = this.opsHigh & Rt | pt << Lt
      }
      _markDirty(tt) {
        tt < 32 ? this.dirtyLow |= 1 << tt : this.dirtyHigh |= 1 << tt - 32
      }
      record(tt, pt) {
        if (this._isSchema) {
          const ht = this._opAt(tt);
          0 === ht ? this._opPut(tt, pt) : (ht === Rt.DELETE || ht === Rt.ADD && pt === Rt.DELETE_AND_ADD) && this._opPut(tt, Rt.DELETE_AND_ADD), this._markDirty(tt)
        } else {
          const ht = this.collDirty,
            Lt = ht.get(tt);
          let At;
          At = void 0 === Lt ? pt : Lt === Rt.DELETE || Lt === Rt.ADD && pt === Rt.DELETE_AND_ADD ? Rt.DELETE_AND_ADD : Lt, ht.set(tt, At)
        }
      }
      recordDelete(tt, pt) {
        this._isSchema ? (this._opPut(tt, pt), this._markDirty(tt)) : this.collDirty.set(tt, pt)
      }
      recordRaw(tt, pt) {
        this._isSchema ? (this._opPut(tt, pt), this._markDirty(tt)) : this.collDirty.set(tt, pt)
      }
      recordPure(tt) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, tt])
      }
      operationAt(tt) {
        if (this._isSchema) {
          const pt = this._opAt(tt);
          return 0 === pt ? void 0 : pt
        }
        return this.collDirty.get(tt)
      }
      setOperationAt(tt, pt) {
        if (this._isSchema) this._opPut(tt, pt);
        else {
          const ht = this.collDirty;
          ht.has(tt) && ht.set(tt, pt)
        }
      }
      forEach(tt) {
        this.forEachWithCtx(tt, Mh)
      }
      forEachWithCtx(tt, pt) {
        if (this._isSchema) {
          let ht = this.dirtyLow,
            Lt = this.dirtyHigh;
          const Rt = this.ops;
          if (void 0 !== Rt) {
            for (; 0 !== ht;) {
              const Lt = ht & -ht,
                At = 31 - Math.clz32(Lt);
              ht ^= Lt, pt(tt, At, Rt[At])
            }
            for (; 0 !== Lt;) {
              const ht = Lt & -Lt,
                At = 31 - Math.clz32(ht) + 32;
              Lt ^= ht, pt(tt, At, Rt[At])
            }
          } else {
            const Lt = this.opsLow,
              Rt = this.opsHigh;
            for (; 0 !== ht;) {
              const At = ht & -ht,
                bt = 31 - Math.clz32(At);
              ht ^= At, pt(tt, bt, Dh(Lt, Rt, bt))
            }
          }
          return
        }
        const ht = this.collDirty,
          Lt = this.collPureOps;
        if (void 0 !== Lt && Lt.length > 0) {
          let Rt = 0,
            At = 0;
          for (const [bt, Ut] of ht) {
            for (; Rt < Lt.length && Lt[Rt][0] <= At;) {
              const ht = Lt[Rt++][1];
              pt(tt, -ht, ht)
            }
            pt(tt, bt, Ut), At++
          }
          for (; Rt < Lt.length;) {
            const ht = Lt[Rt++][1];
            pt(tt, -ht, ht)
          }
        } else
          for (const [Rt, At] of ht) pt(tt, Rt, At)
      }
      size() {
        return this._isSchema ? th(this.dirtyLow) + th(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(tt, pt) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const ht = this.collDirty,
          Lt = new Map,
          At = !this.paused && !this.isFullStateOnly;
        if (tt > 0)
          for (const [Rt, bt] of ht) Rt < tt && Lt.set(Rt, bt);
        if (At)
          for (let bt = 0; bt < pt; bt++) Lt.set(tt + bt, Rt.ADD);
        for (const [Rt, bt] of ht) Rt >= tt && Lt.set(Rt + pt, bt);
        this.collDirty = Lt, At && this.root?.enqueueChangeTree(this)
      }
      removeAt(tt, pt) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const ht = this.collDirty,
          Lt = tt + pt;
        let Rt = !1;
        for (const bt of ht.keys())
          if (bt >= Lt) {
            Rt = !0;
            break
          } if (!Rt) {
          for (let pt = tt; pt < Lt; pt++) ht.delete(pt);
          return
        }
        const At = new Map;
        for (const [bt, Ut] of ht) bt < tt ? At.set(bt, Ut) : bt >= Lt && At.set(bt - pt, Ut);
        this.collDirty = At
      }
      unshift(tt) {
        this.insertAt(0, tt)
      }
      setRoot(tt) {
        ! function(tt, pt) {
          tt.root = pt;
          const ht = pt.add(tt);
          Uh(tt, tt.parent, tt.parentIndex), ht && oh(tt, pt, Ih)
        }(this, tt)
      }
      setParent(tt, pt, ht) {
        ih(this, tt, pt, ht)
      }
      forEachChild(tt) {
        oh(this, tt, qh)
      }
      forEachChildWithCtx(tt, pt) {
        oh(this, tt, pt)
      }
      forEachLive(tt) {
        bh(this, tt, Ah)
      }
      forEachLiveWithCtx(tt, pt) {
        bh(this, tt, pt)
      }
      operation(tt) {
        this.paused || this.isFullStateOnly || (this.recordPure(tt), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(tt, pt, ht) {
        if (!this.paused && !this.isFieldFullStateOnly(tt)) {
          if (this.isFieldUnreliable(tt) && !this.isNew) {
            const Lt = this.ensureUnreliableRecorder();
            return ht ? Lt.recordRaw(tt, pt) : Lt.record(tt, pt), void this.root?.enqueueUnreliable(this)
          }
          ht ? this.recordRaw(tt, pt) : this.record(tt, pt), this.root?.enqueueChangeTree(this)
        }
      }
      change(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt.ADD;
        this._routeAndRecord(tt, pt, !1)
      }
      indexedOperation(tt, pt) {
        this._routeAndRecord(tt, pt, !0)
      }
      getChange(tt) {
        return this.operationAt(tt)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(tt) {
        const pt = this.paused;
        this.paused = !0;
        try {
          return tt()
        } finally {
          this.paused = pt
        }
      }
      markDirty(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt.ADD;
        const ht = this.paused;
        this.paused = !1;
        try {
          this.change(tt, pt)
        } finally {
          this.paused = ht
        }
      }
      getValue(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[Tt](tt, pt)
      }
      delete(tt, pt) {
        if (void 0 === tt) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${tt}'`)
          } catch (UR) {
            console.warn(UR)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(tt)) return this.getValue(tt);
        const ht = this.isFieldUnreliable(tt) && !this.isNew;
        ht ? this.ensureUnreliableRecorder().recordDelete(tt, pt ?? Rt.DELETE) : this.recordDelete(tt, pt ?? Rt.DELETE);
        const Lt = this.getValue(tt);
        return Lt && Lt[ft] && this.root?.remove(Lt[ft]), ht ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), Lt
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[qt]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[qt]?.()
      }
      discard() {
        this._isSchema || this.refTarget[qt]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const tt = tt => {
          if (tt < 0) return;
          const pt = this.getValue(tt);
          pt && pt[ft] && pt[ft].discardAll()
        };
        this.forEach(tt), this.unreliableRecorder?.forEach(tt), this.discard()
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
      addParent(tt, pt) {
        ! function(tt, pt, ht) {
          if (tt.parentRef) {
            if (tt.parentRef[ft] === pt[ft]) return void(tt._parentIndex = ht);
            if (Lh(tt, ((tt, ht) => tt[ft] === pt[ft]))) return void(tt._parentIndex = ht)
          }
          void 0 === tt.parentRef ? (tt.parentRef = pt, tt._parentIndex = ht) : (tt.extraParents = {
            ref: tt.parentRef,
            index: tt._parentIndex,
            next: tt.extraParents
          }, tt.parentRef = pt, tt._parentIndex = ht)
        }(this, tt, pt)
      }
      setParentIndex(tt, pt) {
        ! function(tt, pt, ht) {
          if (void 0 !== tt.extraParents)
            if (tt.parentRef[ft] !== pt[ft]) {
              for (let Lt = tt.extraParents; void 0 !== Lt; Lt = Lt.next)
                if (Lt.ref[ft] === pt[ft]) return void(Lt.index = ht)
            } else tt._parentIndex = ht;
          else tt._parentIndex = ht
        }(this, tt, pt)
      }
      removeParent() {
        return function(tt, pt) {
          if (tt.parentRef && tt.parentRef[ft] === pt[ft]) return tt.extraParents ? (tt.parentRef = tt.extraParents.ref, tt._parentIndex = tt.extraParents.index, tt.extraParents = tt.extraParents.next) : (tt.parentRef = void 0, tt._parentIndex = void 0), !0;
          let ht = tt.extraParents,
            Lt = null;
          for (; ht;) {
            if (ht.ref[ft] === pt[ft]) return Lt ? Lt.next = ht.next : tt.extraParents = ht.next, !0;
            Lt = ht, ht = ht.next
          }
          return void 0 === tt.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(tt) {
        return function(tt, pt) {
          if (void 0 !== tt.parentRef && pt(tt.parentRef, tt._parentIndex)) return {
            ref: tt.parentRef,
            index: tt._parentIndex
          };
          for (let ht = tt.extraParents; void 0 !== ht; ht = ht.next)
            if (pt(ht.ref, ht.index)) return {
              ref: ht.ref,
              index: ht.index
            }
        }(this, tt)
      }
      hasParent(tt) {
        return Lh(this, tt)
      }
      indexInParent(tt) {
        return function(tt, pt) {
          if (tt.parentRef && tt.parentRef[ft] === pt[ft]) return tt._parentIndex;
          for (let ht = tt.extraParents; void 0 !== ht; ht = ht.next)
            if (ht.ref[ft] === pt[ft]) return ht.index
        }(this, tt)
      }
      getAllParents() {
        return function(tt) {
          const pt = [];
          tt.parentRef && pt.push({
            ref: tt.parentRef,
            index: tt._parentIndex
          });
          let ht = tt.extraParents;
          for (; ht;) pt.push({
            ref: ht.ref,
            index: ht.index
          }), ht = ht.next;
          return pt
        }(this)
      }
    }
    class Wh {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(tt) {
        this.ref = tt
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
      untracked(tt) {
        return tt()
      }
      markDirty() {}
      forEachChild(tt) {
        const pt = this.ref;
        if (pt[Kt]) {
          if ("string" !== typeof pt[Kt])
            for (const [ht, Lt] of pt.entries()) Lt && tt(Lt[ft], pt._collectionIndexes?.[ht] ?? ht);
          return
        }
        const ht = pt.constructor,
          Lt = ht?.[Symbol.metadata];
        if (!Lt) return;
        const Rt = Lt[jt] ?? [];
        for (let At = 0; At < Rt.length; At++) {
          const ht = Rt[At],
            bt = pt[Lt[ht].name];
          bt && tt(bt[ft], ht)
        }
      }
      forEachChildWithCtx(tt, pt) {
        this.forEachChild(((ht, Lt) => pt(tt, ht, Lt)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function uh(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
      var ht;
      Object.defineProperty(tt, ft, {
        value: (ht = pt, new Wh(ht)),
        enumerable: !1,
        writable: !0
      })
    }

    function Ph(tt, pt, ht, Lt, At, bt, Gt) {
      void 0 !== Gt ? Gt(pt, Lt, bt) : "string" === typeof ht ? hp[ht]?.(pt, Lt, bt) : null != ht[Symbol.metadata] ? (hp.number(pt, Lt[Ut], bt), (At & Rt.ADD) === Rt.ADD && tt.tryEncodeTypeId(pt, ht, Lt.constructor, bt)) : hp.number(pt, Lt[Ut], bt)
    }
    const gh = function(tt, pt, ht, Lt, At, bt, Ut, Gt) {
        if (pt[bt.offset++] = 255 & (Lt | At), At === Rt.DELETE) return;
        const et = ht.encDescriptor,
          kt = ht.ref,
          mt = kt[Qt][Lt] ?? kt[et.names[Lt]];
        Ph(tt, pt, et.types[Lt], mt, At, bt, et.encoders[Lt])
      },
      Fh = function(tt, pt, ht, Lt, At, bt) {
        if (pt[bt.offset++] = 255 & At, hp.number(pt, Lt, bt), At === Rt.DELETE) return;
        const Ut = ht.ref;
        if ((At & Rt.ADD) === Rt.ADD) {
          const tt = Ut.$indexes.get(Lt);
          hp.string(pt, tt, bt)
        }
        Ph(tt, pt, Ut[Kt], Ut[Tt](Lt), At, bt)
      },
      nh = function(tt, pt, ht, Lt, At, bt) {
        if (pt[bt.offset++] = 255 & At, hp.number(pt, Lt, bt), At === Rt.DELETE) return;
        const Ut = ht.ref;
        Ph(tt, pt, Ut[Kt], Ut[Tt](Lt), At, bt)
      },
      vh = function(tt, pt, ht, Lt, At, bt) {
        const Ut = ht.ref;
        (At & Rt.ADD) === Rt.ADD && "function" === typeof Ut.set ? Fh(tt, pt, ht, Lt, At, bt) : nh(tt, pt, ht, Lt, At, bt)
      },
      Zh = function(tt, pt, ht, Lt, At, bt, Gt, et) {
        const kt = ht.refTarget,
          mt = kt[Kt],
          Ot = "string" !== typeof mt;
        let rt;
        if (et && ht.isFiltered && Ot) {
          const tt = kt.tmpItems[Lt];
          if (!tt) return;
          if (rt = tt[Ut], At === Rt.DELETE) At = Rt.DELETE_BY_REFID;
          else if ((At & Rt.ADD) === Rt.ADD) At = Rt.ADD_BY_REFID;
          else if ((At & Rt.MOVE) === Rt.MOVE) return
        } else if (At === Rt.DELETE && Ot) {
          const tt = kt.tmpItems[Lt];
          if (!tt) return;
          rt = tt[Ut], At = Rt.DELETE_BY_REFID
        } else rt = Lt;
        if (pt[bt.offset++] = 255 & At, hp.number(pt, rt, bt), At === Rt.DELETE || At === Rt.DELETE_BY_REFID) return;
        Ph(tt, pt, mt, kt[Tt](Lt, Gt), At, bt)
      };

    function yh(tt, pt, ht, Lt, At, bt, Gt) {
      const et = tt.resyncVisited;
      let kt = et.get(tt.currentRefId);
      if (void 0 === kt && et.set(tt.currentRefId, kt = new Set), kt.add(Lt), void 0 !== At && ht === Rt.ADD && At !== bt) {
        const ht = At[Ut];
        void 0 !== ht && (tt.root.removeRef(ht), Gt?.push({
          ref: pt,
          refId: tt.currentRefId,
          op: Rt.DELETE,
          dynamicIndex: Lt,
          value: void 0,
          previousValue: At
        }))
      }
    }

    function Nh(tt, pt, ht, Lt) {
      const Rt = pt[Ut];
      if (void 0 === Rt || ht.has(Rt)) return;
      ht.add(Rt);
      const At = pt.constructor[Symbol.metadata],
        bt = At?.[jt];
      if (void 0 === bt) return;
      const Gt = At[dt];
      for (let Ut = 0; Ut < bt.length; Ut++) {
        const Rt = bt[Ut];
        if (void 0 !== Gt && Gt.includes(Rt)) continue;
        const et = At[Rt],
          kt = pt[et.name];
        kt && (sL.is(et.type) ? Nh(tt, kt, ht, Lt) : wh(tt, kt, ht, Lt))
      }
    }

    function wh(tt, pt, ht, Lt) {
      const At = pt[it] ?? pt,
        bt = At[Ut];
      if (void 0 === bt || ht.has(bt)) return;
      ht.add(bt);
      const Gt = tt.resyncVisited.get(bt);
      if (void 0 === Gt) return;
      const et = tt.root;
      At[rt](Gt, ((tt, ht) => {
        Lt?.push({
          ref: pt,
          refId: bt,
          op: Rt.DELETE,
          dynamicIndex: ht,
          value: void 0,
          previousValue: tt
        });
        const At = tt?.[Ut];
        void 0 !== At && et.removeRef(At)
      }), (pt => {
        sL.isSchema(pt) && Nh(tt, pt, ht, Lt)
      }))
    }
    const xh = 1,
      Hh = 2,
      Vh = 3,
      ch = 4,
      zh = 5;

    function ah(tt, pt, ht, Lt, At, bt, Gt, et, kt) {
      const mt = tt.root;
      let Tt;
      if ((pt & Rt.DELETE) === Rt.DELETE) {
        const tt = At?.[Ut];
        void 0 !== tt && mt.removeRef(tt), pt !== Rt.DELETE_AND_ADD && ht[Ot](Lt), Tt = void 0
      }
      if (pt === Rt.DELETE);
      else if ("string" === typeof bt) Tt = Ip[bt](Gt, et);
      else if (np(bt)) Tt = function(tt, pt, ht) {
        return Zp(tt, (0, Ip[tt.wire])(pt, ht))
      }(bt.quantized, Gt, et);
      else if (sL.is(bt)) {
        const ht = Ip.number(Gt, et);
        if (Tt = mt.refs.get(ht), (pt & Rt.ADD) === Rt.ADD) {
          const Lt = tt.getInstanceType(Gt, et, bt);
          Tt || (Tt = tt.createInstanceOfType(Lt)), mt.addRef(ht, Tt, Tt !== At || pt === Rt.DELETE_AND_ADD && Tt === At)
        }
      } else {
        const ht = (rt = Object.keys(bt)[0], Qp[rt]),
          Lt = Ip.number(Gt, et);
        null !== tt.resyncVisited && function(tt, pt) {
          const ht = tt.resyncVisited;
          ht.has(pt) || ht.set(pt, new Set)
        }(tt, Lt);
        const Ot = mt.refs.has(Lt) ? At || mt.refs.get(Lt) : ht.constructor.initializeForDecoder();
        if (Tt = Ot.clone(!0), Tt[Kt] = Object.values(bt)[0], At) {
          let tt = At[Ut];
          if (void 0 !== tt && Lt !== tt) {
            (pt & Rt.DELETE) !== Rt.DELETE && mt.removeRef(tt);
            const ht = At.entries();
            let Lt;
            for (;
              (Lt = ht.next()) && !Lt.done;) {
              const [pt, ht] = Lt.value;
              "object" === typeof ht && (tt = ht[Ut]), kt?.push({
                ref: At,
                refId: tt,
                op: Rt.DELETE,
                field: pt,
                value: void 0,
                previousValue: ht
              })
            }
          }
        }
        mt.addRef(Lt, Tt, Ot !== At || pt === Rt.DELETE_AND_ADD && Ot === At)
      }
      var rt;
      return Tt
    }
    const Eh = function(tt, pt, ht, Lt, Rt) {
        const At = pt[ht.offset++],
          bt = Lt.constructor[Symbol.metadata],
          Ut = At >> 6 << 6,
          Gt = At % (Ut || 255),
          et = bt[Gt];
        if (void 0 === et) return console.warn("@colyseus/schema: field not defined at", {
          index: Gt,
          ref: Lt.constructor.name,
          metadata: bt
        }), -1;
        const kt = !0 === et.deprecated,
          mt = kt ? void 0 : Lt[Tt](Gt),
          Ot = ah(tt, Ut, Lt, Gt, mt, et.type, pt, ht, Rt);
        kt || (null !== Ot && void 0 !== Ot && (Lt[et.name] = Ot), mt !== Ot && Rt?.push({
          ref: Lt,
          refId: tt.currentRefId,
          op: Ut,
          field: et.name,
          value: Ot,
          previousValue: mt
        }))
      },
      Sh = function(tt, pt, ht, Lt, At) {
        const bt = Lt[it] ?? Lt,
          Ut = pt[ht.offset++];
        if (Ut === Rt.CLEAR) return tt.removeChildRefs(bt, At), void bt.clear();
        const Gt = Ip.number(pt, ht),
          et = bt[Kt],
          kt = bt.constructor.COLLECTION_KIND;
        let mt;
        (Ut & Rt.ADD) === Rt.ADD ? kt === xh ? (mt = Ip.string(pt, ht), bt.setIndex(Gt, mt)) : mt = Gt : mt = bt.getIndex(Gt);
        const Ot = bt[Tt](Gt),
          rt = ah(tt, Ut, Lt, Gt, Ot, et, pt, ht, At);
        if (null !== tt.resyncVisited && yh(tt, Lt, Ut, mt, Ot, rt, At), null !== rt && void 0 !== rt) switch (kt) {
          case xh:
            bt.$items.set(mt, rt);
            break;
          case Hh:
            bt.$setAt(Gt, rt, null !== tt.resyncVisited && Ut === Rt.ADD ? Rt.REPLACE : Ut);
            break;
          case Vh:
          case ch:
          case zh:
            bt.$items.has(Gt) || (bt.$items.set(Gt, rt), "number" === typeof bt.$refId && Gt >= bt.$refId && (bt.$refId = Gt + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${bt.constructor?.name} \u2014 item at index ${Gt} was not stored.`)
        }
        Ot !== rt && At?.push({
          ref: Lt,
          refId: tt.currentRefId,
          op: Ut,
          dynamicIndex: mt,
          value: rt,
          previousValue: Ot
        })
      },
      Jh = function(tt, pt, ht, Lt, At) {
        const bt = Lt[it] ?? Lt;
        let Ut, Gt = pt[ht.offset++];
        if (Gt === Rt.CLEAR) return tt.removeChildRefs(bt, At), void bt.clear();
        if (Gt === Rt.REVERSE) return void bt.items.reverse();
        if (Gt === Rt.DELETE_BY_REFID) {
          const Gt = Ip.number(pt, ht),
            et = tt.root.refs.get(Gt);
          if (void 0 === et) return;
          if (tt.root.removeRef(Gt), Ut = bt.findIndex((tt => tt === et)), -1 === Ut) return;
          return bt[Ot](Ut), void At?.push({
            ref: Lt,
            refId: tt.currentRefId,
            op: Rt.DELETE,
            dynamicIndex: Ut,
            value: void 0,
            previousValue: et
          })
        }
        if (Gt === Rt.ADD_BY_REFID) {
          const Lt = Ip.number(pt, ht),
            Rt = tt.root.refs.get(Lt);
          Rt && (Ut = bt.findIndex((tt => tt === Rt))), -1 !== Ut && void 0 !== Ut || (Ut = bt.length)
        } else Ut = Ip.number(pt, ht);
        const et = bt[Kt];
        let kt = Ut;
        const mt = bt.items[Ut],
          Tt = ah(tt, Gt, Lt, Ut, mt, et, pt, ht, At);
        null !== tt.resyncVisited && yh(tt, Lt, Gt, Ut, mt, Tt, At), null !== Tt && void 0 !== Tt && Tt !== mt && bt.$setAt(Ut, Tt, null !== tt.resyncVisited && Gt === Rt.ADD ? Rt.REPLACE : Gt), mt !== Tt && At?.push({
          ref: Lt,
          refId: tt.currentRefId,
          op: Gt,
          dynamicIndex: kt,
          value: Tt,
          previousValue: mt
        })
      };
    class tL extends Error {}

    function pL(tt, pt, ht, Lt) {
      if (!(tt instanceof pt)) throw new tL(`a '${pt.name}' was expected, but '${tt&&tt.constructor.name}' was provided in ${ht.constructor.name}#${Lt}`)
    }
    const hL = (tt, pt) => {
        const ht = tt.toString(),
          Lt = pt.toString();
        return ht < Lt ? -1 : ht > Lt ? 1 : 0
      },
      LL = {
        get: (tt, pt) => "symbol" === typeof pt || isNaN(pt) ? Reflect.get(tt, pt) : tt.items[pt],
        set: (tt, pt, ht) => {
          if ("symbol" !== typeof pt && !isNaN(pt)) {
            if (void 0 === ht || null === ht) tt.$deleteAt(pt);
            else {
              let Lt;
              if (ht[ft]) {
                pL(ht, tt[Kt], tt, pt);
                const At = tt.items[pt];
                tt.isMovingItems ? (Lt = tt.$wireIndex(Number(pt)), void 0 !== At ? ht[ft].isNew ? tt[ft].indexedOperation(Lt, Rt.MOVE_AND_ADD) : (tt[ft].getChange(Lt) & Rt.DELETE) === Rt.DELETE ? tt[ft].indexedOperation(Lt, Rt.DELETE_AND_MOVE) : tt[ft].indexedOperation(Lt, Rt.MOVE) : ht[ft].isNew && tt[ft].indexedOperation(Lt, Rt.ADD), ht[ft].setParent(tt, tt[ft].root, Lt)) : Lt = tt.$changeAt(Number(pt), ht), void 0 !== At && At[ft].root?.remove(At[ft])
              } else Lt = tt.$changeAt(Number(pt), ht);
              tt.items[pt] = ht, void 0 !== Lt && (tt.tmpItems[Lt] = ht)
            }
            return !0
          }
          return Reflect.set(tt, pt, ht)
        },
        deleteProperty: (tt, pt) => ("number" === typeof pt ? tt.$deleteAt(pt) : delete tt[pt], !0),
        has: (tt, pt) => "symbol" === typeof pt || isNaN(Number(pt)) ? Reflect.has(tt, pt) : Reflect.has(tt.items, pt)
      };
    class RL {
      [ft];
      [Ut];
      [it];
      [Kt];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[et] = Zh;
      static[kt] = Jh;
      static COLLECTION_KIND = Hh;
      static[mt](tt, pt, ht) {
        if (!ht) return !0;
        const Lt = tt[it] ?? tt;
        return "string" === typeof Lt[Kt] || ht.isChangeTreeVisible(Lt.tmpItems[pt]?.[ft])
      }
      static is(tt) {
        return Array.isArray(tt) || void 0 !== tt.array
      }
      static from(tt) {
        return new RL(...Array.from(tt))
      }
      constructor() {
        this[Kt] = void 0, this[it] = this;
        const tt = new Proxy(this, LL);
        return Object.defineProperty(this, ft, {
          value: new dh(tt, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), tt
      }
      static initializeForDecoder() {
        const tt = Object.create(RL.prototype);
        tt.items = [], tt.isMovingItems = !1, tt._needsCompaction = !1, tt[Kt] = void 0, tt[it] = tt;
        const pt = new Proxy(tt, LL);
        return uh(tt, pt), pt
      }
      set length(tt) {
        0 === tt ? this.clear() : tt < this.items.length ? this.splice(tt, this.length - tt) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[ft].pause()
      }
      resumeTracking() {
        this[ft].resume()
      }
      untracked(tt) {
        return this[ft].untracked(tt)
      }
      get isTrackingPaused() {
        return this[ft].paused
      }
      push() {
        const tt = this[it],
          pt = tt.items,
          ht = tt.tmpItems,
          Lt = tt[ft],
          At = tt[Kt];
        let bt = ht.length;
        for (let Ut = 0, Gt = arguments.length; Ut < Gt; Ut++, bt++) {
          const Gt = Ut < 0 || arguments.length <= Ut ? void 0 : arguments[Ut];
          if (void 0 === Gt || null === Gt) return;
          "object" === typeof Gt && At && pL(Gt, At, tt, Ut), Lt.indexedOperation(bt, Rt.ADD), pt.push(Gt), ht.push(Gt), Gt[ft]?.setParent(this, Lt.root, bt)
        }
        return bt
      }
      pop() {
        const tt = this[it],
          pt = tt.tmpItems,
          ht = tt.deletedIndexes;
        let Lt = -1;
        for (let At = pt.length - 1; At >= 0; At--)
          if (!0 !== ht[At]) {
            Lt = At;
            break
          } if (Lt < 0) return;
        const Rt = tt.$isUnsentAdd(Lt);
        return tt[ft].delete(Lt), Rt ? tt.$cancelAdd(Lt) : ht[Lt] = !0, tt.items.pop()
      }
      at(tt) {
        return tt < 0 && (tt += this.length), this.items[tt]
      }
      $wireIndex(tt) {
        const pt = this.deletedIndexes;
        if (0 === pt.length) return tt;
        const ht = this.tmpItems;
        let Lt = 0;
        for (let Rt = 0; Rt < ht.length; Rt++)
          if (!0 !== pt[Rt]) {
            if (Lt === tt) return Rt;
            Lt++
          } return ht.length + (tt - Lt)
      }
      $isUnsentAdd(tt) {
        const pt = this[ft];
        return 0 === (576 & pt.flags) && !pt.paused && "string" !== typeof this[Kt] && pt.operationAt(tt) === Rt.ADD
      }
      $cancelAdd(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ht = this[ft],
          Lt = this.tmpItems[tt];
        this.tmpItems.splice(tt, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(tt, 1), ht.removeAt(tt, 1);
        const Rt = Lt?.[ft];
        void 0 !== Rt && void 0 === Rt.root && Rt.removeParent(this), pt && this.$reindexChildren(tt)
      }
      $reindexChildren(tt, pt) {
        if (!this[ft].hasFilteredFields) return;
        if ("string" === typeof this[Kt]) return;
        const ht = this.tmpItems,
          Lt = ht.length;
        if (void 0 !== pt)
          for (; tt < Lt && ht[tt] === pt[tt];) tt++;
        for (let Rt = tt; Rt < Lt; Rt++) ht[Rt]?.[ft]?.setParentIndex(this, Rt)
      }
      $changeAt(tt, pt) {
        if (void 0 === pt || null === pt) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[tt] === pt) return;
        const ht = void 0 !== this.items[tt] ? "object" === typeof pt ? Rt.DELETE_AND_ADD : Rt.REPLACE : Rt.ADD,
          Lt = this.$wireIndex(tt),
          At = this[ft];
        return At.change(Lt, ht), pt[ft]?.setParent(this, At.root, Lt), Lt
      }
      $deleteAt(tt, pt) {
        this[ft].delete(this.$wireIndex(tt), pt)
      }
      $setAt(tt, pt, ht) {
        ht === Rt.ADD && void 0 !== this.items[tt] ? this.items.splice(tt, 0, pt) : ht === Rt.DELETE_AND_MOVE ? (this.items.splice(tt, 1), this.items[tt] = pt) : (tt > this.items.length && (this._needsCompaction = !0), this.items[tt] = pt)
      }
      clear() {
        const tt = this[it];
        if (0 === tt.items.length) return;
        const pt = tt[ft];
        pt.forEachChild(((tt, ht) => {
          pt.root?.remove(tt)
        })), pt.discard(), pt.operation(Rt.CLEAR), tt.items.length = 0, tt.tmpItems.length = 0
      } [ot]() {
        const tt = this[it] ?? this,
          pt = tt[ft];
        if (pt.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const ht = tt.items;
        for (let Lt = 0; Lt < ht.length; Lt++) ht[Lt]?.[ot]?.();
        tt.items.length = 0, tt.tmpItems.length = 0, tt.deletedIndexes.length = 0, pt.recycle(), tt[Ut] = void 0
      }
      concat() {
        return new RL(...this.items.concat(...arguments))
      }
      join(tt) {
        return this.items.join(tt)
      }
      reverse() {
        const tt = this[it],
          pt = tt[ft];
        if (pt.has() || tt.deletedIndexes.length > 0) {
          const pt = tt.items.slice().reverse();
          return this.clear(), this.push(...pt), this
        }
        return pt.operation(Rt.REVERSE), tt.items.reverse(), tt.tmpItems.reverse(), tt.$reindexChildren(0), this
      }
      shift() {
        const tt = this[it],
          pt = tt.items;
        if (0 === pt.length) return;
        const ht = tt[ft],
          Lt = tt.deletedIndexes;
        let At = 0;
        for (; !0 === Lt[At];) At++;
        const bt = tt.$isUnsentAdd(At);
        return ht.delete(At, Rt.DELETE), bt ? tt.$cancelAdd(At) : Lt[At] = !0, pt.shift()
      }
      slice(tt, pt) {
        const ht = new RL;
        return ht.push(...this.items.slice(tt, pt)), ht
      }
      sort() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hL;
        const pt = this[it];
        pt.isMovingItems = !0;
        const ht = pt[ft];
        return pt.items.sort(tt).forEach(((tt, pt) => ht.change(pt, Rt.REPLACE))), pt.tmpItems.sort(tt), pt.$reindexChildren(0), pt.isMovingItems = !1, this
      }
      splice(tt, pt) {
        const ht = this[it],
          Lt = ht[ft],
          At = ht.items,
          bt = ht.tmpItems,
          Ut = ht.deletedIndexes,
          Gt = At.length,
          et = bt.length;
        for (var kt = arguments.length, mt = new Array(kt > 2 ? kt - 2 : 0), Tt = 2; Tt < kt; Tt++) mt[Tt - 2] = arguments[Tt];
        const Ot = mt.length,
          rt = [];
        for (let Rt = 0; Rt < et; Rt++) !0 !== Ut[Rt] && rt.push(Rt);
        let Kt;
        if (Gt > tt) {
          void 0 === pt && (pt = Gt - tt);
          for (let At = tt; At < tt + pt; At++) {
            const tt = rt[At],
              pt = ht.$isUnsentAdd(tt);
            Lt.delete(tt, Rt.DELETE), pt ? (Kt ??= []).push(tt) : Ut[tt] = !0
          }
        } else pt = 0;
        if (Ot > 0) {
          const At = rt[tt] ?? Gt,
            et = Math.min(Ot, pt);
          for (let tt = 0; tt < et; tt++) {
            const pt = At + tt;
            let ht;
            const Gt = void 0 !== Kt ? Kt.indexOf(pt) : -1; - 1 !== Gt ? (Kt.splice(Gt, 1), ht = Rt.ADD) : ht = Ut[pt] ? Rt.DELETE_AND_ADD : Rt.ADD, Lt.indexedOperation(pt, ht), bt[pt] = mt[tt], Ut[pt] = !1, mt[tt][ft]?.setParent(this, Lt.root, pt)
          }
          const kt = Ot - et;
          if (kt > 0) {
            const tt = At + et;
            Lt.insertAt(tt, kt);
            for (let pt = 0; pt < kt; pt++) mt[et + pt][ft]?.setParent(this, Lt.root, tt + pt);
            Ut.length > 0 && Ut.splice(tt, 0, ...new Array(kt).fill(!1)), bt.splice(tt, 0, ...mt.slice(et)), ht.$reindexChildren(tt + kt)
          }
        }
        if (void 0 !== Kt && Kt.length > 0) {
          for (let tt = Kt.length - 1; tt >= 0; tt--) ht.$cancelAdd(Kt[tt], !1);
          ht.$reindexChildren(Kt[0])
        }
        return Lt.root?.enqueueChangeTree(Lt), At.splice(tt, pt, ...mt)
      }
      unshift() {
        const tt = this[it],
          pt = tt[ft];
        pt.unshift(arguments.length);
        for (let Lt = 0; Lt < arguments.length; Lt++)(Lt < 0 || arguments.length <= Lt ? void 0 : arguments[Lt])?.[ft]?.setParent(this, pt.root, Lt);
        const ht = tt.deletedIndexes;
        return ht.length > 0 && ht.unshift(...new Array(arguments.length).fill(!1)), tt.tmpItems.unshift(...arguments), tt.$reindexChildren(arguments.length), tt.items.unshift(...arguments)
      }
      indexOf(tt, pt) {
        return this.items.indexOf(tt, pt)
      }
      lastIndexOf(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(tt, pt)
      }
      every(tt, pt) {
        return this.items.every(tt, pt)
      }
      some(tt, pt) {
        return this.items.some(tt, pt)
      }
      forEach(tt, pt) {
        return this.items.forEach(tt, pt)
      }
      map(tt, pt) {
        return this.items.map(tt, pt)
      }
      filter(tt, pt) {
        return this.items.filter(tt, pt)
      }
      reduce(tt, pt) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(tt, pt) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(tt, pt) {
        return this.items.find(tt, pt)
      }
      findIndex(tt, pt) {
        return this.items.findIndex(tt, pt)
      }
      fill(tt, pt, ht) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(tt, pt, ht) {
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
        return RL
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
      includes(tt, pt) {
        return this.items.includes(tt, pt)
      }
      flatMap(tt, pt) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(tt) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(tt, pt) {
        const ht = this.items.slice();
        return tt < 0 && (tt += this.length), ht[tt] = pt, new RL(...ht)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(tt) {
        return this.items.slice().sort(tt)
      }
      toSpliced(tt, pt) {
        for (var ht = arguments.length, Lt = new Array(ht > 2 ? ht - 2 : 0), Rt = 2; Rt < ht; Rt++) Lt[Rt - 2] = arguments[Rt];
        const At = this.items.slice();
        return At.splice.apply(At, arguments), At
      }
      shuffle() {
        return this.move((tt => {
          let pt = this.items.length;
          for (; 0 != pt;) {
            let tt = Math.floor(Math.random() * pt);
            pt--, [this[pt], this[tt]] = [this[tt], this[pt]]
          }
        }))
      }
      move(tt) {
        return this.isMovingItems = !0, tt(this), this.isMovingItems = !1, this
      } [Tt](tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = this[it] ?? this;
        return pt || ht.deletedIndexes[tt] ? ht.items[tt] : ht.tmpItems[tt] || ht.items[tt]
      } [Ot](tt) {
        const pt = this[it] ?? this;
        pt.items[tt] = void 0, pt._needsCompaction = !0
      } [qt]() {
        const tt = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, tt), this.deletedIndexes.length = 0)
      } [It]() {
        const tt = this[it] ?? this;
        tt._needsCompaction && (tt._needsCompaction = !1, tt.items = tt.items.filter((tt => void 0 !== tt)))
      } [rt](tt, pt, ht) {
        const Lt = this[it] ?? this,
          Rt = Lt.items;
        let At = !1;
        for (let bt = 0; bt < Rt.length; bt++) {
          const Ut = Rt[bt];
          tt.has(bt) ? ht(Ut) : (At = !0, pt(Ut, bt), Lt[Ot](bt))
        }
        At && Lt[It]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((tt => "function" === typeof tt.toJSON ? tt.toJSON() : tt))
      }
      clone(tt) {
        let pt;
        return tt ? (pt = new RL, pt.push(...this.items)) : pt = new RL(...this.map((tt => tt[ft] ? tt.clone() : tt))), pt
      }
    }
    Bp("array", {
      constructor: RL
    });
    class AL {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(tt) {
        const pt = this.indexByKey[tt];
        return void 0 === pt ? void 0 : pt
      }
      assign(tt) {
        const pt = this.nextIndex++;
        return this.indexByKey[tt] = pt, this.keyByIndex.set(pt, tt), pt
      }
      snapshot(tt, pt) {
        (this.snapshots ??= new Map).set(tt, pt)
      }
      forgetSnapshot(tt) {
        this.snapshots?.delete(tt)
      }
      snapshotAt(tt) {
        return this.snapshots?.get(tt)
      }
      setIndex(tt, pt) {
        this.keyByIndex.set(tt, pt), this.indexByKey[pt] = tt
      }
      keyOf(tt) {
        return this.keyByIndex.get(tt)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [tt] of this.snapshots) {
            const pt = this.keyByIndex.get(tt);
            void 0 !== pt && (delete this.indexByKey[pt], this.keyByIndex.delete(tt))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class bL {
      [ft];
      [Ut];
      childType;
      [Kt];
      $items = new Map;
      journal = new AL;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(tt) {
        (this._stream ??= Cp()).maxPerTick = tt
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(tt) {
        (this._stream ??= Cp()).priority = tt
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[et] = Fh;
      static[kt] = Sh;
      static COLLECTION_KIND = xh;
      static[mt](tt, pt, ht) {
        if (!ht || "string" === typeof tt[Kt]) return !0;
        const Lt = tt[Tt](pt) ?? tt.journal.snapshotAt(pt);
        return ht.isChangeTreeVisible(Lt[ft])
      }
      static is(tt) {
        return void 0 !== tt.map
      }
      constructor(tt) {
        if (Object.defineProperty(this, ft, {
            value: new dh(this),
            enumerable: !1,
            writable: !0
          }), this[Kt] = void 0, tt)
          if (tt instanceof Map || tt instanceof bL) tt.forEach(((tt, pt) => this.set(pt, tt)));
          else
            for (const pt in tt) this.set(pt, tt[pt])
      }
      static initializeForDecoder() {
        const tt = Object.create(bL.prototype);
        return tt.$items = new Map, tt.journal = new AL, tt[Kt] = void 0, uh(tt), tt
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return bL
      }
      set(tt, pt) {
        if (void 0 === pt || null === pt) throw new Error(`MapSchema#set('${tt}', ${pt}): trying to set ${pt} value on '${tt}'.`);
        "object" === typeof pt && this[Kt] && pL(pt, this[Kt], this, tt), tt = tt.toString();
        const ht = this[ft],
          Lt = void 0 !== pt[ft],
          At = this.journal;
        let bt, Ut = At.indexOf(tt);
        if (void 0 !== Ut) {
          bt = Rt.REPLACE;
          const ht = this.$items.get(tt);
          if (ht === pt) return;
          Lt && (bt = Rt.DELETE_AND_ADD, void 0 !== ht && ht[ft].root?.remove(ht[ft])), void 0 !== At.snapshotAt(Ut) && At.forgetSnapshot(Ut)
        } else Ut = At.assign(tt), bt = Rt.ADD;
        return this.$items.set(tt, pt), bt === Rt.ADD && ht.isStreamCollection ? void 0 !== ht.root && lp(this, ht.root, Ut) : ht.change(Ut, bt), Lt && pt[ft].setParent(this, ht.root, Ut), this
      }
      get(tt) {
        return this.$items.get(tt)
      }
      getOrInsert(tt, pt) {
        return this.$items.has(tt) ? this.$items.get(tt) : (this.set(tt, pt), pt)
      }
      getOrInsertComputed(tt, pt) {
        if (this.$items.has(tt)) return this.$items.get(tt);
        const ht = pt(tt);
        return this.set(tt, ht), ht
      }
      delete(tt) {
        if (!this.$items.has(tt)) return !1;
        const pt = this.journal.indexOf(tt),
          ht = this.$items.get(tt),
          Lt = this[ft];
        if (Lt.isStreamCollection) {
          const Rt = Lt.root;
          let At = !1;
          return void 0 !== Rt && (At = Xp(this, Rt, this[Ut], pt)), void 0 !== ht?.[ft] && Rt?.remove(ht[ft]), this.$items.delete(tt), At || this.journal.snapshot(pt, ht), !0
        }
        return this.journal.snapshot(pt, ht), Lt.delete(pt), this.$items.delete(tt)
      }
      clear() {
        const tt = this[ft];
        tt.discard(), tt.forEachChild(((pt, ht) => {
          tt.root?.remove(pt)
        })), this.journal.reset(), this.$items.clear(), tt.operation(Rt.CLEAR)
      } [ot]() {
        const tt = this[ft];
        if (tt.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((tt => tt?.[ot]?.())), this.$items.clear(), this.journal.reset(), tt.recycle(), this[Ut] = void 0
      }
      has(tt) {
        return this.$items.has(tt)
      }
      forEach(tt) {
        this.$items.forEach(tt)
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
        this[ft].pause()
      }
      resumeTracking() {
        this[ft].resume()
      }
      untracked(tt) {
        return this[ft].untracked(tt)
      }
      get isTrackingPaused() {
        return this[ft].paused
      }
      setIndex(tt, pt) {
        this.journal.setIndex(tt, pt)
      }
      getIndex(tt) {
        return this.journal.keyOf(tt)
      } [Tt](tt) {
        const pt = this.journal.keyOf(tt);
        return void 0 !== pt ? this.$items.get(pt) : void 0
      } [Ot](tt) {
        const pt = this.journal.keyOf(tt);
        void 0 !== pt && (this.$items.delete(pt), this.journal.keyByIndex.delete(tt))
      } [rt](tt, pt, ht) {
        let Lt = null;
        if (this.$items.forEach(((Rt, At) => {
            tt.has(At) ? ht(Rt) : ((Lt ??= new Set).add(At), pt(Rt, At))
          })), null !== Lt) {
          Lt.forEach((tt => {
            this.$items.delete(tt), delete this.journal.indexByKey[tt]
          }));
          const tt = [];
          this.journal.keyByIndex.forEach(((pt, ht) => {
            Lt.has(pt) && tt.push(ht)
          }));
          for (let pt = 0; pt < tt.length; pt++) this.journal.keyByIndex.delete(tt[pt])
        }
      } [qt]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(tt) {
        Pp(this, tt)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (tt => {
          let [pt, ht] = tt;
          return [pt, "function" === typeof ht.toJSON ? ht.toJSON() : ht]
        })))
      }
      clone(tt) {
        let pt;
        return tt ? pt = Object.assign(new bL, this) : (pt = new bL, this.forEach(((tt, ht) => {
          tt[ft] ? pt.set(ht, tt.clone()) : pt.set(ht, tt)
        }))), pt
      }
    }
    Bp("map", {
      constructor: bL
    });
    class UL {
      [ft];
      [Ut];
      [Kt];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(tt) {
        (this._stream ??= Cp()).maxPerTick = tt
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(tt) {
        (this._stream ??= Cp()).priority = tt
      }
      static[et] = nh;
      static[kt] = Sh;
      static COLLECTION_KIND = ch;
      static[mt](tt, pt, ht) {
        return !ht || "string" === typeof tt[Kt] || ht.isChangeTreeVisible((tt[Tt](pt) ?? tt.deletedItems[pt])[ft])
      }
      static is(tt) {
        return void 0 !== tt.collection
      }
      constructor(tt) {
        Object.defineProperty(this, ft, {
          value: new dh(this),
          enumerable: !1,
          writable: !0
        }), this[Kt] = void 0, tt && tt.forEach((tt => this.add(tt)))
      }
      static initializeForDecoder() {
        const tt = Object.create(UL.prototype);
        return tt.$items = new Map, tt.deletedItems = {}, tt.$refId = 0, tt[Kt] = void 0, uh(tt), tt
      }
      add(tt) {
        const pt = this.$refId++,
          ht = this[ft];
        return this.$items.set(pt, tt), ht.isStreamCollection ? void 0 !== ht.root && lp(this, ht.root, pt) : ht.change(pt), void 0 !== tt[ft] && tt[ft].setParent(this, ht.root, pt), pt
      }
      at(tt) {
        const pt = Array.from(this.$items.keys())[tt];
        return this.$items.get(pt)
      }
      entries() {
        return this.$items.entries()
      }
      delete(tt) {
        const pt = this.$items.entries();
        let ht, Lt;
        for (;
          (Lt = pt.next()) && !Lt.done;)
          if (tt === Lt.value[1]) {
            ht = Lt.value[0];
            break
          } if (void 0 === ht) return !1;
        const Rt = this[ft];
        if (Rt.isStreamCollection) {
          const tt = Rt.root,
            pt = this.$items.get(ht);
          return void 0 !== tt && Xp(this, tt, this[Ut], ht), void 0 !== pt?.[ft] && tt?.remove(pt[ft]), this.deletedItems[ht] = pt, this.$items.delete(ht)
        }
        return this.deletedItems[ht] = Rt.delete(ht), this.$items.delete(ht)
      }
      clear() {
        const tt = this[ft];
        tt.discard(), tt.forEachChild(((pt, ht) => {
          tt.root?.remove(pt)
        })), this.$items.clear(), tt.operation(Rt.CLEAR)
      } [ot]() {
        const tt = this[ft];
        if (tt.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((tt => tt?.[ot]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, tt.recycle(), this[Ut] = void 0
      }
      has(tt) {
        return Array.from(this.$items.values()).some((pt => pt === tt))
      }
      forEach(tt) {
        this.$items.forEach(((pt, ht, Lt) => tt(pt, ht, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[ft].pause()
      }
      resumeTracking() {
        this[ft].resume()
      }
      untracked(tt) {
        return this[ft].untracked(tt)
      }
      get isTrackingPaused() {
        return this[ft].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(tt, pt) {}
      getIndex(tt) {
        return tt
      } [Tt](tt) {
        return this.$items.get(tt)
      } [Ot](tt) {
        this.$items.delete(tt)
      } [rt](tt, pt, ht) {
        let Lt = null;
        if (this.$items.forEach(((Rt, At) => {
            tt.has(At) ? ht(Rt) : ((Lt ??= []).push(At), pt(Rt, At))
          })), null !== Lt)
          for (let Rt = 0; Rt < Lt.length; Rt++) this[Ot](Lt[Rt])
      } [qt]() {
        for (const tt in this.deletedItems) delete this.deletedItems[tt]
      }
      _dropView(tt) {
        Pp(this, tt)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const tt = [];
        return this.forEach(((pt, ht) => {
          tt.push("function" === typeof pt.toJSON ? pt.toJSON() : pt)
        })), tt
      }
      clone(tt) {
        let pt;
        return tt ? pt = Object.assign(new UL, this) : (pt = new UL, this.forEach((tt => {
          tt[ft] ? pt.add(tt.clone()) : pt.add(tt)
        }))), pt
      }
    }
    Bp("collection", {
      constructor: UL
    });
    class GL {
      [ft];
      [Ut];
      [Kt];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(tt) {
        (this._stream ??= Cp()).maxPerTick = tt
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(tt) {
        (this._stream ??= Cp()).priority = tt
      }
      static[et] = nh;
      static[kt] = Sh;
      static COLLECTION_KIND = Vh;
      static[mt](tt, pt, ht) {
        return !ht || "string" === typeof tt[Kt] || ht.isVisible((tt[Tt](pt) ?? tt.deletedItems[pt])[ft])
      }
      static is(tt) {
        return void 0 !== tt.set
      }
      constructor(tt) {
        Object.defineProperty(this, ft, {
          value: new dh(this),
          enumerable: !1,
          writable: !0
        }), this[Kt] = void 0, tt && tt.forEach((tt => this.add(tt)))
      }
      static initializeForDecoder() {
        const tt = Object.create(GL.prototype);
        return tt.$items = new Map, tt.deletedItems = {}, tt.$refId = 0, tt[Kt] = void 0, uh(tt), tt
      }
      add(tt) {
        if (this.has(tt)) return !1;
        const pt = this.$refId++,
          ht = this[ft];
        return this.$items.set(pt, tt), ht.isStreamCollection ? void 0 !== ht.root && lp(this, ht.root, pt) : ht.change(pt, Rt.ADD), void 0 !== tt[ft] && tt[ft].setParent(this, ht.root, pt), pt
      }
      entries() {
        return this.$items.entries()
      }
      delete(tt) {
        const pt = this.$items.entries();
        let ht, Lt;
        for (;
          (Lt = pt.next()) && !Lt.done;)
          if (tt === Lt.value[1]) {
            ht = Lt.value[0];
            break
          } if (void 0 === ht) return !1;
        const Rt = this[ft];
        if (Rt.isStreamCollection) {
          const tt = Rt.root,
            pt = this.$items.get(ht);
          return void 0 !== tt && Xp(this, tt, this[Ut], ht), void 0 !== pt?.[ft] && tt?.remove(pt[ft]), this.deletedItems[ht] = pt, this.$items.delete(ht)
        }
        return this.deletedItems[ht] = Rt.delete(ht), this.$items.delete(ht)
      }
      clear() {
        const tt = this[ft];
        tt.discard(), this.$items.clear(), tt.operation(Rt.CLEAR)
      } [ot]() {
        const tt = this[ft];
        if (tt.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((tt => tt?.[ot]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, tt.recycle(), this[Ut] = void 0
      }
      has(tt) {
        const pt = this.$items.values();
        let ht, Lt = !1;
        for (;
          (ht = pt.next()) && !ht.done;)
          if (tt === ht.value) {
            Lt = !0;
            break
          } return Lt
      }
      forEach(tt) {
        this.$items.forEach(((pt, ht, Lt) => tt(pt, ht, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[ft].pause()
      }
      resumeTracking() {
        this[ft].resume()
      }
      untracked(tt) {
        return this[ft].untracked(tt)
      }
      get isTrackingPaused() {
        return this[ft].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(tt, pt) {}
      getIndex(tt) {
        return tt
      } [Tt](tt) {
        return this.$items.get(tt)
      } [Ot](tt) {
        this.$items.delete(tt)
      } [rt](tt, pt, ht) {
        let Lt = null;
        if (this.$items.forEach(((Rt, At) => {
            tt.has(At) ? ht(Rt) : ((Lt ??= []).push(At), pt(Rt, At))
          })), null !== Lt)
          for (let Rt = 0; Rt < Lt.length; Rt++) this[Ot](Lt[Rt])
      } [qt]() {
        for (const tt in this.deletedItems) delete this.deletedItems[tt]
      }
      _dropView(tt) {
        Pp(this, tt)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const tt = [];
        return this.forEach(((pt, ht) => {
          tt.push("function" === typeof pt.toJSON ? pt.toJSON() : pt)
        })), tt
      }
      clone(tt) {
        let pt;
        return tt ? pt = Object.assign(new GL, this) : (pt = new GL, this.forEach((tt => {
          tt[ft] ? pt.add(tt.clone()) : pt.add(tt)
        }))), pt
      }
    }
    Bp("set", {
      constructor: GL
    });
    class eL {
      [ft];
      [Ut];
      [Kt];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(tt) {
        (this._stream ??= Cp()).maxPerTick = tt
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(tt) {
        (this._stream ??= Cp()).priority = tt
      }
      static $isStream = !0;
      static[et] = nh;
      static[kt] = Sh;
      static COLLECTION_KIND = zh;
      static[mt](tt, pt, ht) {
        if (!ht) return !0;
        const Lt = tt[Tt](pt);
        return void 0 !== Lt && ht.isVisible(Lt[ft])
      }
      static is(tt) {
        return tt && void 0 !== tt.stream
      }
      constructor() {
        Object.defineProperty(this, ft, {
          value: new dh(this),
          enumerable: !1,
          writable: !0
        }), this[Kt] = void 0
      }
      static initializeForDecoder() {
        const tt = Object.create(eL.prototype);
        return tt.$items = new Map, tt.$nextPosition = 0, tt._itemIndex = new Map, tt[Kt] = void 0, uh(tt), tt
      }
      add(tt) {
        if (this._itemIndex.has(tt)) return -1;
        const pt = this.$nextPosition++;
        this.$items.set(pt, tt), this._itemIndex.set(tt, pt);
        const ht = this[ft].root;
        return void 0 !== tt[ft] && tt[ft].setParent(this, ht, pt), void 0 !== ht && lp(this, ht, pt), pt
      }
      remove(tt) {
        const pt = this._itemIndex.get(tt);
        if (void 0 === pt) return !1;
        this._itemIndex.delete(tt), this.$items.delete(pt);
        const ht = this[ft].root;
        return void 0 !== ht && (Xp(this, ht, this[Ut], pt), void 0 !== tt[ft] && ht.remove(tt[ft])), !0
      }
      has(tt) {
        return this._itemIndex.has(tt)
      }
      clear() {
        const tt = this[ft].root;
        if (void 0 !== tt) {
          ! function(tt, pt, ht) {
            const Lt = tt._stream;
            if (void 0 !== Lt) {
              Lt.broadcastPending.clear();
              for (const tt of Lt.sentBroadcast) Lt.broadcastDeletes.add(tt);
              Lt.sentBroadcast.clear(), pt.forEachActiveView((tt => {
                Lt.pendingByView.get(tt.id)?.clear();
                const pt = Lt.sentByView.get(tt.id);
                if (void 0 !== pt && pt.size > 0) {
                  let Lt = tt.changes.get(ht);
                  void 0 === Lt && (Lt = new Map, tt.changes.set(ht, Lt));
                  for (const tt of pt) Lt.set(tt, Rt.DELETE);
                  pt.clear()
                }
              }))
            }
          }(this, tt, this[Ut]);
          for (const pt of this.$items.values()) void 0 !== pt[ft] && tt.remove(pt[ft])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(tt) {
        for (const [pt, ht] of this.$items) tt(ht, pt, this)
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
      setIndex(tt, pt) {}
      getIndex(tt) {
        return tt
      } [Tt](tt) {
        return this.$items.get(tt)
      } [Ot](tt) {
        const pt = this.$items.get(tt);
        void 0 !== pt && (this._itemIndex.delete(pt), this.$items.delete(tt))
      } [rt]() {} [qt]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const tt = [];
        return this.forEach((pt => {
          tt.push("function" === typeof pt?.toJSON ? pt.toJSON() : pt)
        })), tt
      }
      clone(tt) {
        if (tt) {
          return Object.assign(new eL, this)
        }
        const pt = new eL;
        return pt.maxPerTick = this.maxPerTick, this.forEach((tt => {
          pt.add("function" === typeof tt?.clone ? tt.clone() : tt)
        })), pt
      }
      _dropView(tt) {
        Pp(this, tt)
      }
      _unregister() {}
    }
    Bp("stream", {
      constructor: eL
    });
    class kL {
      [Yt] = !0;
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
      constructor(tt) {
        this._type = tt
      }
      default (tt) {
        return this._default = tt, this._hasDefault = !0, this
      }
      view(tt) {
        return this._view = tt ?? -1, this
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
        const tt = this._type;
        if (tt && "object" === typeof tt && void 0 !== tt.array) throw new Error(Mp);
        return this._stream = !0, this
      }
      priority(tt) {
        return this._streamPriority = tt, this
      }
      deprecated() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = tt, this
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

    function mL(tt) {
      return null != tt && !0 === tt[Yt]
    }

    function TL(tt) {
      return () => new kL(tt)
    }

    function OL(tt) {
      if (mL(tt)) {
        const pt = tt._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof pt?`use the type name instead: t.array("${pt}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return tt
    }

    function rL(tt) {
      return new kL({
        quantized: Fp(tt)
      })
    }
    const fL = Object.freeze({
        string: TL("string"),
        number: TL("number"),
        boolean: TL("boolean"),
        int8: TL("int8"),
        uint8: TL("uint8"),
        int16: TL("int16"),
        uint16: TL("uint16"),
        int32: TL("int32"),
        uint32: TL("uint32"),
        int64: TL("int64"),
        uint64: TL("uint64"),
        float32: TL("float32"),
        float64: TL("float64"),
        bigint64: TL("bigint64"),
        biguint64: TL("biguint64"),
        ref: tt => new kL(tt),
        array: tt => new kL({
          array: OL(tt)
        }),
        map: tt => new kL({
          map: OL(tt)
        }),
        set: tt => new kL({
          set: OL(tt)
        }),
        collection: tt => new kL({
          collection: OL(tt)
        }),
        stream: tt => {
          const pt = new kL({
            stream: OL(tt)
          });
          return pt._stream = !0, pt
        },
        quantized: rL,
        angle: tt => rL({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: tt?.bits ?? 16
        })
      }),
      KL = -1;

    function iL(tt) {
      return Np.register(tt), tt
    }

    function qL() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KL;
      return function(pt, ht) {
        const Lt = ap.initialize(pt.constructor);
        ap.setTag(Lt, ht, tt)
      }
    }

    function oL(tt, pt) {
      const ht = ap.initialize(tt.constructor);
      ap.setUnreliable(ht, pt)
    }

    function IL(tt, pt) {
      const ht = ap.initialize(tt.constructor);
      ap.setPatchOnly(ht, pt)
    }

    function QL(tt, pt) {
      const ht = ap.initialize(tt.constructor);
      ap.setFullStateOnly(ht, pt)
    }

    function YL(tt, pt) {
      return function(ht, Lt) {
        const Rt = ht.constructor;
        if (!tt) throw new Error(`${Rt.name}: @type() reference provided for "${Lt}" is undefined. Make sure you don't have any circular dependencies.`);
        tt = xp(tt, `${Rt.name}.${Lt}`), Np.register(Rt);
        const At = Object.getPrototypeOf(Rt)[Symbol.metadata],
          bt = ap.initialize(Rt);
        let Ut = bt[Lt];
        if (void 0 !== bt[Ut]) {
          if (bt[Ut].deprecated) return;
          if (void 0 !== bt[Ut].type) {
            const tt = new Error(`@colyseus/schema: Duplicate '${Lt}' definition on '${Rt.name}'.\nCheck @type() annotation`);
            throw new Error(`${tt.message} ${tt.stack.split("\n")[4].trim()}`)
          }
        } else Ut = bt[Ct] ?? (At && At[Ct]) ?? -1, Ut++;
        if (pt && pt.manual) ap.addField(bt, Ut, Lt, tt, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: pt,
            childType: ht
          } = wp(tt);
          ap.addField(bt, Ut, Lt, tt, DL(Lt, Ut, ht, pt))
        }
        bt[Bt][Lt] && Object.defineProperty(ht, Lt, bt[Bt][Lt]), ("string" === typeof tt || np(tt)) && (bt[Mt] || Object.defineProperty(bt, Mt, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), bt[Mt][Ut] = "string" === typeof tt ? hp[tt] : yp(tt.quantized))
      }
    }
    const BL = {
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

    function DL(tt, pt, ht, Lt) {
      let At;
      return At = Lt ? function(tt, pt, ht, Lt) {
        const At = Lt.constructor === RL,
          bt = Lt.constructor === bL;
        return function(tt) {
          const Lt = this[Qt],
            Ut = Lt[pt];
          if (tt !== Ut) {
            if (void 0 !== tt && null !== tt) {
              if (!At || tt instanceof RL)
                if (!bt || tt instanceof bL) tt[Kt] = ht;
                else {
                  const pt = new bL;
                  if (pt[Kt] = ht, tt instanceof Map) tt.forEach(((tt, ht) => pt.set(ht, tt)));
                  else
                    for (const ht in tt) pt.set(ht, tt[ht]);
                  tt = pt
                }
              else {
                const pt = new RL;
                pt[Kt] = ht, pt.push(...tt), tt = pt
              }
              const Lt = this[ft],
                et = this.constructor;
              void 0 !== Ut && null !== Ut && Ut[ft] ? (Lt.root?.remove(Ut[ft]), et[Gt](Lt, pt, Rt.DELETE_AND_ADD)) : et[Gt](Lt, pt, Rt.ADD), tt[ft]?.setParent(this, Lt.root, pt)
            } else void 0 !== Ut && null !== Ut && this[ft].delete(pt);
            Lt[pt] = tt
          }
        }
      }(0, pt, ht, Lt) : "string" === typeof ht ? function(tt, pt, ht) {
        const Lt = BL[ht],
          At = "string" === ht,
          bt = "boolean" === ht;
        return function(ht) {
          const Ut = this[Qt],
            et = Ut[pt];
          if (ht !== et) {
            if (void 0 !== ht && null !== ht) {
              if (!bt && void 0 !== Lt && typeof ht !== Lt && (!At || null !== ht)) {
                const pt = ht && ht.constructor ? ` (${ht.constructor.name})` : "";
                throw new tL(`a '${Lt}' was expected, but '${JSON.stringify(ht)}'${pt} was provided in ${this.constructor.name}#${tt}`)
              }
              this.constructor[Gt](this[ft], pt, Rt.ADD)
            } else void 0 !== et && null !== et && this[ft].delete(pt);
            Ut[pt] = ht
          }
        }
      }(tt, pt, ht) : np(ht) ? function(tt, pt, ht) {
        return function(Lt) {
          const At = this[Qt],
            bt = At[pt];
          if (void 0 !== Lt && null !== Lt) {
            if ("number" !== typeof Lt) throw new tL(`a 'number' was expected, but '${JSON.stringify(Lt)}' was provided in ${this.constructor.name}#${tt}`);
            if ((Lt = Zp(ht, vp(ht, Lt))) === bt) return;
            this.constructor[Gt](this[ft], pt, Rt.ADD)
          } else {
            if (Lt === bt) return;
            void 0 !== bt && null !== bt && this[ft].delete(pt)
          }
          At[pt] = Lt
        }
      }(tt, pt, ht.quantized) : function(tt, pt, ht) {
        return function(Lt) {
          const At = this[Qt],
            bt = At[pt];
          if (Lt !== bt) {
            if (void 0 !== Lt && null !== Lt) {
              pL(Lt, ht, this, tt);
              const At = this[ft],
                Ut = this.constructor;
              void 0 !== bt && null !== bt && bt[ft] ? (At.root?.remove(bt[ft]), Ut[Gt](At, pt, Rt.DELETE_AND_ADD)) : Ut[Gt](At, pt, Rt.ADD), Lt[ft]?.setParent(this, At.root, pt)
            } else void 0 !== bt && null !== bt && this[ft].delete(pt);
            At[pt] = Lt
          }
        }
      }(tt, pt, ht), {
        get: function() {
          return this[Qt][pt]
        },
        set: At,
        enumerable: !0,
        configurable: !0
      }
    }

    function ML() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(pt, ht) {
        const Lt = ap.initialize(pt.constructor);
        ap.setDeprecated(Lt, ht), tt && (Lt[Bt] ??= {}, Lt[Bt][ht] = {
          get: function() {
            throw new Error(`${ht} is deprecated.`)
          },
          set: function(tt) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(pt, ht, Lt[Bt][ht]))
      }
    }
    let CL = !1;

    function jL(tt, pt, ht) {
      CL || (CL = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let Lt in pt) YL(pt[Lt], ht)(tt.prototype, Lt);
      return tt
    }

    function lL(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sL;
      if (null == tt || "object" !== typeof tt) throw new Error(`schema(): first argument must be a fields object (got ${typeof tt}).`);
      const Lt = {},
        Rt = {},
        At = {},
        bt = {},
        Ut = (tt, pt) => {
          if (pt.hasDefault)((tt, pt) => {
            "function" === typeof pt ? bt[tt] = pt : pt && "function" === typeof pt.clone ? bt[tt] = () => pt.clone() : At[tt] = pt
          })(tt, pt.default);
          else if (!pt.optional) {
            const ht = function(tt) {
              if (tt && "object" === typeof tt) {
                if (void 0 !== tt.array) return () => new RL;
                if (void 0 !== tt.map) return () => new bL;
                if (void 0 !== tt.set) return () => new GL;
                if (void 0 !== tt.collection) return () => new UL;
                if (void 0 !== tt.stream) return () => new eL
              } else if ("function" === typeof tt && sL.is(tt) && (!tt.prototype.initialize || 0 === tt.prototype.initialize.length)) return () => new tt
            }(pt.type);
            ht && (bt[tt] = ht)
          }
        },
        Gt = {},
        et = [],
        kt = [],
        mt = {},
        Tt = [],
        Ot = [],
        rt = {},
        ft = [];
      for (const Qt in tt) {
        const ht = tt[Qt],
          At = `schema(${pt?`'${pt}'`:""}): field '${Qt}'`;
        if (mL(ht)) {
          const tt = ht.toDefinition();
          if (tt.noSync) {
            if (void 0 !== tt.view || tt.unreliable || tt.patchOnly || tt.fullStateOnly || tt.stream) throw new Error(`${At} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Ut(Qt, tt);
            continue
          }
          if (tt.patchOnly && tt.fullStateOnly) throw new Error(`${At} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const pt = xp(tt.type, At);
          if ("function" === typeof pt && !sL.is(pt)) throw new Error(`${At} is a synced ref to non-Schema class '${pt.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          Lt[Qt] = pt, void 0 !== tt.view && (Gt[Qt] = tt.view), tt.unreliable && et.push(Qt), tt.patchOnly && kt.push(Qt), tt.deprecated && (mt[Qt] = tt.deprecatedThrows), tt.fullStateOnly && Tt.push(Qt), tt.stream && Ot.push(Qt), void 0 !== tt.streamPriority && (rt[Qt] = tt.streamPriority), tt.optional && ft.push(Qt), Ut(Qt, tt)
        } else {
          if ("function" !== typeof ht) throw new Error(`${At} must be a t.* builder, Schema subclass, or method (got ${typeof ht}).`);
          sL.is(ht) ? (Lt[Qt] = ht, ht.prototype.initialize && 0 !== ht.prototype.initialize.length || (bt[Qt] = () => new ht)) : Rt[Qt] = ht
        }
      }
      const Kt = tt => {
          for (const pt in At) tt[pt] = At[pt];
          for (const pt in bt) tt[pt] = bt[pt]()
        },
        it = () => {
          const tt = {};
          return Kt(tt), tt
        },
        qt = "function" === typeof Rt.initialize,
        ot = Rt.initialize ?? ht._initialize,
        It = class extends ht {
          constructor() {
            for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
            const Rt = pt[0];
            void 0 === Rt ? (super(), Kt(this)) : super(Object.assign(it(), qt ? (tt => {
              const pt = Object.keys(Lt),
                ht = {};
              for (const Lt in tt) pt.includes(Lt) || (ht[Lt] = tt[Lt]);
              return ht
            })(Rt) : Rt)), ot && new.target === It && ot.apply(this, pt)
          }
        };
      pt && Object.defineProperty(It, "name", {
        value: pt
      }), ap.setFields(It, Lt), It._getDefaultValues = it, It._initialize = ot, Object.assign(It.prototype, Rt);
      for (const Qt in Gt) qL(Gt[Qt])(It.prototype, Qt);
      for (const Qt of et) oL(It.prototype, Qt);
      for (const Qt of kt) IL(It.prototype, Qt);
      for (const Qt in mt) ML(mt[Qt])(It.prototype, Qt);
      if (Tt.length > 0 || Ot.length > 0) {
        const tt = It[Symbol.metadata];
        for (const pt of Tt) ap.setFullStateOnly(tt, pt);
        for (const pt of Ot) ap.setStream(tt, pt);
        for (const pt in rt) ap.setStreamPriority(tt, pt, rt[pt])
      }
      if (ft.length > 0) {
        const tt = It[Symbol.metadata];
        for (const pt of ft) tt[tt[pt]].optional = !0
      }
      return It.extend = (tt, pt) => lL(tt, pt, It), It
    }

    function XL(tt) {
      const pt = tt[ft].root,
        ht = {
          ops: {},
          refs: []
        };
      let Lt = pt.changes.next;
      for (; Lt;) {
        const tt = Lt.changeTree;
        void 0 !== tt ? (ht.refs.push(`refId#${tt.ref[Ut]}`), tt.forEach(((tt, pt) => {
          if (tt < 0 || !pt) return;
          const Lt = Rt[pt];
          ht.ops[Lt] || (ht.ops[Lt] = 0), ht.ops[Lt]++
        })), Lt = Lt.next) : Lt = Lt.next
      }
      return ht
    }
    class sL {
      static[et] = gh;
      static[kt] = Eh;
      [Ut];
      [Qt];
      static initialize(tt) {
        Object.defineProperty(tt, ft, {
          value: new dh(tt),
          enumerable: !1,
          writable: !0
        }), tt[Qt] = []
      }
      static initializeForDecoder() {
        const tt = Object.create(this.prototype);
        return uh(tt), tt[Qt] = [], tt
      }
      static reset(tt) {
        const pt = tt?.[ft];
        if (void 0 === pt || "function" !== typeof pt.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== pt.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${tt.constructor.name}) with multiple parents.`);
        tt[ot]()
      } [ot]() {
        const tt = this.constructor[Symbol.metadata],
          pt = tt?.[jt] ?? [],
          ht = this[Qt];
        for (let Lt = 0; Lt < pt.length; Lt++) {
          const tt = ht[pt[Lt]];
          tt?.[ot]?.()
        }
        this[ft].recycle(), this[Ut] = void 0
      }
      static is(tt) {
        const pt = tt[Symbol.metadata];
        return "object" === typeof pt && null !== pt
      }
      static isSchema(tt) {
        return "function" === typeof tt?.assign
      }
      static[Gt](tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt.ADD;
        tt.change(pt, ht)
      }
      static[mt](tt, pt, ht) {
        const Lt = tt.constructor[Symbol.metadata],
          Rt = Lt[pt]?.tag;
        return void 0 === ht ? void 0 === Rt : void 0 === Rt || (Rt === KL ? ht.isChangeTreeVisible(tt[ft]) : ht.hasTagOnTree(tt[ft], Rt))
      }
      constructor(tt) {
        sL.initialize(this), tt && sL.assignProps(this, tt)
      }
      assign(tt) {
        return sL.assignProps(this, tt), this
      }
      static assignProps(tt, pt) {
        const ht = tt.constructor[Symbol.metadata];
        if (ht && void 0 !== ht[Ct])
          for (let Rt = 0; Rt <= ht[Ct]; Rt++) {
            const Lt = ht[Rt];
            if (!Lt) continue;
            const At = pt[Lt.name];
            void 0 !== At && (tt[Lt.name] = At)
          }
        const Lt = Object.keys(pt);
        for (let Rt = 0; Rt < Lt.length; Rt++) {
          const At = Lt[Rt];
          ht && void 0 !== ht[At] || (tt[At] = pt[At])
        }
      }
      restore(tt) {
        const pt = this.constructor[Symbol.metadata];
        for (const ht in pt) {
          const Lt = pt[ht],
            Rt = Lt.name,
            At = Lt.type,
            bt = tt[Rt];
          if (void 0 !== bt && null !== bt)
            if ("string" === typeof At) this[Rt] = bt;
            else if (sL.is(At)) {
            const tt = new At;
            tt.restore(bt), this[Rt] = tt
          } else if ("object" === typeof At) {
            const tt = Object.keys(At)[0],
              pt = At[tt];
            if ("map" === tt) {
              const tt = this[Rt];
              for (const ht in bt)
                if (sL.is(pt)) {
                  const Lt = new pt;
                  Lt.restore(bt[ht]), tt.set(ht, Lt)
                } else tt.set(ht, bt[ht])
            } else if ("array" === tt) {
              const tt = this[Rt];
              for (let ht = 0; ht < bt.length; ht++)
                if (sL.is(pt)) {
                  const Lt = new pt;
                  Lt.restore(bt[ht]), tt.push(Lt)
                } else tt.push(bt[ht])
            }
          }
        }
        return this
      }
      setDirty(tt, pt) {
        const ht = this.constructor[Symbol.metadata];
        this[ft].change(ht[ht[tt]].index, pt)
      }
      pauseTracking() {
        this[ft].pause()
      }
      resumeTracking() {
        this[ft].resume()
      }
      untracked(tt) {
        return this[ft].untracked(tt)
      }
      get isTrackingPaused() {
        return this[ft].paused
      }
      clone() {
        const tt = Object.create(this.constructor.prototype);
        sL.initialize(tt);
        const pt = this.constructor[Symbol.metadata];
        for (const ht in pt) {
          const Lt = pt[ht].name;
          "object" === typeof this[Lt] && "function" === typeof this[Lt]?.clone ? tt[Lt] = this[Lt].clone() : tt[Lt] = this[Lt]
        }
        return tt
      }
      toJSON() {
        const tt = {},
          pt = this.constructor[Symbol.metadata];
        for (const ht in pt) {
          const Lt = pt[ht],
            Rt = Lt.name;
          Lt.deprecated || null === this[Rt] || "undefined" === typeof this[Rt] || (tt[Rt] = "function" === typeof this[Rt].toJSON ? this[Rt].toJSON() : this[Rt])
        }
        return tt
      }
      discardAllChanges() {
        this[ft].discardAll()
      } [Tt](tt) {
        return this[this.constructor[Symbol.metadata][tt].name]
      } [Ot](tt) {
        this[this.constructor[Symbol.metadata][tt].name] = void 0
      }
      static debugRefIds(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0,
          Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const At = pt ? ` - ${JSON.stringify(tt.toJSON())}` : "",
          bt = tt[ft],
          Gt = tt[Ut],
          et = Lt ? Lt.root.refCount[Gt] : bt.refCount,
          kt = et > 1 ? ` [\xd7${et}]` : "";
        let mt = `${function(tt){return new Array(tt).fill(0).map(((pt,ht)=>ht===tt-1?"\u2514\u2500 ":"   ")).join("")}(ht)}${Rt}${tt.constructor.name} (refId: ${Gt})${kt}${At}\n`;
        return bt.forEachChild(((Rt, At) => {
          let bt = At;
          "number" === typeof At && tt.$indexes && (bt = tt.$indexes.get(At) ?? At);
          const Ut = void 0 !== tt.forEach && void 0 !== bt ? `["${bt}"]: ` : "";
          mt += this.debugRefIds(Rt.ref, pt, ht + 1, Lt, Ut)
        })), mt
      }
      static debugRefIdEncodingOrder(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const ht = [],
          Lt = tt[ft];
        if ("changes" === pt) {
          let tt = Lt.root.changes?.next;
          for (; tt;) tt.changeTree && ht.push(tt.changeTree.ref[Ut]), tt = tt.next;
          return ht
        }
        const Rt = "allFilteredChanges" === pt,
          At = new Set,
          bt = tt => {
            At.has(tt) || (At.add(tt), tt.isFiltered === Rt && ht.push(tt.ref[Ut]), tt.forEachChild(((tt, pt) => bt(tt))))
          };
        return bt(Lt), ht
      }
      static debugRefIdsFromDecoder(tt) {
        return this.debugRefIds(tt.state, !1, 0, tt)
      }
      static debugChanges(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = tt[ft],
          Lt = pt ? "allChanges" : "changes";
        let At = `${tt.constructor.name} (${tt[Ut]}) -> .${Lt}:\n`;
        return pt ? ht.forEachLive((tt => {
          At += `- [${tt}]: ADD (${JSON.stringify(ht.getValue(Number(tt),!0))})\n`
        })) : ht.forEach(((tt, pt) => {
          tt < 0 || !pt || (At += `- [${tt}]: ${Rt[pt]} (${JSON.stringify(ht.getValue(Number(tt),!1))})\n`)
        })), At
      }
    }
    At(sL);
    const dL = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class WL {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const tt = {};
        for (const pt in this.changeTrees) tt[pt] = this.changeTrees[pt].refCount;
        return tt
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
      enqueueFilterRefresh(tt) {
        this.types.hasFilters && (tt.flags & Xh || (tt.flags |= Xh, this.pendingFilterRefresh.push(tt)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(tt) {
        this._freeViewIds.push(tt)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(tt) {
        this.activeViews.set(tt.id, new WeakRef(tt))
      }
      unregisterView(tt) {
        this.activeViews.delete(tt.id);
        const pt = tt.id;
        for (const ht of this.streamTrees) ht._dropView(pt)
      }
      forEachActiveView(tt) {
        for (const [pt, ht] of this.activeViews) {
          const Lt = ht.deref();
          if (void 0 !== Lt) tt(Lt);
          else {
            this.activeViews.delete(pt);
            for (const tt of this.streamTrees) tt._dropView(pt)
          }
        }
      }
      registerStream(tt) {
        this.streamTrees.add(tt)
      }
      unregisterStream(tt) {
        this.streamTrees.delete(tt)
      }
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = tt, this.nextUniqueId = pt
      }
      add(tt) {
        const pt = tt.ref;
        void 0 === pt[Ut] && (dL.value = this.nextUniqueId++, Object.defineProperty(pt, Ut, dL));
        const ht = pt[Ut],
          Lt = void 0 === this.changeTrees[ht];
        Lt && (this.changeTrees[ht] = tt), tt.needsRestage && (tt.needsRestage = !1, tt.forEachLiveWithCtx(tt, Rh));
        const Rt = Lt ? 0 : tt.refCount;
        return tt.refCount = Rt + 1, Rt > 0 && this.enqueueFilterRefresh(tt), Lt
      }
      remove(tt) {
        const pt = tt.refCount - 1;
        if (pt <= 0) {
          if (tt.root = void 0, delete this.changeTrees[tt.ref[Ut]], tt.isStreamCollection) {
            const pt = tt.ref;
            pt._unregister?.(), this.unregisterStream(pt)
          }
          this.removeFromQueue(tt), this.removeFromUnreliableQueue(tt), tt.refCount = 0, tt.needsRestage = !0, tt.forEachChild(((pt, ht) => {
            pt.removeParent(tt.ref) && (void 0 === pt.parentRef || pt.refCount > 0 ? this.remove(pt) : this.moveNextToParent(pt))
          }))
        } else tt.refCount = pt, this.enqueueFilterRefresh(tt), this.recursivelyMoveNextToParent(tt);
        return pt
      }
      recursivelyMoveNextToParent(tt) {
        this.moveNextToParent(tt), tt.forEachChild(((tt, pt) => this.recursivelyMoveNextToParent(tt)))
      }
      moveNextToParent(tt) {
        tt.changesNode && this._moveNextToParentInList(this.changes, tt, tt.changesNode, "changesNode"), tt.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, tt, tt.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(tt, pt, ht, Lt) {
        const Rt = pt.parent;
        if (!Rt || !Rt[ft]) return;
        const At = Rt[ft][Lt];
        At && At !== ht && (ht.position > At.position || (ht.prev ? ht.prev.next = ht.next : tt.next = ht.next, ht.next ? ht.next.prev = ht.prev : tt.tail = ht.prev, ht.prev = tt.tail, ht.next = void 0, tt.tail.next = ht, tt.tail = ht, ht.position = tt.nextPosition++))
      }
      enqueueChangeTree(tt) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.changesNode) || (tt.changesNode = this._appendToList(this.changes, tt))
      }
      enqueueUnreliable(tt) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.unreliableChangesNode) || (tt.unreliableChangesNode = this._appendToList(this.unreliableChanges, tt))
      }
      _appendToList(tt, pt) {
        const ht = this._nodePool;
        let Lt;
        return ht.length > 0 ? (Lt = ht.pop(), Lt.changeTree = pt, Lt.next = void 0, Lt.prev = void 0) : Lt = {
          changeTree: pt,
          next: void 0,
          prev: void 0,
          position: 0
        }, tt.next ? (Lt.prev = tt.tail, tt.tail.next = Lt, tt.tail = Lt) : (tt.nextPosition = 0, tt.next = Lt, tt.tail = Lt), Lt.position = tt.nextPosition++, Lt
      }
      releaseNode(tt) {
        tt.changeTree = void 0, tt.prev = void 0, tt.next = void 0, this._nodePool.push(tt)
      }
      removeFromQueue(tt) {
        return this._removeNode(this.changes, tt, tt.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(tt) {
        return this._removeNode(this.unreliableChanges, tt, tt.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(tt, pt, ht, Lt) {
        return !(!ht || ht.changeTree !== pt) && (ht.prev ? ht.prev.next = ht.next : tt.next = ht.next, ht.next ? ht.next.prev = ht.prev : tt.tail = ht.prev, pt[Lt] = void 0, this.releaseNode(ht), !0)
      }
    }

    function uL(tt, pt) {
      if (-1 === pt || pt >= tt.length) return !1;
      const ht = tt.length - 1;
      for (let Lt = pt; Lt < ht; Lt++) tt[Lt] = tt[Lt + 1];
      return tt.length = ht, !0
    }

    function PL(tt, pt, ht) {
      const Lt = ~ht,
        Rt = tt.changeTrees;
      for (const At in Rt) {
        const tt = Rt[At],
          ht = tt.visibleViews;
        void 0 !== ht && pt < ht.length && (ht[pt] &= Lt);
        const bt = tt.subscribedViews;
        void 0 !== bt && pt < bt.length && (bt[pt] &= Lt);
        const Ut = tt.tagViews;
        void 0 !== Ut && Ut.forEach((tt => {
          pt < tt.length && (tt[pt] &= Lt)
        }))
      }
    }
    const gL = new FinalizationRegistry((tt => {
      let {
        root: pt,
        id: ht,
        slot: Lt,
        bit: Rt
      } = tt;
      PL(pt, Lt, Rt), pt.activeViews.delete(ht);
      for (const At of pt.streamTrees) At._dropView(ht);
      pt.releaseViewId(ht)
    }));

    function FL(tt) {
      if (void 0 === tt) return "undefined";
      if (null === tt) return "null";
      const pt = typeof tt;
      return "string" === pt ? JSON.stringify(tt.length > 30 ? `${tt.slice(0,30)}\u2026` : tt) : "object" !== pt && "function" !== pt ? `${pt} ${String(tt)}` : Array.isArray(tt) ? `Array(${tt.length})` : tt.constructor?.name ?? "Object"
    }
    class nL {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = tt, tt && (this.items = [])
      }
      _bindRoot(tt) {
        void 0 === this._root && (this._root = tt, this.id = tt.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), tt.registerView(this), gL.register(this, {
          root: tt,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), PL(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), gL.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(tt) {
        const pt = tt.visibleViews,
          ht = this._slot;
        return void 0 !== pt && ht < pt.length && 0 !== (pt[ht] & this._bit)
      }
      markVisible(tt) {
        const pt = this._slot;
        let ht = tt.visibleViews;
        for (void 0 === ht && (ht = tt.visibleViews = []); ht.length <= pt;) ht.push(0);
        ht[pt] |= this._bit
      }
      unmarkVisible(tt) {
        const pt = tt.visibleViews;
        if (void 0 === pt) return;
        const ht = this._slot;
        ht < pt.length && (pt[ht] &= ~this._bit)
      }
      isSubscribed(tt) {
        const pt = tt.subscribedViews,
          ht = this._slot;
        return void 0 !== pt && ht < pt.length && 0 !== (pt[ht] & this._bit)
      }
      _setSubscribed(tt) {
        const pt = this._slot;
        let ht = tt.subscribedViews;
        for (void 0 === ht && (ht = tt.subscribedViews = []); ht.length <= pt;) ht.push(0);
        ht[pt] |= this._bit
      }
      _clearSubscribed(tt) {
        const pt = tt.subscribedViews;
        if (void 0 === pt) return;
        const ht = this._slot;
        ht < pt.length && (pt[ht] &= ~this._bit)
      }
      hasTagOnTree(tt, pt) {
        const ht = tt.tagViews;
        if (void 0 === ht) return !1;
        const Lt = this._slot,
          Rt = this._bit;
        for (let At = pt; 0 !== At; At &= At - 1) {
          const tt = ht.get(At & -At);
          if (void 0 !== tt && Lt < tt.length && 0 !== (tt[Lt] & Rt)) return !0
        }
        return !1
      }
      addTag(tt, pt) {
        if (pt === KL) return;
        let ht = tt.tagViews;
        void 0 === ht && (ht = tt.tagViews = new Map);
        const Lt = this._slot,
          Rt = this._bit;
        for (let At = pt; At > 0; At &= At - 1) {
          const tt = At & -At;
          let pt = ht.get(tt);
          for (void 0 === pt && (pt = [], ht.set(tt, pt)); pt.length <= Lt;) pt.push(0);
          pt[Lt] |= Rt
        }
      }
      removeTag(tt, pt) {
        if (pt === KL) return;
        const ht = tt.tagViews;
        if (void 0 === ht) return;
        const Lt = this._slot,
          Rt = ~this._bit;
        for (let At = pt; At > 0; At &= At - 1) {
          const tt = ht.get(At & -At);
          void 0 !== tt && Lt < tt.length && (tt[Lt] &= Rt)
        }
      }
      removeAllTagsOnTree(tt) {
        const pt = tt.tagViews;
        if (void 0 === pt) return;
        const ht = this._slot,
          Lt = ~this._bit;
        pt.forEach((tt => {
          ht < tt.length && (tt[ht] &= Lt)
        }))
      }
      add(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KL,
          ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(tt, pt, ht, !1)
      }
      _addImmediate(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KL;
        this._add(tt, pt, !0, !0)
      }
      _add(tt, pt, ht, Lt) {
        const At = tt?.[ft];
        if (!At) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${FL(tt)}`), !1;
        const bt = At.parent;
        if (!bt && 0 !== tt[Ut]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${At.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== At.root && this._bindRoot(At.root);
        const Gt = bt?.[ft];
        if (!Lt && Gt?.isStreamCollection) return Wp(bt, this.id, At.parentIndex), !0;
        const et = tt.constructor[Symbol.metadata],
          kt = this.isVisible(At);
        if (!this.iterable || !ht || kt && -1 !== this.items.indexOf(tt) || this.items.push(tt), this.markVisible(At), ht && bt && this.addParentOf(At, pt), !Lt && At.isStreamCollection) return !0;
        if (pt === KL && At.isNew) return this._markSubtreeVisible(At, pt), !1;
        let mt = this.changes.get(tt[Ut]);
        void 0 === mt && (mt = new Map, this.changes.set(tt[Ut], mt));
        let Tt = !1;
        const Ot = At.encDescriptor.tags;
        if (At.forEachChild(((tt, ht) => {
            const Lt = Ot[ht];
            if (void 0 !== Lt) {
              if (!(Lt === KL || pt !== KL && 0 !== (Lt & pt))) return
            }
            this.add(tt.ref, pt, !1) && (Tt = !0)
          })), pt !== KL) {
          this.addTag(At, pt);
          const tt = et?.[Xt];
          if (void 0 !== tt)
            for (let ht = pt; ht > 0; ht &= ht - 1) tt[ht & -ht]?.forEach((tt => {
              At.getChange(tt) !== Rt.DELETE && mt.set(tt, Rt.ADD)
            }))
        }
        if ((pt === KL || !kt) && (!At.isNew || Tt))
          if (At.isArray && "string" !== typeof At.refTarget[Kt]) At.refTarget.items.length > 0 && (mt.set(-1, Rt.ADD), Tt = !0);
          else {
            const tt = At.encDescriptor.tags;
            At.forEachLive((ht => {
              const Lt = tt[ht];
              (void 0 === Lt || Lt === KL || pt !== KL && 0 !== (Lt & pt)) && (mt.set(ht, Rt.ADD), Tt = !0)
            }))
          } return Tt
      }
      _markSubtreeVisible(tt, pt) {
        const ht = tt.encDescriptor.tags;
        tt.forEachChild(((tt, Lt) => {
          const Rt = ht[Lt];
          if (void 0 !== Rt) {
            if (!(Rt === KL || pt !== KL && 0 !== (Rt & pt))) return
          }
          tt.isNew ? (this.markVisible(tt), this._markSubtreeVisible(tt, pt)) : this._add(tt.ref, pt, !1, !1)
        }))
      }
      addParentOf(tt, pt) {
        const ht = tt.parent[ft],
          Lt = tt.parentIndex;
        this.isVisible(ht) || this.markVisible(ht);
        const At = ht.parent?.[ft];
        if (At && this.addParentOf(ht, pt), ht.hasFilteredFields && ht.getChange(Lt) !== Rt.DELETE) {
          let At = this.changes.get(ht.ref[Ut]);
          void 0 === At && (At = new Map, this.changes.set(ht.ref[Ut], At));
          const bt = ht.encDescriptor.tags[Lt];
          void 0 !== bt && bt !== KL && 0 !== (bt & pt) && this.addTag(ht, pt), At.set(ht.isArray ? tt : Lt, Rt.ADD)
        }
      }
      _touchAncestorsOf(tt) {
        let pt = tt.parent?.[ft];
        if (void 0 === pt) return;
        const ht = [];
        for (; void 0 !== pt;) {
          if (pt.hasFilteredFields) {
            const tt = pt.ref[Ut];
            if (this.changes.has(tt)) break;
            ht.push(pt)
          }
          pt = pt.parent?.[ft]
        }
        for (let Lt = ht.length - 1; Lt >= 0; Lt--) this.changes.set(ht[Lt].ref[Ut], new Map)
      }
      remove(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KL,
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = tt?.[ft];
        if (!Lt) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${FL(tt)}`), this;
        const At = Lt.parent?.[ft];
        if (At?.isStreamCollection) return this.unmarkVisible(Lt), this.iterable && !ht && uL(this.items, this.items.indexOf(tt)),
          function(tt, pt, ht, Lt, At) {
            const bt = tt._stream;
            if (void 0 === bt) return !1;
            const Ut = bt.pendingByView.get(pt);
            if (Ut?.has(Lt)) return Ut.delete(Lt), !1;
            const Gt = bt.sentByView.get(pt);
            if (Gt?.has(Lt)) {
              Gt.delete(Lt);
              let tt = At.get(ht);
              return void 0 === tt && (tt = new Map, At.set(ht, tt)), tt.set(Lt, Rt.DELETE), !0
            }
          }(Lt.parent, this.id, Lt.parent[Ut], Lt.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(Lt), this;
        if (Lt.isStreamCollection) {
          this.unmarkVisible(Lt), this.iterable && !ht && uL(this.items, this.items.indexOf(tt));
          const pt = Lt.ref,
            At = pt._stream;
          if (void 0 !== At) {
            At.pendingByView.get(this.id)?.clear();
            const tt = At.sentByView.get(this.id);
            if (void 0 !== tt && tt.size > 0) {
              const ht = pt[Ut];
              let Lt = this.changes.get(ht);
              void 0 === Lt && (Lt = new Map, this.changes.set(ht, Lt));
              for (const pt of tt) Lt.set(pt, Rt.DELETE);
              tt.clear()
            }
          }
          return this
        }
        this.unmarkVisible(Lt), this.iterable && !ht && uL(this.items, this.items.indexOf(tt));
        const bt = Lt.ref,
          Gt = bt.constructor[Symbol.metadata],
          et = bt[Ut];
        this._touchAncestorsOf(Lt);
        let kt = this.changes.get(et);
        if (void 0 === kt && (kt = new Map, this.changes.set(et, kt)), pt === KL) {
          const tt = Lt.parent;
          if (tt && !ap.isValidInstance(tt) && Lt.isFiltered) {
            const pt = At.isArray ? Lt : Lt.parentIndex,
              ht = tt[Ut];
            let bt = this.changes.get(ht);
            void 0 === bt ? (bt = new Map, this.changes.set(ht, bt)) : bt.get(pt) === Rt.ADD && this._dropPendingEntries(Lt), bt.set(pt, Rt.DELETE), this._recursiveDeleteVisibleChangeTree(Lt)
          } else Gt?.[lt]?.forEach((tt => this._removeViewField(Lt, kt, tt)))
        } else {
          const tt = Gt?.[Xt];
          if (void 0 !== tt)
            for (let ht = pt; ht > 0; ht &= ht - 1) tt[ht & -ht]?.forEach((tt => this._removeViewField(Lt, kt, tt)))
        }
        return void 0 === pt ? this.removeAllTagsOnTree(Lt) : this.removeTag(Lt, pt), this
      }
      has(tt) {
        return this.isVisible(tt[ft])
      }
      hasTag(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KL;
        return this.hasTagOnTree(tt[ft], pt)
      }
      subscribe(tt, pt) {
        const ht = tt?.[ft];
        if (!ht) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${FL(tt)}`), this;
        if (void 0 === this._root && void 0 !== ht.root && this._bindRoot(ht.root), void 0 !== pt)
          if (ht.isStreamCollection) {
            const ht = jp(tt);
            null === pt ? ht.priorityByView?.delete(this.id) : (ht.priorityByView ??= new Map).set(this.id, pt)
          } else {
            const pt = tt?.constructor?.name ?? "collection",
              Lt = ht.parent;
            if (void 0 === Lt) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${pt} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const tt = Lt?.constructor?.[Symbol.metadata]?.[ht.parentIndex]?.name,
                Rt = tt ? `${Lt.constructor.name}#${tt}` : pt;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Rt} is a ${pt}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(ht)) return this;
        const Lt = void 0 !== ht.parent && !this.isVisible(ht);
        if (Lt ? (this.addParentOf(ht, KL), this._add(tt, KL, !1, !1)) : this.markVisible(ht), this._setSubscribed(ht), ht.isStreamCollection) {
          const pt = tt;
          ht.forEachChild(((tt, ht) => {
            Wp(pt, this.id, ht)
          }))
        } else Lt || ht.forEachChild((tt => {
          this.markVisible(tt)
        }));
        return this
      }
      unsubscribe(tt) {
        const pt = tt?.[ft];
        if (!pt) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${FL(tt)}`), this;
        if (!this.isSubscribed(pt)) return this;
        this._clearSubscribed(pt);
        const ht = pt.ref[Ut];
        if (pt.isStreamCollection) {
          const pt = tt._stream;
          if (void 0 !== pt) {
            pt.pendingByView.get(this.id)?.clear();
            const tt = pt.sentByView.get(this.id);
            if (void 0 !== tt && tt.size > 0) {
              let pt = this.changes.get(ht);
              void 0 === pt && (pt = new Map, this.changes.set(ht, pt));
              for (const ht of tt) pt.set(ht, Rt.DELETE);
              tt.clear()
            }
          }
        } else {
          const tt = pt.isArray;
          let Lt = this.changes.get(ht);
          pt.forEachChild(((pt, At) => {
            void 0 === Lt && (Lt = new Map, this.changes.set(ht, Lt)), Lt.set(tt ? pt : At, Rt.DELETE), this.unmarkVisible(pt)
          }))
        }
        return this.unmarkVisible(pt), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let tt = 0, pt = this.items.length; tt < pt; tt++) this.remove(this.items[tt], KL, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(tt) {
        let pt = this.isVisible(tt);
        if (!pt && tt.isVisibilitySharedWithParent)
          if (this.isVisible(tt.parent[ft])) this.markVisible(tt), pt = !0;
          else
            for (let ht = tt.extraParents; void 0 !== ht; ht = ht.next) {
              const Lt = ht.ref[ft];
              if (Lt.isFiltered && this.isVisible(Lt)) {
                this.markVisible(tt), pt = !0;
                break
              }
            }
        return pt
      }
      _recursiveDeleteVisibleChangeTree(tt) {
        tt.forEachChild((tt => {
          this.unmarkVisible(tt), this._recursiveDeleteVisibleChangeTree(tt)
        }))
      }
      _dropPendingEntries(tt) {
        this.changes.delete(tt.ref[Ut]), tt.forEachChild((tt => this._dropPendingEntries(tt)))
      }
      _removeViewField(tt, pt, ht) {
        const Lt = pt.get(ht) === Rt.ADD;
        pt.set(ht, Rt.DELETE);
        const At = tt.ref[tt.encDescriptor.names[ht]],
          bt = At?.[ft];
        bt && (this.unmarkVisible(bt), this._recursiveDeleteVisibleChangeTree(bt), Lt && this._dropPendingEntries(bt))
      }
    }

    function vL(tt) {
      tt.structSwitchEmitted || (tt.shouldEmitSwitch && (tt.buffer[tt.it.offset++] = 255, hp.number(tt.buffer, tt.ref[Ut], tt.it)), tt.structSwitchEmitted = !0)
    }

    function ZL(tt, pt) {
      wL(tt, pt, Rt.ADD)
    }

    function yL(tt, pt) {
      if (pt._fullSyncGen === tt.gen) return;
      pt._fullSyncGen = tt.gen;
      if (!tt.hasView || tt.view.isChangeTreeVisible(pt)) {
        const ht = pt.encDescriptor;
        tt.changeTree = pt, tt.ref = pt.ref, tt.encoder = ht.encoder, tt.filter = ht.filter, tt.metadata = ht.metadata, tt.treeIsFiltered = pt.isFiltered, tt.isSchema = ht.isSchema, tt.filterBitmask = ht.filterBitmask, tt.tags = ht.tags, tt.structSwitchEmitted = !1, tt.shouldEmitSwitch = tt.hasView || tt.it.offset > tt.initialOffset || pt !== tt.rootChangeTree, pt.isArray && pt.collDirty.size > 0 && (pt.flags |= 512), bh(pt, tt, ZL)
      }
      oh(pt, tt, NL)
    }

    function NL(tt, pt, ht) {
      yL(tt, pt)
    }

    function wL(tt, pt, ht) {
      if (pt < 0) {
        if (tt.treeIsFiltered !== tt.emitFiltered) return;
        return vL(tt), void(tt.buffer[tt.it.offset++] = 255 & Math.abs(pt))
      }
      if ((tt.isSchema ? tt.treeIsFiltered || (pt < 32 ? 0 !== (tt.filterBitmask & 1 << pt) : void 0 !== tt.tags[pt]) : tt.treeIsFiltered) !== tt.emitFiltered) return;
      const Lt = tt.isEncodeAll ? Rt.ADD : ht;
      void 0 !== Lt && (void 0 === tt.filter || tt.filter(tt.ref, pt, tt.view)) && (vL(tt), tt.encoder(tt.self, tt.buffer, tt.changeTree, pt, Lt, tt.it, tt.isEncodeAll, tt.hasView, tt.metadata))
    }

    function xL(tt, pt) {
      const ht = new Uint8Array(tt.length + pt.length);
      return ht.set(tt, 0), ht.set(pt, tt.length), ht
    }
    class HL {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(HL.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(tt, pt) {
        this.context = Np.cache(tt.constructor), this.root = pt ?? new WL(this.context), this.setState(tt)
      }
      setState(tt) {
        this.state = tt, this.state[ft].setRoot(this.root)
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
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.offset;
        return this._encodeChannel(tt, pt, ht, Lt, !1)
      }
      encodeUnreliable() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.offset;
        return this._encodeChannel(tt, pt, ht, Lt, !0)
      }
      _encodeChannel(tt, pt, ht, Lt, Rt) {
        this.root.pendingFilterRefresh.length > 0 && Gh(this.root);
        const At = void 0 !== pt,
          bt = this.state[ft],
          Ut = this._encodeCtx;
        Ut.self = this, Ut.buffer = ht, Ut.it = tt, Ut.view = pt, Ut.isEncodeAll = !1, Ut.hasView = At, Ut.emitFiltered = At;
        let Gt = Rt ? this.root.unreliableChanges : this.root.changes;
        for (; Gt = Gt.next;) {
          const ht = Gt.changeTree;
          if (At && !pt.isChangeTreeVisible(ht)) continue;
          const et = Rt ? ht.unreliableRecorder : ht;
          if (!et || !et.has()) continue;
          const kt = ht.encDescriptor;
          Ut.changeTree = ht, Ut.ref = ht.ref, Ut.encoder = kt.encoder, Ut.filter = kt.filter, Ut.metadata = kt.metadata, Ut.treeIsFiltered = ht.isFiltered, Ut.isSchema = kt.isSchema, Ut.filterBitmask = kt.filterBitmask, Ut.tags = kt.tags, Ut.structSwitchEmitted = !1, Ut.isRootTree = ht === bt, Ut.shouldEmitSwitch = At || tt.offset > Lt || !Ut.isRootTree, et.forEachWithCtx(Ut, wL)
        }
        return Rt || At || !this._isStreamBroadcastMode || this._emitStreamBroadcast(ht, tt), tt.offset > ht.byteLength ? (ht = this._resizeBuffer(ht, tt.offset), tt.offset = Lt, this._encodeChannel(tt, pt, ht, Lt, Rt)) : ht.subarray(0, tt.offset)
      }
      encodeFullSync(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.offset;
        this.root.pendingFilterRefresh.length > 0 && Gh(this.root);
        const At = void 0 !== Lt,
          bt = this.state[ft],
          Ut = this._encodeCtx;
        return Ut.self = this, Ut.buffer = pt, Ut.it = tt, Ut.view = Lt, Ut.isEncodeAll = !0, Ut.hasView = At, Ut.emitFiltered = ht, Ut.gen = ++this._fullSyncGen, Ut.initialOffset = Rt, Ut.rootChangeTree = bt, yL(Ut, bt), tt.offset > pt.byteLength ? (pt = this._resizeBuffer(pt, tt.offset), tt.offset = Rt, this.encodeFullSync(tt, pt, ht, Lt, Rt)) : pt.subarray(0, tt.offset)
      }
      _resizeBuffer(tt, pt) {
        const ht = Math.ceil(pt / HL.BUFFER_SIZE) * HL.BUFFER_SIZE,
          Lt = new Uint8Array(ht);
        return Lt.set(tt), tt === this.sharedBuffer && (this.sharedBuffer = Lt), Lt
      }
      encodeAll() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(tt, pt, !1)
      }
      encodeAllView(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Rt = ht.offset;
        return Lt = this.encodeFullSync(ht, Lt, !0, tt, Rt), xL(Lt.subarray(0, pt), Lt.subarray(Rt, ht.offset))
      }
      ensureCapacity(tt, pt) {
        if (pt + HL.BUFFER_SIZE <= tt.byteLength) return tt;
        const ht = Math.ceil((pt + HL.BUFFER_SIZE) / HL.BUFFER_SIZE) * HL.BUFFER_SIZE,
          Lt = new Uint8Array(ht);
        return Lt.set(tt.subarray(0, pt)), tt === this.sharedBuffer && (this.sharedBuffer = Lt), Lt
      }
      encodeView(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          At = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const bt = ht.offset;
        this._emitStreamPriority(tt);
        for (const Gt of tt.changes.keys()) {
          const pt = tt.changes.get(Gt),
            At = this.root.changeTrees[Gt];
          if (void 0 === At) {
            tt.changes.delete(Gt);
            continue
          }
          if (0 === pt.size) continue;
          const bt = At.encDescriptor,
            et = bt.encoder,
            kt = bt.metadata,
            mt = At.ref,
            Ot = At.refTarget;
          Lt = this.ensureCapacity(Lt, ht.offset), Lt[ht.offset++] = 255, hp.number(Lt, mt[Ut], ht);
          for (const [Gt, rt] of pt) {
            let pt;
            if (-1 === Gt) {
              const tt = Ot.tmpItems,
                pt = Ot.deletedIndexes;
              for (let bt = 0; bt < tt.length; bt++) void 0 !== tt[bt] && !0 !== pt[bt] && et(this, Lt, At, bt, Rt.ADD, ht, !1, !0, kt);
              continue
            }
            if ("number" === typeof Gt) pt = Gt;
            else {
              const ht = Gt.indexInParent(mt);
              if (void 0 === ht) continue;
              if (pt = ht, rt === Rt.ADD && At.getChange(pt) === Rt.DELETE) {
                tt.changes.delete(Gt.ref[Ut]);
                continue
              }
            }
            et(this, Lt, At, pt, void 0 !== Ot[Tt](pt) && rt || Rt.DELETE, ht, !1, !0, kt)
          }
        }
        return tt.changes.clear(), Lt = this.encode(ht, tt, Lt), At ? xL(Lt.subarray(0, pt), Lt.subarray(bt, ht.offset)) : Lt.subarray(bt, ht.offset)
      }
      encodeUnreliableView(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Rt = ht.offset;
        return Lt = this.encodeUnreliable(ht, tt, Lt, Rt), xL(Lt.subarray(0, pt), Lt.subarray(Rt, ht.offset))
      }
      _emitStreamBroadcast(tt, pt) {
        const ht = this.root.streamTrees;
        for (const Lt of ht) {
          const ht = Lt,
            At = ht[ft],
            bt = ht[Ut];
          if (void 0 === bt) continue;
          const Gt = ht._stream,
            et = Gt.broadcastDeletes,
            kt = Gt.broadcastPending,
            mt = Gt.sentBroadcast,
            Ot = et.size > 0,
            rt = kt.size > 0,
            Kt = At.encDescriptor,
            it = Kt.encoder,
            qt = Kt.metadata;
          if (Ot || rt) {
            if (tt[pt.offset++] = 255, hp.number(tt, bt, pt), Ot) {
              for (const ht of et) it(this, tt, At, ht, Rt.DELETE, pt, !1, !1, qt);
              et.clear()
            }
            const Lt = Gt.maxPerTick,
              rt = [];
            let Kt = 0;
            const ot = [];
            for (const bt of kt) {
              if (Kt >= Lt) break;
              const Ut = ht[Tt](bt);
              void 0 !== Ut ? (it(this, tt, At, bt, Rt.ADD, pt, !1, !1, qt), mt.add(bt), rt.push(Ut), ot.push(bt), Kt++) : ot.push(bt)
            }
            for (const tt of ot) kt.delete(tt);
            for (const ht of rt) {
              const Lt = ht[ft];
              if (void 0 === Lt) continue;
              const At = ht[Ut];
              if (void 0 === At) continue;
              tt[pt.offset++] = 255, hp.number(tt, At, pt);
              const bt = Lt.encDescriptor,
                Gt = bt.encoder,
                et = bt.metadata;
              Lt.forEachLive((ht => {
                ap.hasUnreliableAtIndex(et, ht) || Gt(this, tt, Lt, ht, Rt.ADD, pt, !1, !1, et)
              }))
            }
          }
          for (const Lt of mt) {
            const Rt = ht[Tt](Lt);
            if (void 0 === Rt) continue;
            const At = Rt[ft];
            if (void 0 === At || !At.has()) continue;
            const bt = Rt[Ut];
            if (void 0 === bt) continue;
            tt[pt.offset++] = 255, hp.number(tt, bt, pt);
            const Gt = At.encDescriptor,
              et = Gt.encoder,
              kt = Gt.metadata;
            At.forEach(((ht, Lt) => {
              ht < 0 || ap.hasUnreliableAtIndex(kt, ht) || et(this, tt, At, ht, Lt, pt, !1, !1, kt)
            }))
          }
        }
      }
      _emitStreamPriority(tt) {
        const pt = this.root.streamTrees;
        if (0 === pt.size) return;
        const ht = tt.id;
        for (const Lt of pt) {
          const pt = Lt,
            At = pt._stream,
            bt = At.pendingByView.get(ht);
          if (void 0 === bt || 0 === bt.size) continue;
          const Gt = At.priorityByView?.get(ht),
            et = void 0 !== Gt,
            kt = At.priority,
            mt = At.maxPerTick,
            Ot = [],
            rt = [];
          if (et || void 0 !== kt) {
            const ht = [],
              Lt = [];
            let Rt = 0;
            for (const At of bt) {
              const bt = pt[Tt](At);
              if (void 0 === bt) {
                rt.push(At);
                continue
              }
              const Ut = et ? Gt(bt) : kt(tt, bt);
              if (Rt < mt) {
                let tt = Rt++;
                for (; tt > 0 && Lt[tt - 1] < Ut;) Lt[tt] = Lt[tt - 1], ht[tt] = ht[tt - 1], tt--;
                Lt[tt] = Ut, ht[tt] = At
              } else if (Ut > Lt[mt - 1]) {
                let tt = mt - 1;
                for (; tt > 0 && Lt[tt - 1] < Ut;) Lt[tt] = Lt[tt - 1], ht[tt] = ht[tt - 1], tt--;
                Lt[tt] = Ut, ht[tt] = At
              }
            }
            for (let tt = 0; tt < Rt; tt++) Ot.push(ht[tt])
          } else
            for (const tt of bt) {
              if (Ot.length >= mt) break;
              Ot.push(tt)
            }
          for (const tt of rt) bt.delete(tt);
          const Kt = Ot.length;
          let it = At.sentByView.get(ht);
          void 0 === it && (it = new Set, At.sentByView.set(ht, it));
          for (let ht = 0; ht < Kt; ht++) {
            const Lt = Ot[ht],
              At = pt[Tt](Lt);
            if (void 0 === At) {
              bt.delete(Lt);
              continue
            }
            tt._addImmediate(At);
            const Gt = At[ft];
            if (void 0 !== Gt) {
              const pt = At[Ut];
              let ht = tt.changes.get(pt);
              void 0 === ht && (ht = new Map, tt.changes.set(pt, ht));
              const Lt = Gt.metadata;
              Gt.forEachLive((tt => {
                ap.hasUnreliableAtIndex(Lt, tt) || ht.set(tt, Rt.ADD)
              }))
            }
            bt.delete(Lt), it.add(Lt)
          }
        }
      }
      discardChanges() {
        const tt = this.root.changes;
        let pt = tt.next;
        const ht = this.root;
        for (; pt;) {
          const tt = pt.next;
          pt.changeTree.endEncode(), ht.releaseNode(pt), pt = tt
        }
        tt.next = void 0, tt.tail = void 0
      }
      discardUnreliableChanges() {
        const tt = this.root.unreliableChanges;
        let pt = tt.next;
        const ht = this.root;
        for (; pt;) {
          const tt = pt.next;
          pt.changeTree.endEncodeUnreliable(), ht.releaseNode(pt), pt = tt
        }
        tt.next = void 0, tt.tail = void 0
      }
      tryEncodeTypeId(tt, pt, ht, Lt) {
        const Rt = this.context.getTypeId(pt),
          At = this.context.getTypeId(ht);
        void 0 !== At ? Rt !== At && (tt[Lt.offset++] = 213, hp.number(tt, At, Lt)) : console.warn(`@colyseus/schema WARNING: Class "${ht.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const tt = this.root;
        if (0 === tt.streamTrees.size) return !1;
        const pt = 0 === tt.activeViews.size;
        for (const ht of tt.streamTrees)
          if (pt ? dp(ht) : sp(ht, tt)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class VL extends Error {
      constructor(tt) {
        super(tt), this.name = "DecodingWarning"
      }
    }
    const cL = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class zL {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(tt, pt), void 0 === pt[Ut] ? (cL.value = tt, Object.defineProperty(pt, Ut, cL)) : pt[Ut] !== tt && (pt[Ut] = tt), ht && (this.refCount[tt] = (this.refCount[tt] || 0) + 1), this.deletedRefs.has(tt) && this.deletedRefs.delete(tt)
      }
      removeRef(tt) {
        const pt = this.refCount[tt];
        if (void 0 !== pt)
          if (0 !== pt)(this.refCount[tt] = pt - 1) <= 0 && this.deletedRefs.add(tt);
          else try {
            const pt = this.refs.get(tt);
            throw new VL(`trying to remove refId '${tt}' with 0 refCount (${pt.constructor.name}: ${JSON.stringify(pt)})`)
          } catch (UR) {
            console.warn(UR)
          } else try {
            throw new VL("trying to remove refId that doesn't exist: " + tt)
          } catch (UR) {
            console.warn(UR)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((tt => {
          if (this.refCount[tt] > 0) return;
          const pt = this.refs.get(tt),
            ht = pt.constructor[Symbol.metadata];
          if (null != ht)
            for (const Lt in ht) {
              const tt = pt[ht[Lt].name];
              if ("object" === typeof tt && tt) {
                const pt = tt[Ut];
                void 0 === pt || this.deletedRefs.has(pt) || this.removeRef(pt)
              }
            } else "function" === typeof pt[Kt] && Array.from(pt.values()).forEach((tt => {
              const pt = tt[Ut];
              void 0 === pt || this.deletedRefs.has(pt) || this.removeRef(pt)
            }));
          this.refs.delete(tt), delete this.refCount[tt], delete this.callbacks[tt]
        })), this.deletedRefs.clear()
      }
      addCallback(tt, pt, ht) {
        if (void 0 === tt) {
          const tt = "number" === typeof pt ? Rt[pt] : pt;
          throw new Error(`Can't addCallback on '${tt}' (refId is undefined)`)
        }
        return this.callbacks[tt] || (this.callbacks[tt] = {}), this.callbacks[tt][pt] || (this.callbacks[tt][pt] = []), this.callbacks[tt][pt].push(ht), () => this.removeCallback(tt, pt, ht)
      }
      removeCallback(tt, pt, ht) {
        const Lt = this.callbacks?.[tt]?.[pt]?.indexOf(ht);
        void 0 !== Lt && -1 !== Lt && uL(this.callbacks[tt][pt], Lt)
      }
    }
    class aL {
      context;
      state;
      root;
      currentRefId = 0;
      lV;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(tt, pt) {
        this.setState(tt), this.context = pt || new Np(tt.constructor)
      }
      setState(tt) {
        this.state = tt, this.root = new zL, this.root.addRef(0, tt)
      }
      decode(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Rt = void 0 !== this.lV ? [] : null,
          At = this.root,
          bt = tt.byteLength;
        let Ut = ht.constructor[kt];
        for (this.currentRefId = 0; pt.offset < bt;) {
          if (tt[pt.offset] == Lt) {
            pt.offset++, ht[It]?.();
            const Lt = Ip.number(tt, pt),
              Rt = At.refs.get(Lt);
            Rt ? (ht = Rt, Ut = ht.constructor[kt], this.currentRefId = Lt) : (console.error(`"refId" not found: ${Lt}`, {
              previousRef: ht,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(tt, pt, bt));
            continue
          } - 1 !== Ut(this, tt, pt, ht, Rt) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(tt, pt, bt))
        }
        return ht[It]?.(), null !== this.resyncVisited && function(tt, pt) {
          tt.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Nh(tt, tt.state, new Set, pt)
        }(this, Rt), null !== Rt && this.lV?.(Rt), At.garbageCollectDeletedRefs(), Rt
      }
      decodeResync(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(tt, pt)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(tt, pt, ht) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Rt = {
          offset: pt.offset
        };
        for (; pt.offset < ht && (tt[pt.offset] !== Lt || (Rt.offset = pt.offset + 1, !this.root.refs.has(Ip.number(tt, Rt))));) pt.offset++
      }
      getInstanceType(tt, pt, ht) {
        let Lt;
        if (213 === tt[pt.offset]) {
          pt.offset++;
          const ht = Ip.number(tt, pt);
          Lt = this.context.get(ht)
        }
        return Lt || ht
      }
      createInstanceOfType(tt) {
        return tt.initializeForDecoder()
      }
      removeChildRefs(tt, pt) {
        const ht = "string" !== typeof tt[Kt],
          Lt = tt[Ut];
        tt.forEach(((At, bt) => {
          pt?.push({
            ref: tt,
            refId: Lt,
            op: Rt.DELETE,
            field: bt,
            value: void 0,
            previousValue: At
          }), ht && this.root.removeRef(At[Ut])
        }))
      }
    }
    const EL = lL({
        min: fL.float64(),
        max: fL.float64(),
        bits: fL.uint8(),
        mode: fL.uint8()
      }, "QuantizedDescriptor"),
      SL = lL({
        name: fL.string(),
        type: fL.string(),
        referencedType: fL.number(),
        childPrimitive: fL.string(),
        quantized: fL.ref(EL).optional()
      }, "ReflectionField"),
      JL = lL({
        id: fL.number(),
        extendsId: fL.number(),
        fields: fL.array(SL)
      }, "ReflectionType"),
      tR = lL({
        types: fL.array(JL),
        rootType: fL.number()
      }, "Reflection");

    function pR(tt) {
      const pt = tt.root,
        ht = pt.callbacks,
        Lt = new WeakMap;
      let At;

      function bt(tt, ht) {
        let et = ht.instance?.constructor[Symbol.metadata] || tt,
          kt = ht.instance && "function" === typeof ht.instance.forEach || tt && !sL.is(tt);
        if (et && !kt) {
          const tt = function(tt, Rt, bt, Gt) {
            return Gt && void 0 !== ht.instance[Rt] && !Lt.has(At) && bt(ht.instance[Rt], void 0), pt.addCallback(tt[Ut], Rt, bt)
          };
          return new Proxy({
            listen: function(pt, Rt) {
              let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (ht.instance) return tt(ht.instance, pt, Rt, bt);
              {
                let Ut = () => {};
                return ht.onInstanceAvailable(((ht, Gt) => {
                  Ut = tt(ht, pt, Rt, bt && Gt && !Lt.has(At))
                })), () => Ut()
              }
            },
            onChange: function(tt) {
              return pt.addCallback(ht.instance[Ut], Rt.REPLACE, tt)
            },
            bindTo: function(tt, Lt) {
              return Lt || (Lt = Object.keys(et).map((tt => et[tt].name))), pt.addCallback(ht.instance[Ut], Rt.REPLACE, (() => {
                Lt.forEach((pt => tt[pt] = ht.instance[pt]))
              }))
            }
          }, {
            get(tt, pt) {
              const Lt = et[et[pt]];
              if (Lt) {
                const tt = ht.instance?.[pt],
                  Rt = Lt => {
                    const Rt = Gt(ht.instance).listen(pt, ((tt, pt) => {
                      Lt(tt, !1), Rt?.()
                    }), !1);
                    void 0 !== tt?.[Ut] && Lt(tt, !0)
                  };
                return bt(Lt.type, {
                  instance: void 0 !== tt?.[Ut] && tt,
                  parentInstance: ht.instance,
                  onInstanceAvailable: Rt
                })
              }
              return tt[pt]
            },
            has: (tt, pt) => void 0 !== et[pt],
            set(tt, pt, ht) {
              throw new Error("not allowed")
            },
            deleteProperty(tt, pt) {
              throw new Error("not allowed")
            }
          })
        } {
          const tt = function(tt, ht, bt) {
              return bt && tt.forEach(((tt, pt) => ht(tt, pt))), pt.addCallback(tt[Ut], Rt.ADD, ((tt, pt) => {
                Lt.set(ht, !0), At = ht, ht(tt, pt), Lt.delete(ht), At = void 0
              }))
            },
            bt = function(tt, ht) {
              return pt.addCallback(tt[Ut], Rt.DELETE, ht)
            },
            Gt = function(tt, ht) {
              return pt.addCallback(tt[Ut], Rt.REPLACE, ht)
            };
          return new Proxy({
            rC: function(pt) {
              let Rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (ht.instance) return tt(ht.instance, pt, Rt && !Lt.has(At));
              if (ht.onInstanceAvailable) {
                let bt = () => {};
                return ht.onInstanceAvailable(((ht, Ut) => {
                  bt = tt(ht, pt, Rt && Ut && !Lt.has(At))
                })), () => bt()
              }
            },
            tV: function(tt) {
              if (ht.instance) return bt(ht.instance, tt);
              if (ht.onInstanceAvailable) {
                let pt = () => {};
                return ht.onInstanceAvailable((ht => {
                  pt = bt(ht, tt)
                })), () => pt()
              }
            },
            onChange: function(tt) {
              if (ht.instance) return Gt(ht.instance, tt);
              if (ht.onInstanceAvailable) {
                let pt = () => {};
                return ht.onInstanceAvailable((ht => {
                  pt = Gt(ht, tt)
                })), () => pt()
              }
            }
          }, {
            get(tt, pt) {
              if (!tt[pt]) throw new Error(`Can't access '${pt}' through callback proxy. access the instance directly.`);
              return tt[pt]
            },
            has: (tt, pt) => void 0 !== tt[pt],
            set(tt, pt, ht) {
              throw new Error("not allowed")
            },
            deleteProperty(tt, pt) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Gt(tt) {
        return bt(void 0, {
          instance: tt
        })
      }
      return tt.lV = function(tt) {
        const pt = new Set;
        for (let Lt = 0, At = tt.length; Lt < At; Lt++) {
          const At = tt[Lt],
            bt = At.refId,
            Gt = At.ref,
            et = ht[bt];
          if (et) {
            if ((At.op & Rt.DELETE) === Rt.DELETE && sL.isSchema(At.previousValue)) {
              const tt = ht[At.previousValue[Ut]]?.[Rt.DELETE];
              for (let pt = tt?.length - 1; pt >= 0; pt--) tt[pt]()
            }
            if (sL.isSchema(Gt)) {
              if (!pt.has(bt)) {
                const tt = et?.[Rt.REPLACE];
                for (let pt = tt?.length - 1; pt >= 0; pt--) tt[pt]()
              }
              if (et.hasOwnProperty(At.field)) {
                const tt = et[At.field];
                for (let pt = tt?.length - 1; pt >= 0; pt--) tt[pt](At.value, At.previousValue)
              }
            } else {
              if ((At.op & Rt.DELETE) === Rt.DELETE) {
                if (void 0 !== At.previousValue) {
                  const tt = et[Rt.DELETE];
                  for (let pt = tt?.length - 1; pt >= 0; pt--) tt[pt](At.previousValue, At.dynamicIndex ?? At.field)
                }
                if ((At.op & Rt.ADD) === Rt.ADD) {
                  const tt = et[Rt.ADD];
                  for (let pt = tt?.length - 1; pt >= 0; pt--) tt[pt](At.value, At.dynamicIndex ?? At.field)
                }
              } else if ((At.op & Rt.ADD) === Rt.ADD && At.previousValue !== At.value) {
                const tt = et[Rt.ADD];
                for (let pt = tt?.length - 1; pt >= 0; pt--) tt[pt](At.value, At.dynamicIndex ?? At.field)
              }
              if (At.value !== At.previousValue && (void 0 !== At.value || void 0 !== At.previousValue)) {
                const tt = et[Rt.REPLACE];
                for (let pt = tt?.length - 1; pt >= 0; pt--) tt[pt](At.value, At.dynamicIndex ?? At.field)
              }
            }
            pt.add(bt)
          }
        }
      }, Gt
    }

    function hR(tt, pt) {
      tt.lV = pt
    }
    tR.encode = function(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const ht = tt.context,
        Lt = new tR,
        Rt = new HL(Lt),
        At = ht.schemas.get(tt.state.constructor);
      At > 0 && (Lt.rootType = At);
      const bt = new Set,
        Ut = {},
        Gt = tt => {
          if (void 0 === tt.extendsId || bt.has(tt.extendsId)) {
            bt.add(tt.id), Lt.types.push(tt);
            const pt = Ut[tt.id];
            void 0 !== pt && (delete Ut[tt.id], pt.forEach((tt => Gt(tt))))
          } else void 0 === Ut[tt.extendsId] && (Ut[tt.extendsId] = []), Ut[tt.extendsId].push(tt)
        };
      ht.schemas.forEach(((tt, pt) => {
        const Lt = new JL;
        Lt.id = Number(tt);
        const Rt = Object.getPrototypeOf(pt);
        Rt !== sL && (Lt.extendsId = ht.schemas.get(Rt));
        const At = pt[Symbol.metadata];
        if (At !== Rt[Symbol.metadata]) {
          const tt = At[Ct] ?? -1;
          for (let pt = 0; pt <= tt; pt++) {
            const tt = At[pt];
            if (void 0 === tt) continue;
            const Rt = tt.name;
            if (!Object.prototype.hasOwnProperty.call(At, Rt)) continue;
            const bt = new SL;
            let Ut;
            if (bt.name = Rt, "string" === typeof tt.type) Ut = tt.type;
            else if (np(tt.type)) {
              const pt = tt.type.quantized;
              Ut = "quantized";
              const ht = new EL;
              ht.min = pt.min, ht.max = pt.max, ht.bits = pt.bits, ht.mode = pt.wrap ? 1 : 0, bt.quantized = ht
            } else {
              let pt;
              sL.is(tt.type) ? (Ut = "ref", pt = tt.type) : (Ut = Object.keys(tt.type)[0], "string" === typeof tt.type[Ut] ? bt.childPrimitive = tt.type[Ut] : pt = tt.type[Ut]), bt.referencedType = pt ? ht.getTypeId(pt) : -1
            }
            bt.type = Ut, Lt.fields.push(bt)
          }
        }
        Gt(Lt)
      }));
      for (const et in Ut) Ut[et].forEach((tt => Lt.types.push(tt)));
      return Rt.encodeAll(pt).slice(0, pt.offset)
    }, tR.decode = function(tt, pt) {
      const ht = new tR;
      new aL(ht).decode(tt, pt);
      const Lt = new Np;
      ht.types.forEach((tt => {
        const pt = Lt.get(tt.extendsId) ?? sL,
          ht = class extends pt {};
        Np.register(ht), Lt.add(ht, tt.id)
      }), {});
      ht.types.forEach((tt => {
        const pt = Lt.get(tt.id),
          Rt = ap.initialize(pt),
          At = [];
        let bt = tt;
        do {
          At.push(bt), bt = ht.types.find((tt => tt.id === bt.extendsId))
        } while (bt);
        let Ut = 0;
        At.reverse().forEach((tt => {
          ((tt, pt, ht) => {
            pt.fields.forEach(((pt, Rt) => {
              const At = ht + Rt;
              if (void 0 !== pt.quantized) {
                const ht = pt.quantized;
                ap.addField(tt, At, pt.name, {
                  quantized: Fp({
                    min: ht.min,
                    max: ht.max,
                    bits: ht.bits,
                    mode: 1 === ht.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== pt.referencedType) {
                const ht = pt.type,
                  Rt = Lt.get(pt.referencedType) ?? pt.childPrimitive;
                "ref" === ht ? ap.addField(tt, At, pt.name, Rt) : ap.addField(tt, At, pt.name, {
                  [ht]: Rt
                })
              } else ap.addField(tt, At, pt.name, pt.type)
            }))
          })(Rt, tt, Ut), Ut += tt.fields.length
        }))
      }));
      const Rt = new(Lt.get(ht.rootType || 0));
      return new aL(Rt, Lt)
    }, tR.makeEncodable = function(tt) {
      const pt = tt[Symbol.metadata];
      if (!pt) return tt;
      const ht = pt[Ct];
      if (void 0 === ht) return tt;
      for (let Lt = 0; Lt <= ht; Lt++) {
        const ht = pt[Lt];
        ht && ap.defineField(tt, pt, Lt, ht.name, ht.type)
      }
      return Object.prototype.hasOwnProperty.call(tt, Dt) && delete tt[Dt], tt
    };
    class LR {
      im;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(tt) {
        this.im = tt, this.im.lV = this.lV.bind(this)
      }
      get callbacks() {
        return this.im.root.callbacks
      }
      get state() {
        return this.im.state
      }
      addCallback(tt, pt, ht) {
        return this.im.root.addCallback(tt, pt, ht)
      }
      addCallbackOrWaitCollectionAvailable(tt, pt, ht, Lt) {
        let At = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          bt = () => {};
        const Gt = () => bt(),
          et = tt[pt];
        if (et && void 0 !== et[Ut]) return At = At && !1 === this.isTriggering, ht === Rt.ADD && At && et.forEach(((tt, pt) => {
          Lt(tt, pt)
        })), this.addCallback(et[Ut], ht, Lt);
        {
          let Rt;
          return Rt = this.addCallback(tt[Ut], pt, ((tt, pt) => {
            null !== tt && void 0 !== tt && (Rt(), bt = this.addCallback(tt[Ut], ht, Lt))
          })), bt = Rt, Gt
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(tt, pt, ht) {
        let Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        Lt = Lt && !1 === this.isTriggering;
        const Rt = tt[pt];
        return Lt && null !== Rt && void 0 !== Rt && ht(Rt, void 0), this.addCallback(tt[Ut], pt, ht)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const tt = arguments.length <= 0 ? void 0 : arguments[0],
            pt = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(tt[Ut], Rt.REPLACE, pt)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Rt.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Rt.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      rC() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Rt.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Rt.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      tV() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Rt.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Rt.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(tt, pt, ht) {
        let Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const At = tt.constructor[Symbol.metadata];
        ht || (ht = Object.keys(At).filter((tt => !isNaN(Number(tt)))).map((tt => At[tt].name)));
        const bt = () => {
          for (const Lt of ht) {
            const ht = tt[Lt];
            void 0 !== ht && (pt[Lt] = ht)
          }
        };
        return Lt && bt(), this.addCallback(tt[Ut], Rt.REPLACE, bt)
      }
      lV(tt) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let pt = 0, ht = tt.length; pt < ht; pt++) {
          const ht = tt[pt],
            Lt = ht.refId,
            At = ht.ref,
            bt = this.callbacks[Lt];
          if (bt) {
            if ((ht.op & Rt.DELETE) === Rt.DELETE && sL.isSchema(ht.previousValue)) {
              const tt = ht.previousValue[Ut],
                pt = this.callbacks[tt]?.[Rt.DELETE];
              if (pt)
                for (let ht = pt.length - 1; ht >= 0; ht--) try {
                  pt[ht]()
                } catch (UR) {
                  console.error(UR)
                }
            }
            if (sL.isSchema(At)) {
              if (!this.uniqueRefIds.has(Lt)) {
                const tt = bt[Rt.REPLACE];
                if (tt)
                  for (let pt = tt.length - 1; pt >= 0; pt--) try {
                    tt[pt]()
                  } catch (UR) {
                    console.error(UR)
                  }
              }
              const tt = bt[ht.field];
              if (tt)
                for (let pt = tt.length - 1; pt >= 0; pt--) try {
                  tt[pt](ht.value, ht.previousValue)
                } catch (UR) {
                  console.error(UR)
                }
            } else {
              const tt = ht.dynamicIndex ?? ht.field;
              if ((ht.op & Rt.DELETE) === Rt.DELETE) {
                if (void 0 !== ht.previousValue) {
                  const pt = bt[Rt.DELETE];
                  if (pt)
                    for (let Lt = pt.length - 1; Lt >= 0; Lt--) try {
                      pt[Lt](ht.previousValue, tt)
                    } catch (UR) {
                      console.error(UR)
                    }
                }
                if ((ht.op & Rt.ADD) === Rt.ADD) {
                  const pt = bt[Rt.ADD];
                  if (pt)
                    for (let Lt = pt.length - 1; Lt >= 0; Lt--) try {
                      pt[Lt](ht.value, tt)
                    } catch (UR) {
                      console.error(UR)
                    }
                }
              } else if ((ht.op & Rt.ADD) === Rt.ADD && ht.previousValue !== ht.value) {
                const pt = bt[Rt.ADD];
                if (pt)
                  for (let Lt = pt.length - 1; Lt >= 0; Lt--) try {
                    pt[Lt](ht.value, tt)
                  } catch (UR) {
                    console.error(UR)
                  }
              }
              if (ht.value !== ht.previousValue) {
                const pt = bt[Rt.REPLACE];
                if (pt)
                  for (let Lt = pt.length - 1; Lt >= 0; Lt--) try {
                    pt[Lt](tt, ht.value)
                  } catch (UR) {
                    console.error(UR)
                  }
              }
            }
            this.uniqueRefIds.add(Lt)
          }
        }
        this.isTriggering = !1
      }
    }
    const RR = {
      get(tt) {
        if (tt instanceof aL) return new LR(tt);
        if ("im" in tt.xI) return new LR(tt.xI.im);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(tt) {
        if (tt instanceof aL) return pR(tt);
        if ("im" in tt.xI) return pR(tt.xI.im);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (tt, pt) => hR(tt, pt)
    };
    class AR {
      _free = [];
      _factory;
      _maxSize;
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = tt, this._maxSize = pt.maxSize ?? 1 / 0;
        const ht = pt.preallocate ?? 0;
        for (let Lt = 0; Lt < ht; Lt++) this._free.push(tt())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(tt) {
        sL.reset(tt), this._free.length < this._maxSize && this._free.push(tt)
      }
      get size() {
        return this._free.length
      }
    }

    function bR(tt) {
      return new AR((() => new tt), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Bp("map", {
      constructor: bL
    }), Bp("array", {
      constructor: RL
    }), Bp("set", {
      constructor: GL
    }), Bp("collection", {
      constructor: UL
    })
  },
  11809: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      __addDisposableResource: () => gt,
      __assign: () => At,
      __asyncDelegator: () => Mt,
      __asyncGenerator: () => Dt,
      __asyncValues: () => Ct,
      __await: () => Bt,
      __awaiter: () => rt,
      __classPrivateFieldGet: () => Wt,
      __classPrivateFieldIn: () => Pt,
      __classPrivateFieldSet: () => ut,
      __createBinding: () => Kt,
      __decorate: () => Ut,
      __disposeResources: () => nt,
      __esDecorate: () => et,
      __exportStar: () => it,
      __extends: () => Rt,
      __generator: () => ft,
      __importDefault: () => dt,
      __importStar: () => st,
      __makeTemplateObject: () => jt,
      __metadata: () => Ot,
      __param: () => Gt,
      __propKey: () => mt,
      __read: () => ot,
      __rest: () => bt,
      __rewriteRelativeImportExtension: () => vt,
      __runInitializers: () => kt,
      __setFunctionName: () => Tt,
      __spread: () => It,
      __spreadArray: () => Yt,
      __spreadArrays: () => Qt,
      __values: () => qt,
      default: () => Zt
    });
    var Lt = function(tt, pt) {
      return Lt = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(tt, pt) {
        tt.__proto__ = pt
      } || function(tt, pt) {
        for (var ht in pt) Object.prototype.hasOwnProperty.call(pt, ht) && (tt[ht] = pt[ht])
      }, Lt(tt, pt)
    };

    function Rt(tt, pt) {
      if ("function" !== typeof pt && null !== pt) throw new TypeError("Class extends value " + String(pt) + " is not a constructor or null");

      function ht() {
        this.constructor = tt
      }
      Lt(tt, pt), tt.prototype = null === pt ? Object.create(pt) : (ht.prototype = pt.prototype, new ht)
    }
    var At = function() {
      return At = Object.assign || function(tt) {
        for (var pt, ht = 1, Lt = arguments.length; ht < Lt; ht++)
          for (var Rt in pt = arguments[ht]) Object.prototype.hasOwnProperty.call(pt, Rt) && (tt[Rt] = pt[Rt]);
        return tt
      }, At.apply(this, arguments)
    };

    function bt(tt, pt) {
      var ht = {};
      for (var Lt in tt) Object.prototype.hasOwnProperty.call(tt, Lt) && pt.indexOf(Lt) < 0 && (ht[Lt] = tt[Lt]);
      if (null != tt && "function" === typeof Object.getOwnPropertySymbols) {
        var Rt = 0;
        for (Lt = Object.getOwnPropertySymbols(tt); Rt < Lt.length; Rt++) pt.indexOf(Lt[Rt]) < 0 && Object.prototype.propertyIsEnumerable.call(tt, Lt[Rt]) && (ht[Lt[Rt]] = tt[Lt[Rt]])
      }
      return ht
    }

    function Ut(tt, pt, ht, Lt) {
      var Rt, At = arguments.length,
        bt = At < 3 ? pt : null === Lt ? Lt = Object.getOwnPropertyDescriptor(pt, ht) : Lt;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) bt = Reflect.decorate(tt, pt, ht, Lt);
      else
        for (var Ut = tt.length - 1; Ut >= 0; Ut--)(Rt = tt[Ut]) && (bt = (At < 3 ? Rt(bt) : At > 3 ? Rt(pt, ht, bt) : Rt(pt, ht)) || bt);
      return At > 3 && bt && Object.defineProperty(pt, ht, bt), bt
    }

    function Gt(tt, pt) {
      return function(ht, Lt) {
        pt(ht, Lt, tt)
      }
    }

    function et(tt, pt, ht, Lt, Rt, At) {
      function bt(tt) {
        if (void 0 !== tt && "function" !== typeof tt) throw new TypeError("Function expected");
        return tt
      }
      for (var Ut, Gt = Lt.kind, et = "getter" === Gt ? "get" : "setter" === Gt ? "set" : "value", kt = !pt && tt ? Lt.static ? tt : tt.prototype : null, mt = pt || (kt ? Object.getOwnPropertyDescriptor(kt, Lt.name) : {}), Tt = !1, Ot = ht.length - 1; Ot >= 0; Ot--) {
        var rt = {};
        for (var ft in Lt) rt[ft] = "access" === ft ? {} : Lt[ft];
        for (var ft in Lt.access) rt.access[ft] = Lt.access[ft];
        rt.addInitializer = function(tt) {
          if (Tt) throw new TypeError("Cannot add initializers after decoration has completed");
          At.push(bt(tt || null))
        };
        var Kt = (0, ht[Ot])("accessor" === Gt ? {
          get: mt.get,
          set: mt.set
        } : mt[et], rt);
        if ("accessor" === Gt) {
          if (void 0 === Kt) continue;
          if (null === Kt || "object" !== typeof Kt) throw new TypeError("Object expected");
          (Ut = bt(Kt.get)) && (mt.get = Ut), (Ut = bt(Kt.set)) && (mt.set = Ut), (Ut = bt(Kt.init)) && Rt.unshift(Ut)
        } else(Ut = bt(Kt)) && ("field" === Gt ? Rt.unshift(Ut) : mt[et] = Ut)
      }
      kt && Object.defineProperty(kt, Lt.name, mt), Tt = !0
    }

    function kt(tt, pt, ht) {
      for (var Lt = arguments.length > 2, Rt = 0; Rt < pt.length; Rt++) ht = Lt ? pt[Rt].call(tt, ht) : pt[Rt].call(tt);
      return Lt ? ht : void 0
    }

    function mt(tt) {
      return "symbol" === typeof tt ? tt : "".concat(tt)
    }

    function Tt(tt, pt, ht) {
      return "symbol" === typeof pt && (pt = pt.description ? "[".concat(pt.description, "]") : ""), Object.defineProperty(tt, "name", {
        configurable: !0,
        value: ht ? "".concat(ht, " ", pt) : pt
      })
    }

    function Ot(tt, pt) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(tt, pt)
    }

    function rt(tt, pt, ht, Lt) {
      return new(ht || (ht = Promise))((function(Rt, At) {
        function bt(tt) {
          try {
            Gt(Lt.next(tt))
          } catch (pt) {
            At(pt)
          }
        }

        function Ut(tt) {
          try {
            Gt(Lt.throw(tt))
          } catch (pt) {
            At(pt)
          }
        }

        function Gt(tt) {
          var pt;
          tt.done ? Rt(tt.value) : (pt = tt.value, pt instanceof ht ? pt : new ht((function(tt) {
            tt(pt)
          }))).then(bt, Ut)
        }
        Gt((Lt = Lt.apply(tt, pt || [])).next())
      }))
    }

    function ft(tt, pt) {
      var ht, Lt, Rt, At = {
          label: 0,
          sent: function() {
            if (1 & Rt[0]) throw Rt[1];
            return Rt[1]
          },
          trys: [],
          ops: []
        },
        bt = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return bt.next = Ut(0), bt.throw = Ut(1), bt.return = Ut(2), "function" === typeof Symbol && (bt[Symbol.iterator] = function() {
        return this
      }), bt;

      function Ut(Ut) {
        return function(Gt) {
          return function(Ut) {
            if (ht) throw new TypeError("Generator is already executing.");
            for (; bt && (bt = 0, Ut[0] && (At = 0)), At;) try {
              if (ht = 1, Lt && (Rt = 2 & Ut[0] ? Lt.return : Ut[0] ? Lt.throw || ((Rt = Lt.return) && Rt.call(Lt), 0) : Lt.next) && !(Rt = Rt.call(Lt, Ut[1])).done) return Rt;
              switch (Lt = 0, Rt && (Ut = [2 & Ut[0], Rt.value]), Ut[0]) {
                case 0:
                case 1:
                  Rt = Ut;
                  break;
                case 4:
                  return At.label++, {
                    value: Ut[1],
                    done: !1
                  };
                case 5:
                  At.label++, Lt = Ut[1], Ut = [0];
                  continue;
                case 7:
                  Ut = At.ops.pop(), At.trys.pop();
                  continue;
                default:
                  if (!(Rt = (Rt = At.trys).length > 0 && Rt[Rt.length - 1]) && (6 === Ut[0] || 2 === Ut[0])) {
                    At = 0;
                    continue
                  }
                  if (3 === Ut[0] && (!Rt || Ut[1] > Rt[0] && Ut[1] < Rt[3])) {
                    At.label = Ut[1];
                    break
                  }
                  if (6 === Ut[0] && At.label < Rt[1]) {
                    At.label = Rt[1], Rt = Ut;
                    break
                  }
                  if (Rt && At.label < Rt[2]) {
                    At.label = Rt[2], At.ops.push(Ut);
                    break
                  }
                  Rt[2] && At.ops.pop(), At.trys.pop();
                  continue
              }
              Ut = pt.call(tt, At)
            } catch (Gt) {
              Ut = [6, Gt], Lt = 0
            } finally {
              ht = Rt = 0
            }
            if (5 & Ut[0]) throw Ut[1];
            return {
              value: Ut[0] ? Ut[1] : void 0,
              done: !0
            }
          }([Ut, Gt])
        }
      }
    }
    var Kt = Object.create ? function(tt, pt, ht, Lt) {
      void 0 === Lt && (Lt = ht);
      var Rt = Object.getOwnPropertyDescriptor(pt, ht);
      Rt && !("get" in Rt ? !pt.__esModule : Rt.writable || Rt.configurable) || (Rt = {
        enumerable: !0,
        get: function() {
          return pt[ht]
        }
      }), Object.defineProperty(tt, Lt, Rt)
    } : function(tt, pt, ht, Lt) {
      void 0 === Lt && (Lt = ht), tt[Lt] = pt[ht]
    };

    function it(tt, pt) {
      for (var ht in tt) "default" === ht || Object.prototype.hasOwnProperty.call(pt, ht) || Kt(pt, tt, ht)
    }

    function qt(tt) {
      var pt = "function" === typeof Symbol && Symbol.iterator,
        ht = pt && tt[pt],
        Lt = 0;
      if (ht) return ht.call(tt);
      if (tt && "number" === typeof tt.length) return {
        next: function() {
          return tt && Lt >= tt.length && (tt = void 0), {
            value: tt && tt[Lt++],
            done: !tt
          }
        }
      };
      throw new TypeError(pt ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function ot(tt, pt) {
      var ht = "function" === typeof Symbol && tt[Symbol.iterator];
      if (!ht) return tt;
      var Lt, Rt, At = ht.call(tt),
        bt = [];
      try {
        for (;
          (void 0 === pt || pt-- > 0) && !(Lt = At.next()).done;) bt.push(Lt.value)
      } catch (Ut) {
        Rt = {
          error: Ut
        }
      } finally {
        try {
          Lt && !Lt.done && (ht = At.return) && ht.call(At)
        } finally {
          if (Rt) throw Rt.error
        }
      }
      return bt
    }

    function It() {
      for (var tt = [], pt = 0; pt < arguments.length; pt++) tt = tt.concat(ot(arguments[pt]));
      return tt
    }

    function Qt() {
      for (var tt = 0, pt = 0, ht = arguments.length; pt < ht; pt++) tt += arguments[pt].length;
      var Lt = Array(tt),
        Rt = 0;
      for (pt = 0; pt < ht; pt++)
        for (var At = arguments[pt], bt = 0, Ut = At.length; bt < Ut; bt++, Rt++) Lt[Rt] = At[bt];
      return Lt
    }

    function Yt(tt, pt, ht) {
      if (ht || 2 === arguments.length)
        for (var Lt, Rt = 0, At = pt.length; Rt < At; Rt++) !Lt && Rt in pt || (Lt || (Lt = Array.prototype.slice.call(pt, 0, Rt)), Lt[Rt] = pt[Rt]);
      return tt.concat(Lt || Array.prototype.slice.call(pt))
    }

    function Bt(tt) {
      return this instanceof Bt ? (this.v = tt, this) : new Bt(tt)
    }

    function Dt(tt, pt, ht) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Lt, Rt = ht.apply(tt, pt || []),
        At = [];
      return Lt = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), bt("next"), bt("throw"), bt("return", (function(tt) {
        return function(pt) {
          return Promise.resolve(pt).then(tt, et)
        }
      })), Lt[Symbol.asyncIterator] = function() {
        return this
      }, Lt;

      function bt(tt, pt) {
        Rt[tt] && (Lt[tt] = function(pt) {
          return new Promise((function(ht, Lt) {
            At.push([tt, pt, ht, Lt]) > 1 || Ut(tt, pt)
          }))
        }, pt && (Lt[tt] = pt(Lt[tt])))
      }

      function Ut(tt, pt) {
        try {
          (ht = Rt[tt](pt)).value instanceof Bt ? Promise.resolve(ht.value.v).then(Gt, et) : kt(At[0][2], ht)
        } catch (Lt) {
          kt(At[0][3], Lt)
        }
        var ht
      }

      function Gt(tt) {
        Ut("next", tt)
      }

      function et(tt) {
        Ut("throw", tt)
      }

      function kt(tt, pt) {
        tt(pt), At.shift(), At.length && Ut(At[0][0], At[0][1])
      }
    }

    function Mt(tt) {
      var pt, ht;
      return pt = {}, Lt("next"), Lt("throw", (function(tt) {
        throw tt
      })), Lt("return"), pt[Symbol.iterator] = function() {
        return this
      }, pt;

      function Lt(Lt, Rt) {
        pt[Lt] = tt[Lt] ? function(pt) {
          return (ht = !ht) ? {
            value: Bt(tt[Lt](pt)),
            done: !1
          } : Rt ? Rt(pt) : pt
        } : Rt
      }
    }

    function Ct(tt) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var pt, ht = tt[Symbol.asyncIterator];
      return ht ? ht.call(tt) : (tt = qt(tt), pt = {}, Lt("next"), Lt("throw"), Lt("return"), pt[Symbol.asyncIterator] = function() {
        return this
      }, pt);

      function Lt(ht) {
        pt[ht] = tt[ht] && function(pt) {
          return new Promise((function(Lt, Rt) {
            (function(tt, pt, ht, Lt) {
              Promise.resolve(Lt).then((function(pt) {
                tt({
                  value: pt,
                  done: ht
                })
              }), pt)
            })(Lt, Rt, (pt = tt[ht](pt)).done, pt.value)
          }))
        }
      }
    }

    function jt(tt, pt) {
      return Object.defineProperty ? Object.defineProperty(tt, "raw", {
        value: pt
      }) : tt.raw = pt, tt
    }
    var lt = Object.create ? function(tt, pt) {
        Object.defineProperty(tt, "default", {
          enumerable: !0,
          value: pt
        })
      } : function(tt, pt) {
        tt.default = pt
      },
      Xt = function(tt) {
        return Xt = Object.getOwnPropertyNames || function(tt) {
          var pt = [];
          for (var ht in tt) Object.prototype.hasOwnProperty.call(tt, ht) && (pt[pt.length] = ht);
          return pt
        }, Xt(tt)
      };

    function st(tt) {
      if (tt && tt.__esModule) return tt;
      var pt = {};
      if (null != tt)
        for (var ht = Xt(tt), Lt = 0; Lt < ht.length; Lt++) "default" !== ht[Lt] && Kt(pt, tt, ht[Lt]);
      return lt(pt, tt), pt
    }

    function dt(tt) {
      return tt && tt.__esModule ? tt : {
        default: tt
      }
    }

    function Wt(tt, pt, ht, Lt) {
      if ("a" === ht && !Lt) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof pt ? tt !== pt || !Lt : !pt.has(tt)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === ht ? Lt : "a" === ht ? Lt.call(tt) : Lt ? Lt.value : pt.get(tt)
    }

    function ut(tt, pt, ht, Lt, Rt) {
      if ("m" === Lt) throw new TypeError("Private method is not writable");
      if ("a" === Lt && !Rt) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof pt ? tt !== pt || !Rt : !pt.has(tt)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Lt ? Rt.call(tt, ht) : Rt ? Rt.value = ht : pt.set(tt, ht), ht
    }

    function Pt(tt, pt) {
      if (null === pt || "object" !== typeof pt && "function" !== typeof pt) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof tt ? pt === tt : tt.has(pt)
    }

    function gt(tt, pt, ht) {
      if (null !== pt && void 0 !== pt) {
        if ("object" !== typeof pt && "function" !== typeof pt) throw new TypeError("Object expected.");
        var Lt, Rt;
        if (ht) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          Lt = pt[Symbol.asyncDispose]
        }
        if (void 0 === Lt) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          Lt = pt[Symbol.dispose], ht && (Rt = Lt)
        }
        if ("function" !== typeof Lt) throw new TypeError("Object not disposable.");
        Rt && (Lt = function() {
          try {
            Rt.call(this)
          } catch (tt) {
            return Promise.reject(tt)
          }
        }), tt.stack.push({
          value: pt,
          dispose: Lt,
          async: ht
        })
      } else ht && tt.stack.push({
        async: !0
      });
      return pt
    }
    var Ft = "function" === typeof SuppressedError ? SuppressedError : function(tt, pt, ht) {
      var Lt = new Error(ht);
      return Lt.name = "SuppressedError", Lt.error = tt, Lt.suppressed = pt, Lt
    };

    function nt(tt) {
      function pt(pt) {
        tt.error = tt.hasError ? new Ft(pt, tt.error, "An error was suppressed during disposal.") : pt, tt.hasError = !0
      }
      var ht, Lt = 0;
      return function Rt() {
        for (; ht = tt.stack.pop();) try {
          if (!ht.async && 1 === Lt) return Lt = 0, tt.stack.push(ht), Promise.resolve().then(Rt);
          if (ht.dispose) {
            var At = ht.dispose.call(ht.value);
            if (ht.async) return Lt |= 2, Promise.resolve(At).then(Rt, (function(tt) {
              return pt(tt), Rt()
            }))
          } else Lt |= 1
        } catch (bt) {
          pt(bt)
        }
        if (1 === Lt) return tt.hasError ? Promise.reject(tt.error) : Promise.resolve();
        if (tt.hasError) throw tt.error
      }()
    }

    function vt(tt, pt) {
      return "string" === typeof tt && /^\.\.?\//.test(tt) ? tt.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(tt, ht, Lt, Rt, At) {
        return ht ? pt ? ".jsx" : ".js" : !Lt || Rt && At ? Lt + Rt + "." + At.toLowerCase() + "js" : tt
      })) : tt
    }
    const Zt = {
      __extends: Rt,
      __assign: At,
      __rest: bt,
      __decorate: Ut,
      __param: Gt,
      __esDecorate: et,
      __runInitializers: kt,
      __propKey: mt,
      __setFunctionName: Tt,
      __metadata: Ot,
      __awaiter: rt,
      __generator: ft,
      __createBinding: Kt,
      __exportStar: it,
      __values: qt,
      __read: ot,
      __spread: It,
      __spreadArrays: Qt,
      __spreadArray: Yt,
      __await: Bt,
      __asyncGenerator: Dt,
      __asyncDelegator: Mt,
      __asyncValues: Ct,
      __makeTemplateObject: jt,
      __importStar: st,
      __importDefault: dt,
      __classPrivateFieldGet: Wt,
      __classPrivateFieldSet: ut,
      __classPrivateFieldIn: Pt,
      __addDisposableResource: gt,
      __disposeResources: nt,
      __rewriteRelativeImportExtension: vt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);