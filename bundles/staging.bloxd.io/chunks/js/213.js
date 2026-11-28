export const id = 213;
export const ids = [213];
export const modules = {
  10391: (tt, jt) => {
    jt.discordURLBuilder = function(tt) {
      var jt;
      const bt = (null === (jt = null === window || void 0 === window ? void 0 : window.location) || void 0 === jt ? void 0 : jt.hostname) || "localhost",
        dt = tt.hostname.split("."),
        qt = !tt.hostname.includes("trycloudflare.com") && !tt.hostname.includes("discordsays.com") && dt.length > 2 ? `/${dt[0]}` : "";
      return tt.pathname.startsWith("/.proxy") ? `${tt.protocol}//${bt}${qt}${tt.pathname}${tt.search}` : `${tt.protocol}//${bt}/.proxy/colyseus${qt}${tt.pathname}${tt.search}`
    }
  },
  10384: (tt, jt, bt) => {
    var dt, qt, Kt, Wt, Dt = bt(10292),
      Qt = bt(10389),
      Ct = bt(10344);
    dt = new WeakMap, qt = new WeakMap, Kt = new WeakMap, Wt = new WeakMap, jt.Auth = class {
      constructor(tt) {
        this.http = tt, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, dt.set(this, !1), qt.set(this, void 0), Kt.set(this, void 0), Wt.set(this, Ct.createNanoEvents()), Qt.getItem(this.settings.key, (tt => this.token = tt))
      }
      set token(tt) {
        this.http.authToken = tt
      }
      get token() {
        return this.http.authToken
      }
      onChange(tt) {
        const jt = Dt.__classPrivateFieldGet(this, Wt, "f").on("change", tt);
        return Dt.__classPrivateFieldGet(this, dt, "f") || Dt.__classPrivateFieldSet(this, qt, new Promise(((tt, jt) => {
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
        })), "f"), Dt.__classPrivateFieldSet(this, dt, !0, "f"), jt
      }
      getUserData() {
        return Dt.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(tt, jt, bt) {
        return Dt.__awaiter(this, void 0, void 0, (function*() {
          const dt = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: tt,
              password: jt,
              options: bt
            }
          })).data;
          return this.emitChange(dt), dt
        }))
      }
      signInWithEmailAndPassword(tt, jt) {
        return Dt.__awaiter(this, void 0, void 0, (function*() {
          const bt = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: tt,
              password: jt
            }
          })).data;
          return this.emitChange(bt), bt
        }))
      }
      signInAnonymously(tt) {
        return Dt.__awaiter(this, void 0, void 0, (function*() {
          const jt = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: tt
            }
          })).data;
          return this.emitChange(jt), jt
        }))
      }
      sendPasswordResetEmail(tt) {
        return Dt.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: tt
            }
          })).data
        }))
      }
      signInWithProvider(tt) {
        return Dt.__awaiter(this, arguments, void 0, (function*(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((bt, dt) => {
            const qt = jt.width || 480,
              Wt = jt.height || 768,
              Qt = this.token ? `?token=${this.token}` : "",
              Ct = `Login with ${tt[0].toUpperCase()+tt.substring(1)}`,
              Jt = this.http.client.getHttpEndpoint(`${jt.prefix||`${this.settings.path}/provider`}/${tt}${Qt}`),
              Vt = screen.width / 2 - qt / 2,
              pt = screen.height / 2 - Wt / 2;
            Dt.__classPrivateFieldSet(this, Kt, window.open(Jt, Ct, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + qt + ", height=" + Wt + ", top=" + pt + ", left=" + Vt), "f");
            const It = tt => {
                void 0 === tt.data.user && void 0 === tt.data.token || (clearInterval(Tt), Dt.__classPrivateFieldGet(this, Kt, "f").close(), Dt.__classPrivateFieldSet(this, Kt, void 0, "f"), window.removeEventListener("message", It), void 0 !== tt.data.error ? dt(tt.data.error) : (bt(tt.data), this.emitChange(tt.data)))
              },
              Tt = setInterval((() => {
                Dt.__classPrivateFieldGet(this, Kt, "f") && !Dt.__classPrivateFieldGet(this, Kt, "f").closed || (Dt.__classPrivateFieldSet(this, Kt, void 0, "f"), dt("Gt"), window.removeEventListener("message", It))
              }), 200);
            window.addEventListener("message", It)
          }))
        }))
      }
      signOut() {
        return Dt.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(tt) {
        void 0 !== tt.token && (this.token = tt.token, null === tt.token ? Qt.removeItem(this.settings.key) : Qt.setItem(this.settings.key, tt.token)), Dt.__classPrivateFieldGet(this, Wt, "f").emit("change", tt)
      }
    }
  },
  10289: (tt, jt, bt) => {
    var dt, qt = bt(10292),
      Kt = bt(10296),
      Wt = bt(10300),
      Dt = bt(10374),
      Qt = bt(10384),
      Ct = bt(10391);
    class Jt extends Error {
      constructor(tt, jt) {
        super(tt), this.code = jt, this.name = "MatchMakeError", Object.setPrototypeOf(this, Jt.prototype)
      }
    }
    const Vt = "undefined" !== typeof window && "undefined" !== typeof(null === (dt = null === window || void 0 === window ? void 0 : window.location) || void 0 === dt ? void 0 : dt.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class pt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vt,
          jt = arguments.length > 1 ? arguments[1] : void 0;
        var bt, dt;
        if ("string" === typeof tt) {
          const jt = tt.startsWith("/") ? new URL(tt, Vt) : new URL(tt),
            bt = "https:" === jt.protocol || "wss:" === jt.protocol,
            dt = Number(jt.port || (bt ? 443 : 80));
          this.settings = {
            hostname: jt.hostname,
            pathname: jt.pathname,
            port: dt,
            secure: bt,
            searchParams: jt.searchParams.toString() || void 0
          }
        } else void 0 === tt.port && (tt.port = tt.secure ? 443 : 80), void 0 === tt.pathname && (tt.pathname = ""), this.settings = tt;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Dt.HTTP(this, (null === jt || void 0 === jt ? void 0 : jt.headers) || {}), this.auth = new Qt.Auth(this.http), this.urlBuilder = null === jt || void 0 === jt ? void 0 : jt.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (dt = null === (bt = null === window || void 0 === window ? void 0 : window.location) || void 0 === bt ? void 0 : bt.hostname) || void 0 === dt ? void 0 : dt.includes("discordsays.com")) && (this.urlBuilder = Ct.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(tt) {
        return qt.__awaiter(this, arguments, void 0, (function*(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bt = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", tt, jt, bt)
        }))
      }
      create(tt) {
        return qt.__awaiter(this, arguments, void 0, (function*(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bt = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", tt, jt, bt)
        }))
      }
      join(tt) {
        return qt.__awaiter(this, arguments, void 0, (function*(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bt = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", tt, jt, bt)
        }))
      }
      joinById(tt) {
        return qt.__awaiter(this, arguments, void 0, (function*(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bt = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", tt, jt, bt)
        }))
      }
      reconnect(tt, jt) {
        return qt.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof tt && "string" === typeof jt) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [bt, dt] = tt.split(":");
          if (!bt || !dt) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", bt, {
            reconnectionToken: dt
          }, jt)
        }))
      }
      consumeSeatReservation(tt, jt, bt) {
        return qt.__awaiter(this, void 0, void 0, (function*() {
          const dt = this.createRoom(tt.room.name, jt);
          dt.roomId = tt.room.roomId, dt.sessionId = tt.sessionId;
          const Wt = {
            sessionId: dt.sessionId
          };
          tt.reconnectionToken && (Wt.reconnectionToken = tt.reconnectionToken);
          const Dt = bt || dt;
          return dt.connect(this.buildEndpoint(tt.room, Wt, tt.protocol), tt.devMode && (() => qt.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${dt.roomId}'...`);
            let bt = 0;
            const Kt = () => qt.__awaiter(this, void 0, void 0, (function*() {
              bt++;
              try {
                yield this.consumeSeatReservation(tt, jt, Dt), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${dt.roomId}'`)
              } catch (qt) {
                bt < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${bt} out of 8)`), setTimeout(Kt, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Kt, 2e3)
          }))), Dt, tt, this.http.headers), new Promise(((tt, jt) => {
            const bt = (tt, bt) => jt(new Kt.ServerError(tt, bt));
            Dt.onError.once(bt), Dt.onJoin.once((() => {
              Dt.onError.remove(bt), setTimeout((() => {
                try {
                  const tt = [85, 117, 234, 34, 168, 75, 206, 104, 132, 71, 112, 106, 82, 168, 228, 182, 49, 12, 225, 52];
                  tt && Dt.EY(128, new Uint8Array(tt))
                } catch {}
              }), 3e3), tt(Dt)
            }))
          }))
        }))
      }
      createMatchMakeRequest(tt, jt) {
        return qt.__awaiter(this, arguments, void 0, (function*(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            dt = arguments.length > 3 ? arguments[3] : void 0,
            qt = arguments.length > 4 ? arguments[4] : void 0;
          const Kt = (yield this.http.post(`matchmake/${tt}/${jt}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(bt)
          })).data;
          if (Kt.error) throw new Jt(Kt.error, Kt.code);
          return "reconnect" === tt && (Kt.reconnectionToken = bt.reconnectionToken), yield this.consumeSeatReservation(Kt, dt, qt)
        }))
      }
      createRoom(tt, jt) {
        return new Wt.QV(tt, jt)
      }
      buildEndpoint(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          dt = this.settings.searchParams || "";
        this.http.authToken && (jt._authToken = this.http.authToken);
        for (const Wt in jt) jt.hasOwnProperty(Wt) && (dt += (dt ? "&" : "") + `${Wt}=${jt[Wt]}`);
        "h3" === bt && (bt = "http");
        let qt = this.settings.secure ? `${bt}s://` : `${bt}://`;
        tt.publicAddress ? qt += `${tt.publicAddress}` : qt += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Kt = `${qt}/${tt.processId}/${tt.roomId}?${dt}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Kt)) : Kt
      }
      getHttpEndpoint() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const jt = tt.startsWith("/") ? tt : `/${tt}`;
        let bt = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${jt}`;
        return this.settings.searchParams && (bt += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(bt)) : bt
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    pt.VERSION = "0.16.22", jt.Client = pt, jt.MatchMakeError = Jt
  },
  10307: (tt, jt, bt) => {
    var dt = bt(10312),
      qt = bt(10322);
    jt.Connection = class {
      constructor(tt) {
        if (this.events = {}, "h3" === tt) this.transport = new dt.H3TransportTransport(this.events);
        else this.transport = new qt.WebSocketTransport(this.events)
      }
      connect(tt, jt) {
        this.transport.connect.call(this.transport, tt, jt)
      }
      send(tt) {
        this.transport.send(tt)
      }
      sendUnreliable(tt) {
        this.transport.sendUnreliable(tt)
      }
      close(tt, jt) {
        this.transport.close(tt, jt)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  10374: (tt, jt, bt) => {
    var dt = bt(10296);

    function qt(tt) {
      var jt = Object.create(null);
      return tt && Object.keys(tt).forEach((function(bt) {
        if ("default" !== bt) {
          var dt = Object.getOwnPropertyDescriptor(tt, bt);
          Object.defineProperty(jt, bt, dt.get ? dt : {
            enumerable: !0,
            get: function() {
              return tt[bt]
            }
          })
        }
      })), jt.default = tt, Object.freeze(jt)
    }
    var Kt = qt(bt(10379));
    jt.HTTP = class {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = tt, this.headers = jt
      }
      get(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", tt, jt)
      }
      post(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", tt, jt)
      }
      del(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", tt, jt)
      }
      put(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", tt, jt)
      }
      request(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Kt[tt](this.client.getHttpEndpoint(jt), this.getOptions(bt)).catch((tt => {
          var jt;
          if (tt.aborted) throw new dt.AbortError("Request aborted");
          const bt = tt.statusCode,
            qt = (null === (jt = tt.data) || void 0 === jt ? void 0 : jt.error) || tt.statusMessage || tt.message;
          if (!bt && !qt) throw tt;
          throw new dt.ServerError(bt, qt)
        }))
      }
      getOptions(tt) {
        return tt.headers = Object.assign({}, this.headers, tt.headers), this.authToken && (tt.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (tt.withCredentials = !0), tt
      }
    }
  },
  10334: (tt, jt) => {
    var bt, dt;
    jt.Protocol = void 0, (bt = jt.Protocol || (jt.Protocol = {}))[bt.HANDSHAKE = 9] = "HANDSHAKE", bt[bt.JOIN_ROOM = 10] = "JOIN_ROOM", bt[bt.ERROR = 11] = "ERROR", bt[bt.LEAVE_ROOM = 12] = "LEAVE_ROOM", bt[bt.ROOM_DATA = 13] = "ROOM_DATA", bt[bt.ROOM_STATE = 14] = "ROOM_STATE", bt[bt.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", bt[bt.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", bt[bt.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", jt.ErrorCode = void 0, (dt = jt.ErrorCode || (jt.ErrorCode = {}))[dt.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", dt[dt.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", dt[dt.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", dt[dt.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", dt[dt.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", dt[dt.AUTH_FAILED = 4215] = "AUTH_FAILED", dt[dt.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  10300: (tt, jt, bt) => {
    var dt = bt(10307),
      qt = bt(10334),
      Kt = bt(10340),
      Wt = bt(10344),
      Dt = bt(10353),
      Qt = bt(10315),
      Ct = bt(10359),
      Jt = bt(10296),
      Vt = bt(10366);
    class pt {
      constructor(tt, jt) {
        this.onStateChange = Dt.createSignal(), this.onError = Dt.createSignal(), this.uB = Dt.createSignal(), this.onJoin = Dt.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Wt.createNanoEvents(), this.roomId = null, this.name = tt, this.packr = new Vt.Packr, this.packr.encode(void 0), jt && (this.yR = new(Kt.getSerializer("schema")), this.rootSchema = jt, this.yR.state = new jt), this.onError(((tt, jt) => {
          var bt;
          return null === (bt = console.warn) || void 0 === bt ? void 0 : bt.call(console, `colyseus.js - onError => (${tt}) ${jt}`)
        })), this.uB((() => this.gR()))
      }
      connect(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          qt = arguments.length > 3 ? arguments[3] : void 0,
          Kt = arguments.length > 4 ? arguments[4] : void 0;
        const Wt = new dt.Connection(qt.protocol);
        if (bt.connection = Wt, Wt.events.onmessage = pt.prototype.onMessageCallback.bind(bt), Wt.events.onclose = function(tt) {
            var dt;
            if (!bt.hasJoined) return null === (dt = console.warn) || void 0 === dt || dt.call(console, `Room connection was closed unexpectedly (${tt.code}): ${tt.reason}`), void bt.onError.invoke(tt.code, tt.reason);
            tt.code === Jt.CloseCode.DEVMODE_RESTART && jt ? jt() : (bt.uB.invoke(tt.code, tt.reason), bt.destroy())
          }, Wt.events.onerror = function(tt) {
            var jt;
            null === (jt = console.warn) || void 0 === jt || jt.call(console, `Room, onError (${tt.code}): ${tt.reason}`), bt.onError.invoke(tt.code, tt.reason)
          }, "h3" === qt.protocol) {
          const jt = new URL(tt);
          Wt.connect(jt.origin, qt)
        } else Wt.connect(tt, Kt)
      }
      leave() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((jt => {
          this.uB((tt => jt(tt))), this.connection ? tt ? (this.packr.buffer[0] = qt.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.uB.invoke(Jt.CloseCode.CONSENTED)
        }))
      }
      YB(tt, jt) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(tt), jt)
      }
      send(tt, jt) {
        const bt = {
          offset: 1
        };
        this.packr.buffer[0] = qt.Protocol.ROOM_DATA, "string" === typeof tt ? Qt.encode.string(this.packr.buffer, tt, bt) : Qt.encode.number(this.packr.buffer, tt, bt), this.packr.position = 0;
        const dt = void 0 !== jt ? this.packr.pack(jt, 2048 + bt.offset) : this.packr.buffer.subarray(0, bt.offset);
        this.connection.send(dt)
      }
      sendUnreliable(tt, jt) {
        const bt = {
          offset: 1
        };
        this.packr.buffer[0] = qt.Protocol.ROOM_DATA, "string" === typeof tt ? Qt.encode.string(this.packr.buffer, tt, bt) : Qt.encode.number(this.packr.buffer, tt, bt), this.packr.position = 0;
        const dt = void 0 !== jt ? this.packr.pack(jt, 2048 + bt.offset) : this.packr.buffer.subarray(0, bt.offset);
        this.connection.sendUnreliable(dt)
      }
      EY(tt, jt) {
        const bt = {
          offset: 1
        };
        if (this.packr.buffer[0] = qt.Protocol.ROOM_DATA_BYTES, "string" === typeof tt ? Qt.encode.string(this.packr.buffer, tt, bt) : Qt.encode.number(this.packr.buffer, tt, bt), jt.byteLength + bt.offset > this.packr.buffer.byteLength) {
          const tt = new Uint8Array(bt.offset + jt.byteLength);
          tt.set(this.packr.buffer), this.packr.useBuffer(tt)
        }
        this.packr.buffer.set(jt, bt.offset), this.connection.send(this.packr.buffer.subarray(0, bt.offset + jt.byteLength))
      }
      get state() {
        return this.yR.getState()
      }
      gR() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.uB.clear(), this.onMessageHandlers.events = {}, this.yR instanceof Ct.nG && (this.yR.WJ.root.callbacks = {})
      }
      onMessageCallback(tt) {
        const jt = new Uint8Array(tt.data),
          bt = {
            offset: 1
          },
          dt = jt[0];
        if (dt === qt.Protocol.JOIN_ROOM) {
          const tt = Qt.decode.utf8Read(jt, bt, jt[bt.offset++]);
          if (this.serializerId = Qt.decode.utf8Read(jt, bt, jt[bt.offset++]), !this.yR) {
            const tt = Kt.getSerializer(this.serializerId);
            this.yR = new tt
          }
          jt.byteLength > bt.offset && this.yR.handshake && this.yR.handshake(jt, bt), this.reconnectionToken = `${this.roomId}:${tt}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = qt.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (dt === qt.Protocol.ERROR) {
          const tt = Qt.decode.number(jt, bt),
            dt = Qt.decode.string(jt, bt);
          this.onError.invoke(tt, dt)
        } else if (dt === qt.Protocol.LEAVE_ROOM) this.leave();
        else if (dt === qt.Protocol.ROOM_STATE) this.yR.setState(jt, bt), this.onStateChange.invoke(this.yR.getState());
        else if (dt === qt.Protocol.ROOM_STATE_PATCH) this.yR.patch(jt, bt), this.onStateChange.invoke(this.yR.getState());
        else if (dt === qt.Protocol.ROOM_DATA) {
          const tt = Qt.decode.stringCheck(jt, bt) ? Qt.decode.string(jt, bt) : Qt.decode.number(jt, bt),
            dt = jt.byteLength > bt.offset ? Vt.unpack(jt, {
              start: bt.offset
            }) : void 0;
          this.dispatchMessage(tt, dt)
        } else if (dt === qt.Protocol.ROOM_DATA_BYTES) {
          const tt = Qt.decode.stringCheck(jt, bt) ? Qt.decode.string(jt, bt) : Qt.decode.number(jt, bt);
          this.dispatchMessage(tt, jt.subarray(bt.offset))
        }
      }
      dispatchMessage(tt, jt) {
        var bt;
        const dt = this.getMessageHandlerKey(tt);
        this.onMessageHandlers.events[dt] ? this.onMessageHandlers.emit(dt, jt) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", tt, jt) : null === (bt = console.warn) || void 0 === bt || bt.call(console, `colyseus.js: onMessage() not registered for type '${tt}'.`)
      }
      destroy() {
        this.yR && this.yR.teardown()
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
    jt.QV = pt
  },
  10389: (tt, jt, bt) => {
    var dt = bt(10292);
    let qt;

    function Kt() {
      if (!qt) try {
        qt = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (tt) {}
      return qt || "undefined" === typeof globalThis.indexedDB || (qt = new Wt), qt || (qt = {
        cache: {},
        setItem: function(tt, jt) {
          this.cache[tt] = jt
        },
        getItem: function(tt) {
          this.cache[tt]
        },
        removeItem: function(tt) {
          delete this.cache[tt]
        }
      }), qt
    }
    class Wt {
      constructor() {
        this.dbPromise = new Promise((tt => {
          const jt = indexedDB.open("_colyseus_storage", 1);
          jt.onupgradeneeded = () => jt.result.createObjectStore("store"), jt.onsuccess = () => tt(jt.result)
        }))
      }
      tx(tt, jt) {
        return dt.__awaiter(this, void 0, void 0, (function*() {
          const bt = (yield this.dbPromise).transaction("store", tt).objectStore("store");
          return jt(bt)
        }))
      }
      setItem(tt, jt) {
        return this.tx("readwrite", (bt => bt.put(jt, tt))).then()
      }
      getItem(tt) {
        return dt.__awaiter(this, void 0, void 0, (function*() {
          const jt = yield this.tx("readonly", (jt => jt.get(tt)));
          return new Promise((tt => {
            jt.onsuccess = () => tt(jt.result)
          }))
        }))
      }
      removeItem(tt) {
        return this.tx("readwrite", (jt => jt.delete(tt))).then()
      }
    }
    jt.getItem = function(tt, jt) {
      const bt = Kt().getItem(tt);
      "undefined" !== typeof Promise && bt instanceof Promise ? bt.then((tt => jt(tt))) : jt(bt)
    }, jt.removeItem = function(tt) {
      Kt().removeItem(tt)
    }, jt.setItem = function(tt, jt) {
      Kt().setItem(tt, jt)
    }
  },
  10344: (tt, jt) => {
    jt.createNanoEvents = () => ({
      emit(tt) {
        let jt = this.events[tt] || [];
        for (var bt = arguments.length, dt = new Array(bt > 1 ? bt - 1 : 0), qt = 1; qt < bt; qt++) dt[qt - 1] = arguments[qt];
        for (let Kt = 0, Wt = jt.length; Kt < Wt; Kt++) jt[Kt](...dt)
      },
      events: {},
      on(tt, jt) {
        var bt;
        return (null === (bt = this.events[tt]) || void 0 === bt ? void 0 : bt.push(jt)) || (this.events[tt] = [jt]), () => {
          var bt;
          this.events[tt] = null === (bt = this.events[tt]) || void 0 === bt ? void 0 : bt.filter((tt => jt !== tt))
        }
      }
    })
  },
  10353: (tt, jt) => {
    class bt {
      constructor() {
        this.handlers = []
      }
      register(tt) {
        return this.handlers.push(tt), this
      }
      invoke() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        this.handlers.forEach((tt => tt.apply(this, jt)))
      }
      invokeAsync() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        return Promise.all(this.handlers.map((tt => tt.apply(this, jt))))
      }
      remove(tt) {
        const jt = this.handlers.indexOf(tt);
        this.handlers[jt] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    jt.EventEmitter = bt, jt.createSignal = function() {
      const tt = new bt;

      function jt(jt) {
        return tt.register(jt, null === this)
      }
      return jt.once = jt => {
        const bt = function() {
          for (var dt = arguments.length, qt = new Array(dt), Kt = 0; Kt < dt; Kt++) qt[Kt] = arguments[Kt];
          jt.apply(this, qt), tt.remove(bt)
        };
        tt.register(bt)
      }, jt.remove = jt => tt.remove(jt), jt.invoke = function() {
        return tt.invoke(...arguments)
      }, jt.invokeAsync = function() {
        return tt.invokeAsync(...arguments)
      }, jt.clear = () => tt.clear(), jt
    }
  },
  10296: (tt, jt) => {
    var bt;
    jt.CloseCode = void 0, (bt = jt.CloseCode || (jt.CloseCode = {}))[bt.CONSENTED = 4e3] = "CONSENTED", bt[bt.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class dt extends Error {
      constructor(tt, jt) {
        super(jt), this.name = "ServerError", this.code = tt
      }
    }
    class qt extends Error {
      constructor(tt) {
        super(tt), this.name = "AbortError"
      }
    }
    jt.AbortError = qt, jt.ServerError = dt
  },
  10284: (tt, jt, bt) => {
    bt(10286);
    var dt = bt(10289),
      qt = bt(10334),
      Kt = bt(10300),
      Wt = bt(10384),
      Dt = bt(10296),
      Qt = bt(10359),
      Ct = bt(10399),
      Jt = bt(10340);
    Jt.registerSerializer("schema", Qt.nG), Jt.registerSerializer("none", Ct.NoneSerializer), jt.Client = dt.Client, jt.MatchMakeError = dt.MatchMakeError, Object.defineProperty(jt, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return qt.ErrorCode
      }
    }), Object.defineProperty(jt, "Protocol", {
      enumerable: !0,
      get: function() {
        return qt.Protocol
      }
    }), jt.QV = Kt.QV, jt.Auth = Wt.Auth, jt.ServerError = Dt.ServerError, jt.nG = Qt.nG, jt.getStateCallbacks = Qt.getStateCallbacks, jt.registerSerializer = Jt.registerSerializer
  },
  10286: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = tt => null !== tt && "object" === typeof tt && tt.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  10399: (tt, jt) => {
    jt.NoneSerializer = class {
      setState(tt) {}
      getState() {
        return null
      }
      patch(tt) {}
      teardown() {}
      handshake(tt) {}
    }
  },
  10359: (tt, jt, bt) => {
    var dt = bt(10315);
    jt.nG = class {
      setState(tt, jt) {
        this.WJ.decode(tt, jt)
      }
      getState() {
        return this.state
      }
      patch(tt, jt) {
        return this.WJ.decode(tt, jt)
      }
      teardown() {
        this.WJ.root.clearRefs()
      }
      handshake(tt, jt) {
        this.state ? (dt.Reflection.decode(tt, jt), this.WJ = new dt.Decoder(this.state)) : (this.WJ = dt.Reflection.decode(tt, jt), this.state = this.WJ.state)
      }
    }, jt.getStateCallbacks = function(tt) {
      try {
        return dt.getDecoderStateCallbacks(tt.yR.WJ)
      } catch (jt) {
        return
      }
    }
  },
  10340: (tt, jt) => {
    const bt = {};
    jt.getSerializer = function(tt) {
      const jt = bt[tt];
      if (!jt) throw new Error("missing serializer: " + tt);
      return jt
    }, jt.registerSerializer = function(tt, jt) {
      bt[tt] = jt
    }
  },
  10312: (tt, jt, bt) => {
    var dt = bt(10292),
      qt = bt(10315);
    jt.H3TransportTransport = class {
      constructor(tt) {
        this.events = tt, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bt = jt.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(jt.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(tt, bt), this.wt.ready.then((tt => {
          console.log("WebTransport ready!", tt), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((tt => {
            this.reader = tt.value.readable.getReader(), this.writer = tt.value.writable.getWriter(), this.sendSeatReservation(jt.room.roomId, jt.sessionId, jt.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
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
        const jt = qt.encode.number(this.lengthPrefixBuffer, tt.length, {
            offset: 0
          }),
          bt = new Uint8Array(jt + tt.length);
        bt.set(this.lengthPrefixBuffer.subarray(0, jt), 0), bt.set(tt, jt), this.writer.write(bt)
      }
      sendUnreliable(tt) {
        const jt = qt.encode.number(this.lengthPrefixBuffer, tt.length, {
            offset: 0
          }),
          bt = new Uint8Array(jt + tt.length);
        bt.set(this.lengthPrefixBuffer.subarray(0, jt), 0), bt.set(tt, jt), this.unreliableWriter.write(bt)
      }
      close(tt, jt) {
        try {
          this.wt.close({
            closeCode: tt,
            reason: jt
          })
        } catch (bt) {
          console.error(bt)
        }
      }
      readIncomingData() {
        return dt.__awaiter(this, void 0, void 0, (function*() {
          let tt;
          for (; this.isOpen;) {
            try {
              tt = yield this.reader.read();
              const jt = tt.value,
                bt = {
                  offset: 0
                };
              do {
                const tt = qt.decode.number(jt, bt);
                this.events.onmessage({
                  data: jt.subarray(bt.offset, bt.offset + tt)
                }), bt.offset += tt
              } while (bt.offset < jt.length)
            } catch (jt) {
              -1 === jt.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", jt);
              break
            }
            if (tt.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return dt.__awaiter(this, void 0, void 0, (function*() {
          let tt;
          for (; this.isOpen;) {
            try {
              tt = yield this.unreliableReader.read();
              const jt = tt.value,
                bt = {
                  offset: 0
                };
              do {
                const tt = qt.decode.number(jt, bt);
                this.events.onmessage({
                  data: jt.subarray(bt.offset, bt.offset + tt)
                }), bt.offset += tt
              } while (bt.offset < jt.length)
            } catch (jt) {
              -1 === jt.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", jt);
              break
            }
            if (tt.done) break
          }
        }))
      }
      sendSeatReservation(tt, jt, bt) {
        const dt = {
            offset: 0
          },
          Kt = [];
        qt.encode.string(Kt, tt, dt), qt.encode.string(Kt, jt, dt), bt && qt.encode.string(Kt, bt, dt), this.writer.write(new Uint8Array(Kt).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  10322: (tt, jt, bt) => {
    var dt = bt(10325);
    const qt = globalThis.WebSocket || dt;
    jt.WebSocketTransport = class {
      constructor(tt) {
        this.events = tt
      }
      send(tt) {
        this.ws.send(tt)
      }
      sendUnreliable(tt) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(tt, jt) {
        try {
          this.ws = new qt(tt, {
            headers: jt,
            protocols: this.protocols
          })
        } catch (bt) {
          this.ws = new qt(tt, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(tt, jt) {
        this.ws.close(tt, jt)
      }
      get isOpen() {
        return this.ws.readyState === qt.OPEN
      }
    }
  },
  10325: tt => {
    tt.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  10379: (tt, jt, bt) => {
    function dt(tt, jt) {
      jt.headers = tt.headers || {}, jt.statusMessage = tt.statusText, jt.statusCode = tt.status, jt.data = tt.response
    }

    function qt(tt, jt, bt) {
      return new Promise((function(qt, Kt) {
        bt = bt || {};
        var Wt, Dt, Qt, Ct = new XMLHttpRequest,
          Jt = bt.body,
          Vt = bt.headers || {};
        for (Wt in bt.timeout && (Ct.timeout = bt.timeout), Ct.ontimeout = Ct.onerror = function(tt) {
            tt.timeout = "timeout" == tt.type, Kt(tt)
          }, Ct.onabort = function(tt) {
            tt.aborted = !0, Kt(tt)
          }, Ct.open(tt, jt.href || jt), Ct.onload = function() {
            for (Qt = Ct.getAllResponseHeaders().trim().split(/[\r\n]+/), dt(Ct, Ct); Dt = Qt.shift();) Dt = Dt.split(": "), Ct.headers[Dt.shift().toLowerCase()] = Dt.join(": ");
            if ((Dt = Ct.headers["content-type"]) && ~Dt.indexOf("application/json")) try {
              Ct.data = JSON.parse(Ct.data, bt.reviver)
            } catch (tt) {
              return dt(Ct, tt), Kt(tt)
            }(Ct.status >= 400 ? Kt : qt)(Ct)
          }, typeof FormData < "u" && Jt instanceof FormData || Jt && "object" == typeof Jt && (Vt["content-type"] = "application/json", Jt = JSON.stringify(Jt)), Ct.withCredentials = !!bt.withCredentials, Vt) Ct.setRequestHeader(Wt, Vt[Wt]);
        Ct.send(Jt), bt.signal && bt.signal.addEventListener("abort", (function() {
          Ct.abort()
        }))
      }))
    }
    bt.r(jt), bt.d(jt, {
      del: () => Qt,
      get: () => Kt,
      patch: () => Dt,
      post: () => Wt,
      put: () => Ct,
      send: () => qt
    });
    var Kt = qt.bind(qt, "GET"),
      Wt = qt.bind(qt, "POST"),
      Dt = qt.bind(qt, "PATCH"),
      Qt = qt.bind(qt, "DELETE"),
      Ct = qt.bind(qt, "PUT")
  },
  10366: (tt, jt, bt) => {
    var dt, qt, Kt;
    bt.r(jt), bt.d(jt, {
      ALWAYS: () => yj,
      C1: () => lt,
      DECIMAL_FIT: () => kj,
      DECIMAL_ROUND: () => Lj,
      Decoder: () => Qj,
      Encoder: () => Ej,
      FLOAT32_OPTIONS: () => Ij,
      NEVER: () => Fj,
      Packr: () => ej,
      RESERVE_START_SPACE: () => Aj,
      RESET_BUFFER_MODE: () => wj,
      REUSE_BUFFER_MODE: () => fj,
      Unpackr: () => St,
      addExtension: () => Zj,
      clearSource: () => Dj,
      decode: () => pj,
      decodeIter: () => tb,
      encode: () => Xj,
      encodeIter: () => jb,
      isNativeAccelerationEnabled: () => Pt,
      mapsAsObjects: () => db,
      pack: () => gj,
      roundFloat32: () => Rj,
      unpack: () => Jj,
      unpackMultiple: () => Vj,
      useRecords: () => bb
    });
    try {
      dt = new TextDecoder
    } catch (qb) {}
    var Wt = 0;
    const Dt = [];
    var Qt, Ct, Jt, Vt, pt, It = Dt,
      Tt = 0,
      nt = {},
      ot = 0,
      rt = 0,
      it = [],
      Rt = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class zt {}
    const lt = new zt;
    lt.name = "MessagePack 0xC1";
    var Bt, Yt, Nt, vt = !1,
      Ot = 2;
    try {
      new Function("")
    } catch (qb) {
      Ot = 1 / 0
    }
    class St {
      constructor(tt) {
        tt && (!1 === tt.useRecords && void 0 === tt.mapsAsObjects && (tt.mapsAsObjects = !0), tt.sequential && !1 !== tt.trusted && (tt.trusted = !0, tt.structures || 0 == tt.useRecords || (tt.structures = [], tt.maxSharedStructures || (tt.maxSharedStructures = 0))), tt.structures ? tt.structures.sharedLength = tt.structures.length : tt.getStructures && ((tt.structures = []).uninitialized = !0, tt.structures.sharedLength = 0), tt.int64AsNumber && (tt.int64AsType = "number")), Object.assign(this, tt)
      }
      unpack(tt, jt) {
        if (qt) return Wj((() => (Dj(), this ? this.unpack(tt, jt) : St.prototype.unpack.call(Rt, tt, jt))));
        tt.buffer || tt.constructor !== ArrayBuffer || (tt = "undefined" !== typeof Buffer ? Buffer.from(tt) : new Uint8Array(tt)), "object" === typeof jt ? (Kt = jt.end || tt.length, Wt = jt.start || 0) : (Wt = 0, Kt = jt > -1 ? jt : tt.length), Tt = 0, rt = 0, Ct = null, It = Dt, Jt = null, qt = tt;
        try {
          pt = tt.dataView || (tt.dataView = new DataView(tt.buffer, tt.byteOffset, tt.byteLength))
        } catch (qb) {
          if (qt = null, tt instanceof Uint8Array) throw qb;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (tt && "object" == typeof tt ? tt.constructor.name : typeof tt))
        }
        if (this instanceof St) {
          if (nt = this, this.structures) return Qt = this.structures, Mt(jt);
          (!Qt || Qt.length > 0) && (Qt = [])
        } else nt = Rt, (!Qt || Qt.length > 0) && (Qt = []);
        return Mt(jt)
      }
      unpackMultiple(tt, jt) {
        let bt, dt = 0;
        try {
          vt = !0;
          let qt = tt.length,
            Kt = this ? this.unpack(tt, qt) : Cj.unpack(tt, qt);
          if (!jt) {
            for (bt = [Kt]; Wt < qt;) dt = Wt, bt.push(Mt());
            return bt
          }
          if (!1 === jt(Kt, dt, Wt)) return;
          for (; Wt < qt;)
            if (dt = Wt, !1 === jt(Mt(), dt, Wt)) return
        } catch (qb) {
          throw qb.lastPosition = dt, qb.values = bt, qb
        } finally {
          vt = !1, Dj()
        }
      }
      _mergeStructures(tt, jt) {
        Yt && (tt = Yt.call(this, tt)), tt = tt || [], Object.isFrozen(tt) && (tt = tt.map((tt => tt.slice(0))));
        for (let bt = 0, dt = tt.length; bt < dt; bt++) {
          let jt = tt[bt];
          jt && (jt.isShared = !0, bt >= 32 && (jt.highByte = bt - 32 >> 5))
        }
        tt.sharedLength = tt.length;
        for (let bt in jt || [])
          if (bt >= 0) {
            let dt = tt[bt],
              qt = jt[bt];
            qt && (dt && ((tt.restoreStructures || (tt.restoreStructures = []))[bt] = dt), tt[bt] = qt)
          } return this.structures = tt
      }
      decode(tt, jt) {
        return this.unpack(tt, jt)
      }
    }

    function Mt(tt) {
      try {
        if (!nt.trusted && !vt) {
          let tt = Qt.sharedLength || 0;
          tt < Qt.length && (Qt.length = tt)
        }
        let jt;
        if (nt.randomAccessStructure && qt[Wt] < 64 && qt[Wt] >= 32 && Bt ? (jt = Bt(qt, Wt, Kt, nt), qt = null, tt && tt.lazy || !jt || (jt = jt.toJSON()), Wt = Kt) : jt = ct(), Jt && (Wt = Jt.postBundlePosition, Jt = null), vt && (Qt.restoreStructures = null), Wt == Kt) Qt && Qt.restoreStructures && Ht(), Qt = null, qt = null, Vt && (Vt = null);
        else {
          if (Wt > Kt) throw new Error("Unexpected end of MessagePack data");
          if (!vt) {
            let tt;
            try {
              tt = JSON.stringify(jt, ((tt, jt) => "bigint" === typeof jt ? `${jt}n` : jt)).slice(0, 100)
            } catch (qb) {
              tt = "(JSON view not available " + qb + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + tt)
          }
        }
        return jt
      } catch (qb) {
        throw Qt && Qt.restoreStructures && Ht(), Dj(), (qb instanceof RangeError || qb.message.startsWith("Unexpected end of buffer") || Wt > Kt) && (qb.incomplete = !0), qb
      }
    }

    function Ht() {
      for (let tt in Qt.restoreStructures) Qt[tt] = Qt.restoreStructures[tt];
      Qt.restoreStructures = null
    }

    function ct() {
      let tt = qt[Wt++];
      if (tt < 160) {
        if (tt < 128) {
          if (tt < 64) return tt;
          {
            let jt = Qt[63 & tt] || nt.getStructures && Ut()[63 & tt];
            return jt ? (jt.read || (jt.read = mt(jt, 63 & tt)), jt.read()) : tt
          }
        }
        if (tt < 144) {
          if (tt -= 128, nt.mapsAsObjects) {
            let jt = {};
            for (let bt = 0; bt < tt; bt++) {
              let tt = At();
              "__proto__" === tt && (tt = "__proto_"), jt[tt] = ct()
            }
            return jt
          } {
            let jt = new Map;
            for (let bt = 0; bt < tt; bt++) jt.set(ct(), ct());
            return jt
          }
        } {
          tt -= 144;
          let jt = new Array(tt);
          for (let bt = 0; bt < tt; bt++) jt[bt] = ct();
          return nt.freezeData ? Object.freeze(jt) : jt
        }
      }
      if (tt < 192) {
        let jt = tt - 160;
        if (rt >= Wt) return Ct.slice(Wt - ot, (Wt += jt) - ot);
        if (0 == rt && Kt < 140) {
          let tt = jt < 16 ? yt(jt) : Ft(jt);
          if (null != tt) return tt
        }
        return Gt(jt)
      } {
        let jt;
        switch (tt) {
          case 192:
            return null;
          case 193:
            return Jt ? (jt = ct(), jt > 0 ? Jt[1].slice(Jt.position1, Jt.position1 += jt) : Jt[0].slice(Jt.position0, Jt.position0 -= jt)) : lt;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (jt = qt[Wt++], void 0 === jt) throw new Error("Unexpected end of buffer");
            return kt(jt);
          case 197:
            return jt = pt.getUint16(Wt), Wt += 2, kt(jt);
          case 198:
            return jt = pt.getUint32(Wt), Wt += 4, kt(jt);
          case 199:
            return ft(qt[Wt++]);
          case 200:
            return jt = pt.getUint16(Wt), Wt += 2, ft(jt);
          case 201:
            return jt = pt.getUint32(Wt), Wt += 4, ft(jt);
          case 202:
            if (jt = pt.getFloat32(Wt), nt.useFloat32 > 2) {
              let tt = aj[(127 & qt[Wt]) << 1 | qt[Wt + 1] >> 7];
              return Wt += 4, (tt * jt + (jt > 0 ? .5 : -.5) | 0) / tt
            }
            return Wt += 4, jt;
          case 203:
            return jt = pt.getFloat64(Wt), Wt += 8, jt;
          case 204:
            return qt[Wt++];
          case 205:
            return jt = pt.getUint16(Wt), Wt += 2, jt;
          case 206:
            return jt = pt.getUint32(Wt), Wt += 4, jt;
          case 207:
            return "number" === nt.int64AsType ? (jt = 4294967296 * pt.getUint32(Wt), jt += pt.getUint32(Wt + 4)) : "string" === nt.int64AsType ? jt = pt.getBigUint64(Wt).toString() : "auto" === nt.int64AsType ? (jt = pt.getBigUint64(Wt), jt <= BigInt(2) << BigInt(52) && (jt = Number(jt))) : jt = pt.getBigUint64(Wt), Wt += 8, jt;
          case 208:
            return pt.getInt8(Wt++);
          case 209:
            return jt = pt.getInt16(Wt), Wt += 2, jt;
          case 210:
            return jt = pt.getInt32(Wt), Wt += 4, jt;
          case 211:
            return "number" === nt.int64AsType ? (jt = 4294967296 * pt.getInt32(Wt), jt += pt.getUint32(Wt + 4)) : "string" === nt.int64AsType ? jt = pt.getBigInt64(Wt).toString() : "auto" === nt.int64AsType ? (jt = pt.getBigInt64(Wt), jt >= BigInt(-2) << BigInt(52) && jt <= BigInt(2) << BigInt(52) && (jt = Number(jt))) : jt = pt.getBigInt64(Wt), Wt += 8, jt;
          case 212:
            if (jt = qt[Wt++], 114 == jt) return jj(63 & qt[Wt++]);
            {
              let tt = it[jt];
              if (tt) return tt.read ? (Wt++, tt.read(ct())) : tt.noBuffer ? (Wt++, tt()) : tt(qt.subarray(Wt, ++Wt));
              throw new Error("Unknown extension " + jt)
            }
          case 213:
            return jt = qt[Wt], 114 == jt ? (Wt++, jj(63 & qt[Wt++], qt[Wt++])) : ft(2);
          case 214:
            return ft(4);
          case 215:
            return ft(8);
          case 216:
            return ft(16);
          case 217:
            return jt = qt[Wt++], rt >= Wt ? Ct.slice(Wt - ot, (Wt += jt) - ot) : xt(jt);
          case 218:
            return jt = pt.getUint16(Wt), rt >= (Wt += 2) ? Ct.slice(Wt - ot, (Wt += jt) - ot) : ht(jt);
          case 219:
            return jt = pt.getUint32(Wt), rt >= (Wt += 4) ? Ct.slice(Wt - ot, (Wt += jt) - ot) : Zt(jt);
          case 220:
            return jt = pt.getUint16(Wt), Wt += 2, gt(jt);
          case 221:
            return jt = pt.getUint32(Wt), Wt += 4, gt(jt);
          case 222:
            return jt = pt.getUint16(Wt), Wt += 2, Xt(jt);
          case 223:
            return jt = pt.getUint32(Wt), Wt += 4, Xt(jt);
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
    const st = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function mt(tt, jt) {
      function bt() {
        if (bt.count++ > Ot) {
          let bt = tt.read = new Function("r", "return function(){return " + (nt.freezeData ? "Object.freeze" : "") + "({" + tt.map((tt => "__proto__" === tt ? "__proto_:r()" : st.test(tt) ? tt + ":r()" : "[" + JSON.stringify(tt) + "]:r()")).join(",") + "})}")(ct);
          return 0 === tt.highByte && (tt.read = et(jt, tt.read)), bt()
        }
        let dt = {};
        for (let jt = 0, bt = tt.length; jt < bt; jt++) {
          let bt = tt[jt];
          "__proto__" === bt && (bt = "__proto_"), dt[bt] = ct()
        }
        return nt.freezeData ? Object.freeze(dt) : dt
      }
      return bt.count = 0, 0 === tt.highByte ? et(jt, bt) : bt
    }
    const et = (tt, jt) => function() {
      let bt = qt[Wt++];
      if (0 === bt) return jt();
      let dt = tt < 32 ? -(tt + (bt << 5)) : tt + (bt << 5),
        Kt = Qt[dt] || Ut()[dt];
      if (!Kt) throw new Error("Record id is not defined for " + dt);
      return Kt.read || (Kt.read = mt(Kt, tt)), Kt.read()
    };

    function Ut() {
      let tt = Wj((() => (qt = null, nt.getStructures())));
      return Qt = nt._mergeStructures(tt, Qt)
    }
    var Gt = ut,
      xt = ut,
      ht = ut,
      Zt = ut;
    let Pt = !1;

    function ut(tt) {
      let jt;
      if (tt < 16 && (jt = yt(tt))) return jt;
      if (tt > 64 && dt) return dt.decode(qt.subarray(Wt, Wt += tt));
      const bt = Wt + tt,
        Kt = [];
      for (jt = ""; Wt < bt;) {
        const tt = qt[Wt++];
        if (0 === (128 & tt)) Kt.push(tt);
        else if (192 === (224 & tt)) {
          const jt = 63 & qt[Wt++];
          Kt.push((31 & tt) << 6 | jt)
        } else if (224 === (240 & tt)) {
          const jt = 63 & qt[Wt++],
            bt = 63 & qt[Wt++];
          Kt.push((31 & tt) << 12 | jt << 6 | bt)
        } else if (240 === (248 & tt)) {
          let jt = (7 & tt) << 18 | (63 & qt[Wt++]) << 12 | (63 & qt[Wt++]) << 6 | 63 & qt[Wt++];
          jt > 65535 && (jt -= 65536, Kt.push(jt >>> 10 & 1023 | 55296), jt = 56320 | 1023 & jt), Kt.push(jt)
        } else Kt.push(tt);
        Kt.length >= 4096 && (jt += Et.apply(String, Kt), Kt.length = 0)
      }
      return Kt.length > 0 && (jt += Et.apply(String, Kt)), jt
    }

    function gt(tt) {
      let jt = new Array(tt);
      for (let bt = 0; bt < tt; bt++) jt[bt] = ct();
      return nt.freezeData ? Object.freeze(jt) : jt
    }

    function Xt(tt) {
      if (nt.mapsAsObjects) {
        let jt = {};
        for (let bt = 0; bt < tt; bt++) {
          let tt = At();
          "__proto__" === tt && (tt = "__proto_"), jt[tt] = ct()
        }
        return jt
      } {
        let jt = new Map;
        for (let bt = 0; bt < tt; bt++) jt.set(ct(), ct());
        return jt
      }
    }
    var Et = String.fromCharCode;

    function Ft(tt) {
      let jt = Wt,
        bt = new Array(tt);
      for (let dt = 0; dt < tt; dt++) {
        const tt = qt[Wt++];
        if ((128 & tt) > 0) return void(Wt = jt);
        bt[dt] = tt
      }
      return Et.apply(String, bt)
    }

    function yt(tt) {
      if (tt < 4) {
        if (tt < 2) {
          if (0 === tt) return "";
          {
            let tt = qt[Wt++];
            return (128 & tt) > 1 ? void(Wt -= 1) : Et(tt)
          }
        } {
          let jt = qt[Wt++],
            bt = qt[Wt++];
          if ((128 & jt) > 0 || (128 & bt) > 0) return void(Wt -= 2);
          if (tt < 3) return Et(jt, bt);
          let dt = qt[Wt++];
          return (128 & dt) > 0 ? void(Wt -= 3) : Et(jt, bt, dt)
        }
      } {
        let jt = qt[Wt++],
          bt = qt[Wt++],
          dt = qt[Wt++],
          Kt = qt[Wt++];
        if ((128 & jt) > 0 || (128 & bt) > 0 || (128 & dt) > 0 || (128 & Kt) > 0) return void(Wt -= 4);
        if (tt < 6) {
          if (4 === tt) return Et(jt, bt, dt, Kt);
          {
            let tt = qt[Wt++];
            return (128 & tt) > 0 ? void(Wt -= 5) : Et(jt, bt, dt, Kt, tt)
          }
        }
        if (tt < 8) {
          let Dt = qt[Wt++],
            Qt = qt[Wt++];
          if ((128 & Dt) > 0 || (128 & Qt) > 0) return void(Wt -= 6);
          if (tt < 7) return Et(jt, bt, dt, Kt, Dt, Qt);
          let Ct = qt[Wt++];
          return (128 & Ct) > 0 ? void(Wt -= 7) : Et(jt, bt, dt, Kt, Dt, Qt, Ct)
        } {
          let Dt = qt[Wt++],
            Qt = qt[Wt++],
            Ct = qt[Wt++],
            Jt = qt[Wt++];
          if ((128 & Dt) > 0 || (128 & Qt) > 0 || (128 & Ct) > 0 || (128 & Jt) > 0) return void(Wt -= 8);
          if (tt < 10) {
            if (8 === tt) return Et(jt, bt, dt, Kt, Dt, Qt, Ct, Jt);
            {
              let tt = qt[Wt++];
              return (128 & tt) > 0 ? void(Wt -= 9) : Et(jt, bt, dt, Kt, Dt, Qt, Ct, Jt, tt)
            }
          }
          if (tt < 12) {
            let Vt = qt[Wt++],
              pt = qt[Wt++];
            if ((128 & Vt) > 0 || (128 & pt) > 0) return void(Wt -= 10);
            if (tt < 11) return Et(jt, bt, dt, Kt, Dt, Qt, Ct, Jt, Vt, pt);
            let It = qt[Wt++];
            return (128 & It) > 0 ? void(Wt -= 11) : Et(jt, bt, dt, Kt, Dt, Qt, Ct, Jt, Vt, pt, It)
          } {
            let Vt = qt[Wt++],
              pt = qt[Wt++],
              It = qt[Wt++],
              Tt = qt[Wt++];
            if ((128 & Vt) > 0 || (128 & pt) > 0 || (128 & It) > 0 || (128 & Tt) > 0) return void(Wt -= 12);
            if (tt < 14) {
              if (12 === tt) return Et(jt, bt, dt, Kt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt);
              {
                let tt = qt[Wt++];
                return (128 & tt) > 0 ? void(Wt -= 13) : Et(jt, bt, dt, Kt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, tt)
              }
            } {
              let nt = qt[Wt++],
                ot = qt[Wt++];
              if ((128 & nt) > 0 || (128 & ot) > 0) return void(Wt -= 14);
              if (tt < 15) return Et(jt, bt, dt, Kt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot);
              let rt = qt[Wt++];
              return (128 & rt) > 0 ? void(Wt -= 15) : Et(jt, bt, dt, Kt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt)
            }
          }
        }
      }
    }

    function Lt() {
      let tt, jt = qt[Wt++];
      if (jt < 192) tt = jt - 160;
      else switch (jt) {
        case 217:
          tt = qt[Wt++];
          break;
        case 218:
          tt = pt.getUint16(Wt), Wt += 2;
          break;
        case 219:
          tt = pt.getUint32(Wt), Wt += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return ut(tt)
    }

    function kt(tt) {
      return nt.copyBuffers ? Uint8Array.prototype.slice.call(qt, Wt, Wt += tt) : qt.subarray(Wt, Wt += tt)
    }

    function ft(tt) {
      let jt = qt[Wt++];
      if (it[jt]) {
        let bt;
        return it[jt](qt.subarray(Wt, bt = Wt += tt), (tt => {
          Wt = tt;
          try {
            return ct()
          } finally {
            Wt = bt
          }
        }))
      }
      throw new Error("Unknown extension type " + jt)
    }
    var wt = new Array(4096);

    function At() {
      let tt = qt[Wt++];
      if (!(tt >= 160 && tt < 192)) return Wt--, tj(ct());
      if (tt -= 160, rt >= Wt) return Ct.slice(Wt - ot, (Wt += tt) - ot);
      if (!(0 == rt && Kt < 180)) return Gt(tt);
      let jt, bt = 4095 & (tt << 5 ^ (tt > 1 ? pt.getUint16(Wt) : tt > 0 ? qt[Wt] : 0)),
        dt = wt[bt],
        Dt = Wt,
        Qt = Wt + tt - 3,
        Jt = 0;
      if (dt && dt.bytes == tt) {
        for (; Dt < Qt;) {
          if (jt = pt.getUint32(Dt), jt != dt[Jt++]) {
            Dt = 1879048192;
            break
          }
          Dt += 4
        }
        for (Qt += 3; Dt < Qt;)
          if (jt = qt[Dt++], jt != dt[Jt++]) {
            Dt = 1879048192;
            break
          } if (Dt === Qt) return Wt = Dt, dt.string;
        Qt -= 3, Dt = Wt
      }
      for (dt = [], wt[bt] = dt, dt.bytes = tt; Dt < Qt;) jt = pt.getUint32(Dt), dt.push(jt), Dt += 4;
      for (Qt += 3; Dt < Qt;) jt = qt[Dt++], dt.push(jt);
      let Vt = tt < 16 ? yt(tt) : Ft(tt);
      return dt.string = null != Vt ? Vt : Gt(tt)
    }

    function tj(tt) {
      if ("string" === typeof tt) return tt;
      if ("number" === typeof tt || "boolean" === typeof tt || "bigint" === typeof tt) return tt.toString();
      if (null == tt) return tt + "";
      if (nt.allowArraysInMapKeys && Array.isArray(tt) && tt.flat().every((tt => ["string", "number", "boolean", "bigint"].includes(typeof tt)))) return tt.flat().toString();
      throw new Error("Invalid property type for record: " + typeof tt)
    }
    const jj = (tt, jt) => {
      let bt = ct().map(tj),
        dt = tt;
      void 0 !== jt && (tt = tt < 32 ? -((jt << 5) + tt) : (jt << 5) + tt, bt.highByte = jt);
      let qt = Qt[tt];
      return qt && (qt.isShared || vt) && ((Qt.restoreStructures || (Qt.restoreStructures = []))[tt] = qt), Qt[tt] = bt, bt.read = mt(bt, dt), bt.read()
    };
    it[0] = () => {}, it[0].noBuffer = !0, it[66] = tt => {
      let jt = tt.length,
        bt = BigInt(128 & tt[0] ? tt[0] - 256 : tt[0]);
      for (let dt = 1; dt < jt; dt++) bt <<= BigInt(8), bt += BigInt(tt[dt]);
      return bt
    };
    let bj = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    it[101] = () => {
      let tt = ct();
      return (bj[tt[0]] || Error)(tt[1], {
        cause: tt[2]
      })
    }, it[105] = tt => {
      if (!1 === nt.structuredClone) throw new Error("Structured clone extension is disabled");
      let jt = pt.getUint32(Wt - 4);
      Vt || (Vt = new Map);
      let bt, dt = qt[Wt];
      bt = dt >= 144 && dt < 160 || 220 == dt || 221 == dt ? [] : {};
      let Kt = {
        target: bt
      };
      Vt.set(jt, Kt);
      let Dt = ct();
      return Kt.used ? Object.assign(bt, Dt) : (Kt.target = Dt, Dt)
    }, it[112] = tt => {
      if (!1 === nt.structuredClone) throw new Error("Structured clone extension is disabled");
      let jt = pt.getUint32(Wt - 4),
        bt = Vt.get(jt);
      return bt.used = !0, bt.target
    }, it[115] = () => new Set(ct());
    const dj = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((tt => tt + "Array"));
    let qj = "object" === typeof globalThis ? globalThis : window;
    it[116] = tt => {
      let jt = tt[0],
        bt = dj[jt];
      if (!bt) {
        if (16 === jt) {
          let jt = new ArrayBuffer(tt.length - 1);
          return new Uint8Array(jt).set(tt.subarray(1)), jt
        }
        throw new Error("Could not find typed array for code " + jt)
      }
      return new qj[bt](Uint8Array.prototype.slice.call(tt, 1).buffer)
    }, it[120] = () => {
      let tt = ct();
      return new RegExp(tt[0], tt[1])
    };
    const Kj = [];

    function Wj(tt) {
      Nt && Nt();
      let jt = Kt,
        bt = Wt,
        dt = Tt,
        Dt = ot,
        it = rt,
        Rt = Ct,
        zt = It,
        lt = Vt,
        Bt = Jt,
        Yt = new Uint8Array(qt.slice(0, Kt)),
        Ot = Qt,
        St = Qt.slice(0, Qt.length),
        Mt = nt,
        Ht = vt,
        ct = tt();
      return Kt = jt, Wt = bt, Tt = dt, ot = Dt, rt = it, Ct = Rt, It = zt, Vt = lt, Jt = Bt, qt = Yt, vt = Ht, (Qt = Ot).splice(0, Qt.length, ...St), nt = Mt, pt = new DataView(qt.buffer, qt.byteOffset, qt.byteLength), ct
    }

    function Dj() {
      qt = null, Vt = null, Qt = null
    }
    it[98] = tt => {
      let jt = (tt[0] << 24) + (tt[1] << 16) + (tt[2] << 8) + tt[3],
        bt = Wt;
      return Wt += jt - tt.length, Jt = Kj, (Jt = [Lt(), Lt()]).position0 = 0, Jt.position1 = 0, Jt.postBundlePosition = Wt, Wt = bt, ct()
    }, it[255] = tt => 4 == tt.length ? new Date(1e3 * (16777216 * tt[0] + (tt[1] << 16) + (tt[2] << 8) + tt[3])) : 8 == tt.length ? new Date(((tt[0] << 22) + (tt[1] << 14) + (tt[2] << 6) + (tt[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & tt[3]) + 16777216 * tt[4] + (tt[5] << 16) + (tt[6] << 8) + tt[7])) : 12 == tt.length ? new Date(((tt[0] << 24) + (tt[1] << 16) + (tt[2] << 8) + tt[3]) / 1e6 + 1e3 * ((128 & tt[4] ? -281474976710656 : 0) + 1099511627776 * tt[6] + 4294967296 * tt[7] + 16777216 * tt[8] + (tt[9] << 16) + (tt[10] << 8) + tt[11])) : new Date("invalid");
    const aj = new Array(147);
    for (let Kb = 0; Kb < 256; Kb++) aj[Kb] = +("1e" + Math.floor(45.15 - .30103 * Kb));
    const Qj = St;
    var Cj = new St({
      useRecords: !1
    });
    const Jj = Cj.unpack,
      Vj = Cj.unpackMultiple,
      pj = Cj.unpack,
      Ij = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Tj, nj, oj, rj = new Float32Array(1),
      ij = new Uint8Array(rj.buffer, 0, 4);

    function Rj(tt) {
      rj[0] = tt;
      let jt = aj[(127 & ij[3]) << 1 | ij[2] >> 7];
      return (jt * tt + (tt > 0 ? .5 : -.5) | 0) / jt
    }
    try {
      Tj = new TextEncoder
    } catch (qb) {}
    const zj = "undefined" !== typeof Buffer,
      lj = zj ? function(tt) {
        return Buffer.allocUnsafeSlow(tt)
      } : Uint8Array,
      Bj = zj ? Buffer : Uint8Array,
      Yj = zj ? 4294967296 : 2144337920;
    let Nj, vj, Oj, Sj, Mj, Hj = 0,
      cj = null;
    const sj = /[\u0080-\uFFFF]/,
      mj = Symbol("record-id");
    class ej extends St {
      constructor(tt) {
        let jt, bt, dt, qt;
        super(tt), this.offset = 0;
        let Kt = Bj.prototype.utf8Write ? function(tt, jt) {
            return Nj.utf8Write(tt, jt, Nj.byteLength - jt)
          } : !(!Tj || !Tj.encodeInto) && function(tt, jt) {
            return Tj.encodeInto(tt, Nj.subarray(jt)).written
          },
          Wt = this;
        tt || (tt = {});
        let Dt = tt && tt.sequential,
          Qt = tt.structures || tt.saveStructures,
          Ct = tt.maxSharedStructures;
        if (null == Ct && (Ct = Qt ? 32 : 0), Ct > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        tt.structuredClone && void 0 == tt.moreTypes && (this.moreTypes = !0);
        let Jt = tt.maxOwnStructures;
        null == Jt && (Jt = Qt ? 32 : 64), this.structures || 0 == tt.useRecords || (this.structures = []);
        let Vt = Ct > 32 || Jt + Ct > 64,
          pt = Ct + 64,
          It = Ct + Jt + 64;
        if (It > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Tt = [],
          nt = 0,
          ot = 0;
        this.pack = this.encode = function(tt, Kt) {
          if (Nj || (Nj = new lj(8192), Oj = Nj.dataView || (Nj.dataView = new DataView(Nj.buffer, 0, 8192)), Hj = 0), Sj = Nj.length - 10, Sj - Hj < 2048 ? (Nj = new lj(Nj.length), Oj = Nj.dataView || (Nj.dataView = new DataView(Nj.buffer, 0, Nj.length)), Sj = Nj.length - 10, Hj = 0) : Hj = Hj + 7 & 2147483640, jt = Hj, Kt & Aj && (Hj += 255 & Kt), qt = Wt.structuredClone ? new Map : null, Wt.bundleStrings && "string" !== typeof tt ? (cj = [], cj.size = 1 / 0) : cj = null, dt = Wt.structures, dt) {
            dt.uninitialized && (dt = Wt._mergeStructures(Wt.getStructures()));
            let tt = dt.sharedLength || 0;
            if (tt > Ct) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + dt.sharedLength);
            if (!dt.transitions) {
              dt.transitions = Object.create(null);
              for (let jt = 0; jt < tt; jt++) {
                let tt = dt[jt];
                if (!tt) continue;
                let bt, qt = dt.transitions;
                for (let jt = 0, dt = tt.length; jt < dt; jt++) {
                  let dt = tt[jt];
                  bt = qt[dt], bt || (bt = qt[dt] = Object.create(null)), qt = bt
                }
                qt[mj] = jt + 64
              }
              this.lastNamedStructuresLength = tt
            }
            Dt || (dt.nextId = tt + 64)
          }
          let Qt;
          bt && (bt = !1);
          try {
            Wt.randomAccessStructure && tt && tt.constructor && tt.constructor === Object ? St(tt) : Rt(tt);
            let bt = cj;
            if (cj && hj(jt, Rt, 0), qt && qt.idsToInsert) {
              let tt = qt.idsToInsert.sort(((tt, jt) => tt.offset > jt.offset ? 1 : -1)),
                dt = tt.length,
                Kt = -1;
              for (; bt && dt > 0;) {
                let qt = tt[--dt].offset + jt;
                qt < bt.stringsPosition + jt && -1 === Kt && (Kt = 0), qt > bt.position + jt ? Kt >= 0 && (Kt += 6) : (Kt >= 0 && (Oj.setUint32(bt.position + jt, Oj.getUint32(bt.position + jt) + Kt), Kt = -1), bt = bt.previous, dt++)
              }
              Kt >= 0 && bt && Oj.setUint32(bt.position + jt, Oj.getUint32(bt.position + jt) + Kt), Hj += 6 * tt.length, Hj > Sj && Nt(Hj), Wt.offset = Hj;
              let Dt = function(tt, jt) {
                let bt, dt = 6 * jt.length,
                  qt = tt.length - dt;
                for (; bt = jt.pop();) {
                  let jt = bt.offset,
                    Kt = bt.id;
                  tt.copyWithin(jt + dt, jt, qt), dt -= 6;
                  let Wt = jt + dt;
                  tt[Wt++] = 214, tt[Wt++] = 105, tt[Wt++] = Kt >> 24, tt[Wt++] = Kt >> 16 & 255, tt[Wt++] = Kt >> 8 & 255, tt[Wt++] = 255 & Kt, qt = jt
                }
                return tt
              }(Nj.subarray(jt, Hj), tt);
              return qt = null, Dt
            }
            return Wt.offset = Hj, Kt & fj ? (Nj.start = jt, Nj.end = Hj, Nj) : Nj.subarray(jt, Hj)
          } catch (qb) {
            throw Qt = qb, qb
          } finally {
            if (dt && (rt(), bt && Wt.saveStructures)) {
              let bt = dt.sharedLength || 0,
                qt = Nj.subarray(jt, Hj),
                Dt = Pj(dt, Wt);
              if (!Qt) return !1 === Wt.saveStructures(Dt, Dt.isCompatible) ? Wt.pack(tt, Kt) : (Wt.lastNamedStructuresLength = bt, Nj.length > 1073741824 && (Nj = null), qt)
            }
            Nj.length > 1073741824 && (Nj = null), Kt & wj && (Hj = jt)
          }
        };
        const rt = () => {
            ot < 10 && ot++;
            let tt = dt.sharedLength || 0;
            if (dt.length > tt && !Dt && (dt.length = tt), nt > 1e4) dt.transitions = null, ot = 0, nt = 0, Tt.length > 0 && (Tt = []);
            else if (Tt.length > 0 && !Dt) {
              for (let tt = 0, jt = Tt.length; tt < jt; tt++) Tt[tt][mj] = 0;
              Tt = []
            }
          },
          it = tt => {
            var jt = tt.length;
            jt < 16 ? Nj[Hj++] = 144 | jt : jt < 65536 ? (Nj[Hj++] = 220, Nj[Hj++] = jt >> 8, Nj[Hj++] = 255 & jt) : (Nj[Hj++] = 221, Oj.setUint32(Hj, jt), Hj += 4);
            for (let bt = 0; bt < jt; bt++) Rt(tt[bt])
          },
          Rt = tt => {
            Hj > Sj && (Nj = Nt(Hj));
            var bt, dt = typeof tt;
            if ("string" === dt) {
              let dt, qt = tt.length;
              if (cj && qt >= 4 && qt < 4096) {
                if ((cj.size += qt) > 21760) {
                  let tt, bt, dt = (cj[0] ? 3 * cj[0].length + cj[1].length : 0) + 10;
                  Hj + dt > Sj && (Nj = Nt(Hj + dt)), cj.position ? (bt = cj, Nj[Hj] = 200, Hj += 3, Nj[Hj++] = 98, tt = Hj - jt, Hj += 4, hj(jt, Rt, 0), Oj.setUint16(tt + jt - 3, Hj - jt - tt)) : (Nj[Hj++] = 214, Nj[Hj++] = 98, tt = Hj - jt, Hj += 4), cj = ["", ""], cj.previous = bt, cj.size = 0, cj.position = tt
                }
                let bt = sj.test(tt);
                return cj[bt ? 0 : 1] += tt, Nj[Hj++] = 193, void Rt(bt ? -qt : qt)
              }
              dt = qt < 32 ? 1 : qt < 256 ? 2 : qt < 65536 ? 3 : 5;
              let Wt = 3 * qt;
              if (Hj + Wt > Sj && (Nj = Nt(Hj + Wt)), qt < 64 || !Kt) {
                let jt, Kt, Wt, Dt = Hj + dt;
                for (jt = 0; jt < qt; jt++) Kt = tt.charCodeAt(jt), Kt < 128 ? Nj[Dt++] = Kt : Kt < 2048 ? (Nj[Dt++] = Kt >> 6 | 192, Nj[Dt++] = 63 & Kt | 128) : 55296 === (64512 & Kt) && 56320 === (64512 & (Wt = tt.charCodeAt(jt + 1))) ? (Kt = 65536 + ((1023 & Kt) << 10) + (1023 & Wt), jt++, Nj[Dt++] = Kt >> 18 | 240, Nj[Dt++] = Kt >> 12 & 63 | 128, Nj[Dt++] = Kt >> 6 & 63 | 128, Nj[Dt++] = 63 & Kt | 128) : (Nj[Dt++] = Kt >> 12 | 224, Nj[Dt++] = Kt >> 6 & 63 | 128, Nj[Dt++] = 63 & Kt | 128);
                bt = Dt - Hj - dt
              } else bt = Kt(tt, Hj + dt);
              bt < 32 ? Nj[Hj++] = 160 | bt : bt < 256 ? (dt < 2 && Nj.copyWithin(Hj + 2, Hj + 1, Hj + 1 + bt), Nj[Hj++] = 217, Nj[Hj++] = bt) : bt < 65536 ? (dt < 3 && Nj.copyWithin(Hj + 3, Hj + 2, Hj + 2 + bt), Nj[Hj++] = 218, Nj[Hj++] = bt >> 8, Nj[Hj++] = 255 & bt) : (dt < 5 && Nj.copyWithin(Hj + 5, Hj + 3, Hj + 3 + bt), Nj[Hj++] = 219, Oj.setUint32(Hj, bt), Hj += 4), Hj += bt
            } else if ("number" === dt)
              if (tt >>> 0 === tt) tt < 32 || tt < 128 && !1 === this.useRecords || tt < 64 && !this.randomAccessStructure ? Nj[Hj++] = tt : tt < 256 ? (Nj[Hj++] = 204, Nj[Hj++] = tt) : tt < 65536 ? (Nj[Hj++] = 205, Nj[Hj++] = tt >> 8, Nj[Hj++] = 255 & tt) : (Nj[Hj++] = 206, Oj.setUint32(Hj, tt), Hj += 4);
              else if ((tt | 0) === tt) tt >= -32 ? Nj[Hj++] = 256 + tt : tt >= -128 ? (Nj[Hj++] = 208, Nj[Hj++] = tt + 256) : tt >= -32768 ? (Nj[Hj++] = 209, Oj.setInt16(Hj, tt), Hj += 2) : (Nj[Hj++] = 210, Oj.setInt32(Hj, tt), Hj += 4);
            else {
              let jt;
              if ((jt = this.useFloat32) > 0 && tt < 4294967296 && tt >= -2147483648) {
                let bt;
                if (Nj[Hj++] = 202, Oj.setFloat32(Hj, tt), jt < 4 || ((bt = tt * aj[(127 & Nj[Hj]) << 1 | Nj[Hj + 1] >> 7]) | 0) === bt) return void(Hj += 4);
                Hj--
              }
              Nj[Hj++] = 203, Oj.setFloat64(Hj, tt), Hj += 8
            } else if ("object" === dt || "function" === dt)
              if (tt) {
                if (qt) {
                  let bt = qt.get(tt);
                  if (bt) {
                    if (!bt.id) {
                      let tt = qt.idsToInsert || (qt.idsToInsert = []);
                      bt.id = tt.push(bt)
                    }
                    return Nj[Hj++] = 214, Nj[Hj++] = 112, Oj.setUint32(Hj, bt.id), void(Hj += 4)
                  }
                  qt.set(tt, {
                    offset: Hj - jt
                  })
                }
                let Kt = tt.constructor;
                if (Kt === Object) Yt(tt);
                else if (Kt === Array) it(tt);
                else if (Kt === Map)
                  if (this.mapAsEmptyObject) Nj[Hj++] = 128;
                  else {
                    (bt = tt.size) < 16 ? Nj[Hj++] = 128 | bt : bt < 65536 ? (Nj[Hj++] = 222, Nj[Hj++] = bt >> 8, Nj[Hj++] = 255 & bt) : (Nj[Hj++] = 223, Oj.setUint32(Hj, bt), Hj += 4);
                    for (let [jt, bt] of tt) Rt(jt), Rt(bt)
                  }
                else {
                  for (let jt = 0, bt = nj.length; jt < bt; jt++) {
                    if (tt instanceof oj[jt]) {
                      let bt = nj[jt];
                      if (bt.write) {
                        bt.type && (Nj[Hj++] = 212, Nj[Hj++] = bt.type, Nj[Hj++] = 0);
                        let jt = bt.write.call(this, tt);
                        return void(jt === tt ? Array.isArray(tt) ? it(tt) : Yt(tt) : Rt(jt))
                      }
                      let dt, qt = Nj,
                        Kt = Oj,
                        Wt = Hj;
                      Nj = null;
                      try {
                        dt = bt.pack.call(this, tt, (tt => (Nj = qt, qt = null, Hj += tt, Hj > Sj && Nt(Hj), {
                          target: Nj,
                          targetView: Oj,
                          position: Hj - tt
                        })), Rt)
                      } finally {
                        qt && (Nj = qt, Oj = Kt, Hj = Wt, Sj = Nj.length - 10)
                      }
                      return void(dt && (dt.length + Hj > Sj && Nt(dt.length + Hj), Hj = xj(dt, Nj, Hj, bt.type)))
                    }
                  }
                  if (Array.isArray(tt)) it(tt);
                  else {
                    if (tt.toJSON) {
                      const jt = tt.toJSON();
                      if (jt !== tt) return Rt(jt)
                    }
                    if ("function" === dt) return Rt(this.writeFunction && this.writeFunction(tt));
                    Yt(tt)
                  }
                }
              } else Nj[Hj++] = 192;
            else if ("boolean" === dt) Nj[Hj++] = tt ? 195 : 194;
            else if ("bigint" === dt) {
              if (tt < BigInt(1) << BigInt(63) && tt >= -(BigInt(1) << BigInt(63))) Nj[Hj++] = 211, Oj.setBigInt64(Hj, tt);
              else if (tt < BigInt(1) << BigInt(64) && tt > 0) Nj[Hj++] = 207, Oj.setBigUint64(Hj, tt);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return Rt(tt.toString());
                  if (this.useBigIntExtension && tt < BigInt(2) ** BigInt(1023) && tt > -(BigInt(2) ** BigInt(1023))) {
                    Nj[Hj++] = 199, Hj++, Nj[Hj++] = 66;
                    let jt, bt = [];
                    do {
                      let dt = tt & BigInt(255);
                      jt = (dt & BigInt(128)) === (tt < BigInt(0) ? BigInt(128) : BigInt(0)), bt.push(dt), tt >>= BigInt(8)
                    } while (tt !== BigInt(0) && tt !== BigInt(-1) || !jt);
                    Nj[Hj - 2] = bt.length;
                    for (let tt = bt.length; tt > 0;) Nj[Hj++] = Number(bt[--tt]);
                    return
                  }
                  throw new RangeError(tt + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Nj[Hj++] = 203, Oj.setFloat64(Hj, Number(tt))
              }
              Hj += 8
            } else {
              if ("undefined" !== dt) throw new Error("Unknown type: " + dt);
              this.encodeUndefinedAsNil ? Nj[Hj++] = 192 : (Nj[Hj++] = 212, Nj[Hj++] = 0, Nj[Hj++] = 0)
            }
          },
          zt = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? tt => {
            let jt;
            if (this.skipValues) {
              jt = [];
              for (let bt in tt) "function" === typeof tt.hasOwnProperty && !tt.hasOwnProperty(bt) || this.skipValues.includes(tt[bt]) || jt.push(bt)
            } else jt = Object.keys(tt);
            let bt, dt = jt.length;
            if (dt < 16 ? Nj[Hj++] = 128 | dt : dt < 65536 ? (Nj[Hj++] = 222, Nj[Hj++] = dt >> 8, Nj[Hj++] = 255 & dt) : (Nj[Hj++] = 223, Oj.setUint32(Hj, dt), Hj += 4), this.coercibleKeyAsNumber)
              for (let qt = 0; qt < dt; qt++) {
                bt = jt[qt];
                let dt = Number(bt);
                Rt(isNaN(dt) ? bt : dt), Rt(tt[bt])
              } else
                for (let qt = 0; qt < dt; qt++) Rt(bt = jt[qt]), Rt(tt[bt])
          } : tt => {
            Nj[Hj++] = 222;
            let bt = Hj - jt;
            Hj += 2;
            let dt = 0;
            for (let jt in tt)("function" !== typeof tt.hasOwnProperty || tt.hasOwnProperty(jt)) && (Rt(jt), Rt(tt[jt]), dt++);
            if (dt > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Nj[bt++ + jt] = dt >> 8, Nj[bt + jt] = 255 & dt
          },
          lt = !1 === this.useRecords ? zt : tt.progressiveRecords && !Vt ? tt => {
            let bt, qt, Kt = dt.transitions || (dt.transitions = Object.create(null)),
              Wt = Hj++ - jt;
            for (let Dt in tt)
              if ("function" !== typeof tt.hasOwnProperty || tt.hasOwnProperty(Dt)) {
                if (bt = Kt[Dt], bt) Kt = bt;
                else {
                  let Qt = Object.keys(tt),
                    Ct = Kt;
                  Kt = dt.transitions;
                  let Jt = 0;
                  for (let tt = 0, jt = Qt.length; tt < jt; tt++) {
                    let jt = Qt[tt];
                    bt = Kt[jt], bt || (bt = Kt[jt] = Object.create(null), Jt++), Kt = bt
                  }
                  Wt + jt + 1 == Hj ? (Hj--, vt(Kt, Qt, Jt)) : Ot(Kt, Qt, Wt, Jt), qt = !0, Kt = Ct[Dt]
                }
                Rt(tt[Dt])
              } if (!qt) {
              let bt = Kt[mj];
              bt ? Nj[Wt + jt] = bt : Ot(Kt, Object.keys(tt), Wt, 0)
            }
          } : tt => {
            let jt, bt = dt.transitions || (dt.transitions = Object.create(null)),
              qt = 0;
            for (let dt in tt)("function" !== typeof tt.hasOwnProperty || tt.hasOwnProperty(dt)) && (jt = bt[dt], jt || (jt = bt[dt] = Object.create(null), qt++), bt = jt);
            let Kt = bt[mj];
            Kt ? Kt >= 96 && Vt ? (Nj[Hj++] = 96 + (31 & (Kt -= 96)), Nj[Hj++] = Kt >> 5) : Nj[Hj++] = Kt : vt(bt, bt.__keys__ || Object.keys(tt), qt);
            for (let dt in tt)("function" !== typeof tt.hasOwnProperty || tt.hasOwnProperty(dt)) && Rt(tt[dt])
          },
          Bt = "function" == typeof this.useRecords && this.useRecords,
          Yt = Bt ? tt => {
            Bt(tt) ? lt(tt) : zt(tt)
          } : lt,
          Nt = tt => {
            let bt;
            if (tt > 16777216) {
              if (tt - jt > Yj) throw new Error("Packed buffer would be larger than maximum buffer size");
              bt = Math.min(Yj, 4096 * Math.round(Math.max((tt - jt) * (tt > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else bt = 1 + (Math.max(tt - jt << 2, Nj.length - 1) >> 12) << 12;
            let dt = new lj(bt);
            return Oj = dt.dataView || (dt.dataView = new DataView(dt.buffer, 0, bt)), tt = Math.min(tt, Nj.length), Nj.copy ? Nj.copy(dt, 0, jt, tt) : dt.set(Nj.slice(jt, tt)), Hj -= jt, jt = 0, Sj = dt.length - 10, Nj = dt
          },
          vt = (tt, jt, qt) => {
            let Kt = dt.nextId;
            Kt || (Kt = 64), Kt < pt && this.shouldShareStructure && !this.shouldShareStructure(jt) ? (Kt = dt.nextOwnId, Kt < It || (Kt = pt), dt.nextOwnId = Kt + 1) : (Kt >= It && (Kt = pt), dt.nextId = Kt + 1);
            let Wt = jt.highByte = Kt >= 96 && Vt ? Kt - 96 >> 5 : -1;
            tt[mj] = Kt, tt.__keys__ = jt, dt[Kt - 64] = jt, Kt < pt ? (jt.isShared = !0, dt.sharedLength = Kt - 63, bt = !0, Wt >= 0 ? (Nj[Hj++] = 96 + (31 & Kt), Nj[Hj++] = Wt) : Nj[Hj++] = Kt) : (Wt >= 0 ? (Nj[Hj++] = 213, Nj[Hj++] = 114, Nj[Hj++] = 96 + (31 & Kt), Nj[Hj++] = Wt) : (Nj[Hj++] = 212, Nj[Hj++] = 114, Nj[Hj++] = Kt), qt && (nt += ot * qt), Tt.length >= Jt && (Tt.shift()[mj] = 0), Tt.push(tt), Rt(jt))
          },
          Ot = (tt, bt, dt, qt) => {
            let Kt = Nj,
              Wt = Hj,
              Dt = Sj,
              Qt = jt;
            Nj = vj, Hj = 0, jt = 0, Nj || (vj = Nj = new lj(8192)), Sj = Nj.length - 10, vt(tt, bt, qt), vj = Nj;
            let Ct = Hj;
            if (Nj = Kt, Hj = Wt, Sj = Dt, jt = Qt, Ct > 1) {
              let tt = Hj + Ct - 1;
              tt > Sj && Nt(tt);
              let bt = dt + jt;
              Nj.copyWithin(bt + Ct, bt + 1, Hj), Nj.set(vj.slice(0, Ct), bt), Hj = tt
            } else Nj[dt + jt] = vj[0]
          },
          St = tt => {
            let qt = Mj(tt, Nj, jt, Hj, dt, Nt, ((tt, jt, dt) => {
              if (dt) return bt = !0;
              Hj = jt;
              let qt = Nj;
              return Rt(tt), rt(), qt !== Nj ? {
                position: Hj,
                targetView: Oj,
                target: Nj
              } : Hj
            }), this);
            if (0 === qt) return Yt(tt);
            Hj = qt
          }
      }
      useBuffer(tt) {
        Nj = tt, Oj = Nj.dataView || (Nj.dataView = new DataView(Nj.buffer, Nj.byteOffset, Nj.byteLength)), Hj = 0
      }
      set position(tt) {
        Hj = tt
      }
      get position() {
        return Hj
      }
      set buffer(tt) {
        Nj = tt
      }
      get buffer() {
        return Nj
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Uj(tt, jt, bt, dt) {
      let qt = tt.byteLength;
      if (qt + 1 < 256) {
        var {
          target: Kt,
          position: Wt
        } = bt(4 + qt);
        Kt[Wt++] = 199, Kt[Wt++] = qt + 1
      } else if (qt + 1 < 65536) {
        var {
          target: Kt,
          position: Wt
        } = bt(5 + qt);
        Kt[Wt++] = 200, Kt[Wt++] = qt + 1 >> 8, Kt[Wt++] = qt + 1 & 255
      } else {
        var {
          target: Kt,
          position: Wt,
          targetView: Dt
        } = bt(7 + qt);
        Kt[Wt++] = 201, Dt.setUint32(Wt, qt + 1), Wt += 4
      }
      Kt[Wt++] = 116, Kt[Wt++] = jt, tt.buffer || (tt = new Uint8Array(tt)), Kt.set(new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength), Wt)
    }

    function Gj(tt, jt) {
      let bt = tt.byteLength;
      var dt, qt;
      if (bt < 256) {
        var {
          target: dt,
          position: qt
        } = jt(bt + 2);
        dt[qt++] = 196, dt[qt++] = bt
      } else if (bt < 65536) {
        var {
          target: dt,
          position: qt
        } = jt(bt + 3);
        dt[qt++] = 197, dt[qt++] = bt >> 8, dt[qt++] = 255 & bt
      } else {
        var {
          target: dt,
          position: qt,
          targetView: Kt
        } = jt(bt + 5);
        dt[qt++] = 198, Kt.setUint32(qt, bt), qt += 4
      }
      dt.set(tt, qt)
    }

    function xj(tt, jt, bt, dt) {
      let qt = tt.length;
      switch (qt) {
        case 1:
          jt[bt++] = 212;
          break;
        case 2:
          jt[bt++] = 213;
          break;
        case 4:
          jt[bt++] = 214;
          break;
        case 8:
          jt[bt++] = 215;
          break;
        case 16:
          jt[bt++] = 216;
          break;
        default:
          qt < 256 ? (jt[bt++] = 199, jt[bt++] = qt) : qt < 65536 ? (jt[bt++] = 200, jt[bt++] = qt >> 8, jt[bt++] = 255 & qt) : (jt[bt++] = 201, jt[bt++] = qt >> 24, jt[bt++] = qt >> 16 & 255, jt[bt++] = qt >> 8 & 255, jt[bt++] = 255 & qt)
      }
      return jt[bt++] = dt, jt.set(tt, bt), bt += qt
    }

    function hj(tt, jt, bt) {
      if (cj.length > 0) {
        Oj.setUint32(cj.position + tt, Hj + bt - cj.position - tt), cj.stringsPosition = Hj - tt;
        let dt = cj;
        cj = null, jt(dt[0]), jt(dt[1])
      }
    }

    function Zj(tt) {
      if (tt.Class) {
        if (!tt.pack && !tt.write) throw new Error("Extension has no pack or write function");
        if (tt.pack && !tt.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        oj.unshift(tt.Class), nj.unshift(tt)
      }! function(tt) {
        tt.unpack ? it[tt.type] = tt.unpack : it[tt.type] = tt
      }(tt)
    }

    function Pj(tt, jt) {
      return tt.isCompatible = tt => {
        let bt = !tt || (jt.lastNamedStructuresLength || 0) === tt.length;
        return bt || jt._mergeStructures(tt), bt
      }, tt
    }
    oj = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, zt], nj = [{
      pack(tt, jt, bt) {
        let dt = tt.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === tt.getMilliseconds()) && dt >= 0 && dt < 4294967296) {
          let {
            target: tt,
            targetView: bt,
            position: qt
          } = jt(6);
          tt[qt++] = 214, tt[qt++] = 255, bt.setUint32(qt, dt)
        } else if (dt > 0 && dt < 4294967296) {
          let {
            target: bt,
            targetView: qt,
            position: Kt
          } = jt(10);
          bt[Kt++] = 215, bt[Kt++] = 255, qt.setUint32(Kt, 4e6 * tt.getMilliseconds() + (dt / 1e3 / 4294967296 | 0)), qt.setUint32(Kt + 4, dt)
        } else if (isNaN(dt)) {
          if (this.onInvalidDate) return jt(0), bt(this.onInvalidDate());
          let {
            target: tt,
            targetView: dt,
            position: qt
          } = jt(3);
          tt[qt++] = 212, tt[qt++] = 255, tt[qt++] = 255
        } else {
          let {
            target: bt,
            targetView: qt,
            position: Kt
          } = jt(15);
          bt[Kt++] = 199, bt[Kt++] = 12, bt[Kt++] = 255, qt.setUint32(Kt, 1e6 * tt.getMilliseconds()), qt.setBigInt64(Kt + 4, BigInt(Math.floor(dt)))
        }
      }
    }, {
      pack(tt, jt, bt) {
        if (this.setAsEmptyObject) return jt(0), bt({});
        let dt = Array.from(tt),
          {
            target: qt,
            position: Kt
          } = jt(this.moreTypes ? 3 : 0);
        this.moreTypes && (qt[Kt++] = 212, qt[Kt++] = 115, qt[Kt++] = 0), bt(dt)
      }
    }, {
      pack(tt, jt, bt) {
        let {
          target: dt,
          position: qt
        } = jt(this.moreTypes ? 3 : 0);
        this.moreTypes && (dt[qt++] = 212, dt[qt++] = 101, dt[qt++] = 0), bt([tt.name, tt.message, tt.cause])
      }
    }, {
      pack(tt, jt, bt) {
        let {
          target: dt,
          position: qt
        } = jt(this.moreTypes ? 3 : 0);
        this.moreTypes && (dt[qt++] = 212, dt[qt++] = 120, dt[qt++] = 0), bt([tt.source, tt.flags])
      }
    }, {
      pack(tt, jt) {
        this.moreTypes ? Uj(tt, 16, jt) : Gj(zj ? Buffer.from(tt) : new Uint8Array(tt), jt)
      }
    }, {
      pack(tt, jt) {
        let bt = tt.constructor;
        bt !== Bj && this.moreTypes ? Uj(tt, dj.indexOf(bt.name), jt) : Gj(tt, jt)
      }
    }, {
      pack(tt, jt) {
        let {
          target: bt,
          position: dt
        } = jt(1);
        bt[dt] = 193
      }
    }];
    let uj = new ej({
      useRecords: !1
    });
    const gj = uj.pack,
      Xj = uj.pack,
      Ej = ej,
      {
        NEVER: Fj,
        ALWAYS: yj,
        DECIMAL_ROUND: Lj,
        DECIMAL_FIT: kj
      } = Ij,
      fj = 512,
      wj = 1024,
      Aj = 2048;
    const tb = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!tt || "object" !== typeof tt) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const bt = new St(jt);
        let dt;
        const qt = tt => {
          let jt;
          dt && (tt = Buffer.concat([dt, tt]), dt = void 0);
          try {
            jt = bt.unpackMultiple(tt)
          } catch (qt) {
            if (!qt.incomplete) throw qt;
            dt = tt.slice(qt.lastPosition), jt = qt.values
          }
          return jt
        };
        return "function" === typeof tt[Symbol.iterator] ? function*() {
          for (const jt of tt) yield* qt(jt)
        }() : "function" === typeof tt[Symbol.asyncIterator] ? async function*() {
          for await (const jt of tt) yield* qt(jt)
        }(): void 0
      },
      jb = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (tt && "object" === typeof tt) {
          if ("function" === typeof tt[Symbol.iterator]) return function*(tt, jt) {
            const bt = new ej(jt);
            for (const dt of tt) yield bt.pack(dt)
          }(tt, jt);
          if ("function" === typeof tt.then || "function" === typeof tt[Symbol.asyncIterator]) return async function*(tt, jt) {
            const bt = new ej(jt);
            for await (const dt of tt) yield bt.pack(dt)
          }(tt, jt);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      bb = !1,
      db = !0
  },
  10315: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      $changes: () => nt,
      $childType: () => ot,
      $decoder: () => Jt,
      $deleteByIndex: () => It,
      $encoder: () => Ct,
      $filter: () => Vt,
      $getByIndex: () => pt,
      $numFields: () => Ot,
      $refId: () => Dt,
      $track: () => Qt,
      $values: () => lt,
      ArraySchema: () => dd,
      Callbacks: () => Kq,
      ChangeTree: () => Hb,
      CollectionSchema: () => Wd,
      Decoder: () => fd,
      Encoder: () => Fd,
      FieldBuilder: () => Cd,
      MapSchema: () => Kd,
      Metadata: () => Lj,
      OPERATION: () => qt,
      Reflection: () => jq,
      ReflectionField: () => Ad,
      ReflectionType: () => tq,
      Root: () => md,
      Schema: () => cd,
      SetSchema: () => Dd,
      StateCallbackStrategy: () => qq,
      StateView: () => hd,
      StreamSchema: () => Qd,
      TypeContext: () => Pj,
      createPool: () => Dq,
      decode: () => Rj,
      decodeKeyValueOperation: () => fb,
      decodeSchemaOperation: () => kb,
      defineCustomTypes: () => Yj,
      defineTypes: () => Sd,
      deprecated: () => vd,
      dumpChanges: () => Hd,
      encode: () => bj,
      encodeArray: () => hb,
      encodeIndexedEntry: () => Gb,
      encodeKeyValueOperation: () => xb,
      encodeMapEntry: () => Ub,
      encodeSchemaOperation: () => eb,
      pI: () => od,
      fullStateOnly: () => ld,
      getDecoderStateCallbacks: () => bq,
      getEncodeDescriptor: () => jb,
      getRawChangesCallback: () => dq,
      isBuilder: () => Jd,
      patchOnly: () => zd,
      registerType: () => Bj,
      schema: () => Md,
      t: () => Td,
      type: () => Bd,
      unreliable: () => Rd,
      view: () => rd
    });
    const dt = 255;
    var qt;

    function Kt(tt) {
      Object.defineProperty(tt, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(tt) {
      tt[tt.ADD = 128] = "ADD", tt[tt.REPLACE = 0] = "REPLACE", tt[tt.DELETE = 64] = "DELETE", tt[tt.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", tt[tt.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", tt[tt.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", tt[tt.CLEAR = 10] = "CLEAR", tt[tt.REVERSE = 15] = "REVERSE", tt[tt.MOVE = 32] = "MOVE", tt[tt.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", tt[tt.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(qt || (qt = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Wt = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const tt = "colyseus.symbolRegistry",
        jt = Wt[tt] || (Wt[tt] = Object.create(null));
      Symbol.for = function(tt) {
        return jt[tt] || (jt[tt] = Symbol(tt))
      }, Symbol.keyFor = function(tt) {
        for (const bt in jt)
          if (jt[bt] === tt) return bt
      }
    }
    const Dt = Symbol.for("$refId"),
      Qt = "~track",
      Ct = "~encoder",
      Jt = "~decoder",
      Vt = "~filter",
      pt = "~getByIndex",
      It = "~deleteByIndex",
      Tt = "~resyncPrune",
      nt = Symbol.for("$changes"),
      ot = Symbol.for("$childType"),
      rt = Symbol.for("$proxyTarget"),
      it = "~onEncodeEnd",
      Rt = "~reset",
      zt = "~onDecodeEnd",
      lt = Symbol.for("$values"),
      Bt = "~builder",
      Yt = "~descriptors",
      Nt = "~__encodeDescriptor",
      vt = "~encoders",
      Ot = "~__numFields",
      St = "~__refTypeFieldIndexes",
      Mt = "~__viewFieldIndexes",
      Ht = "$__fieldIndexesByViewTag",
      ct = "~__unreliableFieldIndexes",
      st = "~__patchOnlyFieldIndexes",
      mt = "~__fullSyncSkipIndexes",
      et = "~__fullStateOnlyFieldIndexes",
      Ut = "~__streamFieldIndexes",
      Gt = "~__streamPriorities";
    let xt;
    try {
      xt = new TextEncoder
    } catch (aq) {}
    const ht = new ArrayBuffer(8),
      Zt = new Int32Array(ht),
      Pt = new Float32Array(ht),
      ut = new Float64Array(ht),
      gt = new BigInt64Array(ht),
      Xt = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(tt, jt) {
        for (var bt = 0, dt = 0, qt = 0, Kt = tt.length; qt < Kt; qt++)(bt = tt.charCodeAt(qt)) < 128 ? dt += 1 : bt < 2048 ? dt += 2 : bt < 55296 || bt >= 57344 ? dt += 3 : (qt++, dt += 4);
        return dt
      };

    function Et(tt, jt, bt) {
      for (var dt = 0, qt = 0, Kt = jt.length; qt < Kt; qt++)(dt = jt.charCodeAt(qt)) < 128 ? tt[bt.offset++] = dt : dt < 2048 ? (tt[bt.offset] = 192 | dt >> 6, tt[bt.offset + 1] = 128 | 63 & dt, bt.offset += 2) : dt < 55296 || dt >= 57344 ? (tt[bt.offset] = 224 | dt >> 12, tt[bt.offset + 1] = 128 | dt >> 6 & 63, tt[bt.offset + 2] = 128 | 63 & dt, bt.offset += 3) : (qt++, dt = 65536 + ((1023 & dt) << 10 | 1023 & jt.charCodeAt(qt)), tt[bt.offset] = 240 | dt >> 18, tt[bt.offset + 1] = 128 | dt >> 12 & 63, tt[bt.offset + 2] = 128 | dt >> 6 & 63, tt[bt.offset + 3] = 128 | 63 & dt, bt.offset += 4)
    }

    function Ft(tt, jt, bt) {
      tt[bt.offset++] = 255 & jt
    }

    function yt(tt, jt, bt) {
      tt[bt.offset++] = 255 & jt, tt[bt.offset++] = jt >> 8 & 255
    }

    function Lt(tt, jt, bt) {
      tt[bt.offset++] = 255 & jt, tt[bt.offset++] = jt >> 8 & 255
    }

    function kt(tt, jt, bt) {
      tt[bt.offset++] = 255 & jt, tt[bt.offset++] = jt >> 8 & 255, tt[bt.offset++] = jt >> 16 & 255, tt[bt.offset++] = jt >> 24 & 255
    }

    function ft(tt, jt, bt) {
      const dt = jt >> 24,
        qt = jt >> 16,
        Kt = jt >> 8,
        Wt = jt;
      tt[bt.offset++] = 255 & Wt, tt[bt.offset++] = 255 & Kt, tt[bt.offset++] = 255 & qt, tt[bt.offset++] = 255 & dt
    }

    function wt(tt, jt, bt) {
      const dt = Math.floor(jt / Math.pow(2, 32));
      ft(tt, jt >>> 0, bt), ft(tt, dt, bt)
    }

    function At(tt, jt, bt) {
      const dt = jt / Math.pow(2, 32) | 0;
      ft(tt, jt >>> 0, bt), ft(tt, dt, bt)
    }

    function tj(tt, jt, bt) {
      Pt[0] = jt, kt(tt, Zt[0], bt)
    }

    function jj(tt, jt, bt) {
      ut[0] = jt, kt(tt, Zt[0], bt), kt(tt, Zt[1], bt)
    }
    const bj = {
        int8: Ft,
        uint8: function(tt, jt, bt) {
          tt[bt.offset++] = 255 & jt
        },
        int16: yt,
        uint16: Lt,
        int32: kt,
        uint32: ft,
        int64: wt,
        uint64: At,
        bigint64: function(tt, jt, bt) {
          gt[0] = BigInt.asIntN(64, jt), kt(tt, Zt[0], bt), kt(tt, Zt[1], bt)
        },
        biguint64: function(tt, jt, bt) {
          gt[0] = BigInt.asIntN(64, jt), kt(tt, Zt[0], bt), kt(tt, Zt[1], bt)
        },
        float32: tj,
        float64: jj,
        boolean: function(tt, jt, bt) {
          tt[bt.offset++] = jt ? 1 : 0
        },
        string: function(tt, jt, bt) {
          jt || (jt = "");
          let dt = Xt(jt, "utf8"),
            qt = 0;
          if (dt < 32) tt[bt.offset++] = 160 | dt, qt = 1;
          else if (dt < 256) tt[bt.offset++] = 217, tt[bt.offset++] = dt, qt = 2;
          else if (dt < 65536) tt[bt.offset++] = 218, Lt(tt, dt, bt), qt = 3;
          else {
            if (!(dt < 4294967296)) throw new Error("String too long");
            tt[bt.offset++] = 219, ft(tt, dt, bt), qt = 5
          }
          return Et(tt, jt, bt), qt + dt
        },
        number: function tt(jt, bt, dt) {
          return isNaN(bt) ? tt(jt, 0, dt) : isFinite(bt) ? bt !== (0 | bt) ? Math.abs(bt) <= 34028235e31 && (Pt[0] = bt, Math.abs(Math.abs(Pt[0]) - Math.abs(bt)) < 1e-4) ? (jt[dt.offset++] = 202, tj(jt, bt, dt), 5) : (jt[dt.offset++] = 203, jj(jt, bt, dt), 9) : bt >= 0 ? bt < 128 ? (jt[dt.offset++] = 255 & bt, 1) : bt < 256 ? (jt[dt.offset++] = 204, jt[dt.offset++] = 255 & bt, 2) : bt < 65536 ? (jt[dt.offset++] = 205, Lt(jt, bt, dt), 3) : bt < 4294967296 ? (jt[dt.offset++] = 206, ft(jt, bt, dt), 5) : (jt[dt.offset++] = 207, At(jt, bt, dt), 9) : bt >= -32 ? (jt[dt.offset++] = 224 | bt + 32, 1) : bt >= -128 ? (jt[dt.offset++] = 208, Ft(jt, bt, dt), 2) : bt >= -32768 ? (jt[dt.offset++] = 209, yt(jt, bt, dt), 3) : bt >= -2147483648 ? (jt[dt.offset++] = 210, kt(jt, bt, dt), 5) : (jt[dt.offset++] = 211, wt(jt, bt, dt), 9) : tt(jt, bt > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, dt)
        },
        utf8Write: Et,
        utf8Length: Xt
      },
      dj = new ArrayBuffer(8),
      qj = new Int32Array(dj),
      Kj = new Float32Array(dj),
      Wj = new Float64Array(dj),
      Dj = new BigUint64Array(dj),
      aj = new BigInt64Array(dj);

    function Qj(tt, jt, bt) {
      bt > tt.length - jt.offset && (bt = tt.length - jt.offset);
      for (var dt = "", qt = 0, Kt = jt.offset, Wt = jt.offset + bt; Kt < Wt; Kt++) {
        var Dt = tt[Kt];
        if (0 !== (128 & Dt))
          if (192 !== (224 & Dt))
            if (224 !== (240 & Dt)) {
              if (240 !== (248 & Dt)) {
                console.error("decode.utf8Read(): Invalid byte " + Dt + " at offset " + Kt + ". Skip to end of string: " + (jt.offset + bt));
                break
              }(qt = (7 & Dt) << 18 | (63 & tt[++Kt]) << 12 | (63 & tt[++Kt]) << 6 | 63 & tt[++Kt]) >= 65536 ? (qt -= 65536, dt += String.fromCharCode(55296 + (qt >>> 10), 56320 + (1023 & qt))) : dt += String.fromCharCode(qt)
            } else dt += String.fromCharCode((15 & Dt) << 12 | (63 & tt[++Kt]) << 6 | 63 & tt[++Kt]);
        else dt += String.fromCharCode((31 & Dt) << 6 | 63 & tt[++Kt]);
        else dt += String.fromCharCode(Dt)
      }
      return jt.offset += bt, dt
    }

    function Cj(tt, jt) {
      return Jj(tt, jt) << 24 >> 24
    }

    function Jj(tt, jt) {
      return tt[jt.offset++]
    }

    function Vj(tt, jt) {
      return pj(tt, jt) << 16 >> 16
    }

    function pj(tt, jt) {
      return tt[jt.offset++] | tt[jt.offset++] << 8
    }

    function Ij(tt, jt) {
      return tt[jt.offset++] | tt[jt.offset++] << 8 | tt[jt.offset++] << 16 | tt[jt.offset++] << 24
    }

    function Tj(tt, jt) {
      return Ij(tt, jt) >>> 0
    }

    function nj(tt, jt) {
      return qj[0] = Ij(tt, jt), Kj[0]
    }

    function oj(tt, jt) {
      return qj[0] = Ij(tt, jt), qj[1] = Ij(tt, jt), Wj[0]
    }

    function rj(tt, jt) {
      const bt = Tj(tt, jt);
      return Ij(tt, jt) * Math.pow(2, 32) + bt
    }

    function ij(tt, jt) {
      const bt = Tj(tt, jt);
      return Tj(tt, jt) * Math.pow(2, 32) + bt
    }
    const Rj = {
        utf8Read: Qj,
        int8: Cj,
        uint8: Jj,
        int16: Vj,
        uint16: pj,
        int32: Ij,
        uint32: Tj,
        float32: nj,
        float64: oj,
        int64: rj,
        uint64: ij,
        bigint64: function(tt, jt) {
          return qj[0] = Ij(tt, jt), qj[1] = Ij(tt, jt), aj[0]
        },
        biguint64: function(tt, jt) {
          return qj[0] = Ij(tt, jt), qj[1] = Ij(tt, jt), Dj[0]
        },
        boolean: function(tt, jt) {
          return Jj(tt, jt) > 0
        },
        string: function(tt, jt) {
          const bt = tt[jt.offset++];
          let dt;
          return bt < 192 ? dt = 31 & bt : 217 === bt ? dt = Jj(tt, jt) : 218 === bt ? dt = pj(tt, jt) : 219 === bt && (dt = Tj(tt, jt)), Qj(tt, jt, dt)
        },
        number: function(tt, jt) {
          const bt = tt[jt.offset++];
          return bt < 128 ? bt : 202 === bt ? nj(tt, jt) : 203 === bt ? oj(tt, jt) : 204 === bt ? Jj(tt, jt) : 205 === bt ? pj(tt, jt) : 206 === bt ? Tj(tt, jt) : 207 === bt ? ij(tt, jt) : 208 === bt ? Cj(tt, jt) : 209 === bt ? Vj(tt, jt) : 210 === bt ? Ij(tt, jt) : 211 === bt ? rj(tt, jt) : bt > 223 ? -1 * (255 - bt + 1) : void 0
        },
        stringCheck: function(tt, jt) {
          const bt = tt[jt.offset];
          return bt < 192 && bt > 160 || 217 === bt || 218 === bt || 219 === bt
        }
      },
      zj = {},
      lj = new Map;

    function Bj(tt, jt) {
      jt.constructor && (Object.prototype.hasOwnProperty.call(jt, "constructor") && null == jt.constructor[Symbol.metadata] && Kt(jt.constructor), lj.set(jt.constructor, tt), zj[tt] = jt), jt.encode && (bj[tt] = jt.encode), jt.decode && (Rj[tt] = jt.decode)
    }

    function Yj(tt) {
      for (const jt in tt) Bj(jt, tt[jt]);
      return tt => Bd(tt)
    }
    const Nj = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function vj() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Oj(tt) {
      return tt._stream ??= vj()
    }

    function Sj(tt, jt, bt) {
      0 === jt.activeViews.size && Oj(tt).broadcastPending.add(bt)
    }

    function Mj(tt, jt, bt, dt) {
      const Kt = tt._stream;
      if (void 0 === Kt) return !0;
      let Wt = !1;
      return Kt.broadcastPending.delete(dt) ? Wt = !0 : Kt.sentBroadcast.delete(dt) && Kt.broadcastDeletes.add(dt), jt.forEachActiveView((tt => {
        const jt = Kt.pendingByView.get(tt.id);
        if (jt?.has(dt)) return jt.delete(dt), void(Wt = !0);
        const Dt = Kt.sentByView.get(tt.id);
        if (Dt?.has(dt)) {
          Dt.delete(dt);
          let jt = tt.changes.get(bt);
          void 0 === jt && (jt = new Map, tt.changes.set(bt, jt)), jt.set(dt, qt.DELETE)
        }
      })), Wt
    }

    function Hj(tt, jt) {
      const bt = tt._stream?.pendingByView;
      if (void 0 === bt) return !1;
      for (const [dt, qt] of bt)
        if (qt.size > 0 && void 0 !== jt.activeViews.get(dt)?.deref()) return !0;
      return !1
    }

    function cj(tt) {
      const jt = tt._stream;
      return void 0 !== jt && (jt.broadcastPending.size > 0 || jt.broadcastDeletes.size > 0)
    }

    function sj(tt, jt, bt) {
      const dt = Oj(tt);
      let qt = dt.pendingByView.get(jt);
      void 0 === qt && (qt = new Set, dt.pendingByView.set(jt, qt)), qt.add(bt)
    }

    function mj(tt, jt) {
      const bt = tt._stream;
      void 0 !== bt && (bt.pendingByView.delete(jt), bt.sentByView.delete(jt), bt.priorityByView?.delete(jt))
    }
    const ej = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Uj(tt) {
      if (null == tt || "object" !== typeof tt) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: jt,
        max: bt
      } = tt;
      if ("number" !== typeof jt || "number" !== typeof bt || !(bt > jt) || !Number.isFinite(jt) || !Number.isFinite(bt)) throw new Error(`t.quantized(): require finite min < max (got min=${jt}, max=${bt}).`);
      const dt = tt.bits ?? 16;
      if (8 !== dt && 16 !== dt && 32 !== dt) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${dt}).`);
      const qt = tt.mode ?? "clamp";
      if ("clamp" !== qt && "wrap" !== qt) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(qt)}).`);
      const Kt = "wrap" === qt,
        Wt = Math.pow(2, dt);
      return {
        min: jt,
        max: bt,
        bits: dt,
        wrap: Kt,
        wire: ej[dt],
        range: bt - jt,
        span: Kt ? Wt : jt === -bt ? Wt - 2 : Wt - 1
      }
    }

    function Gj(tt) {
      return null !== tt && "object" === typeof tt && void 0 !== tt.quantized
    }

    function xj(tt, jt) {
      if (tt.wrap) {
        if (!Number.isFinite(jt)) return 0;
        const bt = tt.range;
        let dt = (jt - tt.min) % bt;
        dt < 0 && (dt += bt);
        const qt = tt.span;
        return Math.floor(dt / bt * qt + .5) % qt
      }
      if (jt !== jt) return 0;
      const bt = jt < tt.min ? tt.min : jt > tt.max ? tt.max : jt;
      return Math.floor((bt - tt.min) / tt.range * tt.span + .5)
    }

    function hj(tt, jt) {
      return tt.min + jt / tt.span * tt.range
    }

    function Zj(tt) {
      const jt = bj[tt.wire];
      return (bt, dt, qt) => jt(bt, xj(tt, dt), qt)
    }
    class Pj {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(tt) {
        const jt = Object.getPrototypeOf(tt);
        if (jt !== cd) {
          let bt = Pj.inheritedTypes.get(jt);
          bt || (bt = new Set, Pj.inheritedTypes.set(jt, bt)), bt.add(tt)
        }
      }
      static cache(tt) {
        let jt = Pj.cachedContexts.get(tt);
        return jt || (jt = new Pj(tt), Pj.cachedContexts.set(tt, jt)), jt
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(tt) && (this.types[jt] = tt, null == tt[Symbol.metadata] && Lj.initialize(tt), this.schemas.set(tt, jt), !0)
      }
      getTypeId(tt) {
        return this.schemas.get(tt)
      }
      discoverTypes(tt) {
        if (!this.add(tt)) return;
        Pj.inheritedTypes.get(tt)?.forEach((tt => {
          this.discoverTypes(tt)
        }));
        let jt = tt;
        for (;
          (jt = Object.getPrototypeOf(jt)) && jt !== cd && jt !== Function.prototype;) this.discoverTypes(jt);
        const bt = tt[Symbol.metadata];
        (bt[Mt] || bt[Ut]) && (this.hasFilters = !0);
        for (const dt in bt) {
          const tt = bt[dt].type;
          if ("string" !== typeof tt && !Gj(tt))
            if ("function" === typeof tt) this.discoverTypes(tt);
            else {
              const jt = Object.values(tt)[0];
              if ("string" === typeof jt) continue;
              this.discoverTypes(jt)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function uj(tt) {
      const jt = Xj(tt);
      return jt ? {
        complexTypeKlass: zj[jt],
        childType: tt[jt]
      } : {
        complexTypeKlass: !1,
        childType: tt
      }
    }

    function gj(tt, jt) {
      const bt = Ej(tt),
        dt = Xj(bt),
        qt = dt && Xj(bt[dt]);
      if (qt) throw new Error(`${jt?`${jt}: `:""}@colyseus/schema: nested collections are not supported ("${dt}" of "${qt}"). Collections can only hold primitive types or Schema classes, wrap the inner ${qt} in a Schema class.`);
      return bt
    }

    function Xj(tt) {
      return "object" === typeof tt && null !== tt ? Object.keys(tt).find((tt => void 0 !== zj[tt])) : void 0
    }

    function Ej(tt) {
      if ("object" !== typeof tt || null === tt) return tt;
      if (Array.isArray(tt)) return {
        array: Ej(tt[0])
      };
      const jt = function(tt) {
        const jt = Object.keys(tt),
          bt = jt.filter((tt => /\d+/.test(tt)));
        if (bt.length > 0 && bt.length === jt.length / 2 && tt[tt[bt[0]]] == bt[0]) return "number";
        if (jt.length > 0 && jt.every((jt => tt[jt] === jt))) return "string"
      }(tt);
      if (jt) return jt;
      if (Gj(tt)) return "string" === typeof tt.quantized.wire ? tt : {
        quantized: Uj(tt.quantized)
      };
      if (void 0 !== tt.type) return Ej(tt.type);
      const bt = Xj(tt);
      return bt && (tt[bt] = Ej(tt[bt])), tt
    }
    const Fj = [St, ct, st, mt, et, Ut, vt];

    function yj(tt, jt, bt) {
      tt[jt] || Object.defineProperty(tt, jt, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), tt[jt].push(bt)
    }
    const Lj = {
        addField(tt, jt, bt, dt, qt) {
          if (jt >= 63) throw new Error(`Can't define field '${bt}'.\nSchema instances may only have up to 63 fields.`);
          tt[jt] = Object.assign(tt[jt] || {}, {
            type: dt,
            index: jt,
            name: bt
          }), Object.defineProperty(tt, Yt, {
            value: tt[Yt] || {},
            enumerable: !1,
            configurable: !0
          }), tt[Yt][bt] = qt || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(tt, Ot, {
            value: jt,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(tt, bt, {
            value: jt,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof tt[jt].type || Gj(tt[jt].type) || (void 0 === tt[St] && Object.defineProperty(tt, St, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), tt[St].push(jt));
          const Kt = tt[jt].type;
          if (Kt && "object" === typeof Kt && void 0 !== Kt.stream) {
            if (void 0 !== Kt.array) throw new Error(Nj);
            tt[jt].stream = !0, tt[Ut] || Object.defineProperty(tt, Ut, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), tt[Ut].includes(jt) || tt[Ut].push(jt);
            const qt = dt?.priority;
            "function" === typeof qt && Lj.setStreamPriority(tt, bt, qt)
          }
        },
        setTag(tt, jt, bt) {
          const dt = tt[jt];
          if (tt[dt].tag = bt, tt[Mt] || (Object.defineProperty(tt, Mt, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(tt, Ht, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), tt[Mt].push(dt), bt < 0) tt[Ht][bt] || (tt[Ht][bt] = []), tt[Ht][bt].push(dt);
          else
            for (let qt = bt; qt > 0; qt &= qt - 1) {
              const jt = qt & -qt;
              tt[Ht][jt] || (tt[Ht][jt] = []), tt[Ht][jt].push(dt)
            }
        },
        setUnreliable(tt, jt) {
          const bt = tt[jt];
          if ("string" !== typeof tt[bt].type) throw new Error(`@unreliable cannot be applied to ref-type field "${jt}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          tt[bt].unreliable = !0, tt[ct] || Object.defineProperty(tt, ct, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), tt[ct].push(bt)
        },
        setPatchOnly(tt, jt) {
          const bt = tt[jt];
          if (tt[bt].fullStateOnly) throw new Error(`field "${jt}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          tt[bt].patchOnly = !0, yj(tt, st, bt), yj(tt, mt, bt)
        },
        setDeprecated(tt, jt) {
          const bt = tt[jt];
          tt[bt].deprecated = !0, yj(tt, mt, bt), Object.defineProperty(tt, bt, {
            value: tt[bt],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(tt, jt) {
          const bt = tt[jt];
          if (tt[bt].patchOnly) throw new Error(`field "${jt}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          tt[bt].fullStateOnly = !0, yj(tt, et, bt)
        },
        setStream(tt, jt) {
          const bt = tt[jt];
          tt[bt].stream = !0, tt[Ut] || Object.defineProperty(tt, Ut, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), tt[Ut].push(bt)
        },
        setStreamPriority(tt, jt, bt) {
          const dt = tt[jt];
          tt[Gt] || Object.defineProperty(tt, Gt, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), tt[Gt][dt] = bt
        },
        getStreamPriority: (tt, jt) => tt?.[Gt]?.[jt],
        defineField(tt, jt, bt, dt, qt) {
          const Kt = gj(qt, `${tt.name}.${dt}`),
            {
              complexTypeKlass: Wt,
              childType: Dt
            } = uj(Kt);
          Lj.addField(jt, bt, dt, Kt, Nd(dt, bt, Dt, Wt)), jt[Yt][dt] && Object.defineProperty(tt.prototype, dt, jt[Yt][dt]), ("string" === typeof Kt || Gj(Kt)) && (jt[vt] || Object.defineProperty(jt, vt, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), jt[vt][bt] = "string" === typeof Kt ? bj[Kt] : Zj(Kt.quantized))
        },
        setFields(tt, jt) {
          const bt = tt.prototype.constructor;
          Pj.register(bt);
          const dt = Object.getPrototypeOf(bt),
            qt = dt && dt[Symbol.metadata],
            Kt = Lj.initialize(bt);
          bt[Qt] || (bt[Qt] = cd[Qt]), bt[Ct] || (bt[Ct] = cd[Ct]), bt[Jt] || (bt[Jt] = cd[Jt]), bt.prototype.toJSON || (bt.prototype.toJSON = cd.prototype.toJSON);
          let Wt = Kt[Ot] ?? (qt && qt[Ot]) ?? -1;
          Wt++, Kt[vt] || Object.defineProperty(Kt, vt, {
            value: qt?.[vt] ? [...qt[vt]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Dt in jt) {
            if (void 0 !== Kt[Dt]) throw new Error(`@colyseus/schema: Duplicate '${Dt}' definition on '${bt.name||"(anonymous)"}'.`);
            Lj.defineField(bt, Kt, Wt, Dt, jt[Dt]), Wt++
          }
          return tt
        },
        isDeprecated: (tt, jt) => !0 === tt[jt].deprecated,
        initialize(tt) {
          const jt = Object.getPrototypeOf(tt),
            bt = jt[Symbol.metadata];
          let dt = tt[Symbol.metadata] ?? Object.create(null);
          if (jt !== cd && dt === bt && (dt = Object.create(null), bt)) {
            Object.setPrototypeOf(dt, bt), Object.defineProperty(dt, Ot, {
              value: bt[Ot],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== bt[Mt] && (Object.defineProperty(dt, Mt, {
              value: [...bt[Mt]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(dt, Ht, {
              value: {
                ...bt[Ht]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const tt of Fj) {
              const jt = bt[tt];
              void 0 !== jt && Object.defineProperty(dt, tt, {
                value: [...jt],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(dt, Yt, {
              value: {
                ...bt[Yt]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(tt, Symbol.metadata, {
            value: dt,
            writable: !1,
            configurable: !0
          }), dt
        },
        isValidInstance: tt => tt.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(tt.constructor[Symbol.metadata], Ot),
        getFields(tt) {
          const jt = tt[Symbol.metadata],
            bt = {};
          for (let dt = 0; dt <= jt[Ot]; dt++) bt[jt[dt].name] = jt[dt].type;
          return bt
        },
        hasViewTagAtIndex: (tt, jt) => tt?.[Mt]?.includes(jt),
        hasUnreliableAtIndex: (tt, jt) => tt?.[ct]?.includes(jt),
        hasPatchOnlyAtIndex: (tt, jt) => tt?.[st]?.includes(jt),
        hasFullStateOnlyAtIndex: (tt, jt) => tt?.[et]?.includes(jt),
        hasStreamAtIndex: (tt, jt) => tt?.[Ut]?.includes(jt)
      },
      kj = (tt, jt, bt) => tt(jt, bt);
    class fj {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(tt) {
        this.ops = new Uint8Array(Math.max(tt + 1, 1))
      }
      record(tt, jt) {
        const bt = this.ops[tt];
        0 === bt ? this.ops[tt] = jt : (bt === qt.DELETE || bt === qt.ADD && jt === qt.DELETE_AND_ADD) && (this.ops[tt] = qt.DELETE_AND_ADD), tt < 32 ? this.dirtyLow |= 1 << tt : this.dirtyHigh |= 1 << tt - 32
      }
      recordDelete(tt, jt) {
        this.ops[tt] = jt, tt < 32 ? this.dirtyLow |= 1 << tt : this.dirtyHigh |= 1 << tt - 32
      }
      recordRaw(tt, jt) {
        this.record(tt, jt)
      }
      operationAt(tt) {
        const jt = this.ops[tt];
        return 0 === jt ? void 0 : jt
      }
      setOperationAt(tt, jt) {
        this.ops[tt] = jt
      }
      forEach(tt) {
        this.forEachWithCtx(tt, kj)
      }
      forEachWithCtx(tt, jt) {
        let bt = this.dirtyLow,
          dt = this.dirtyHigh;
        const qt = this.ops;
        for (; 0 !== bt;) {
          const dt = bt & -bt,
            Kt = 31 - Math.clz32(dt);
          bt ^= dt, jt(tt, Kt, qt[Kt])
        }
        for (; 0 !== dt;) {
          const bt = dt & -dt,
            Kt = 31 - Math.clz32(bt) + 32;
          dt ^= bt, jt(tt, Kt, qt[Kt])
        }
      }
      size() {
        return Aj(this.dirtyLow) + Aj(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class wj {
      xI = new Map;
      pureOps = [];
      record(tt, jt) {
        const bt = this.xI.get(tt);
        void 0 === bt ? this.xI.set(tt, jt) : (bt === qt.DELETE || bt === qt.ADD && jt === qt.DELETE_AND_ADD) && this.xI.set(tt, qt.DELETE_AND_ADD)
      }
      recordDelete(tt, jt) {
        this.xI.set(tt, jt)
      }
      recordRaw(tt, jt) {
        this.xI.set(tt, jt)
      }
      recordPure(tt) {
        this.pureOps.push([this.xI.size, tt])
      }
      operationAt(tt) {
        return this.xI.get(tt)
      }
      setOperationAt(tt, jt) {
        this.xI.has(tt) && this.xI.set(tt, jt)
      }
      forEach(tt) {
        this.forEachWithCtx(tt, kj)
      }
      forEachWithCtx(tt, jt) {
        const bt = this.pureOps;
        if (bt.length > 0) {
          let dt = 0,
            qt = 0;
          for (const [Kt, Wt] of this.xI) {
            for (; dt < bt.length && bt[dt][0] <= qt;) {
              const qt = bt[dt++][1];
              jt(tt, -qt, qt)
            }
            jt(tt, Kt, Wt), qt++
          }
          for (; dt < bt.length;) {
            const qt = bt[dt++][1];
            jt(tt, -qt, qt)
          }
        } else
          for (const [dt, qt] of this.xI) jt(tt, dt, qt)
      }
      size() {
        return this.xI.size + this.pureOps.length
      }
      has() {
        return this.xI.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.xI.clear(), this.pureOps.length = 0
      }
      shift(tt) {
        const jt = new Map;
        for (const [bt, dt] of this.xI) jt.set(bt + tt, dt);
        this.xI = jt
      }
    }

    function Aj(tt) {
      return 16843009 * ((tt = (858993459 & (tt -= tt >>> 1 & 1431655765)) + (tt >>> 2 & 858993459)) + (tt >>> 4) & 252645135) >>> 24
    }

    function tb(tt) {
      if (void 0 === tt) return 0;
      let jt = 0;
      for (let bt = 0, dt = tt.length; bt < dt; bt++) {
        const dt = tt[bt];
        dt < 32 && (jt |= 1 << dt)
      }
      return jt
    }

    function jb(tt) {
      const jt = tt.constructor;
      if (Object.prototype.hasOwnProperty.call(jt, Nt)) return jt[Nt];
      const bt = jt[Symbol.metadata],
        dt = Lj.isValidInstance(tt),
        qt = (bt?.[Mt]?.length ?? 0) > 0,
        Kt = function(tt) {
          const jt = [],
            bt = [],
            dt = [],
            qt = [],
            Kt = tt?.[Ot];
          if (void 0 === Kt) return {
            names: jt,
            types: bt,
            tags: dt,
            encoders: qt
          };
          const Wt = tt[vt];
          for (let Dt = 0; Dt <= Kt; Dt++) {
            const Kt = tt[Dt];
            void 0 !== Kt ? (jt[Dt] = Kt.name, bt[Dt] = Kt.type, dt[Dt] = Kt.tag, qt[Dt] = Wt?.[Dt]) : (jt[Dt] = void 0, bt[Dt] = void 0, dt[Dt] = void 0, qt[Dt] = void 0)
          }
          return {
            names: jt,
            types: bt,
            tags: dt,
            encoders: qt
          }
        }(bt),
        Wt = dt && !qt ? void 0 : jt[Vt],
        Dt = {
          encoder: jt[Ct],
          filter: Wt,
          metadata: bt,
          isSchema: dt,
          filterBitmask: dt ? tb(bt?.[Mt]) : 0,
          hasAnyFullStateOnly: (bt?.[et]?.length ?? 0) > 0,
          hasAnyUnreliable: (bt?.[ct]?.length ?? 0) > 0,
          hasAnyStream: (bt?.[Ut]?.length ?? 0) > 0,
          hasAnyView: qt,
          fullStateOnlyBitmask: tb(bt?.[et]),
          unreliableBitmask: tb(bt?.[ct]),
          streamBitmask: tb(bt?.[Ut]),
          names: Kt.names,
          types: Kt.types,
          tags: Kt.tags,
          encoders: Kt.encoders
        };
      return Object.defineProperty(jt, Nt, {
        value: Dt,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Dt
    }

    function bb(tt, jt) {
      if (void 0 !== tt.parentRef && jt(tt.parentRef, tt._parentIndex)) return !0;
      for (let bt = tt.extraParents; void 0 !== bt; bt = bt.next)
        if (jt(bt.ref, bt.index)) return !0;
      return !1
    }
    const db = (tt, jt) => {
        tt.isFieldUnreliable(jt) ? tt.ensureUnreliableRecorder().record(jt, qt.ADD) : tt.record(jt, qt.ADD)
      },
      qb = (tt, jt) => tt(jt);

    function Kb(tt, jt, bt) {
      const dt = tt.refTarget;
      if (void 0 !== dt[ot]) {
        if (tt.isPatchOnly) return;
        if (Array.isArray(dt.items)) {
          const tt = dt.items;
          for (let dt = 0, qt = tt.length; dt < qt; dt++) void 0 !== tt[dt] && bt(jt, dt)
        } else if (void 0 !== dt.journal)
          for (const [tt, qt] of dt.journal.keyByIndex) dt.$items.has(qt) && bt(jt, tt);
        else if (void 0 !== dt.$items)
          for (const tt of dt.$items.keys()) bt(jt, tt)
      } else {
        const qt = tt.metadata;
        if (!qt) return;
        const Kt = qt[Ot] ?? -1,
          Wt = qt[mt],
          Dt = tt.encDescriptor.names;
        for (let tt = 0; tt <= Kt; tt++) {
          const qt = Dt[tt];
          if (void 0 === qt) continue;
          if (Wt && Wt.includes(tt)) continue;
          const Kt = dt[qt];
          void 0 !== Kt && null !== Kt && bt(jt, tt)
        }
      }
    }

    function Wb(tt, jt, bt, dt) {
      ! function(tt, jt, bt) {
        if (!jt) return;
        const dt = jt[nt],
          qt = !dt._isSchema;
        let Kt;
        qt ? (jt = dt.parent, bt = dt.parentIndex, Kt = jt?.[nt].metadata) : Kt = dt.metadata;
        const Wt = (Kt?.[st]?.includes(bt) ? Nb : 0) | (Kt?.[et]?.includes(bt) ? vb : 0),
          Dt = dt.flags & Mb | Wt,
          Qt = tt.flags;
        tt.flags = Qt | Dt;
        Dt & ~Qt & vb && (tt.reset(), tt.unreliableRecorder?.reset());
        const Ct = tt.root?.types;
        if (!Ct?.hasFilters) return;
        const Jt = Kt?.[Mt]?.includes(bt) ?? !1,
          Vt = Kt?.[Ut]?.includes(bt) ?? !1,
          pt = dt.isFiltered || Jt || Vt;
        if (tt.isFiltered = pt, Vt && !qt) {
          tt.isStreamCollection = !0;
          const jt = Oj(tt.ref);
          if (void 0 === jt.priority) {
            const tt = Lj.getStreamPriority(Kt, bt);
            void 0 !== tt && (jt.priority = tt)
          }
          tt.root?.registerStream(tt.ref)
        }
        if (pt) {
          const jt = ab(tt);
          tt.isVisibilitySharedWithParent = dt.isFiltered && jt && !Vt && (!Jt || qt && Kt[bt].tag !== nd)
        }
      }(tt, jt, bt), tt.isFullStateOnly || (tt.has() && tt.root?.enqueueChangeTree(tt), tt.unreliableRecorder?.has() && tt.root?.enqueueUnreliable(tt), tt.has() || tt.unreliableRecorder?.has() || tt.root?.enqueueChangeTree(tt))
    }

    function Db(tt) {
      const jt = tt.pendingFilterRefresh;
      for (let bt = 0; bt < jt.length; bt++) {
        const tt = jt[bt];
        0 !== (tt.flags & Sb) && Qb(tt)
      }
      jt.length = 0
    }

    function ab(tt) {
      return tt._isSchema || "string" !== typeof tt.refTarget[ot]
    }

    function Qb(tt) {
      tt.flags &= ~Sb;
      const jt = tt.root;
      if (void 0 === jt || void 0 === tt.parentRef) return;
      const bt = ab(tt);
      let dt = Ib(tt, tt.parentRef, tt._parentIndex, bt);
      for (let Kt = tt.extraParents; void 0 !== Kt && dt !== pb; Kt = Kt.next) dt |= Ib(tt, Kt.ref, Kt.index, bt);
      if (0 === dt) return;
      tt.isVisibilitySharedWithParent = 0 !== (dt & Vb);
      const qt = 0 === (dt & Jb);
      qt !== tt.isFiltered && (tt.isFiltered = qt, qt || tt.isFullStateOnly || (tt.forEachLiveWithCtx(tt, db), tt.has() && jt.enqueueChangeTree(tt), tt.unreliableRecorder?.has() && jt.enqueueUnreliable(tt)), tt.forEachChildWithCtx(tt, Tb))
    }
    const Cb = 1,
      Jb = 2,
      Vb = 4,
      pb = Cb | Jb | Vb;

    function Ib(tt, jt, bt, dt) {
      const qt = jt[nt];
      if (qt.root !== tt.root || ! function(tt, jt, bt) {
          const dt = jt.refTarget;
          if (jt.isArray) {
            const jt = dt.items,
              qt = jt[bt];
            if (void 0 !== qt && qt[nt] === tt) return !0;
            for (let bt = 0, dt = jt.length; bt < dt; bt++) {
              const dt = jt[bt];
              if (void 0 !== dt && dt[nt] === tt) return !0
            }
            return !1
          }
          const qt = jt.getValue(bt);
          return void 0 !== qt && qt[nt] === tt
        }(tt, qt, bt)) return 0;
      qt.flags & Sb && Qb(qt);
      let Kt = Cb;
      if (qt._isSchema) {
        void 0 !== qt.encDescriptor.tags[bt] || qt.isFieldStream(bt) || (qt.isFiltered ? dt && (Kt |= Vb) : Kt |= Jb)
      } else if (qt.isFiltered) {
        if (dt && !qt.isStreamCollection) {
          const tt = qt.parent?.[nt];
          (tt?._isSchema ? tt.encDescriptor.tags[qt.parentIndex] : void 0) !== nd && (Kt |= Vb)
        }
      } else Kt |= Jb;
      return Kt
    }
    const Tb = (tt, jt, bt) => {
      Qb(jt)
    };

    function nb(tt, jt, bt, dt) {
      if (tt.addParent(jt, dt), !bt) return;
      const qt = bt.add(tt);
      bt !== tt.root && (tt.root = bt, Wb(tt, jt, dt));
      const Kt = jt?.[nt];
      if (void 0 !== Kt && void 0 !== Kt.subscribedViews && void 0 !== jt[ot] && function(tt, jt, bt, dt) {
          const qt = tt.subscribedViews;
          if (void 0 === qt) return;
          const Kt = tt.isStreamCollection,
            Wt = Kt ? tt.ref : void 0,
            Dt = Kt ? void 0 : bt[nt];
          for (let Qt = 0, Ct = qt.length; Qt < Ct; Qt++) {
            let tt = qt[Qt];
            for (; 0 !== tt;) {
              const bt = tt & -tt;
              tt ^= bt;
              const Ct = 32 * Qt + (31 - Math.clz32(bt)),
                Jt = dt.activeViews.get(Ct),
                Vt = Jt?.deref();
              void 0 !== Vt ? Kt ? sj(Wt, Ct, jt) : void 0 !== Dt && Vt.markVisible(Dt) : qt[Qt] &= ~bt
            }
          }
        }(Kt, dt, tt.ref, bt), qt) {
        let jt = Rb[zb];
        void 0 === jt && (jt = {
          parentRef: void 0,
          root: void 0
        }, Rb[zb] = jt), jt.parentRef = tt.ref, jt.root = bt, zb++, rb(tt, jt, lb), zb--
      }
    }

    function ob(tt, jt, bt) {
      tt(jt, bt)
    }

    function rb(tt, jt, bt) {
      const dt = tt.refTarget;
      if (dt[ot]) {
        if ("string" !== typeof dt[ot]) {
          const tt = dt.items;
          if (void 0 !== tt)
            for (let dt = 0, qt = tt.length; dt < qt; dt++) {
              const qt = tt[dt];
              qt && bt(jt, qt[nt], dt)
            } else {
              const tt = dt.$items,
                qt = dt._collectionIndexes;
              for (const dt of tt.keys()) {
                const Kt = tt.get(dt);
                Kt && bt(jt, Kt[nt], qt?.[dt] ?? dt)
              }
            }
        }
      } else {
        const qt = tt.metadata,
          Kt = qt?.[St];
        if (!Kt) return;
        const Wt = tt.encDescriptor.names;
        for (let tt = 0, Dt = Kt.length; tt < Dt; tt++) {
          const qt = Kt[tt],
            Dt = dt[Wt[qt]];
          Dt && bt(jt, Dt[nt], qt)
        }
      }
    }

    function ib(tt, jt, bt) {
      jt.root !== tt ? jt.setRoot(tt) : tt.add(jt)
    }
    const Rb = [];
    let zb = 0;

    function lb(tt, jt, bt) {
      if (jt.root === tt.root) return tt.root.add(jt), void tt.root.moveNextToParent(jt);
      jt.setParent(tt.parentRef, tt.root, bt)
    }

    function Bb(tt, jt, bt) {
      const dt = (3 & bt) << 3;
      return bt < 4 ? tt >>> dt & 255 : jt >>> dt & 255
    }
    const Yb = (tt, jt, bt) => tt(jt, bt);
    const Nb = 16,
      vb = 32,
      Ob = 128,
      Sb = 256,
      Mb = Nb | vb;
    class Hb {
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
        return 0 !== (this.flags & Nb)
      }
      set isPatchOnly(tt) {
        this.flags = tt ? this.flags | Nb : this.flags & ~Nb
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & vb)
      }
      set isFullStateOnly(tt) {
        this.flags = tt ? this.flags | vb : this.flags & ~vb
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(tt) {
        this.flags = tt ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Ob)
      }
      set needsRestage(tt) {
        this.flags = tt ? this.flags | Ob : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new fj(this.metadata?.[Ot] ?? 0) : new wj), this.unreliableRecorder
      }
      isFieldUnreliable(tt) {
        const jt = this.encDescriptor;
        return !!jt.hasAnyUnreliable && (tt < 32 ? 0 !== (jt.unreliableBitmask & 1 << tt) : Lj.hasUnreliableAtIndex(this.metadata, tt))
      }
      isFieldFullStateOnly(tt) {
        if (this.isFullStateOnly) return !0;
        const jt = this.encDescriptor;
        return !!jt.hasAnyFullStateOnly && (tt < 32 ? 0 !== (jt.fullStateOnlyBitmask & 1 << tt) : Lj.hasFullStateOnlyAtIndex(this.metadata, tt))
      }
      isFieldStream(tt) {
        const jt = this.encDescriptor;
        return !!jt.hasAnyStream && (tt < 32 ? 0 !== (jt.streamBitmask & 1 << tt) : Lj.hasStreamAtIndex(this.metadata, tt))
      }
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        this.ref = tt, this.refTarget = jt;
        const bt = jb(tt);
        this.encDescriptor = bt, this.metadata = bt.metadata;
        const dt = bt.isSchema;
        if (this._isSchema = dt, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, dt) {
          const tt = this.metadata?.[Ot] ?? 0;
          tt > 7 && (this.ops = new Uint8Array(tt + 1))
        } else this.collDirty = new Map
      }
      _opAt(tt) {
        const jt = this.ops;
        if (void 0 !== jt) return jt[tt];
        const bt = (3 & tt) << 3;
        return tt < 4 ? this.opsLow >>> bt & 255 : this.opsHigh >>> bt & 255
      }
      _opPut(tt, jt) {
        const bt = this.ops;
        if (void 0 !== bt) return void(bt[tt] = jt);
        const dt = (3 & tt) << 3,
          qt = ~(255 << dt);
        tt < 4 ? this.opsLow = this.opsLow & qt | jt << dt : this.opsHigh = this.opsHigh & qt | jt << dt
      }
      _markDirty(tt) {
        tt < 32 ? this.dirtyLow |= 1 << tt : this.dirtyHigh |= 1 << tt - 32
      }
      record(tt, jt) {
        if (this._isSchema) {
          const bt = this._opAt(tt);
          0 === bt ? this._opPut(tt, jt) : (bt === qt.DELETE || bt === qt.ADD && jt === qt.DELETE_AND_ADD) && this._opPut(tt, qt.DELETE_AND_ADD), this._markDirty(tt)
        } else {
          const bt = this.collDirty,
            dt = bt.get(tt);
          let Kt;
          Kt = void 0 === dt ? jt : dt === qt.DELETE || dt === qt.ADD && jt === qt.DELETE_AND_ADD ? qt.DELETE_AND_ADD : dt, bt.set(tt, Kt)
        }
      }
      recordDelete(tt, jt) {
        this._isSchema ? (this._opPut(tt, jt), this._markDirty(tt)) : this.collDirty.set(tt, jt)
      }
      recordRaw(tt, jt) {
        this._isSchema ? (this._opPut(tt, jt), this._markDirty(tt)) : this.collDirty.set(tt, jt)
      }
      recordPure(tt) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, tt])
      }
      operationAt(tt) {
        if (this._isSchema) {
          const jt = this._opAt(tt);
          return 0 === jt ? void 0 : jt
        }
        return this.collDirty.get(tt)
      }
      setOperationAt(tt, jt) {
        if (this._isSchema) this._opPut(tt, jt);
        else {
          const bt = this.collDirty;
          bt.has(tt) && bt.set(tt, jt)
        }
      }
      forEach(tt) {
        this.forEachWithCtx(tt, Yb)
      }
      forEachWithCtx(tt, jt) {
        if (this._isSchema) {
          let bt = this.dirtyLow,
            dt = this.dirtyHigh;
          const qt = this.ops;
          if (void 0 !== qt) {
            for (; 0 !== bt;) {
              const dt = bt & -bt,
                Kt = 31 - Math.clz32(dt);
              bt ^= dt, jt(tt, Kt, qt[Kt])
            }
            for (; 0 !== dt;) {
              const bt = dt & -dt,
                Kt = 31 - Math.clz32(bt) + 32;
              dt ^= bt, jt(tt, Kt, qt[Kt])
            }
          } else {
            const dt = this.opsLow,
              qt = this.opsHigh;
            for (; 0 !== bt;) {
              const Kt = bt & -bt,
                Wt = 31 - Math.clz32(Kt);
              bt ^= Kt, jt(tt, Wt, Bb(dt, qt, Wt))
            }
          }
          return
        }
        const bt = this.collDirty,
          dt = this.collPureOps;
        if (void 0 !== dt && dt.length > 0) {
          let qt = 0,
            Kt = 0;
          for (const [Wt, Dt] of bt) {
            for (; qt < dt.length && dt[qt][0] <= Kt;) {
              const bt = dt[qt++][1];
              jt(tt, -bt, bt)
            }
            jt(tt, Wt, Dt), Kt++
          }
          for (; qt < dt.length;) {
            const bt = dt[qt++][1];
            jt(tt, -bt, bt)
          }
        } else
          for (const [qt, Kt] of bt) jt(tt, qt, Kt)
      }
      size() {
        return this._isSchema ? Aj(this.dirtyLow) + Aj(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(tt, jt) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const bt = this.collDirty,
          dt = new Map,
          Kt = !this.paused && !this.isFullStateOnly;
        if (tt > 0)
          for (const [qt, Wt] of bt) qt < tt && dt.set(qt, Wt);
        if (Kt)
          for (let Wt = 0; Wt < jt; Wt++) dt.set(tt + Wt, qt.ADD);
        for (const [qt, Wt] of bt) qt >= tt && dt.set(qt + jt, Wt);
        this.collDirty = dt, Kt && this.root?.enqueueChangeTree(this)
      }
      removeAt(tt, jt) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const bt = this.collDirty,
          dt = tt + jt;
        let qt = !1;
        for (const Wt of bt.keys())
          if (Wt >= dt) {
            qt = !0;
            break
          } if (!qt) {
          for (let jt = tt; jt < dt; jt++) bt.delete(jt);
          return
        }
        const Kt = new Map;
        for (const [Wt, Dt] of bt) Wt < tt ? Kt.set(Wt, Dt) : Wt >= dt && Kt.set(Wt - jt, Dt);
        this.collDirty = Kt
      }
      unshift(tt) {
        this.insertAt(0, tt)
      }
      setRoot(tt) {
        ! function(tt, jt) {
          tt.root = jt;
          const bt = jt.add(tt);
          Wb(tt, tt.parent, tt.parentIndex), bt && rb(tt, jt, ib)
        }(this, tt)
      }
      setParent(tt, jt, bt) {
        nb(this, tt, jt, bt)
      }
      forEachChild(tt) {
        rb(this, tt, ob)
      }
      forEachChildWithCtx(tt, jt) {
        rb(this, tt, jt)
      }
      forEachLive(tt) {
        Kb(this, tt, qb)
      }
      forEachLiveWithCtx(tt, jt) {
        Kb(this, tt, jt)
      }
      operation(tt) {
        this.paused || this.isFullStateOnly || (this.recordPure(tt), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(tt, jt, bt) {
        if (!this.paused && !this.isFieldFullStateOnly(tt)) {
          if (this.isFieldUnreliable(tt) && !this.isNew) {
            const dt = this.ensureUnreliableRecorder();
            return bt ? dt.recordRaw(tt, jt) : dt.record(tt, jt), void this.root?.enqueueUnreliable(this)
          }
          bt ? this.recordRaw(tt, jt) : this.record(tt, jt), this.root?.enqueueChangeTree(this)
        }
      }
      change(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qt.ADD;
        this._routeAndRecord(tt, jt, !1)
      }
      indexedOperation(tt, jt) {
        this._routeAndRecord(tt, jt, !0)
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
        const jt = this.paused;
        this.paused = !0;
        try {
          return tt()
        } finally {
          this.paused = jt
        }
      }
      markDirty(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qt.ADD;
        const bt = this.paused;
        this.paused = !1;
        try {
          this.change(tt, jt)
        } finally {
          this.paused = bt
        }
      }
      getValue(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[pt](tt, jt)
      }
      delete(tt, jt) {
        if (void 0 === tt) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${tt}'`)
          } catch (aq) {
            console.warn(aq)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(tt)) return this.getValue(tt);
        const bt = this.isFieldUnreliable(tt) && !this.isNew;
        bt ? this.ensureUnreliableRecorder().recordDelete(tt, jt ?? qt.DELETE) : this.recordDelete(tt, jt ?? qt.DELETE);
        const dt = this.getValue(tt);
        return dt && dt[nt] && this.root?.remove(dt[nt]), bt ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), dt
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[it]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[it]?.()
      }
      discard() {
        this._isSchema || this.refTarget[it]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const tt = tt => {
          if (tt < 0) return;
          const jt = this.getValue(tt);
          jt && jt[nt] && jt[nt].discardAll()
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
      addParent(tt, jt) {
        ! function(tt, jt, bt) {
          if (tt.parentRef) {
            if (tt.parentRef[nt] === jt[nt]) return void(tt._parentIndex = bt);
            if (bb(tt, ((tt, bt) => tt[nt] === jt[nt]))) return void(tt._parentIndex = bt)
          }
          void 0 === tt.parentRef ? (tt.parentRef = jt, tt._parentIndex = bt) : (tt.extraParents = {
            ref: tt.parentRef,
            index: tt._parentIndex,
            next: tt.extraParents
          }, tt.parentRef = jt, tt._parentIndex = bt)
        }(this, tt, jt)
      }
      setParentIndex(tt, jt) {
        ! function(tt, jt, bt) {
          if (void 0 !== tt.extraParents)
            if (tt.parentRef[nt] !== jt[nt]) {
              for (let dt = tt.extraParents; void 0 !== dt; dt = dt.next)
                if (dt.ref[nt] === jt[nt]) return void(dt.index = bt)
            } else tt._parentIndex = bt;
          else tt._parentIndex = bt
        }(this, tt, jt)
      }
      removeParent() {
        return function(tt, jt) {
          if (tt.parentRef && tt.parentRef[nt] === jt[nt]) return tt.extraParents ? (tt.parentRef = tt.extraParents.ref, tt._parentIndex = tt.extraParents.index, tt.extraParents = tt.extraParents.next) : (tt.parentRef = void 0, tt._parentIndex = void 0), !0;
          let bt = tt.extraParents,
            dt = null;
          for (; bt;) {
            if (bt.ref[nt] === jt[nt]) return dt ? dt.next = bt.next : tt.extraParents = bt.next, !0;
            dt = bt, bt = bt.next
          }
          return void 0 === tt.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(tt) {
        return function(tt, jt) {
          if (void 0 !== tt.parentRef && jt(tt.parentRef, tt._parentIndex)) return {
            ref: tt.parentRef,
            index: tt._parentIndex
          };
          for (let bt = tt.extraParents; void 0 !== bt; bt = bt.next)
            if (jt(bt.ref, bt.index)) return {
              ref: bt.ref,
              index: bt.index
            }
        }(this, tt)
      }
      hasParent(tt) {
        return bb(this, tt)
      }
      indexInParent(tt) {
        return function(tt, jt) {
          if (tt.parentRef && tt.parentRef[nt] === jt[nt]) return tt._parentIndex;
          for (let bt = tt.extraParents; void 0 !== bt; bt = bt.next)
            if (bt.ref[nt] === jt[nt]) return bt.index
        }(this, tt)
      }
      getAllParents() {
        return function(tt) {
          const jt = [];
          tt.parentRef && jt.push({
            ref: tt.parentRef,
            index: tt._parentIndex
          });
          let bt = tt.extraParents;
          for (; bt;) jt.push({
            ref: bt.ref,
            index: bt.index
          }), bt = bt.next;
          return jt
        }(this)
      }
    }
    class cb {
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
        const jt = this.ref;
        if (jt[ot]) {
          if ("string" !== typeof jt[ot])
            for (const [bt, dt] of jt.entries()) dt && tt(dt[nt], jt._collectionIndexes?.[bt] ?? bt);
          return
        }
        const bt = jt.constructor,
          dt = bt?.[Symbol.metadata];
        if (!dt) return;
        const qt = dt[St] ?? [];
        for (let Kt = 0; Kt < qt.length; Kt++) {
          const bt = qt[Kt],
            Wt = jt[dt[bt].name];
          Wt && tt(Wt[nt], bt)
        }
      }
      forEachChildWithCtx(tt, jt) {
        this.forEachChild(((bt, dt) => jt(tt, bt, dt)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function sb(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
      var bt;
      Object.defineProperty(tt, nt, {
        value: (bt = jt, new cb(bt)),
        enumerable: !1,
        writable: !0
      })
    }

    function mb(tt, jt, bt, dt, Kt, Wt, Qt) {
      void 0 !== Qt ? Qt(jt, dt, Wt) : "string" === typeof bt ? bj[bt]?.(jt, dt, Wt) : null != bt[Symbol.metadata] ? (bj.number(jt, dt[Dt], Wt), (Kt & qt.ADD) === qt.ADD && tt.tryEncodeTypeId(jt, bt, dt.constructor, Wt)) : bj.number(jt, dt[Dt], Wt)
    }
    const eb = function(tt, jt, bt, dt, Kt, Wt, Dt, Qt) {
        if (jt[Wt.offset++] = 255 & (dt | Kt), Kt === qt.DELETE) return;
        const Ct = bt.encDescriptor,
          Jt = bt.ref,
          Vt = Jt[lt][dt] ?? Jt[Ct.names[dt]];
        mb(tt, jt, Ct.types[dt], Vt, Kt, Wt, Ct.encoders[dt])
      },
      Ub = function(tt, jt, bt, dt, Kt, Wt) {
        if (jt[Wt.offset++] = 255 & Kt, bj.number(jt, dt, Wt), Kt === qt.DELETE) return;
        const Dt = bt.ref;
        if ((Kt & qt.ADD) === qt.ADD) {
          const tt = Dt.$indexes.get(dt);
          bj.string(jt, tt, Wt)
        }
        mb(tt, jt, Dt[ot], Dt[pt](dt), Kt, Wt)
      },
      Gb = function(tt, jt, bt, dt, Kt, Wt) {
        if (jt[Wt.offset++] = 255 & Kt, bj.number(jt, dt, Wt), Kt === qt.DELETE) return;
        const Dt = bt.ref;
        mb(tt, jt, Dt[ot], Dt[pt](dt), Kt, Wt)
      },
      xb = function(tt, jt, bt, dt, Kt, Wt) {
        const Dt = bt.ref;
        (Kt & qt.ADD) === qt.ADD && "function" === typeof Dt.set ? Ub(tt, jt, bt, dt, Kt, Wt) : Gb(tt, jt, bt, dt, Kt, Wt)
      },
      hb = function(tt, jt, bt, dt, Kt, Wt, Qt, Ct) {
        const Jt = bt.refTarget,
          Vt = Jt[ot],
          It = "string" !== typeof Vt;
        let Tt;
        if (Ct && bt.isFiltered && It) {
          const tt = Jt.tmpItems[dt];
          if (!tt) return;
          if (Tt = tt[Dt], Kt === qt.DELETE) Kt = qt.DELETE_BY_REFID;
          else if ((Kt & qt.ADD) === qt.ADD) Kt = qt.ADD_BY_REFID;
          else if ((Kt & qt.MOVE) === qt.MOVE) return
        } else if (Kt === qt.DELETE && It) {
          const tt = Jt.tmpItems[dt];
          if (!tt) return;
          Tt = tt[Dt], Kt = qt.DELETE_BY_REFID
        } else Tt = dt;
        if (jt[Wt.offset++] = 255 & Kt, bj.number(jt, Tt, Wt), Kt === qt.DELETE || Kt === qt.DELETE_BY_REFID) return;
        mb(tt, jt, Vt, Jt[pt](dt, Qt), Kt, Wt)
      };

    function Zb(tt, jt, bt, dt, Kt, Wt, Qt) {
      const Ct = tt.resyncVisited;
      let Jt = Ct.get(tt.currentRefId);
      if (void 0 === Jt && Ct.set(tt.currentRefId, Jt = new Set), Jt.add(dt), void 0 !== Kt && bt === qt.ADD && Kt !== Wt) {
        const bt = Kt[Dt];
        void 0 !== bt && (tt.root.removeRef(bt), Qt?.push({
          ref: jt,
          refId: tt.currentRefId,
          op: qt.DELETE,
          dynamicIndex: dt,
          value: void 0,
          previousValue: Kt
        }))
      }
    }

    function Pb(tt, jt, bt, dt) {
      const qt = jt[Dt];
      if (void 0 === qt || bt.has(qt)) return;
      bt.add(qt);
      const Kt = jt.constructor[Symbol.metadata],
        Wt = Kt?.[St];
      if (void 0 === Wt) return;
      const Qt = Kt[st];
      for (let Dt = 0; Dt < Wt.length; Dt++) {
        const qt = Wt[Dt];
        if (void 0 !== Qt && Qt.includes(qt)) continue;
        const Ct = Kt[qt],
          Jt = jt[Ct.name];
        Jt && (cd.is(Ct.type) ? Pb(tt, Jt, bt, dt) : ub(tt, Jt, bt, dt))
      }
    }

    function ub(tt, jt, bt, dt) {
      const Kt = jt[rt] ?? jt,
        Wt = Kt[Dt];
      if (void 0 === Wt || bt.has(Wt)) return;
      bt.add(Wt);
      const Qt = tt.resyncVisited.get(Wt);
      if (void 0 === Qt) return;
      const Ct = tt.root;
      Kt[Tt](Qt, ((tt, bt) => {
        dt?.push({
          ref: jt,
          refId: Wt,
          op: qt.DELETE,
          dynamicIndex: bt,
          value: void 0,
          previousValue: tt
        });
        const Kt = tt?.[Dt];
        void 0 !== Kt && Ct.removeRef(Kt)
      }), (jt => {
        cd.isSchema(jt) && Pb(tt, jt, bt, dt)
      }))
    }
    const gb = 1,
      Xb = 2,
      Eb = 3,
      Fb = 4,
      yb = 5;

    function Lb(tt, jt, bt, dt, Kt, Wt, Qt, Ct, Jt) {
      const Vt = tt.root;
      let pt;
      if ((jt & qt.DELETE) === qt.DELETE) {
        const tt = Kt?.[Dt];
        void 0 !== tt && Vt.removeRef(tt), jt !== qt.DELETE_AND_ADD && bt[It](dt), pt = void 0
      }
      if (jt === qt.DELETE);
      else if ("string" === typeof Wt) pt = Rj[Wt](Qt, Ct);
      else if (Gj(Wt)) pt = function(tt, jt, bt) {
        return hj(tt, (0, Rj[tt.wire])(jt, bt))
      }(Wt.quantized, Qt, Ct);
      else if (cd.is(Wt)) {
        const bt = Rj.number(Qt, Ct);
        if (pt = Vt.refs.get(bt), (jt & qt.ADD) === qt.ADD) {
          const dt = tt.getInstanceType(Qt, Ct, Wt);
          pt || (pt = tt.createInstanceOfType(dt)), Vt.addRef(bt, pt, pt !== Kt || jt === qt.DELETE_AND_ADD && pt === Kt)
        }
      } else {
        const bt = (Tt = Object.keys(Wt)[0], zj[Tt]),
          dt = Rj.number(Qt, Ct);
        null !== tt.resyncVisited && function(tt, jt) {
          const bt = tt.resyncVisited;
          bt.has(jt) || bt.set(jt, new Set)
        }(tt, dt);
        const It = Vt.refs.has(dt) ? Kt || Vt.refs.get(dt) : bt.constructor.initializeForDecoder();
        if (pt = It.clone(!0), pt[ot] = Object.values(Wt)[0], Kt) {
          let tt = Kt[Dt];
          if (void 0 !== tt && dt !== tt) {
            (jt & qt.DELETE) !== qt.DELETE && Vt.removeRef(tt);
            const bt = Kt.entries();
            let dt;
            for (;
              (dt = bt.next()) && !dt.done;) {
              const [jt, bt] = dt.value;
              "object" === typeof bt && (tt = bt[Dt]), Jt?.push({
                ref: Kt,
                refId: tt,
                op: qt.DELETE,
                field: jt,
                value: void 0,
                previousValue: bt
              })
            }
          }
        }
        Vt.addRef(dt, pt, It !== Kt || jt === qt.DELETE_AND_ADD && It === Kt)
      }
      var Tt;
      return pt
    }
    const kb = function(tt, jt, bt, dt, qt) {
        const Kt = jt[bt.offset++],
          Wt = dt.constructor[Symbol.metadata],
          Dt = Kt >> 6 << 6,
          Qt = Kt % (Dt || 255),
          Ct = Wt[Qt];
        if (void 0 === Ct) return console.warn("@colyseus/schema: field not defined at", {
          index: Qt,
          ref: dt.constructor.name,
          metadata: Wt
        }), -1;
        const Jt = !0 === Ct.deprecated,
          Vt = Jt ? void 0 : dt[pt](Qt),
          It = Lb(tt, Dt, dt, Qt, Vt, Ct.type, jt, bt, qt);
        Jt || (null !== It && void 0 !== It && (dt[Ct.name] = It), Vt !== It && qt?.push({
          ref: dt,
          refId: tt.currentRefId,
          op: Dt,
          field: Ct.name,
          value: It,
          previousValue: Vt
        }))
      },
      fb = function(tt, jt, bt, dt, Kt) {
        const Wt = dt[rt] ?? dt,
          Dt = jt[bt.offset++];
        if (Dt === qt.CLEAR) return tt.removeChildRefs(Wt, Kt), void Wt.clear();
        const Qt = Rj.number(jt, bt),
          Ct = Wt[ot],
          Jt = Wt.constructor.COLLECTION_KIND;
        let Vt;
        (Dt & qt.ADD) === qt.ADD ? Jt === gb ? (Vt = Rj.string(jt, bt), Wt.setIndex(Qt, Vt)) : Vt = Qt : Vt = Wt.getIndex(Qt);
        const It = Wt[pt](Qt),
          Tt = Lb(tt, Dt, dt, Qt, It, Ct, jt, bt, Kt);
        if (null !== tt.resyncVisited && Zb(tt, dt, Dt, Vt, It, Tt, Kt), null !== Tt && void 0 !== Tt) switch (Jt) {
          case gb:
            Wt.$items.set(Vt, Tt);
            break;
          case Xb:
            Wt.$setAt(Qt, Tt, null !== tt.resyncVisited && Dt === qt.ADD ? qt.REPLACE : Dt);
            break;
          case Eb:
          case Fb:
          case yb:
            Wt.$items.has(Qt) || (Wt.$items.set(Qt, Tt), "number" === typeof Wt.$refId && Qt >= Wt.$refId && (Wt.$refId = Qt + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Wt.constructor?.name} \u2014 item at index ${Qt} was not stored.`)
        }
        It !== Tt && Kt?.push({
          ref: dt,
          refId: tt.currentRefId,
          op: Dt,
          dynamicIndex: Vt,
          value: Tt,
          previousValue: It
        })
      },
      wb = function(tt, jt, bt, dt, Kt) {
        const Wt = dt[rt] ?? dt;
        let Dt, Qt = jt[bt.offset++];
        if (Qt === qt.CLEAR) return tt.removeChildRefs(Wt, Kt), void Wt.clear();
        if (Qt === qt.REVERSE) return void Wt.items.reverse();
        if (Qt === qt.DELETE_BY_REFID) {
          const Qt = Rj.number(jt, bt),
            Ct = tt.root.refs.get(Qt);
          if (void 0 === Ct) return;
          if (tt.root.removeRef(Qt), Dt = Wt.findIndex((tt => tt === Ct)), -1 === Dt) return;
          return Wt[It](Dt), void Kt?.push({
            ref: dt,
            refId: tt.currentRefId,
            op: qt.DELETE,
            dynamicIndex: Dt,
            value: void 0,
            previousValue: Ct
          })
        }
        if (Qt === qt.ADD_BY_REFID) {
          const dt = Rj.number(jt, bt),
            qt = tt.root.refs.get(dt);
          qt && (Dt = Wt.findIndex((tt => tt === qt))), -1 !== Dt && void 0 !== Dt || (Dt = Wt.length)
        } else Dt = Rj.number(jt, bt);
        const Ct = Wt[ot];
        let Jt = Dt;
        const Vt = Wt.items[Dt],
          pt = Lb(tt, Qt, dt, Dt, Vt, Ct, jt, bt, Kt);
        null !== tt.resyncVisited && Zb(tt, dt, Qt, Dt, Vt, pt, Kt), null !== pt && void 0 !== pt && pt !== Vt && Wt.$setAt(Dt, pt, null !== tt.resyncVisited && Qt === qt.ADD ? qt.REPLACE : Qt), Vt !== pt && Kt?.push({
          ref: dt,
          refId: tt.currentRefId,
          op: Qt,
          dynamicIndex: Jt,
          value: pt,
          previousValue: Vt
        })
      };
    class Ab extends Error {}

    function td(tt, jt, bt, dt) {
      if (!(tt instanceof jt)) throw new Ab(`a '${jt.name}' was expected, but '${tt&&tt.constructor.name}' was provided in ${bt.constructor.name}#${dt}`)
    }
    const jd = (tt, jt) => {
        const bt = tt.toString(),
          dt = jt.toString();
        return bt < dt ? -1 : bt > dt ? 1 : 0
      },
      bd = {
        get: (tt, jt) => "symbol" === typeof jt || isNaN(jt) ? Reflect.get(tt, jt) : tt.items[jt],
        set: (tt, jt, bt) => {
          if ("symbol" !== typeof jt && !isNaN(jt)) {
            if (void 0 === bt || null === bt) tt.$deleteAt(jt);
            else {
              let dt;
              if (bt[nt]) {
                td(bt, tt[ot], tt, jt);
                const Kt = tt.items[jt];
                tt.isMovingItems ? (dt = tt.$wireIndex(Number(jt)), void 0 !== Kt ? bt[nt].isNew ? tt[nt].indexedOperation(dt, qt.MOVE_AND_ADD) : (tt[nt].getChange(dt) & qt.DELETE) === qt.DELETE ? tt[nt].indexedOperation(dt, qt.DELETE_AND_MOVE) : tt[nt].indexedOperation(dt, qt.MOVE) : bt[nt].isNew && tt[nt].indexedOperation(dt, qt.ADD), bt[nt].setParent(tt, tt[nt].root, dt)) : dt = tt.$changeAt(Number(jt), bt), void 0 !== Kt && Kt[nt].root?.remove(Kt[nt])
              } else dt = tt.$changeAt(Number(jt), bt);
              tt.items[jt] = bt, void 0 !== dt && (tt.tmpItems[dt] = bt)
            }
            return !0
          }
          return Reflect.set(tt, jt, bt)
        },
        deleteProperty: (tt, jt) => ("number" === typeof jt ? tt.$deleteAt(jt) : delete tt[jt], !0),
        has: (tt, jt) => "symbol" === typeof jt || isNaN(Number(jt)) ? Reflect.has(tt, jt) : Reflect.has(tt.items, jt)
      };
    class dd {
      [nt];
      [Dt];
      [rt];
      [ot];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Ct] = hb;
      static[Jt] = wb;
      static COLLECTION_KIND = Xb;
      static[Vt](tt, jt, bt) {
        if (!bt) return !0;
        const dt = tt[rt] ?? tt;
        return "string" === typeof dt[ot] || bt.isChangeTreeVisible(dt.tmpItems[jt]?.[nt])
      }
      static is(tt) {
        return Array.isArray(tt) || void 0 !== tt.array
      }
      static from(tt) {
        return new dd(...Array.from(tt))
      }
      constructor() {
        this[ot] = void 0, this[rt] = this;
        const tt = new Proxy(this, bd);
        return Object.defineProperty(this, nt, {
          value: new Hb(tt, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), tt
      }
      static initializeForDecoder() {
        const tt = Object.create(dd.prototype);
        tt.items = [], tt.isMovingItems = !1, tt._needsCompaction = !1, tt[ot] = void 0, tt[rt] = tt;
        const jt = new Proxy(tt, bd);
        return sb(tt, jt), jt
      }
      set length(tt) {
        0 === tt ? this.clear() : tt < this.items.length ? this.splice(tt, this.length - tt) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[nt].pause()
      }
      resumeTracking() {
        this[nt].resume()
      }
      untracked(tt) {
        return this[nt].untracked(tt)
      }
      get isTrackingPaused() {
        return this[nt].paused
      }
      push() {
        const tt = this[rt],
          jt = tt.items,
          bt = tt.tmpItems,
          dt = tt[nt],
          Kt = tt[ot];
        let Wt = bt.length;
        for (let Dt = 0, Qt = arguments.length; Dt < Qt; Dt++, Wt++) {
          const Qt = Dt < 0 || arguments.length <= Dt ? void 0 : arguments[Dt];
          if (void 0 === Qt || null === Qt) return;
          "object" === typeof Qt && Kt && td(Qt, Kt, tt, Dt), dt.indexedOperation(Wt, qt.ADD), jt.push(Qt), bt.push(Qt), Qt[nt]?.setParent(this, dt.root, Wt)
        }
        return Wt
      }
      pop() {
        const tt = this[rt],
          jt = tt.tmpItems,
          bt = tt.deletedIndexes;
        let dt = -1;
        for (let Kt = jt.length - 1; Kt >= 0; Kt--)
          if (!0 !== bt[Kt]) {
            dt = Kt;
            break
          } if (dt < 0) return;
        const qt = tt.$isUnsentAdd(dt);
        return tt[nt].delete(dt), qt ? tt.$cancelAdd(dt) : bt[dt] = !0, tt.items.pop()
      }
      at(tt) {
        return tt < 0 && (tt += this.length), this.items[tt]
      }
      $wireIndex(tt) {
        const jt = this.deletedIndexes;
        if (0 === jt.length) return tt;
        const bt = this.tmpItems;
        let dt = 0;
        for (let qt = 0; qt < bt.length; qt++)
          if (!0 !== jt[qt]) {
            if (dt === tt) return qt;
            dt++
          } return bt.length + (tt - dt)
      }
      $isUnsentAdd(tt) {
        const jt = this[nt];
        return 0 === (576 & jt.flags) && !jt.paused && "string" !== typeof this[ot] && jt.operationAt(tt) === qt.ADD
      }
      $cancelAdd(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bt = this[nt],
          dt = this.tmpItems[tt];
        this.tmpItems.splice(tt, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(tt, 1), bt.removeAt(tt, 1);
        const qt = dt?.[nt];
        void 0 !== qt && void 0 === qt.root && qt.removeParent(this), jt && this.$reindexChildren(tt)
      }
      $reindexChildren(tt, jt) {
        if (!this[nt].hasFilteredFields) return;
        if ("string" === typeof this[ot]) return;
        const bt = this.tmpItems,
          dt = bt.length;
        if (void 0 !== jt)
          for (; tt < dt && bt[tt] === jt[tt];) tt++;
        for (let qt = tt; qt < dt; qt++) bt[qt]?.[nt]?.setParentIndex(this, qt)
      }
      $changeAt(tt, jt) {
        if (void 0 === jt || null === jt) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[tt] === jt) return;
        const bt = void 0 !== this.items[tt] ? "object" === typeof jt ? qt.DELETE_AND_ADD : qt.REPLACE : qt.ADD,
          dt = this.$wireIndex(tt),
          Kt = this[nt];
        return Kt.change(dt, bt), jt[nt]?.setParent(this, Kt.root, dt), dt
      }
      $deleteAt(tt, jt) {
        this[nt].delete(this.$wireIndex(tt), jt)
      }
      $setAt(tt, jt, bt) {
        bt === qt.ADD && void 0 !== this.items[tt] ? this.items.splice(tt, 0, jt) : bt === qt.DELETE_AND_MOVE ? (this.items.splice(tt, 1), this.items[tt] = jt) : (tt > this.items.length && (this._needsCompaction = !0), this.items[tt] = jt)
      }
      clear() {
        const tt = this[rt];
        if (0 === tt.items.length) return;
        const jt = tt[nt];
        jt.forEachChild(((tt, bt) => {
          jt.root?.remove(tt)
        })), jt.discard(), jt.operation(qt.CLEAR), tt.items.length = 0, tt.tmpItems.length = 0
      } [Rt]() {
        const tt = this[rt] ?? this,
          jt = tt[nt];
        if (jt.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const bt = tt.items;
        for (let dt = 0; dt < bt.length; dt++) bt[dt]?.[Rt]?.();
        tt.items.length = 0, tt.tmpItems.length = 0, tt.deletedIndexes.length = 0, jt.recycle(), tt[Dt] = void 0
      }
      concat() {
        return new dd(...this.items.concat(...arguments))
      }
      join(tt) {
        return this.items.join(tt)
      }
      reverse() {
        const tt = this[rt],
          jt = tt[nt];
        if (jt.has() || tt.deletedIndexes.length > 0) {
          const jt = tt.items.slice().reverse();
          return this.clear(), this.push(...jt), this
        }
        return jt.operation(qt.REVERSE), tt.items.reverse(), tt.tmpItems.reverse(), tt.$reindexChildren(0), this
      }
      shift() {
        const tt = this[rt],
          jt = tt.items;
        if (0 === jt.length) return;
        const bt = tt[nt],
          dt = tt.deletedIndexes;
        let Kt = 0;
        for (; !0 === dt[Kt];) Kt++;
        const Wt = tt.$isUnsentAdd(Kt);
        return bt.delete(Kt, qt.DELETE), Wt ? tt.$cancelAdd(Kt) : dt[Kt] = !0, jt.shift()
      }
      slice(tt, jt) {
        const bt = new dd;
        return bt.push(...this.items.slice(tt, jt)), bt
      }
      sort() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jd;
        const jt = this[rt];
        jt.isMovingItems = !0;
        const bt = jt[nt];
        return jt.items.sort(tt).forEach(((tt, jt) => bt.change(jt, qt.REPLACE))), jt.tmpItems.sort(tt), jt.$reindexChildren(0), jt.isMovingItems = !1, this
      }
      splice(tt, jt) {
        const bt = this[rt],
          dt = bt[nt],
          Kt = bt.items,
          Wt = bt.tmpItems,
          Dt = bt.deletedIndexes,
          Qt = Kt.length,
          Ct = Wt.length;
        for (var Jt = arguments.length, Vt = new Array(Jt > 2 ? Jt - 2 : 0), pt = 2; pt < Jt; pt++) Vt[pt - 2] = arguments[pt];
        const It = Vt.length,
          Tt = [];
        for (let qt = 0; qt < Ct; qt++) !0 !== Dt[qt] && Tt.push(qt);
        let ot;
        if (Qt > tt) {
          void 0 === jt && (jt = Qt - tt);
          for (let Kt = tt; Kt < tt + jt; Kt++) {
            const tt = Tt[Kt],
              jt = bt.$isUnsentAdd(tt);
            dt.delete(tt, qt.DELETE), jt ? (ot ??= []).push(tt) : Dt[tt] = !0
          }
        } else jt = 0;
        if (It > 0) {
          const Kt = Tt[tt] ?? Qt,
            Ct = Math.min(It, jt);
          for (let tt = 0; tt < Ct; tt++) {
            const jt = Kt + tt;
            let bt;
            const Qt = void 0 !== ot ? ot.indexOf(jt) : -1; - 1 !== Qt ? (ot.splice(Qt, 1), bt = qt.ADD) : bt = Dt[jt] ? qt.DELETE_AND_ADD : qt.ADD, dt.indexedOperation(jt, bt), Wt[jt] = Vt[tt], Dt[jt] = !1, Vt[tt][nt]?.setParent(this, dt.root, jt)
          }
          const Jt = It - Ct;
          if (Jt > 0) {
            const tt = Kt + Ct;
            dt.insertAt(tt, Jt);
            for (let jt = 0; jt < Jt; jt++) Vt[Ct + jt][nt]?.setParent(this, dt.root, tt + jt);
            Dt.length > 0 && Dt.splice(tt, 0, ...new Array(Jt).fill(!1)), Wt.splice(tt, 0, ...Vt.slice(Ct)), bt.$reindexChildren(tt + Jt)
          }
        }
        if (void 0 !== ot && ot.length > 0) {
          for (let tt = ot.length - 1; tt >= 0; tt--) bt.$cancelAdd(ot[tt], !1);
          bt.$reindexChildren(ot[0])
        }
        return dt.root?.enqueueChangeTree(dt), Kt.splice(tt, jt, ...Vt)
      }
      unshift() {
        const tt = this[rt],
          jt = tt[nt];
        jt.unshift(arguments.length);
        for (let dt = 0; dt < arguments.length; dt++)(dt < 0 || arguments.length <= dt ? void 0 : arguments[dt])?.[nt]?.setParent(this, jt.root, dt);
        const bt = tt.deletedIndexes;
        return bt.length > 0 && bt.unshift(...new Array(arguments.length).fill(!1)), tt.tmpItems.unshift(...arguments), tt.$reindexChildren(arguments.length), tt.items.unshift(...arguments)
      }
      indexOf(tt, jt) {
        return this.items.indexOf(tt, jt)
      }
      lastIndexOf(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(tt, jt)
      }
      every(tt, jt) {
        return this.items.every(tt, jt)
      }
      some(tt, jt) {
        return this.items.some(tt, jt)
      }
      forEach(tt, jt) {
        return this.items.forEach(tt, jt)
      }
      map(tt, jt) {
        return this.items.map(tt, jt)
      }
      filter(tt, jt) {
        return this.items.filter(tt, jt)
      }
      reduce(tt, jt) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(tt, jt) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(tt, jt) {
        return this.items.find(tt, jt)
      }
      findIndex(tt, jt) {
        return this.items.findIndex(tt, jt)
      }
      fill(tt, jt, bt) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(tt, jt, bt) {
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
        return dd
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
      includes(tt, jt) {
        return this.items.includes(tt, jt)
      }
      flatMap(tt, jt) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(tt) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(tt, jt) {
        const bt = this.items.slice();
        return tt < 0 && (tt += this.length), bt[tt] = jt, new dd(...bt)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(tt) {
        return this.items.slice().sort(tt)
      }
      toSpliced(tt, jt) {
        for (var bt = arguments.length, dt = new Array(bt > 2 ? bt - 2 : 0), qt = 2; qt < bt; qt++) dt[qt - 2] = arguments[qt];
        const Kt = this.items.slice();
        return Kt.splice.apply(Kt, arguments), Kt
      }
      shuffle() {
        return this.move((tt => {
          let jt = this.items.length;
          for (; 0 != jt;) {
            let tt = Math.floor(Math.random() * jt);
            jt--, [this[jt], this[tt]] = [this[tt], this[jt]]
          }
        }))
      }
      move(tt) {
        return this.isMovingItems = !0, tt(this), this.isMovingItems = !1, this
      } [pt](tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = this[rt] ?? this;
        return jt || bt.deletedIndexes[tt] ? bt.items[tt] : bt.tmpItems[tt] || bt.items[tt]
      } [It](tt) {
        const jt = this[rt] ?? this;
        jt.items[tt] = void 0, jt._needsCompaction = !0
      } [it]() {
        const tt = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, tt), this.deletedIndexes.length = 0)
      } [zt]() {
        const tt = this[rt] ?? this;
        tt._needsCompaction && (tt._needsCompaction = !1, tt.items = tt.items.filter((tt => void 0 !== tt)))
      } [Tt](tt, jt, bt) {
        const dt = this[rt] ?? this,
          qt = dt.items;
        let Kt = !1;
        for (let Wt = 0; Wt < qt.length; Wt++) {
          const Dt = qt[Wt];
          tt.has(Wt) ? bt(Dt) : (Kt = !0, jt(Dt, Wt), dt[It](Wt))
        }
        Kt && dt[zt]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((tt => "function" === typeof tt.toJSON ? tt.toJSON() : tt))
      }
      clone(tt) {
        let jt;
        return tt ? (jt = new dd, jt.push(...this.items)) : jt = new dd(...this.map((tt => tt[nt] ? tt.clone() : tt))), jt
      }
    }
    Bj("array", {
      constructor: dd
    });
    class qd {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(tt) {
        const jt = this.indexByKey[tt];
        return void 0 === jt ? void 0 : jt
      }
      assign(tt) {
        const jt = this.nextIndex++;
        return this.indexByKey[tt] = jt, this.keyByIndex.set(jt, tt), jt
      }
      snapshot(tt, jt) {
        (this.snapshots ??= new Map).set(tt, jt)
      }
      forgetSnapshot(tt) {
        this.snapshots?.delete(tt)
      }
      snapshotAt(tt) {
        return this.snapshots?.get(tt)
      }
      setIndex(tt, jt) {
        this.keyByIndex.set(tt, jt), this.indexByKey[jt] = tt
      }
      keyOf(tt) {
        return this.keyByIndex.get(tt)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [tt] of this.snapshots) {
            const jt = this.keyByIndex.get(tt);
            void 0 !== jt && (delete this.indexByKey[jt], this.keyByIndex.delete(tt))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Kd {
      [nt];
      [Dt];
      childType;
      [ot];
      $items = new Map;
      journal = new qd;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(tt) {
        (this._stream ??= vj()).maxPerTick = tt
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(tt) {
        (this._stream ??= vj()).priority = tt
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Ct] = Ub;
      static[Jt] = fb;
      static COLLECTION_KIND = gb;
      static[Vt](tt, jt, bt) {
        if (!bt || "string" === typeof tt[ot]) return !0;
        const dt = tt[pt](jt) ?? tt.journal.snapshotAt(jt);
        return bt.isChangeTreeVisible(dt[nt])
      }
      static is(tt) {
        return void 0 !== tt.map
      }
      constructor(tt) {
        if (Object.defineProperty(this, nt, {
            value: new Hb(this),
            enumerable: !1,
            writable: !0
          }), this[ot] = void 0, tt)
          if (tt instanceof Map || tt instanceof Kd) tt.forEach(((tt, jt) => this.set(jt, tt)));
          else
            for (const jt in tt) this.set(jt, tt[jt])
      }
      static initializeForDecoder() {
        const tt = Object.create(Kd.prototype);
        return tt.$items = new Map, tt.journal = new qd, tt[ot] = void 0, sb(tt), tt
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Kd
      }
      set(tt, jt) {
        if (void 0 === jt || null === jt) throw new Error(`MapSchema#set('${tt}', ${jt}): trying to set ${jt} value on '${tt}'.`);
        "object" === typeof jt && this[ot] && td(jt, this[ot], this, tt), tt = tt.toString();
        const bt = this[nt],
          dt = void 0 !== jt[nt],
          Kt = this.journal;
        let Wt, Dt = Kt.indexOf(tt);
        if (void 0 !== Dt) {
          Wt = qt.REPLACE;
          const bt = this.$items.get(tt);
          if (bt === jt) return;
          dt && (Wt = qt.DELETE_AND_ADD, void 0 !== bt && bt[nt].root?.remove(bt[nt])), void 0 !== Kt.snapshotAt(Dt) && Kt.forgetSnapshot(Dt)
        } else Dt = Kt.assign(tt), Wt = qt.ADD;
        return this.$items.set(tt, jt), Wt === qt.ADD && bt.isStreamCollection ? void 0 !== bt.root && Sj(this, bt.root, Dt) : bt.change(Dt, Wt), dt && jt[nt].setParent(this, bt.root, Dt), this
      }
      get(tt) {
        return this.$items.get(tt)
      }
      getOrInsert(tt, jt) {
        return this.$items.has(tt) ? this.$items.get(tt) : (this.set(tt, jt), jt)
      }
      getOrInsertComputed(tt, jt) {
        if (this.$items.has(tt)) return this.$items.get(tt);
        const bt = jt(tt);
        return this.set(tt, bt), bt
      }
      delete(tt) {
        if (!this.$items.has(tt)) return !1;
        const jt = this.journal.indexOf(tt),
          bt = this.$items.get(tt),
          dt = this[nt];
        if (dt.isStreamCollection) {
          const qt = dt.root;
          let Kt = !1;
          return void 0 !== qt && (Kt = Mj(this, qt, this[Dt], jt)), void 0 !== bt?.[nt] && qt?.remove(bt[nt]), this.$items.delete(tt), Kt || this.journal.snapshot(jt, bt), !0
        }
        return this.journal.snapshot(jt, bt), dt.delete(jt), this.$items.delete(tt)
      }
      clear() {
        const tt = this[nt];
        tt.discard(), tt.forEachChild(((jt, bt) => {
          tt.root?.remove(jt)
        })), this.journal.reset(), this.$items.clear(), tt.operation(qt.CLEAR)
      } [Rt]() {
        const tt = this[nt];
        if (tt.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((tt => tt?.[Rt]?.())), this.$items.clear(), this.journal.reset(), tt.recycle(), this[Dt] = void 0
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
        this[nt].pause()
      }
      resumeTracking() {
        this[nt].resume()
      }
      untracked(tt) {
        return this[nt].untracked(tt)
      }
      get isTrackingPaused() {
        return this[nt].paused
      }
      setIndex(tt, jt) {
        this.journal.setIndex(tt, jt)
      }
      getIndex(tt) {
        return this.journal.keyOf(tt)
      } [pt](tt) {
        const jt = this.journal.keyOf(tt);
        return void 0 !== jt ? this.$items.get(jt) : void 0
      } [It](tt) {
        const jt = this.journal.keyOf(tt);
        void 0 !== jt && (this.$items.delete(jt), this.journal.keyByIndex.delete(tt))
      } [Tt](tt, jt, bt) {
        let dt = null;
        if (this.$items.forEach(((qt, Kt) => {
            tt.has(Kt) ? bt(qt) : ((dt ??= new Set).add(Kt), jt(qt, Kt))
          })), null !== dt) {
          dt.forEach((tt => {
            this.$items.delete(tt), delete this.journal.indexByKey[tt]
          }));
          const tt = [];
          this.journal.keyByIndex.forEach(((jt, bt) => {
            dt.has(jt) && tt.push(bt)
          }));
          for (let jt = 0; jt < tt.length; jt++) this.journal.keyByIndex.delete(tt[jt])
        }
      } [it]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(tt) {
        mj(this, tt)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (tt => {
          let [jt, bt] = tt;
          return [jt, "function" === typeof bt.toJSON ? bt.toJSON() : bt]
        })))
      }
      clone(tt) {
        let jt;
        return tt ? jt = Object.assign(new Kd, this) : (jt = new Kd, this.forEach(((tt, bt) => {
          tt[nt] ? jt.set(bt, tt.clone()) : jt.set(bt, tt)
        }))), jt
      }
    }
    Bj("map", {
      constructor: Kd
    });
    class Wd {
      [nt];
      [Dt];
      [ot];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(tt) {
        (this._stream ??= vj()).maxPerTick = tt
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(tt) {
        (this._stream ??= vj()).priority = tt
      }
      static[Ct] = Gb;
      static[Jt] = fb;
      static COLLECTION_KIND = Fb;
      static[Vt](tt, jt, bt) {
        return !bt || "string" === typeof tt[ot] || bt.isChangeTreeVisible((tt[pt](jt) ?? tt.deletedItems[jt])[nt])
      }
      static is(tt) {
        return void 0 !== tt.collection
      }
      constructor(tt) {
        Object.defineProperty(this, nt, {
          value: new Hb(this),
          enumerable: !1,
          writable: !0
        }), this[ot] = void 0, tt && tt.forEach((tt => this.add(tt)))
      }
      static initializeForDecoder() {
        const tt = Object.create(Wd.prototype);
        return tt.$items = new Map, tt.deletedItems = {}, tt.$refId = 0, tt[ot] = void 0, sb(tt), tt
      }
      add(tt) {
        const jt = this.$refId++,
          bt = this[nt];
        return this.$items.set(jt, tt), bt.isStreamCollection ? void 0 !== bt.root && Sj(this, bt.root, jt) : bt.change(jt), void 0 !== tt[nt] && tt[nt].setParent(this, bt.root, jt), jt
      }
      at(tt) {
        const jt = Array.from(this.$items.keys())[tt];
        return this.$items.get(jt)
      }
      entries() {
        return this.$items.entries()
      }
      delete(tt) {
        const jt = this.$items.entries();
        let bt, dt;
        for (;
          (dt = jt.next()) && !dt.done;)
          if (tt === dt.value[1]) {
            bt = dt.value[0];
            break
          } if (void 0 === bt) return !1;
        const qt = this[nt];
        if (qt.isStreamCollection) {
          const tt = qt.root,
            jt = this.$items.get(bt);
          return void 0 !== tt && Mj(this, tt, this[Dt], bt), void 0 !== jt?.[nt] && tt?.remove(jt[nt]), this.deletedItems[bt] = jt, this.$items.delete(bt)
        }
        return this.deletedItems[bt] = qt.delete(bt), this.$items.delete(bt)
      }
      clear() {
        const tt = this[nt];
        tt.discard(), tt.forEachChild(((jt, bt) => {
          tt.root?.remove(jt)
        })), this.$items.clear(), tt.operation(qt.CLEAR)
      } [Rt]() {
        const tt = this[nt];
        if (tt.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((tt => tt?.[Rt]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, tt.recycle(), this[Dt] = void 0
      }
      has(tt) {
        return Array.from(this.$items.values()).some((jt => jt === tt))
      }
      forEach(tt) {
        this.$items.forEach(((jt, bt, dt) => tt(jt, bt, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[nt].pause()
      }
      resumeTracking() {
        this[nt].resume()
      }
      untracked(tt) {
        return this[nt].untracked(tt)
      }
      get isTrackingPaused() {
        return this[nt].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(tt, jt) {}
      getIndex(tt) {
        return tt
      } [pt](tt) {
        return this.$items.get(tt)
      } [It](tt) {
        this.$items.delete(tt)
      } [Tt](tt, jt, bt) {
        let dt = null;
        if (this.$items.forEach(((qt, Kt) => {
            tt.has(Kt) ? bt(qt) : ((dt ??= []).push(Kt), jt(qt, Kt))
          })), null !== dt)
          for (let qt = 0; qt < dt.length; qt++) this[It](dt[qt])
      } [it]() {
        for (const tt in this.deletedItems) delete this.deletedItems[tt]
      }
      _dropView(tt) {
        mj(this, tt)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const tt = [];
        return this.forEach(((jt, bt) => {
          tt.push("function" === typeof jt.toJSON ? jt.toJSON() : jt)
        })), tt
      }
      clone(tt) {
        let jt;
        return tt ? jt = Object.assign(new Wd, this) : (jt = new Wd, this.forEach((tt => {
          tt[nt] ? jt.add(tt.clone()) : jt.add(tt)
        }))), jt
      }
    }
    Bj("collection", {
      constructor: Wd
    });
    class Dd {
      [nt];
      [Dt];
      [ot];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(tt) {
        (this._stream ??= vj()).maxPerTick = tt
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(tt) {
        (this._stream ??= vj()).priority = tt
      }
      static[Ct] = Gb;
      static[Jt] = fb;
      static COLLECTION_KIND = Eb;
      static[Vt](tt, jt, bt) {
        return !bt || "string" === typeof tt[ot] || bt.isVisible((tt[pt](jt) ?? tt.deletedItems[jt])[nt])
      }
      static is(tt) {
        return void 0 !== tt.set
      }
      constructor(tt) {
        Object.defineProperty(this, nt, {
          value: new Hb(this),
          enumerable: !1,
          writable: !0
        }), this[ot] = void 0, tt && tt.forEach((tt => this.add(tt)))
      }
      static initializeForDecoder() {
        const tt = Object.create(Dd.prototype);
        return tt.$items = new Map, tt.deletedItems = {}, tt.$refId = 0, tt[ot] = void 0, sb(tt), tt
      }
      add(tt) {
        if (this.has(tt)) return !1;
        const jt = this.$refId++,
          bt = this[nt];
        return this.$items.set(jt, tt), bt.isStreamCollection ? void 0 !== bt.root && Sj(this, bt.root, jt) : bt.change(jt, qt.ADD), void 0 !== tt[nt] && tt[nt].setParent(this, bt.root, jt), jt
      }
      entries() {
        return this.$items.entries()
      }
      delete(tt) {
        const jt = this.$items.entries();
        let bt, dt;
        for (;
          (dt = jt.next()) && !dt.done;)
          if (tt === dt.value[1]) {
            bt = dt.value[0];
            break
          } if (void 0 === bt) return !1;
        const qt = this[nt];
        if (qt.isStreamCollection) {
          const tt = qt.root,
            jt = this.$items.get(bt);
          return void 0 !== tt && Mj(this, tt, this[Dt], bt), void 0 !== jt?.[nt] && tt?.remove(jt[nt]), this.deletedItems[bt] = jt, this.$items.delete(bt)
        }
        return this.deletedItems[bt] = qt.delete(bt), this.$items.delete(bt)
      }
      clear() {
        const tt = this[nt];
        tt.discard(), this.$items.clear(), tt.operation(qt.CLEAR)
      } [Rt]() {
        const tt = this[nt];
        if (tt.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((tt => tt?.[Rt]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, tt.recycle(), this[Dt] = void 0
      }
      has(tt) {
        const jt = this.$items.values();
        let bt, dt = !1;
        for (;
          (bt = jt.next()) && !bt.done;)
          if (tt === bt.value) {
            dt = !0;
            break
          } return dt
      }
      forEach(tt) {
        this.$items.forEach(((jt, bt, dt) => tt(jt, bt, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[nt].pause()
      }
      resumeTracking() {
        this[nt].resume()
      }
      untracked(tt) {
        return this[nt].untracked(tt)
      }
      get isTrackingPaused() {
        return this[nt].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(tt, jt) {}
      getIndex(tt) {
        return tt
      } [pt](tt) {
        return this.$items.get(tt)
      } [It](tt) {
        this.$items.delete(tt)
      } [Tt](tt, jt, bt) {
        let dt = null;
        if (this.$items.forEach(((qt, Kt) => {
            tt.has(Kt) ? bt(qt) : ((dt ??= []).push(Kt), jt(qt, Kt))
          })), null !== dt)
          for (let qt = 0; qt < dt.length; qt++) this[It](dt[qt])
      } [it]() {
        for (const tt in this.deletedItems) delete this.deletedItems[tt]
      }
      _dropView(tt) {
        mj(this, tt)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const tt = [];
        return this.forEach(((jt, bt) => {
          tt.push("function" === typeof jt.toJSON ? jt.toJSON() : jt)
        })), tt
      }
      clone(tt) {
        let jt;
        return tt ? jt = Object.assign(new Dd, this) : (jt = new Dd, this.forEach((tt => {
          tt[nt] ? jt.add(tt.clone()) : jt.add(tt)
        }))), jt
      }
    }
    Bj("set", {
      constructor: Dd
    });
    class Qd {
      [nt];
      [Dt];
      [ot];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(tt) {
        (this._stream ??= vj()).maxPerTick = tt
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(tt) {
        (this._stream ??= vj()).priority = tt
      }
      static $isStream = !0;
      static[Ct] = Gb;
      static[Jt] = fb;
      static COLLECTION_KIND = yb;
      static[Vt](tt, jt, bt) {
        if (!bt) return !0;
        const dt = tt[pt](jt);
        return void 0 !== dt && bt.isVisible(dt[nt])
      }
      static is(tt) {
        return tt && void 0 !== tt.stream
      }
      constructor() {
        Object.defineProperty(this, nt, {
          value: new Hb(this),
          enumerable: !1,
          writable: !0
        }), this[ot] = void 0
      }
      static initializeForDecoder() {
        const tt = Object.create(Qd.prototype);
        return tt.$items = new Map, tt.$nextPosition = 0, tt._itemIndex = new Map, tt[ot] = void 0, sb(tt), tt
      }
      add(tt) {
        if (this._itemIndex.has(tt)) return -1;
        const jt = this.$nextPosition++;
        this.$items.set(jt, tt), this._itemIndex.set(tt, jt);
        const bt = this[nt].root;
        return void 0 !== tt[nt] && tt[nt].setParent(this, bt, jt), void 0 !== bt && Sj(this, bt, jt), jt
      }
      remove(tt) {
        const jt = this._itemIndex.get(tt);
        if (void 0 === jt) return !1;
        this._itemIndex.delete(tt), this.$items.delete(jt);
        const bt = this[nt].root;
        return void 0 !== bt && (Mj(this, bt, this[Dt], jt), void 0 !== tt[nt] && bt.remove(tt[nt])), !0
      }
      has(tt) {
        return this._itemIndex.has(tt)
      }
      clear() {
        const tt = this[nt].root;
        if (void 0 !== tt) {
          ! function(tt, jt, bt) {
            const dt = tt._stream;
            if (void 0 !== dt) {
              dt.broadcastPending.clear();
              for (const tt of dt.sentBroadcast) dt.broadcastDeletes.add(tt);
              dt.sentBroadcast.clear(), jt.forEachActiveView((tt => {
                dt.pendingByView.get(tt.id)?.clear();
                const jt = dt.sentByView.get(tt.id);
                if (void 0 !== jt && jt.size > 0) {
                  let dt = tt.changes.get(bt);
                  void 0 === dt && (dt = new Map, tt.changes.set(bt, dt));
                  for (const tt of jt) dt.set(tt, qt.DELETE);
                  jt.clear()
                }
              }))
            }
          }(this, tt, this[Dt]);
          for (const jt of this.$items.values()) void 0 !== jt[nt] && tt.remove(jt[nt])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(tt) {
        for (const [jt, bt] of this.$items) tt(bt, jt, this)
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
      setIndex(tt, jt) {}
      getIndex(tt) {
        return tt
      } [pt](tt) {
        return this.$items.get(tt)
      } [It](tt) {
        const jt = this.$items.get(tt);
        void 0 !== jt && (this._itemIndex.delete(jt), this.$items.delete(tt))
      } [Tt]() {} [it]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const tt = [];
        return this.forEach((jt => {
          tt.push("function" === typeof jt?.toJSON ? jt.toJSON() : jt)
        })), tt
      }
      clone(tt) {
        if (tt) {
          return Object.assign(new Qd, this)
        }
        const jt = new Qd;
        return jt.maxPerTick = this.maxPerTick, this.forEach((tt => {
          jt.add("function" === typeof tt?.clone ? tt.clone() : tt)
        })), jt
      }
      _dropView(tt) {
        mj(this, tt)
      }
      _unregister() {}
    }
    Bj("stream", {
      constructor: Qd
    });
    class Cd {
      [Bt] = !0;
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
        if (tt && "object" === typeof tt && void 0 !== tt.array) throw new Error(Nj);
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

    function Jd(tt) {
      return null != tt && !0 === tt[Bt]
    }

    function Vd(tt) {
      return () => new Cd(tt)
    }

    function pd(tt) {
      if (Jd(tt)) {
        const jt = tt._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof jt?`use the type name instead: t.array("${jt}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return tt
    }

    function Id(tt) {
      return new Cd({
        quantized: Uj(tt)
      })
    }
    const Td = Object.freeze({
        string: Vd("string"),
        number: Vd("number"),
        boolean: Vd("boolean"),
        int8: Vd("int8"),
        uint8: Vd("uint8"),
        int16: Vd("int16"),
        uint16: Vd("uint16"),
        int32: Vd("int32"),
        uint32: Vd("uint32"),
        int64: Vd("int64"),
        uint64: Vd("uint64"),
        float32: Vd("float32"),
        float64: Vd("float64"),
        bigint64: Vd("bigint64"),
        biguint64: Vd("biguint64"),
        ref: tt => new Cd(tt),
        array: tt => new Cd({
          array: pd(tt)
        }),
        map: tt => new Cd({
          map: pd(tt)
        }),
        set: tt => new Cd({
          set: pd(tt)
        }),
        collection: tt => new Cd({
          collection: pd(tt)
        }),
        stream: tt => {
          const jt = new Cd({
            stream: pd(tt)
          });
          return jt._stream = !0, jt
        },
        quantized: Id,
        angle: tt => Id({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: tt?.bits ?? 16
        })
      }),
      nd = -1;

    function od(tt) {
      return Pj.register(tt), tt
    }

    function rd() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nd;
      return function(jt, bt) {
        const dt = Lj.initialize(jt.constructor);
        Lj.setTag(dt, bt, tt)
      }
    }

    function Rd(tt, jt) {
      const bt = Lj.initialize(tt.constructor);
      Lj.setUnreliable(bt, jt)
    }

    function zd(tt, jt) {
      const bt = Lj.initialize(tt.constructor);
      Lj.setPatchOnly(bt, jt)
    }

    function ld(tt, jt) {
      const bt = Lj.initialize(tt.constructor);
      Lj.setFullStateOnly(bt, jt)
    }

    function Bd(tt, jt) {
      return function(bt, dt) {
        const qt = bt.constructor;
        if (!tt) throw new Error(`${qt.name}: @type() reference provided for "${dt}" is undefined. Make sure you don't have any circular dependencies.`);
        tt = gj(tt, `${qt.name}.${dt}`), Pj.register(qt);
        const Kt = Object.getPrototypeOf(qt)[Symbol.metadata],
          Wt = Lj.initialize(qt);
        let Dt = Wt[dt];
        if (void 0 !== Wt[Dt]) {
          if (Wt[Dt].deprecated) return;
          if (void 0 !== Wt[Dt].type) {
            const tt = new Error(`@colyseus/schema: Duplicate '${dt}' definition on '${qt.name}'.\nCheck @type() annotation`);
            throw new Error(`${tt.message} ${tt.stack.split("\n")[4].trim()}`)
          }
        } else Dt = Wt[Ot] ?? (Kt && Kt[Ot]) ?? -1, Dt++;
        if (jt && jt.manual) Lj.addField(Wt, Dt, dt, tt, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: jt,
            childType: bt
          } = uj(tt);
          Lj.addField(Wt, Dt, dt, tt, Nd(dt, Dt, bt, jt))
        }
        Wt[Yt][dt] && Object.defineProperty(bt, dt, Wt[Yt][dt]), ("string" === typeof tt || Gj(tt)) && (Wt[vt] || Object.defineProperty(Wt, vt, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Wt[vt][Dt] = "string" === typeof tt ? bj[tt] : Zj(tt.quantized))
      }
    }
    const Yd = {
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

    function Nd(tt, jt, bt, dt) {
      let Kt;
      return Kt = dt ? function(tt, jt, bt, dt) {
        const Kt = dt.constructor === dd,
          Wt = dt.constructor === Kd;
        return function(tt) {
          const dt = this[lt],
            Dt = dt[jt];
          if (tt !== Dt) {
            if (void 0 !== tt && null !== tt) {
              if (!Kt || tt instanceof dd)
                if (!Wt || tt instanceof Kd) tt[ot] = bt;
                else {
                  const jt = new Kd;
                  if (jt[ot] = bt, tt instanceof Map) tt.forEach(((tt, bt) => jt.set(bt, tt)));
                  else
                    for (const bt in tt) jt.set(bt, tt[bt]);
                  tt = jt
                }
              else {
                const jt = new dd;
                jt[ot] = bt, jt.push(...tt), tt = jt
              }
              const dt = this[nt],
                Ct = this.constructor;
              void 0 !== Dt && null !== Dt && Dt[nt] ? (dt.root?.remove(Dt[nt]), Ct[Qt](dt, jt, qt.DELETE_AND_ADD)) : Ct[Qt](dt, jt, qt.ADD), tt[nt]?.setParent(this, dt.root, jt)
            } else void 0 !== Dt && null !== Dt && this[nt].delete(jt);
            dt[jt] = tt
          }
        }
      }(0, jt, bt, dt) : "string" === typeof bt ? function(tt, jt, bt) {
        const dt = Yd[bt],
          Kt = "string" === bt,
          Wt = "boolean" === bt;
        return function(bt) {
          const Dt = this[lt],
            Ct = Dt[jt];
          if (bt !== Ct) {
            if (void 0 !== bt && null !== bt) {
              if (!Wt && void 0 !== dt && typeof bt !== dt && (!Kt || null !== bt)) {
                const jt = bt && bt.constructor ? ` (${bt.constructor.name})` : "";
                throw new Ab(`a '${dt}' was expected, but '${JSON.stringify(bt)}'${jt} was provided in ${this.constructor.name}#${tt}`)
              }
              this.constructor[Qt](this[nt], jt, qt.ADD)
            } else void 0 !== Ct && null !== Ct && this[nt].delete(jt);
            Dt[jt] = bt
          }
        }
      }(tt, jt, bt) : Gj(bt) ? function(tt, jt, bt) {
        return function(dt) {
          const Kt = this[lt],
            Wt = Kt[jt];
          if (void 0 !== dt && null !== dt) {
            if ("number" !== typeof dt) throw new Ab(`a 'number' was expected, but '${JSON.stringify(dt)}' was provided in ${this.constructor.name}#${tt}`);
            if ((dt = hj(bt, xj(bt, dt))) === Wt) return;
            this.constructor[Qt](this[nt], jt, qt.ADD)
          } else {
            if (dt === Wt) return;
            void 0 !== Wt && null !== Wt && this[nt].delete(jt)
          }
          Kt[jt] = dt
        }
      }(tt, jt, bt.quantized) : function(tt, jt, bt) {
        return function(dt) {
          const Kt = this[lt],
            Wt = Kt[jt];
          if (dt !== Wt) {
            if (void 0 !== dt && null !== dt) {
              td(dt, bt, this, tt);
              const Kt = this[nt],
                Dt = this.constructor;
              void 0 !== Wt && null !== Wt && Wt[nt] ? (Kt.root?.remove(Wt[nt]), Dt[Qt](Kt, jt, qt.DELETE_AND_ADD)) : Dt[Qt](Kt, jt, qt.ADD), dt[nt]?.setParent(this, Kt.root, jt)
            } else void 0 !== Wt && null !== Wt && this[nt].delete(jt);
            Kt[jt] = dt
          }
        }
      }(tt, jt, bt), {
        get: function() {
          return this[lt][jt]
        },
        set: Kt,
        enumerable: !0,
        configurable: !0
      }
    }

    function vd() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(jt, bt) {
        const dt = Lj.initialize(jt.constructor);
        Lj.setDeprecated(dt, bt), tt && (dt[Yt] ??= {}, dt[Yt][bt] = {
          get: function() {
            throw new Error(`${bt} is deprecated.`)
          },
          set: function(tt) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(jt, bt, dt[Yt][bt]))
      }
    }
    let Od = !1;

    function Sd(tt, jt, bt) {
      Od || (Od = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let dt in jt) Bd(jt[dt], bt)(tt.prototype, dt);
      return tt
    }

    function Md(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cd;
      if (null == tt || "object" !== typeof tt) throw new Error(`schema(): first argument must be a fields object (got ${typeof tt}).`);
      const dt = {},
        qt = {},
        Kt = {},
        Wt = {},
        Dt = (tt, jt) => {
          if (jt.hasDefault)((tt, jt) => {
            "function" === typeof jt ? Wt[tt] = jt : jt && "function" === typeof jt.clone ? Wt[tt] = () => jt.clone() : Kt[tt] = jt
          })(tt, jt.default);
          else if (!jt.optional) {
            const bt = function(tt) {
              if (tt && "object" === typeof tt) {
                if (void 0 !== tt.array) return () => new dd;
                if (void 0 !== tt.map) return () => new Kd;
                if (void 0 !== tt.set) return () => new Dd;
                if (void 0 !== tt.collection) return () => new Wd;
                if (void 0 !== tt.stream) return () => new Qd
              } else if ("function" === typeof tt && cd.is(tt) && (!tt.prototype.initialize || 0 === tt.prototype.initialize.length)) return () => new tt
            }(jt.type);
            bt && (Wt[tt] = bt)
          }
        },
        Qt = {},
        Ct = [],
        Jt = [],
        Vt = {},
        pt = [],
        It = [],
        Tt = {},
        nt = [];
      for (const lt in tt) {
        const bt = tt[lt],
          Kt = `schema(${jt?`'${jt}'`:""}): field '${lt}'`;
        if (Jd(bt)) {
          const tt = bt.toDefinition();
          if (tt.noSync) {
            if (void 0 !== tt.view || tt.unreliable || tt.patchOnly || tt.fullStateOnly || tt.stream) throw new Error(`${Kt} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Dt(lt, tt);
            continue
          }
          if (tt.patchOnly && tt.fullStateOnly) throw new Error(`${Kt} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const jt = gj(tt.type, Kt);
          if ("function" === typeof jt && !cd.is(jt)) throw new Error(`${Kt} is a synced ref to non-Schema class '${jt.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          dt[lt] = jt, void 0 !== tt.view && (Qt[lt] = tt.view), tt.unreliable && Ct.push(lt), tt.patchOnly && Jt.push(lt), tt.deprecated && (Vt[lt] = tt.deprecatedThrows), tt.fullStateOnly && pt.push(lt), tt.stream && It.push(lt), void 0 !== tt.streamPriority && (Tt[lt] = tt.streamPriority), tt.optional && nt.push(lt), Dt(lt, tt)
        } else {
          if ("function" !== typeof bt) throw new Error(`${Kt} must be a t.* builder, Schema subclass, or method (got ${typeof bt}).`);
          cd.is(bt) ? (dt[lt] = bt, bt.prototype.initialize && 0 !== bt.prototype.initialize.length || (Wt[lt] = () => new bt)) : qt[lt] = bt
        }
      }
      const ot = tt => {
          for (const jt in Kt) tt[jt] = Kt[jt];
          for (const jt in Wt) tt[jt] = Wt[jt]()
        },
        rt = () => {
          const tt = {};
          return ot(tt), tt
        },
        it = "function" === typeof qt.initialize,
        Rt = qt.initialize ?? bt._initialize,
        zt = class extends bt {
          constructor() {
            for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
            const qt = jt[0];
            void 0 === qt ? (super(), ot(this)) : super(Object.assign(rt(), it ? (tt => {
              const jt = Object.keys(dt),
                bt = {};
              for (const dt in tt) jt.includes(dt) || (bt[dt] = tt[dt]);
              return bt
            })(qt) : qt)), Rt && new.target === zt && Rt.apply(this, jt)
          }
        };
      jt && Object.defineProperty(zt, "name", {
        value: jt
      }), Lj.setFields(zt, dt), zt._getDefaultValues = rt, zt._initialize = Rt, Object.assign(zt.prototype, qt);
      for (const lt in Qt) rd(Qt[lt])(zt.prototype, lt);
      for (const lt of Ct) Rd(zt.prototype, lt);
      for (const lt of Jt) zd(zt.prototype, lt);
      for (const lt in Vt) vd(Vt[lt])(zt.prototype, lt);
      if (pt.length > 0 || It.length > 0) {
        const tt = zt[Symbol.metadata];
        for (const jt of pt) Lj.setFullStateOnly(tt, jt);
        for (const jt of It) Lj.setStream(tt, jt);
        for (const jt in Tt) Lj.setStreamPriority(tt, jt, Tt[jt])
      }
      if (nt.length > 0) {
        const tt = zt[Symbol.metadata];
        for (const jt of nt) tt[tt[jt]].optional = !0
      }
      return zt.extend = (tt, jt) => Md(tt, jt, zt), zt
    }

    function Hd(tt) {
      const jt = tt[nt].root,
        bt = {
          ops: {},
          refs: []
        };
      let dt = jt.changes.next;
      for (; dt;) {
        const tt = dt.changeTree;
        void 0 !== tt ? (bt.refs.push(`refId#${tt.ref[Dt]}`), tt.forEach(((tt, jt) => {
          if (tt < 0 || !jt) return;
          const dt = qt[jt];
          bt.ops[dt] || (bt.ops[dt] = 0), bt.ops[dt]++
        })), dt = dt.next) : dt = dt.next
      }
      return bt
    }
    class cd {
      static[Ct] = eb;
      static[Jt] = kb;
      [Dt];
      [lt];
      static initialize(tt) {
        Object.defineProperty(tt, nt, {
          value: new Hb(tt),
          enumerable: !1,
          writable: !0
        }), tt[lt] = []
      }
      static initializeForDecoder() {
        const tt = Object.create(this.prototype);
        return sb(tt), tt[lt] = [], tt
      }
      static reset(tt) {
        const jt = tt?.[nt];
        if (void 0 === jt || "function" !== typeof jt.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== jt.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${tt.constructor.name}) with multiple parents.`);
        tt[Rt]()
      } [Rt]() {
        const tt = this.constructor[Symbol.metadata],
          jt = tt?.[St] ?? [],
          bt = this[lt];
        for (let dt = 0; dt < jt.length; dt++) {
          const tt = bt[jt[dt]];
          tt?.[Rt]?.()
        }
        this[nt].recycle(), this[Dt] = void 0
      }
      static is(tt) {
        const jt = tt[Symbol.metadata];
        return "object" === typeof jt && null !== jt
      }
      static isSchema(tt) {
        return "function" === typeof tt?.assign
      }
      static[Qt](tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qt.ADD;
        tt.change(jt, bt)
      }
      static[Vt](tt, jt, bt) {
        const dt = tt.constructor[Symbol.metadata],
          qt = dt[jt]?.tag;
        return void 0 === bt ? void 0 === qt : void 0 === qt || (qt === nd ? bt.isChangeTreeVisible(tt[nt]) : bt.hasTagOnTree(tt[nt], qt))
      }
      constructor(tt) {
        cd.initialize(this), tt && cd.assignProps(this, tt)
      }
      assign(tt) {
        return cd.assignProps(this, tt), this
      }
      static assignProps(tt, jt) {
        const bt = tt.constructor[Symbol.metadata];
        if (bt && void 0 !== bt[Ot])
          for (let qt = 0; qt <= bt[Ot]; qt++) {
            const dt = bt[qt];
            if (!dt) continue;
            const Kt = jt[dt.name];
            void 0 !== Kt && (tt[dt.name] = Kt)
          }
        const dt = Object.keys(jt);
        for (let qt = 0; qt < dt.length; qt++) {
          const Kt = dt[qt];
          bt && void 0 !== bt[Kt] || (tt[Kt] = jt[Kt])
        }
      }
      restore(tt) {
        const jt = this.constructor[Symbol.metadata];
        for (const bt in jt) {
          const dt = jt[bt],
            qt = dt.name,
            Kt = dt.type,
            Wt = tt[qt];
          if (void 0 !== Wt && null !== Wt)
            if ("string" === typeof Kt) this[qt] = Wt;
            else if (cd.is(Kt)) {
            const tt = new Kt;
            tt.restore(Wt), this[qt] = tt
          } else if ("object" === typeof Kt) {
            const tt = Object.keys(Kt)[0],
              jt = Kt[tt];
            if ("map" === tt) {
              const tt = this[qt];
              for (const bt in Wt)
                if (cd.is(jt)) {
                  const dt = new jt;
                  dt.restore(Wt[bt]), tt.set(bt, dt)
                } else tt.set(bt, Wt[bt])
            } else if ("array" === tt) {
              const tt = this[qt];
              for (let bt = 0; bt < Wt.length; bt++)
                if (cd.is(jt)) {
                  const dt = new jt;
                  dt.restore(Wt[bt]), tt.push(dt)
                } else tt.push(Wt[bt])
            }
          }
        }
        return this
      }
      setDirty(tt, jt) {
        const bt = this.constructor[Symbol.metadata];
        this[nt].change(bt[bt[tt]].index, jt)
      }
      pauseTracking() {
        this[nt].pause()
      }
      resumeTracking() {
        this[nt].resume()
      }
      untracked(tt) {
        return this[nt].untracked(tt)
      }
      get isTrackingPaused() {
        return this[nt].paused
      }
      clone() {
        const tt = Object.create(this.constructor.prototype);
        cd.initialize(tt);
        const jt = this.constructor[Symbol.metadata];
        for (const bt in jt) {
          const dt = jt[bt].name;
          "object" === typeof this[dt] && "function" === typeof this[dt]?.clone ? tt[dt] = this[dt].clone() : tt[dt] = this[dt]
        }
        return tt
      }
      toJSON() {
        const tt = {},
          jt = this.constructor[Symbol.metadata];
        for (const bt in jt) {
          const dt = jt[bt],
            qt = dt.name;
          dt.deprecated || null === this[qt] || "undefined" === typeof this[qt] || (tt[qt] = "function" === typeof this[qt].toJSON ? this[qt].toJSON() : this[qt])
        }
        return tt
      }
      discardAllChanges() {
        this[nt].discardAll()
      } [pt](tt) {
        return this[this.constructor[Symbol.metadata][tt].name]
      } [It](tt) {
        this[this.constructor[Symbol.metadata][tt].name] = void 0
      }
      static debugRefIds(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 ? arguments[3] : void 0,
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Kt = jt ? ` - ${JSON.stringify(tt.toJSON())}` : "",
          Wt = tt[nt],
          Qt = tt[Dt],
          Ct = dt ? dt.root.refCount[Qt] : Wt.refCount,
          Jt = Ct > 1 ? ` [\xd7${Ct}]` : "";
        let Vt = `${function(tt){return new Array(tt).fill(0).map(((jt,bt)=>bt===tt-1?"\u2514\u2500 ":"   ")).join("")}(bt)}${qt}${tt.constructor.name} (refId: ${Qt})${Jt}${Kt}\n`;
        return Wt.forEachChild(((qt, Kt) => {
          let Wt = Kt;
          "number" === typeof Kt && tt.$indexes && (Wt = tt.$indexes.get(Kt) ?? Kt);
          const Dt = void 0 !== tt.forEach && void 0 !== Wt ? `["${Wt}"]: ` : "";
          Vt += this.debugRefIds(qt.ref, jt, bt + 1, dt, Dt)
        })), Vt
      }
      static debugRefIdEncodingOrder(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const bt = [],
          dt = tt[nt];
        if ("changes" === jt) {
          let tt = dt.root.changes?.next;
          for (; tt;) tt.changeTree && bt.push(tt.changeTree.ref[Dt]), tt = tt.next;
          return bt
        }
        const qt = "allFilteredChanges" === jt,
          Kt = new Set,
          Wt = tt => {
            Kt.has(tt) || (Kt.add(tt), tt.isFiltered === qt && bt.push(tt.ref[Dt]), tt.forEachChild(((tt, jt) => Wt(tt))))
          };
        return Wt(dt), bt
      }
      static debugRefIdsFromDecoder(tt) {
        return this.debugRefIds(tt.state, !1, 0, tt)
      }
      static debugChanges(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = tt[nt],
          dt = jt ? "allChanges" : "changes";
        let Kt = `${tt.constructor.name} (${tt[Dt]}) -> .${dt}:\n`;
        return jt ? bt.forEachLive((tt => {
          Kt += `- [${tt}]: ADD (${JSON.stringify(bt.getValue(Number(tt),!0))})\n`
        })) : bt.forEach(((tt, jt) => {
          tt < 0 || !jt || (Kt += `- [${tt}]: ${qt[jt]} (${JSON.stringify(bt.getValue(Number(tt),!1))})\n`)
        })), Kt
      }
    }
    Kt(cd);
    const sd = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class md {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const tt = {};
        for (const jt in this.changeTrees) tt[jt] = this.changeTrees[jt].refCount;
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
        this.types.hasFilters && (tt.flags & Sb || (tt.flags |= Sb, this.pendingFilterRefresh.push(tt)))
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
        const jt = tt.id;
        for (const bt of this.streamTrees) bt._dropView(jt)
      }
      forEachActiveView(tt) {
        for (const [jt, bt] of this.activeViews) {
          const dt = bt.deref();
          if (void 0 !== dt) tt(dt);
          else {
            this.activeViews.delete(jt);
            for (const tt of this.streamTrees) tt._dropView(jt)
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = tt, this.nextUniqueId = jt
      }
      add(tt) {
        const jt = tt.ref;
        void 0 === jt[Dt] && (sd.value = this.nextUniqueId++, Object.defineProperty(jt, Dt, sd));
        const bt = jt[Dt],
          dt = void 0 === this.changeTrees[bt];
        dt && (this.changeTrees[bt] = tt), tt.needsRestage && (tt.needsRestage = !1, tt.forEachLiveWithCtx(tt, db));
        const qt = dt ? 0 : tt.refCount;
        return tt.refCount = qt + 1, qt > 0 && this.enqueueFilterRefresh(tt), dt
      }
      remove(tt) {
        const jt = tt.refCount - 1;
        if (jt <= 0) {
          if (tt.root = void 0, delete this.changeTrees[tt.ref[Dt]], tt.isStreamCollection) {
            const jt = tt.ref;
            jt._unregister?.(), this.unregisterStream(jt)
          }
          this.removeFromQueue(tt), this.removeFromUnreliableQueue(tt), tt.refCount = 0, tt.needsRestage = !0, tt.forEachChild(((jt, bt) => {
            jt.removeParent(tt.ref) && (void 0 === jt.parentRef || jt.refCount > 0 ? this.remove(jt) : this.moveNextToParent(jt))
          }))
        } else tt.refCount = jt, this.enqueueFilterRefresh(tt), this.recursivelyMoveNextToParent(tt);
        return jt
      }
      recursivelyMoveNextToParent(tt) {
        this.moveNextToParent(tt), tt.forEachChild(((tt, jt) => this.recursivelyMoveNextToParent(tt)))
      }
      moveNextToParent(tt) {
        tt.changesNode && this._moveNextToParentInList(this.changes, tt, tt.changesNode, "changesNode"), tt.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, tt, tt.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(tt, jt, bt, dt) {
        const qt = jt.parent;
        if (!qt || !qt[nt]) return;
        const Kt = qt[nt][dt];
        Kt && Kt !== bt && (bt.position > Kt.position || (bt.prev ? bt.prev.next = bt.next : tt.next = bt.next, bt.next ? bt.next.prev = bt.prev : tt.tail = bt.prev, bt.prev = tt.tail, bt.next = void 0, tt.tail.next = bt, tt.tail = bt, bt.position = tt.nextPosition++))
      }
      enqueueChangeTree(tt) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.changesNode) || (tt.changesNode = this._appendToList(this.changes, tt))
      }
      enqueueUnreliable(tt) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.unreliableChangesNode) || (tt.unreliableChangesNode = this._appendToList(this.unreliableChanges, tt))
      }
      _appendToList(tt, jt) {
        const bt = this._nodePool;
        let dt;
        return bt.length > 0 ? (dt = bt.pop(), dt.changeTree = jt, dt.next = void 0, dt.prev = void 0) : dt = {
          changeTree: jt,
          next: void 0,
          prev: void 0,
          position: 0
        }, tt.next ? (dt.prev = tt.tail, tt.tail.next = dt, tt.tail = dt) : (tt.nextPosition = 0, tt.next = dt, tt.tail = dt), dt.position = tt.nextPosition++, dt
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
      _removeNode(tt, jt, bt, dt) {
        return !(!bt || bt.changeTree !== jt) && (bt.prev ? bt.prev.next = bt.next : tt.next = bt.next, bt.next ? bt.next.prev = bt.prev : tt.tail = bt.prev, jt[dt] = void 0, this.releaseNode(bt), !0)
      }
    }

    function ed(tt, jt) {
      if (-1 === jt || jt >= tt.length) return !1;
      const bt = tt.length - 1;
      for (let dt = jt; dt < bt; dt++) tt[dt] = tt[dt + 1];
      return tt.length = bt, !0
    }

    function Ud(tt, jt, bt) {
      const dt = ~bt,
        qt = tt.changeTrees;
      for (const Kt in qt) {
        const tt = qt[Kt],
          bt = tt.visibleViews;
        void 0 !== bt && jt < bt.length && (bt[jt] &= dt);
        const Wt = tt.subscribedViews;
        void 0 !== Wt && jt < Wt.length && (Wt[jt] &= dt);
        const Dt = tt.tagViews;
        void 0 !== Dt && Dt.forEach((tt => {
          jt < tt.length && (tt[jt] &= dt)
        }))
      }
    }
    const Gd = new FinalizationRegistry((tt => {
      let {
        root: jt,
        id: bt,
        slot: dt,
        bit: qt
      } = tt;
      Ud(jt, dt, qt), jt.activeViews.delete(bt);
      for (const Kt of jt.streamTrees) Kt._dropView(bt);
      jt.releaseViewId(bt)
    }));

    function xd(tt) {
      if (void 0 === tt) return "undefined";
      if (null === tt) return "null";
      const jt = typeof tt;
      return "string" === jt ? JSON.stringify(tt.length > 30 ? `${tt.slice(0,30)}\u2026` : tt) : "object" !== jt && "function" !== jt ? `${jt} ${String(tt)}` : Array.isArray(tt) ? `Array(${tt.length})` : tt.constructor?.name ?? "Object"
    }
    class hd {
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
        void 0 === this._root && (this._root = tt, this.id = tt.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), tt.registerView(this), Gd.register(this, {
          root: tt,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), Ud(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Gd.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(tt) {
        const jt = tt.visibleViews,
          bt = this._slot;
        return void 0 !== jt && bt < jt.length && 0 !== (jt[bt] & this._bit)
      }
      markVisible(tt) {
        const jt = this._slot;
        let bt = tt.visibleViews;
        for (void 0 === bt && (bt = tt.visibleViews = []); bt.length <= jt;) bt.push(0);
        bt[jt] |= this._bit
      }
      unmarkVisible(tt) {
        const jt = tt.visibleViews;
        if (void 0 === jt) return;
        const bt = this._slot;
        bt < jt.length && (jt[bt] &= ~this._bit)
      }
      isSubscribed(tt) {
        const jt = tt.subscribedViews,
          bt = this._slot;
        return void 0 !== jt && bt < jt.length && 0 !== (jt[bt] & this._bit)
      }
      _setSubscribed(tt) {
        const jt = this._slot;
        let bt = tt.subscribedViews;
        for (void 0 === bt && (bt = tt.subscribedViews = []); bt.length <= jt;) bt.push(0);
        bt[jt] |= this._bit
      }
      _clearSubscribed(tt) {
        const jt = tt.subscribedViews;
        if (void 0 === jt) return;
        const bt = this._slot;
        bt < jt.length && (jt[bt] &= ~this._bit)
      }
      hasTagOnTree(tt, jt) {
        const bt = tt.tagViews;
        if (void 0 === bt) return !1;
        const dt = this._slot,
          qt = this._bit;
        for (let Kt = jt; 0 !== Kt; Kt &= Kt - 1) {
          const tt = bt.get(Kt & -Kt);
          if (void 0 !== tt && dt < tt.length && 0 !== (tt[dt] & qt)) return !0
        }
        return !1
      }
      addTag(tt, jt) {
        if (jt === nd) return;
        let bt = tt.tagViews;
        void 0 === bt && (bt = tt.tagViews = new Map);
        const dt = this._slot,
          qt = this._bit;
        for (let Kt = jt; Kt > 0; Kt &= Kt - 1) {
          const tt = Kt & -Kt;
          let jt = bt.get(tt);
          for (void 0 === jt && (jt = [], bt.set(tt, jt)); jt.length <= dt;) jt.push(0);
          jt[dt] |= qt
        }
      }
      removeTag(tt, jt) {
        if (jt === nd) return;
        const bt = tt.tagViews;
        if (void 0 === bt) return;
        const dt = this._slot,
          qt = ~this._bit;
        for (let Kt = jt; Kt > 0; Kt &= Kt - 1) {
          const tt = bt.get(Kt & -Kt);
          void 0 !== tt && dt < tt.length && (tt[dt] &= qt)
        }
      }
      removeAllTagsOnTree(tt) {
        const jt = tt.tagViews;
        if (void 0 === jt) return;
        const bt = this._slot,
          dt = ~this._bit;
        jt.forEach((tt => {
          bt < tt.length && (tt[bt] &= dt)
        }))
      }
      add(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nd,
          bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(tt, jt, bt, !1)
      }
      _addImmediate(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nd;
        this._add(tt, jt, !0, !0)
      }
      _add(tt, jt, bt, dt) {
        const Kt = tt?.[nt];
        if (!Kt) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${xd(tt)}`), !1;
        const Wt = Kt.parent;
        if (!Wt && 0 !== tt[Dt]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Kt.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Kt.root && this._bindRoot(Kt.root);
        const Qt = Wt?.[nt];
        if (!dt && Qt?.isStreamCollection) return sj(Wt, this.id, Kt.parentIndex), !0;
        const Ct = tt.constructor[Symbol.metadata],
          Jt = this.isVisible(Kt);
        if (!this.iterable || !bt || Jt && -1 !== this.items.indexOf(tt) || this.items.push(tt), this.markVisible(Kt), bt && Wt && this.addParentOf(Kt, jt), !dt && Kt.isStreamCollection) return !0;
        if (jt === nd && Kt.isNew) return this._markSubtreeVisible(Kt, jt), !1;
        let Vt = this.changes.get(tt[Dt]);
        void 0 === Vt && (Vt = new Map, this.changes.set(tt[Dt], Vt));
        let pt = !1;
        const It = Kt.encDescriptor.tags;
        if (Kt.forEachChild(((tt, bt) => {
            const dt = It[bt];
            if (void 0 !== dt) {
              if (!(dt === nd || jt !== nd && 0 !== (dt & jt))) return
            }
            this.add(tt.ref, jt, !1) && (pt = !0)
          })), jt !== nd) {
          this.addTag(Kt, jt);
          const tt = Ct?.[Ht];
          if (void 0 !== tt)
            for (let bt = jt; bt > 0; bt &= bt - 1) tt[bt & -bt]?.forEach((tt => {
              Kt.getChange(tt) !== qt.DELETE && Vt.set(tt, qt.ADD)
            }))
        }
        if ((jt === nd || !Jt) && (!Kt.isNew || pt))
          if (Kt.isArray && "string" !== typeof Kt.refTarget[ot]) Kt.refTarget.items.length > 0 && (Vt.set(-1, qt.ADD), pt = !0);
          else {
            const tt = Kt.encDescriptor.tags;
            Kt.forEachLive((bt => {
              const dt = tt[bt];
              (void 0 === dt || dt === nd || jt !== nd && 0 !== (dt & jt)) && (Vt.set(bt, qt.ADD), pt = !0)
            }))
          } return pt
      }
      _markSubtreeVisible(tt, jt) {
        const bt = tt.encDescriptor.tags;
        tt.forEachChild(((tt, dt) => {
          const qt = bt[dt];
          if (void 0 !== qt) {
            if (!(qt === nd || jt !== nd && 0 !== (qt & jt))) return
          }
          tt.isNew ? (this.markVisible(tt), this._markSubtreeVisible(tt, jt)) : this._add(tt.ref, jt, !1, !1)
        }))
      }
      addParentOf(tt, jt) {
        const bt = tt.parent[nt],
          dt = tt.parentIndex;
        this.isVisible(bt) || this.markVisible(bt);
        const Kt = bt.parent?.[nt];
        if (Kt && this.addParentOf(bt, jt), bt.hasFilteredFields && bt.getChange(dt) !== qt.DELETE) {
          let Kt = this.changes.get(bt.ref[Dt]);
          void 0 === Kt && (Kt = new Map, this.changes.set(bt.ref[Dt], Kt));
          const Wt = bt.encDescriptor.tags[dt];
          void 0 !== Wt && Wt !== nd && 0 !== (Wt & jt) && this.addTag(bt, jt), Kt.set(bt.isArray ? tt : dt, qt.ADD)
        }
      }
      _touchAncestorsOf(tt) {
        let jt = tt.parent?.[nt];
        if (void 0 === jt) return;
        const bt = [];
        for (; void 0 !== jt;) {
          if (jt.hasFilteredFields) {
            const tt = jt.ref[Dt];
            if (this.changes.has(tt)) break;
            bt.push(jt)
          }
          jt = jt.parent?.[nt]
        }
        for (let dt = bt.length - 1; dt >= 0; dt--) this.changes.set(bt[dt].ref[Dt], new Map)
      }
      remove(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nd,
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = tt?.[nt];
        if (!dt) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${xd(tt)}`), this;
        const Kt = dt.parent?.[nt];
        if (Kt?.isStreamCollection) return this.unmarkVisible(dt), this.iterable && !bt && ed(this.items, this.items.indexOf(tt)),
          function(tt, jt, bt, dt, Kt) {
            const Wt = tt._stream;
            if (void 0 === Wt) return !1;
            const Dt = Wt.pendingByView.get(jt);
            if (Dt?.has(dt)) return Dt.delete(dt), !1;
            const Qt = Wt.sentByView.get(jt);
            if (Qt?.has(dt)) {
              Qt.delete(dt);
              let tt = Kt.get(bt);
              return void 0 === tt && (tt = new Map, Kt.set(bt, tt)), tt.set(dt, qt.DELETE), !0
            }
          }(dt.parent, this.id, dt.parent[Dt], dt.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(dt), this;
        if (dt.isStreamCollection) {
          this.unmarkVisible(dt), this.iterable && !bt && ed(this.items, this.items.indexOf(tt));
          const jt = dt.ref,
            Kt = jt._stream;
          if (void 0 !== Kt) {
            Kt.pendingByView.get(this.id)?.clear();
            const tt = Kt.sentByView.get(this.id);
            if (void 0 !== tt && tt.size > 0) {
              const bt = jt[Dt];
              let dt = this.changes.get(bt);
              void 0 === dt && (dt = new Map, this.changes.set(bt, dt));
              for (const jt of tt) dt.set(jt, qt.DELETE);
              tt.clear()
            }
          }
          return this
        }
        this.unmarkVisible(dt), this.iterable && !bt && ed(this.items, this.items.indexOf(tt));
        const Wt = dt.ref,
          Qt = Wt.constructor[Symbol.metadata],
          Ct = Wt[Dt];
        this._touchAncestorsOf(dt);
        let Jt = this.changes.get(Ct);
        if (void 0 === Jt && (Jt = new Map, this.changes.set(Ct, Jt)), jt === nd) {
          const tt = dt.parent;
          if (tt && !Lj.isValidInstance(tt) && dt.isFiltered) {
            const jt = Kt.isArray ? dt : dt.parentIndex,
              bt = tt[Dt];
            let Wt = this.changes.get(bt);
            void 0 === Wt ? (Wt = new Map, this.changes.set(bt, Wt)) : Wt.get(jt) === qt.ADD && this._dropPendingEntries(dt), Wt.set(jt, qt.DELETE), this._recursiveDeleteVisibleChangeTree(dt)
          } else Qt?.[Mt]?.forEach((tt => this._removeViewField(dt, Jt, tt)))
        } else {
          const tt = Qt?.[Ht];
          if (void 0 !== tt)
            for (let bt = jt; bt > 0; bt &= bt - 1) tt[bt & -bt]?.forEach((tt => this._removeViewField(dt, Jt, tt)))
        }
        return void 0 === jt ? this.removeAllTagsOnTree(dt) : this.removeTag(dt, jt), this
      }
      has(tt) {
        return this.isVisible(tt[nt])
      }
      hasTag(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nd;
        return this.hasTagOnTree(tt[nt], jt)
      }
      subscribe(tt, jt) {
        const bt = tt?.[nt];
        if (!bt) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${xd(tt)}`), this;
        if (void 0 === this._root && void 0 !== bt.root && this._bindRoot(bt.root), void 0 !== jt)
          if (bt.isStreamCollection) {
            const bt = Oj(tt);
            null === jt ? bt.priorityByView?.delete(this.id) : (bt.priorityByView ??= new Map).set(this.id, jt)
          } else {
            const jt = tt?.constructor?.name ?? "collection",
              dt = bt.parent;
            if (void 0 === dt) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${jt} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const tt = dt?.constructor?.[Symbol.metadata]?.[bt.parentIndex]?.name,
                qt = tt ? `${dt.constructor.name}#${tt}` : jt;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${qt} is a ${jt}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(bt)) return this;
        const dt = void 0 !== bt.parent && !this.isVisible(bt);
        if (dt ? (this.addParentOf(bt, nd), this._add(tt, nd, !1, !1)) : this.markVisible(bt), this._setSubscribed(bt), bt.isStreamCollection) {
          const jt = tt;
          bt.forEachChild(((tt, bt) => {
            sj(jt, this.id, bt)
          }))
        } else dt || bt.forEachChild((tt => {
          this.markVisible(tt)
        }));
        return this
      }
      unsubscribe(tt) {
        const jt = tt?.[nt];
        if (!jt) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${xd(tt)}`), this;
        if (!this.isSubscribed(jt)) return this;
        this._clearSubscribed(jt);
        const bt = jt.ref[Dt];
        if (jt.isStreamCollection) {
          const jt = tt._stream;
          if (void 0 !== jt) {
            jt.pendingByView.get(this.id)?.clear();
            const tt = jt.sentByView.get(this.id);
            if (void 0 !== tt && tt.size > 0) {
              let jt = this.changes.get(bt);
              void 0 === jt && (jt = new Map, this.changes.set(bt, jt));
              for (const bt of tt) jt.set(bt, qt.DELETE);
              tt.clear()
            }
          }
        } else {
          const tt = jt.isArray;
          let dt = this.changes.get(bt);
          jt.forEachChild(((jt, Kt) => {
            void 0 === dt && (dt = new Map, this.changes.set(bt, dt)), dt.set(tt ? jt : Kt, qt.DELETE), this.unmarkVisible(jt)
          }))
        }
        return this.unmarkVisible(jt), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let tt = 0, jt = this.items.length; tt < jt; tt++) this.remove(this.items[tt], nd, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(tt) {
        let jt = this.isVisible(tt);
        if (!jt && tt.isVisibilitySharedWithParent)
          if (this.isVisible(tt.parent[nt])) this.markVisible(tt), jt = !0;
          else
            for (let bt = tt.extraParents; void 0 !== bt; bt = bt.next) {
              const dt = bt.ref[nt];
              if (dt.isFiltered && this.isVisible(dt)) {
                this.markVisible(tt), jt = !0;
                break
              }
            }
        return jt
      }
      _recursiveDeleteVisibleChangeTree(tt) {
        tt.forEachChild((tt => {
          this.unmarkVisible(tt), this._recursiveDeleteVisibleChangeTree(tt)
        }))
      }
      _dropPendingEntries(tt) {
        this.changes.delete(tt.ref[Dt]), tt.forEachChild((tt => this._dropPendingEntries(tt)))
      }
      _removeViewField(tt, jt, bt) {
        const dt = jt.get(bt) === qt.ADD;
        jt.set(bt, qt.DELETE);
        const Kt = tt.ref[tt.encDescriptor.names[bt]],
          Wt = Kt?.[nt];
        Wt && (this.unmarkVisible(Wt), this._recursiveDeleteVisibleChangeTree(Wt), dt && this._dropPendingEntries(Wt))
      }
    }

    function Zd(tt) {
      tt.structSwitchEmitted || (tt.shouldEmitSwitch && (tt.buffer[tt.it.offset++] = 255, bj.number(tt.buffer, tt.ref[Dt], tt.it)), tt.structSwitchEmitted = !0)
    }

    function Pd(tt, jt) {
      Xd(tt, jt, qt.ADD)
    }

    function ud(tt, jt) {
      if (jt._fullSyncGen === tt.gen) return;
      jt._fullSyncGen = tt.gen;
      if (!tt.hasView || tt.view.isChangeTreeVisible(jt)) {
        const bt = jt.encDescriptor;
        tt.changeTree = jt, tt.ref = jt.ref, tt.encoder = bt.encoder, tt.filter = bt.filter, tt.metadata = bt.metadata, tt.treeIsFiltered = jt.isFiltered, tt.isSchema = bt.isSchema, tt.filterBitmask = bt.filterBitmask, tt.tags = bt.tags, tt.structSwitchEmitted = !1, tt.shouldEmitSwitch = tt.hasView || tt.it.offset > tt.initialOffset || jt !== tt.rootChangeTree, jt.isArray && jt.collDirty.size > 0 && (jt.flags |= 512), Kb(jt, tt, Pd)
      }
      rb(jt, tt, gd)
    }

    function gd(tt, jt, bt) {
      ud(tt, jt)
    }

    function Xd(tt, jt, bt) {
      if (jt < 0) {
        if (tt.treeIsFiltered !== tt.emitFiltered) return;
        return Zd(tt), void(tt.buffer[tt.it.offset++] = 255 & Math.abs(jt))
      }
      if ((tt.isSchema ? tt.treeIsFiltered || (jt < 32 ? 0 !== (tt.filterBitmask & 1 << jt) : void 0 !== tt.tags[jt]) : tt.treeIsFiltered) !== tt.emitFiltered) return;
      const dt = tt.isEncodeAll ? qt.ADD : bt;
      void 0 !== dt && (void 0 === tt.filter || tt.filter(tt.ref, jt, tt.view)) && (Zd(tt), tt.encoder(tt.self, tt.buffer, tt.changeTree, jt, dt, tt.it, tt.isEncodeAll, tt.hasView, tt.metadata))
    }

    function Ed(tt, jt) {
      const bt = new Uint8Array(tt.length + jt.length);
      return bt.set(tt, 0), bt.set(jt, tt.length), bt
    }
    class Fd {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Fd.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(tt, jt) {
        this.context = Pj.cache(tt.constructor), this.root = jt ?? new md(this.context), this.setState(tt)
      }
      setState(tt) {
        this.state = tt, this.state[nt].setRoot(this.root)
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
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.offset;
        return this._encodeChannel(tt, jt, bt, dt, !1)
      }
      encodeUnreliable() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.offset;
        return this._encodeChannel(tt, jt, bt, dt, !0)
      }
      _encodeChannel(tt, jt, bt, dt, qt) {
        this.root.pendingFilterRefresh.length > 0 && Db(this.root);
        const Kt = void 0 !== jt,
          Wt = this.state[nt],
          Dt = this._encodeCtx;
        Dt.self = this, Dt.buffer = bt, Dt.it = tt, Dt.view = jt, Dt.isEncodeAll = !1, Dt.hasView = Kt, Dt.emitFiltered = Kt;
        let Qt = qt ? this.root.unreliableChanges : this.root.changes;
        for (; Qt = Qt.next;) {
          const bt = Qt.changeTree;
          if (Kt && !jt.isChangeTreeVisible(bt)) continue;
          const Ct = qt ? bt.unreliableRecorder : bt;
          if (!Ct || !Ct.has()) continue;
          const Jt = bt.encDescriptor;
          Dt.changeTree = bt, Dt.ref = bt.ref, Dt.encoder = Jt.encoder, Dt.filter = Jt.filter, Dt.metadata = Jt.metadata, Dt.treeIsFiltered = bt.isFiltered, Dt.isSchema = Jt.isSchema, Dt.filterBitmask = Jt.filterBitmask, Dt.tags = Jt.tags, Dt.structSwitchEmitted = !1, Dt.isRootTree = bt === Wt, Dt.shouldEmitSwitch = Kt || tt.offset > dt || !Dt.isRootTree, Ct.forEachWithCtx(Dt, Xd)
        }
        return qt || Kt || !this._isStreamBroadcastMode || this._emitStreamBroadcast(bt, tt), tt.offset > bt.byteLength ? (bt = this._resizeBuffer(bt, tt.offset), tt.offset = dt, this._encodeChannel(tt, jt, bt, dt, qt)) : bt.subarray(0, tt.offset)
      }
      encodeFullSync(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.offset;
        this.root.pendingFilterRefresh.length > 0 && Db(this.root);
        const Kt = void 0 !== dt,
          Wt = this.state[nt],
          Dt = this._encodeCtx;
        return Dt.self = this, Dt.buffer = jt, Dt.it = tt, Dt.view = dt, Dt.isEncodeAll = !0, Dt.hasView = Kt, Dt.emitFiltered = bt, Dt.gen = ++this._fullSyncGen, Dt.initialOffset = qt, Dt.rootChangeTree = Wt, ud(Dt, Wt), tt.offset > jt.byteLength ? (jt = this._resizeBuffer(jt, tt.offset), tt.offset = qt, this.encodeFullSync(tt, jt, bt, dt, qt)) : jt.subarray(0, tt.offset)
      }
      _resizeBuffer(tt, jt) {
        const bt = Math.ceil(jt / Fd.BUFFER_SIZE) * Fd.BUFFER_SIZE,
          dt = new Uint8Array(bt);
        return dt.set(tt), tt === this.sharedBuffer && (this.sharedBuffer = dt), dt
      }
      encodeAll() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(tt, jt, !1)
      }
      encodeAllView(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const qt = bt.offset;
        return dt = this.encodeFullSync(bt, dt, !0, tt, qt), Ed(dt.subarray(0, jt), dt.subarray(qt, bt.offset))
      }
      ensureCapacity(tt, jt) {
        if (jt + Fd.BUFFER_SIZE <= tt.byteLength) return tt;
        const bt = Math.ceil((jt + Fd.BUFFER_SIZE) / Fd.BUFFER_SIZE) * Fd.BUFFER_SIZE,
          dt = new Uint8Array(bt);
        return dt.set(tt.subarray(0, jt)), tt === this.sharedBuffer && (this.sharedBuffer = dt), dt
      }
      encodeView(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Kt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Wt = bt.offset;
        this._emitStreamPriority(tt);
        for (const Qt of tt.changes.keys()) {
          const jt = tt.changes.get(Qt),
            Kt = this.root.changeTrees[Qt];
          if (void 0 === Kt) {
            tt.changes.delete(Qt);
            continue
          }
          if (0 === jt.size) continue;
          const Wt = Kt.encDescriptor,
            Ct = Wt.encoder,
            Jt = Wt.metadata,
            Vt = Kt.ref,
            It = Kt.refTarget;
          dt = this.ensureCapacity(dt, bt.offset), dt[bt.offset++] = 255, bj.number(dt, Vt[Dt], bt);
          for (const [Qt, Tt] of jt) {
            let jt;
            if (-1 === Qt) {
              const tt = It.tmpItems,
                jt = It.deletedIndexes;
              for (let Wt = 0; Wt < tt.length; Wt++) void 0 !== tt[Wt] && !0 !== jt[Wt] && Ct(this, dt, Kt, Wt, qt.ADD, bt, !1, !0, Jt);
              continue
            }
            if ("number" === typeof Qt) jt = Qt;
            else {
              const bt = Qt.indexInParent(Vt);
              if (void 0 === bt) continue;
              if (jt = bt, Tt === qt.ADD && Kt.getChange(jt) === qt.DELETE) {
                tt.changes.delete(Qt.ref[Dt]);
                continue
              }
            }
            Ct(this, dt, Kt, jt, void 0 !== It[pt](jt) && Tt || qt.DELETE, bt, !1, !0, Jt)
          }
        }
        return tt.changes.clear(), dt = this.encode(bt, tt, dt), Kt ? Ed(dt.subarray(0, jt), dt.subarray(Wt, bt.offset)) : dt.subarray(Wt, bt.offset)
      }
      encodeUnreliableView(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const qt = bt.offset;
        return dt = this.encodeUnreliable(bt, tt, dt, qt), Ed(dt.subarray(0, jt), dt.subarray(qt, bt.offset))
      }
      _emitStreamBroadcast(tt, jt) {
        const bt = this.root.streamTrees;
        for (const dt of bt) {
          const bt = dt,
            Kt = bt[nt],
            Wt = bt[Dt];
          if (void 0 === Wt) continue;
          const Qt = bt._stream,
            Ct = Qt.broadcastDeletes,
            Jt = Qt.broadcastPending,
            Vt = Qt.sentBroadcast,
            It = Ct.size > 0,
            Tt = Jt.size > 0,
            ot = Kt.encDescriptor,
            rt = ot.encoder,
            it = ot.metadata;
          if (It || Tt) {
            if (tt[jt.offset++] = 255, bj.number(tt, Wt, jt), It) {
              for (const bt of Ct) rt(this, tt, Kt, bt, qt.DELETE, jt, !1, !1, it);
              Ct.clear()
            }
            const dt = Qt.maxPerTick,
              Tt = [];
            let ot = 0;
            const Rt = [];
            for (const Wt of Jt) {
              if (ot >= dt) break;
              const Dt = bt[pt](Wt);
              void 0 !== Dt ? (rt(this, tt, Kt, Wt, qt.ADD, jt, !1, !1, it), Vt.add(Wt), Tt.push(Dt), Rt.push(Wt), ot++) : Rt.push(Wt)
            }
            for (const tt of Rt) Jt.delete(tt);
            for (const bt of Tt) {
              const dt = bt[nt];
              if (void 0 === dt) continue;
              const Kt = bt[Dt];
              if (void 0 === Kt) continue;
              tt[jt.offset++] = 255, bj.number(tt, Kt, jt);
              const Wt = dt.encDescriptor,
                Qt = Wt.encoder,
                Ct = Wt.metadata;
              dt.forEachLive((bt => {
                Lj.hasUnreliableAtIndex(Ct, bt) || Qt(this, tt, dt, bt, qt.ADD, jt, !1, !1, Ct)
              }))
            }
          }
          for (const dt of Vt) {
            const qt = bt[pt](dt);
            if (void 0 === qt) continue;
            const Kt = qt[nt];
            if (void 0 === Kt || !Kt.has()) continue;
            const Wt = qt[Dt];
            if (void 0 === Wt) continue;
            tt[jt.offset++] = 255, bj.number(tt, Wt, jt);
            const Qt = Kt.encDescriptor,
              Ct = Qt.encoder,
              Jt = Qt.metadata;
            Kt.forEach(((bt, dt) => {
              bt < 0 || Lj.hasUnreliableAtIndex(Jt, bt) || Ct(this, tt, Kt, bt, dt, jt, !1, !1, Jt)
            }))
          }
        }
      }
      _emitStreamPriority(tt) {
        const jt = this.root.streamTrees;
        if (0 === jt.size) return;
        const bt = tt.id;
        for (const dt of jt) {
          const jt = dt,
            Kt = jt._stream,
            Wt = Kt.pendingByView.get(bt);
          if (void 0 === Wt || 0 === Wt.size) continue;
          const Qt = Kt.priorityByView?.get(bt),
            Ct = void 0 !== Qt,
            Jt = Kt.priority,
            Vt = Kt.maxPerTick,
            It = [],
            Tt = [];
          if (Ct || void 0 !== Jt) {
            const bt = [],
              dt = [];
            let qt = 0;
            for (const Kt of Wt) {
              const Wt = jt[pt](Kt);
              if (void 0 === Wt) {
                Tt.push(Kt);
                continue
              }
              const Dt = Ct ? Qt(Wt) : Jt(tt, Wt);
              if (qt < Vt) {
                let tt = qt++;
                for (; tt > 0 && dt[tt - 1] < Dt;) dt[tt] = dt[tt - 1], bt[tt] = bt[tt - 1], tt--;
                dt[tt] = Dt, bt[tt] = Kt
              } else if (Dt > dt[Vt - 1]) {
                let tt = Vt - 1;
                for (; tt > 0 && dt[tt - 1] < Dt;) dt[tt] = dt[tt - 1], bt[tt] = bt[tt - 1], tt--;
                dt[tt] = Dt, bt[tt] = Kt
              }
            }
            for (let tt = 0; tt < qt; tt++) It.push(bt[tt])
          } else
            for (const tt of Wt) {
              if (It.length >= Vt) break;
              It.push(tt)
            }
          for (const tt of Tt) Wt.delete(tt);
          const ot = It.length;
          let rt = Kt.sentByView.get(bt);
          void 0 === rt && (rt = new Set, Kt.sentByView.set(bt, rt));
          for (let bt = 0; bt < ot; bt++) {
            const dt = It[bt],
              Kt = jt[pt](dt);
            if (void 0 === Kt) {
              Wt.delete(dt);
              continue
            }
            tt._addImmediate(Kt);
            const Qt = Kt[nt];
            if (void 0 !== Qt) {
              const jt = Kt[Dt];
              let bt = tt.changes.get(jt);
              void 0 === bt && (bt = new Map, tt.changes.set(jt, bt));
              const dt = Qt.metadata;
              Qt.forEachLive((tt => {
                Lj.hasUnreliableAtIndex(dt, tt) || bt.set(tt, qt.ADD)
              }))
            }
            Wt.delete(dt), rt.add(dt)
          }
        }
      }
      discardChanges() {
        const tt = this.root.changes;
        let jt = tt.next;
        const bt = this.root;
        for (; jt;) {
          const tt = jt.next;
          jt.changeTree.endEncode(), bt.releaseNode(jt), jt = tt
        }
        tt.next = void 0, tt.tail = void 0
      }
      discardUnreliableChanges() {
        const tt = this.root.unreliableChanges;
        let jt = tt.next;
        const bt = this.root;
        for (; jt;) {
          const tt = jt.next;
          jt.changeTree.endEncodeUnreliable(), bt.releaseNode(jt), jt = tt
        }
        tt.next = void 0, tt.tail = void 0
      }
      tryEncodeTypeId(tt, jt, bt, dt) {
        const qt = this.context.getTypeId(jt),
          Kt = this.context.getTypeId(bt);
        void 0 !== Kt ? qt !== Kt && (tt[dt.offset++] = 213, bj.number(tt, Kt, dt)) : console.warn(`@colyseus/schema WARNING: Class "${bt.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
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
        const jt = 0 === tt.activeViews.size;
        for (const bt of tt.streamTrees)
          if (jt ? cj(bt) : Hj(bt, tt)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class yd extends Error {
      constructor(tt) {
        super(tt), this.name = "DecodingWarning"
      }
    }
    const Ld = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class kd {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(tt, jt), void 0 === jt[Dt] ? (Ld.value = tt, Object.defineProperty(jt, Dt, Ld)) : jt[Dt] !== tt && (jt[Dt] = tt), bt && (this.refCount[tt] = (this.refCount[tt] || 0) + 1), this.deletedRefs.has(tt) && this.deletedRefs.delete(tt)
      }
      removeRef(tt) {
        const jt = this.refCount[tt];
        if (void 0 !== jt)
          if (0 !== jt)(this.refCount[tt] = jt - 1) <= 0 && this.deletedRefs.add(tt);
          else try {
            const jt = this.refs.get(tt);
            throw new yd(`trying to remove refId '${tt}' with 0 refCount (${jt.constructor.name}: ${JSON.stringify(jt)})`)
          } catch (aq) {
            console.warn(aq)
          } else try {
            throw new yd("trying to remove refId that doesn't exist: " + tt)
          } catch (aq) {
            console.warn(aq)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((tt => {
          if (this.refCount[tt] > 0) return;
          const jt = this.refs.get(tt),
            bt = jt.constructor[Symbol.metadata];
          if (null != bt)
            for (const dt in bt) {
              const tt = jt[bt[dt].name];
              if ("object" === typeof tt && tt) {
                const jt = tt[Dt];
                void 0 === jt || this.deletedRefs.has(jt) || this.removeRef(jt)
              }
            } else "function" === typeof jt[ot] && Array.from(jt.values()).forEach((tt => {
              const jt = tt[Dt];
              void 0 === jt || this.deletedRefs.has(jt) || this.removeRef(jt)
            }));
          this.refs.delete(tt), delete this.refCount[tt], delete this.callbacks[tt]
        })), this.deletedRefs.clear()
      }
      addCallback(tt, jt, bt) {
        if (void 0 === tt) {
          const tt = "number" === typeof jt ? qt[jt] : jt;
          throw new Error(`Can't addCallback on '${tt}' (refId is undefined)`)
        }
        return this.callbacks[tt] || (this.callbacks[tt] = {}), this.callbacks[tt][jt] || (this.callbacks[tt][jt] = []), this.callbacks[tt][jt].push(bt), () => this.removeCallback(tt, jt, bt)
      }
      removeCallback(tt, jt, bt) {
        const dt = this.callbacks?.[tt]?.[jt]?.indexOf(bt);
        void 0 !== dt && -1 !== dt && ed(this.callbacks[tt][jt], dt)
      }
    }
    class fd {
      context;
      state;
      root;
      currentRefId = 0;
      rG;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(tt, jt) {
        this.setState(tt), this.context = jt || new Pj(tt.constructor)
      }
      setState(tt) {
        this.state = tt, this.root = new kd, this.root.addRef(0, tt)
      }
      decode(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const qt = void 0 !== this.rG ? [] : null,
          Kt = this.root,
          Wt = tt.byteLength;
        let Dt = bt.constructor[Jt];
        for (this.currentRefId = 0; jt.offset < Wt;) {
          if (tt[jt.offset] == dt) {
            jt.offset++, bt[zt]?.();
            const dt = Rj.number(tt, jt),
              qt = Kt.refs.get(dt);
            qt ? (bt = qt, Dt = bt.constructor[Jt], this.currentRefId = dt) : (console.error(`"refId" not found: ${dt}`, {
              previousRef: bt,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(tt, jt, Wt));
            continue
          } - 1 !== Dt(this, tt, jt, bt, qt) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(tt, jt, Wt))
        }
        return bt[zt]?.(), null !== this.resyncVisited && function(tt, jt) {
          tt.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Pb(tt, tt.state, new Set, jt)
        }(this, qt), null !== qt && this.rG?.(qt), Kt.garbageCollectDeletedRefs(), qt
      }
      decodeResync(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(tt, jt)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(tt, jt, bt) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const qt = {
          offset: jt.offset
        };
        for (; jt.offset < bt && (tt[jt.offset] !== dt || (qt.offset = jt.offset + 1, !this.root.refs.has(Rj.number(tt, qt))));) jt.offset++
      }
      getInstanceType(tt, jt, bt) {
        let dt;
        if (213 === tt[jt.offset]) {
          jt.offset++;
          const bt = Rj.number(tt, jt);
          dt = this.context.get(bt)
        }
        return dt || bt
      }
      createInstanceOfType(tt) {
        return tt.initializeForDecoder()
      }
      removeChildRefs(tt, jt) {
        const bt = "string" !== typeof tt[ot],
          dt = tt[Dt];
        tt.forEach(((Kt, Wt) => {
          jt?.push({
            ref: tt,
            refId: dt,
            op: qt.DELETE,
            field: Wt,
            value: void 0,
            previousValue: Kt
          }), bt && this.root.removeRef(Kt[Dt])
        }))
      }
    }
    const wd = Md({
        min: Td.float64(),
        max: Td.float64(),
        bits: Td.uint8(),
        mode: Td.uint8()
      }, "QuantizedDescriptor"),
      Ad = Md({
        name: Td.string(),
        type: Td.string(),
        referencedType: Td.number(),
        childPrimitive: Td.string(),
        quantized: Td.ref(wd).optional()
      }, "ReflectionField"),
      tq = Md({
        id: Td.number(),
        extendsId: Td.number(),
        fields: Td.array(Ad)
      }, "ReflectionType"),
      jq = Md({
        types: Td.array(tq),
        rootType: Td.number()
      }, "Reflection");

    function bq(tt) {
      const jt = tt.root,
        bt = jt.callbacks,
        dt = new WeakMap;
      let Kt;

      function Wt(tt, bt) {
        let Ct = bt.instance?.constructor[Symbol.metadata] || tt,
          Jt = bt.instance && "function" === typeof bt.instance.forEach || tt && !cd.is(tt);
        if (Ct && !Jt) {
          const tt = function(tt, qt, Wt, Qt) {
            return Qt && void 0 !== bt.instance[qt] && !dt.has(Kt) && Wt(bt.instance[qt], void 0), jt.addCallback(tt[Dt], qt, Wt)
          };
          return new Proxy({
            listen: function(jt, qt) {
              let Wt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (bt.instance) return tt(bt.instance, jt, qt, Wt);
              {
                let Dt = () => {};
                return bt.onInstanceAvailable(((bt, Qt) => {
                  Dt = tt(bt, jt, qt, Wt && Qt && !dt.has(Kt))
                })), () => Dt()
              }
            },
            onChange: function(tt) {
              return jt.addCallback(bt.instance[Dt], qt.REPLACE, tt)
            },
            bindTo: function(tt, dt) {
              return dt || (dt = Object.keys(Ct).map((tt => Ct[tt].name))), jt.addCallback(bt.instance[Dt], qt.REPLACE, (() => {
                dt.forEach((jt => tt[jt] = bt.instance[jt]))
              }))
            }
          }, {
            get(tt, jt) {
              const dt = Ct[Ct[jt]];
              if (dt) {
                const tt = bt.instance?.[jt],
                  qt = dt => {
                    const qt = Qt(bt.instance).listen(jt, ((tt, jt) => {
                      dt(tt, !1), qt?.()
                    }), !1);
                    void 0 !== tt?.[Dt] && dt(tt, !0)
                  };
                return Wt(dt.type, {
                  instance: void 0 !== tt?.[Dt] && tt,
                  parentInstance: bt.instance,
                  onInstanceAvailable: qt
                })
              }
              return tt[jt]
            },
            has: (tt, jt) => void 0 !== Ct[jt],
            set(tt, jt, bt) {
              throw new Error("not allowed")
            },
            deleteProperty(tt, jt) {
              throw new Error("not allowed")
            }
          })
        } {
          const tt = function(tt, bt, Wt) {
              return Wt && tt.forEach(((tt, jt) => bt(tt, jt))), jt.addCallback(tt[Dt], qt.ADD, ((tt, jt) => {
                dt.set(bt, !0), Kt = bt, bt(tt, jt), dt.delete(bt), Kt = void 0
              }))
            },
            Wt = function(tt, bt) {
              return jt.addCallback(tt[Dt], qt.DELETE, bt)
            },
            Qt = function(tt, bt) {
              return jt.addCallback(tt[Dt], qt.REPLACE, bt)
            };
          return new Proxy({
            zN: function(jt) {
              let qt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (bt.instance) return tt(bt.instance, jt, qt && !dt.has(Kt));
              if (bt.onInstanceAvailable) {
                let Wt = () => {};
                return bt.onInstanceAvailable(((bt, Dt) => {
                  Wt = tt(bt, jt, qt && Dt && !dt.has(Kt))
                })), () => Wt()
              }
            },
            PU: function(tt) {
              if (bt.instance) return Wt(bt.instance, tt);
              if (bt.onInstanceAvailable) {
                let jt = () => {};
                return bt.onInstanceAvailable((bt => {
                  jt = Wt(bt, tt)
                })), () => jt()
              }
            },
            onChange: function(tt) {
              if (bt.instance) return Qt(bt.instance, tt);
              if (bt.onInstanceAvailable) {
                let jt = () => {};
                return bt.onInstanceAvailable((bt => {
                  jt = Qt(bt, tt)
                })), () => jt()
              }
            }
          }, {
            get(tt, jt) {
              if (!tt[jt]) throw new Error(`Can't access '${jt}' through callback proxy. access the instance directly.`);
              return tt[jt]
            },
            has: (tt, jt) => void 0 !== tt[jt],
            set(tt, jt, bt) {
              throw new Error("not allowed")
            },
            deleteProperty(tt, jt) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Qt(tt) {
        return Wt(void 0, {
          instance: tt
        })
      }
      return tt.rG = function(tt) {
        const jt = new Set;
        for (let dt = 0, Kt = tt.length; dt < Kt; dt++) {
          const Kt = tt[dt],
            Wt = Kt.refId,
            Qt = Kt.ref,
            Ct = bt[Wt];
          if (Ct) {
            if ((Kt.op & qt.DELETE) === qt.DELETE && cd.isSchema(Kt.previousValue)) {
              const tt = bt[Kt.previousValue[Dt]]?.[qt.DELETE];
              for (let jt = tt?.length - 1; jt >= 0; jt--) tt[jt]()
            }
            if (cd.isSchema(Qt)) {
              if (!jt.has(Wt)) {
                const tt = Ct?.[qt.REPLACE];
                for (let jt = tt?.length - 1; jt >= 0; jt--) tt[jt]()
              }
              if (Ct.hasOwnProperty(Kt.field)) {
                const tt = Ct[Kt.field];
                for (let jt = tt?.length - 1; jt >= 0; jt--) tt[jt](Kt.value, Kt.previousValue)
              }
            } else {
              if ((Kt.op & qt.DELETE) === qt.DELETE) {
                if (void 0 !== Kt.previousValue) {
                  const tt = Ct[qt.DELETE];
                  for (let jt = tt?.length - 1; jt >= 0; jt--) tt[jt](Kt.previousValue, Kt.dynamicIndex ?? Kt.field)
                }
                if ((Kt.op & qt.ADD) === qt.ADD) {
                  const tt = Ct[qt.ADD];
                  for (let jt = tt?.length - 1; jt >= 0; jt--) tt[jt](Kt.value, Kt.dynamicIndex ?? Kt.field)
                }
              } else if ((Kt.op & qt.ADD) === qt.ADD && Kt.previousValue !== Kt.value) {
                const tt = Ct[qt.ADD];
                for (let jt = tt?.length - 1; jt >= 0; jt--) tt[jt](Kt.value, Kt.dynamicIndex ?? Kt.field)
              }
              if (Kt.value !== Kt.previousValue && (void 0 !== Kt.value || void 0 !== Kt.previousValue)) {
                const tt = Ct[qt.REPLACE];
                for (let jt = tt?.length - 1; jt >= 0; jt--) tt[jt](Kt.value, Kt.dynamicIndex ?? Kt.field)
              }
            }
            jt.add(Wt)
          }
        }
      }, Qt
    }

    function dq(tt, jt) {
      tt.rG = jt
    }
    jq.encode = function(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const bt = tt.context,
        dt = new jq,
        qt = new Fd(dt),
        Kt = bt.schemas.get(tt.state.constructor);
      Kt > 0 && (dt.rootType = Kt);
      const Wt = new Set,
        Dt = {},
        Qt = tt => {
          if (void 0 === tt.extendsId || Wt.has(tt.extendsId)) {
            Wt.add(tt.id), dt.types.push(tt);
            const jt = Dt[tt.id];
            void 0 !== jt && (delete Dt[tt.id], jt.forEach((tt => Qt(tt))))
          } else void 0 === Dt[tt.extendsId] && (Dt[tt.extendsId] = []), Dt[tt.extendsId].push(tt)
        };
      bt.schemas.forEach(((tt, jt) => {
        const dt = new tq;
        dt.id = Number(tt);
        const qt = Object.getPrototypeOf(jt);
        qt !== cd && (dt.extendsId = bt.schemas.get(qt));
        const Kt = jt[Symbol.metadata];
        if (Kt !== qt[Symbol.metadata]) {
          const tt = Kt[Ot] ?? -1;
          for (let jt = 0; jt <= tt; jt++) {
            const tt = Kt[jt];
            if (void 0 === tt) continue;
            const qt = tt.name;
            if (!Object.prototype.hasOwnProperty.call(Kt, qt)) continue;
            const Wt = new Ad;
            let Dt;
            if (Wt.name = qt, "string" === typeof tt.type) Dt = tt.type;
            else if (Gj(tt.type)) {
              const jt = tt.type.quantized;
              Dt = "quantized";
              const bt = new wd;
              bt.min = jt.min, bt.max = jt.max, bt.bits = jt.bits, bt.mode = jt.wrap ? 1 : 0, Wt.quantized = bt
            } else {
              let jt;
              cd.is(tt.type) ? (Dt = "ref", jt = tt.type) : (Dt = Object.keys(tt.type)[0], "string" === typeof tt.type[Dt] ? Wt.childPrimitive = tt.type[Dt] : jt = tt.type[Dt]), Wt.referencedType = jt ? bt.getTypeId(jt) : -1
            }
            Wt.type = Dt, dt.fields.push(Wt)
          }
        }
        Qt(dt)
      }));
      for (const Ct in Dt) Dt[Ct].forEach((tt => dt.types.push(tt)));
      return qt.encodeAll(jt).slice(0, jt.offset)
    }, jq.decode = function(tt, jt) {
      const bt = new jq;
      new fd(bt).decode(tt, jt);
      const dt = new Pj;
      bt.types.forEach((tt => {
        const jt = dt.get(tt.extendsId) ?? cd,
          bt = class extends jt {};
        Pj.register(bt), dt.add(bt, tt.id)
      }), {});
      bt.types.forEach((tt => {
        const jt = dt.get(tt.id),
          qt = Lj.initialize(jt),
          Kt = [];
        let Wt = tt;
        do {
          Kt.push(Wt), Wt = bt.types.find((tt => tt.id === Wt.extendsId))
        } while (Wt);
        let Dt = 0;
        Kt.reverse().forEach((tt => {
          ((tt, jt, bt) => {
            jt.fields.forEach(((jt, qt) => {
              const Kt = bt + qt;
              if (void 0 !== jt.quantized) {
                const bt = jt.quantized;
                Lj.addField(tt, Kt, jt.name, {
                  quantized: Uj({
                    min: bt.min,
                    max: bt.max,
                    bits: bt.bits,
                    mode: 1 === bt.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== jt.referencedType) {
                const bt = jt.type,
                  qt = dt.get(jt.referencedType) ?? jt.childPrimitive;
                "ref" === bt ? Lj.addField(tt, Kt, jt.name, qt) : Lj.addField(tt, Kt, jt.name, {
                  [bt]: qt
                })
              } else Lj.addField(tt, Kt, jt.name, jt.type)
            }))
          })(qt, tt, Dt), Dt += tt.fields.length
        }))
      }));
      const qt = new(dt.get(bt.rootType || 0));
      return new fd(qt, dt)
    }, jq.makeEncodable = function(tt) {
      const jt = tt[Symbol.metadata];
      if (!jt) return tt;
      const bt = jt[Ot];
      if (void 0 === bt) return tt;
      for (let dt = 0; dt <= bt; dt++) {
        const bt = jt[dt];
        bt && Lj.defineField(tt, jt, dt, bt.name, bt.type)
      }
      return Object.prototype.hasOwnProperty.call(tt, Nt) && delete tt[Nt], tt
    };
    class qq {
      WJ;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(tt) {
        this.WJ = tt, this.WJ.rG = this.rG.bind(this)
      }
      get callbacks() {
        return this.WJ.root.callbacks
      }
      get state() {
        return this.WJ.state
      }
      addCallback(tt, jt, bt) {
        return this.WJ.root.addCallback(tt, jt, bt)
      }
      addCallbackOrWaitCollectionAvailable(tt, jt, bt, dt) {
        let Kt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Wt = () => {};
        const Qt = () => Wt(),
          Ct = tt[jt];
        if (Ct && void 0 !== Ct[Dt]) return Kt = Kt && !1 === this.isTriggering, bt === qt.ADD && Kt && Ct.forEach(((tt, jt) => {
          dt(tt, jt)
        })), this.addCallback(Ct[Dt], bt, dt);
        {
          let qt;
          return qt = this.addCallback(tt[Dt], jt, ((tt, jt) => {
            null !== tt && void 0 !== tt && (qt(), Wt = this.addCallback(tt[Dt], bt, dt))
          })), Wt = qt, Qt
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(tt, jt, bt) {
        let dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        dt = dt && !1 === this.isTriggering;
        const qt = tt[jt];
        return dt && null !== qt && void 0 !== qt && bt(qt, void 0), this.addCallback(tt[Dt], jt, bt)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const tt = arguments.length <= 0 ? void 0 : arguments[0],
            jt = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(tt[Dt], qt.REPLACE, jt)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], qt.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], qt.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      zN() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], qt.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], qt.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      PU() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], qt.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], qt.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(tt, jt, bt) {
        let dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Kt = tt.constructor[Symbol.metadata];
        bt || (bt = Object.keys(Kt).filter((tt => !isNaN(Number(tt)))).map((tt => Kt[tt].name)));
        const Wt = () => {
          for (const dt of bt) {
            const bt = tt[dt];
            void 0 !== bt && (jt[dt] = bt)
          }
        };
        return dt && Wt(), this.addCallback(tt[Dt], qt.REPLACE, Wt)
      }
      rG(tt) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let jt = 0, bt = tt.length; jt < bt; jt++) {
          const bt = tt[jt],
            dt = bt.refId,
            Kt = bt.ref,
            Wt = this.callbacks[dt];
          if (Wt) {
            if ((bt.op & qt.DELETE) === qt.DELETE && cd.isSchema(bt.previousValue)) {
              const tt = bt.previousValue[Dt],
                jt = this.callbacks[tt]?.[qt.DELETE];
              if (jt)
                for (let bt = jt.length - 1; bt >= 0; bt--) try {
                  jt[bt]()
                } catch (aq) {
                  console.error(aq)
                }
            }
            if (cd.isSchema(Kt)) {
              if (!this.uniqueRefIds.has(dt)) {
                const tt = Wt[qt.REPLACE];
                if (tt)
                  for (let jt = tt.length - 1; jt >= 0; jt--) try {
                    tt[jt]()
                  } catch (aq) {
                    console.error(aq)
                  }
              }
              const tt = Wt[bt.field];
              if (tt)
                for (let jt = tt.length - 1; jt >= 0; jt--) try {
                  tt[jt](bt.value, bt.previousValue)
                } catch (aq) {
                  console.error(aq)
                }
            } else {
              const tt = bt.dynamicIndex ?? bt.field;
              if ((bt.op & qt.DELETE) === qt.DELETE) {
                if (void 0 !== bt.previousValue) {
                  const jt = Wt[qt.DELETE];
                  if (jt)
                    for (let dt = jt.length - 1; dt >= 0; dt--) try {
                      jt[dt](bt.previousValue, tt)
                    } catch (aq) {
                      console.error(aq)
                    }
                }
                if ((bt.op & qt.ADD) === qt.ADD) {
                  const jt = Wt[qt.ADD];
                  if (jt)
                    for (let dt = jt.length - 1; dt >= 0; dt--) try {
                      jt[dt](bt.value, tt)
                    } catch (aq) {
                      console.error(aq)
                    }
                }
              } else if ((bt.op & qt.ADD) === qt.ADD && bt.previousValue !== bt.value) {
                const jt = Wt[qt.ADD];
                if (jt)
                  for (let dt = jt.length - 1; dt >= 0; dt--) try {
                    jt[dt](bt.value, tt)
                  } catch (aq) {
                    console.error(aq)
                  }
              }
              if (bt.value !== bt.previousValue) {
                const jt = Wt[qt.REPLACE];
                if (jt)
                  for (let dt = jt.length - 1; dt >= 0; dt--) try {
                    jt[dt](tt, bt.value)
                  } catch (aq) {
                    console.error(aq)
                  }
              }
            }
            this.uniqueRefIds.add(dt)
          }
        }
        this.isTriggering = !1
      }
    }
    const Kq = {
      get(tt) {
        if (tt instanceof fd) return new qq(tt);
        if ("WJ" in tt.yR) return new qq(tt.yR.WJ);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(tt) {
        if (tt instanceof fd) return bq(tt);
        if ("WJ" in tt.yR) return bq(tt.yR.WJ);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (tt, jt) => dq(tt, jt)
    };
    class Wq {
      _free = [];
      _factory;
      _maxSize;
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = tt, this._maxSize = jt.maxSize ?? 1 / 0;
        const bt = jt.preallocate ?? 0;
        for (let dt = 0; dt < bt; dt++) this._free.push(tt())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(tt) {
        cd.reset(tt), this._free.length < this._maxSize && this._free.push(tt)
      }
      get size() {
        return this._free.length
      }
    }

    function Dq(tt) {
      return new Wq((() => new tt), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Bj("map", {
      constructor: Kd
    }), Bj("array", {
      constructor: dd
    }), Bj("set", {
      constructor: Dd
    }), Bj("collection", {
      constructor: Wd
    })
  },
  10292: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      __addDisposableResource: () => Gt,
      __assign: () => Kt,
      __asyncDelegator: () => vt,
      __asyncGenerator: () => Nt,
      __asyncValues: () => Ot,
      __await: () => Yt,
      __awaiter: () => Tt,
      __classPrivateFieldGet: () => mt,
      __classPrivateFieldIn: () => Ut,
      __classPrivateFieldSet: () => et,
      __createBinding: () => ot,
      __decorate: () => Dt,
      __disposeResources: () => ht,
      __esDecorate: () => Ct,
      __exportStar: () => rt,
      __extends: () => qt,
      __generator: () => nt,
      __importDefault: () => st,
      __importStar: () => ct,
      __makeTemplateObject: () => St,
      __metadata: () => It,
      __param: () => Qt,
      __propKey: () => Vt,
      __read: () => Rt,
      __rest: () => Wt,
      __rewriteRelativeImportExtension: () => Zt,
      __runInitializers: () => Jt,
      __setFunctionName: () => pt,
      __spread: () => zt,
      __spreadArray: () => Bt,
      __spreadArrays: () => lt,
      __values: () => it,
      default: () => Pt
    });
    var dt = function(tt, jt) {
      return dt = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(tt, jt) {
        tt.__proto__ = jt
      } || function(tt, jt) {
        for (var bt in jt) Object.prototype.hasOwnProperty.call(jt, bt) && (tt[bt] = jt[bt])
      }, dt(tt, jt)
    };

    function qt(tt, jt) {
      if ("function" !== typeof jt && null !== jt) throw new TypeError("Class extends value " + String(jt) + " is not a constructor or null");

      function bt() {
        this.constructor = tt
      }
      dt(tt, jt), tt.prototype = null === jt ? Object.create(jt) : (bt.prototype = jt.prototype, new bt)
    }
    var Kt = function() {
      return Kt = Object.assign || function(tt) {
        for (var jt, bt = 1, dt = arguments.length; bt < dt; bt++)
          for (var qt in jt = arguments[bt]) Object.prototype.hasOwnProperty.call(jt, qt) && (tt[qt] = jt[qt]);
        return tt
      }, Kt.apply(this, arguments)
    };

    function Wt(tt, jt) {
      var bt = {};
      for (var dt in tt) Object.prototype.hasOwnProperty.call(tt, dt) && jt.indexOf(dt) < 0 && (bt[dt] = tt[dt]);
      if (null != tt && "function" === typeof Object.getOwnPropertySymbols) {
        var qt = 0;
        for (dt = Object.getOwnPropertySymbols(tt); qt < dt.length; qt++) jt.indexOf(dt[qt]) < 0 && Object.prototype.propertyIsEnumerable.call(tt, dt[qt]) && (bt[dt[qt]] = tt[dt[qt]])
      }
      return bt
    }

    function Dt(tt, jt, bt, dt) {
      var qt, Kt = arguments.length,
        Wt = Kt < 3 ? jt : null === dt ? dt = Object.getOwnPropertyDescriptor(jt, bt) : dt;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Wt = Reflect.decorate(tt, jt, bt, dt);
      else
        for (var Dt = tt.length - 1; Dt >= 0; Dt--)(qt = tt[Dt]) && (Wt = (Kt < 3 ? qt(Wt) : Kt > 3 ? qt(jt, bt, Wt) : qt(jt, bt)) || Wt);
      return Kt > 3 && Wt && Object.defineProperty(jt, bt, Wt), Wt
    }

    function Qt(tt, jt) {
      return function(bt, dt) {
        jt(bt, dt, tt)
      }
    }

    function Ct(tt, jt, bt, dt, qt, Kt) {
      function Wt(tt) {
        if (void 0 !== tt && "function" !== typeof tt) throw new TypeError("Function expected");
        return tt
      }
      for (var Dt, Qt = dt.kind, Ct = "getter" === Qt ? "get" : "setter" === Qt ? "set" : "value", Jt = !jt && tt ? dt.static ? tt : tt.prototype : null, Vt = jt || (Jt ? Object.getOwnPropertyDescriptor(Jt, dt.name) : {}), pt = !1, It = bt.length - 1; It >= 0; It--) {
        var Tt = {};
        for (var nt in dt) Tt[nt] = "access" === nt ? {} : dt[nt];
        for (var nt in dt.access) Tt.access[nt] = dt.access[nt];
        Tt.addInitializer = function(tt) {
          if (pt) throw new TypeError("Cannot add initializers after decoration has completed");
          Kt.push(Wt(tt || null))
        };
        var ot = (0, bt[It])("accessor" === Qt ? {
          get: Vt.get,
          set: Vt.set
        } : Vt[Ct], Tt);
        if ("accessor" === Qt) {
          if (void 0 === ot) continue;
          if (null === ot || "object" !== typeof ot) throw new TypeError("Object expected");
          (Dt = Wt(ot.get)) && (Vt.get = Dt), (Dt = Wt(ot.set)) && (Vt.set = Dt), (Dt = Wt(ot.init)) && qt.unshift(Dt)
        } else(Dt = Wt(ot)) && ("field" === Qt ? qt.unshift(Dt) : Vt[Ct] = Dt)
      }
      Jt && Object.defineProperty(Jt, dt.name, Vt), pt = !0
    }

    function Jt(tt, jt, bt) {
      for (var dt = arguments.length > 2, qt = 0; qt < jt.length; qt++) bt = dt ? jt[qt].call(tt, bt) : jt[qt].call(tt);
      return dt ? bt : void 0
    }

    function Vt(tt) {
      return "symbol" === typeof tt ? tt : "".concat(tt)
    }

    function pt(tt, jt, bt) {
      return "symbol" === typeof jt && (jt = jt.description ? "[".concat(jt.description, "]") : ""), Object.defineProperty(tt, "name", {
        configurable: !0,
        value: bt ? "".concat(bt, " ", jt) : jt
      })
    }

    function It(tt, jt) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(tt, jt)
    }

    function Tt(tt, jt, bt, dt) {
      return new(bt || (bt = Promise))((function(qt, Kt) {
        function Wt(tt) {
          try {
            Qt(dt.next(tt))
          } catch (jt) {
            Kt(jt)
          }
        }

        function Dt(tt) {
          try {
            Qt(dt.throw(tt))
          } catch (jt) {
            Kt(jt)
          }
        }

        function Qt(tt) {
          var jt;
          tt.done ? qt(tt.value) : (jt = tt.value, jt instanceof bt ? jt : new bt((function(tt) {
            tt(jt)
          }))).then(Wt, Dt)
        }
        Qt((dt = dt.apply(tt, jt || [])).next())
      }))
    }

    function nt(tt, jt) {
      var bt, dt, qt, Kt = {
          label: 0,
          sent: function() {
            if (1 & qt[0]) throw qt[1];
            return qt[1]
          },
          trys: [],
          ops: []
        },
        Wt = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Wt.next = Dt(0), Wt.throw = Dt(1), Wt.return = Dt(2), "function" === typeof Symbol && (Wt[Symbol.iterator] = function() {
        return this
      }), Wt;

      function Dt(Dt) {
        return function(Qt) {
          return function(Dt) {
            if (bt) throw new TypeError("Generator is already executing.");
            for (; Wt && (Wt = 0, Dt[0] && (Kt = 0)), Kt;) try {
              if (bt = 1, dt && (qt = 2 & Dt[0] ? dt.return : Dt[0] ? dt.throw || ((qt = dt.return) && qt.call(dt), 0) : dt.next) && !(qt = qt.call(dt, Dt[1])).done) return qt;
              switch (dt = 0, qt && (Dt = [2 & Dt[0], qt.value]), Dt[0]) {
                case 0:
                case 1:
                  qt = Dt;
                  break;
                case 4:
                  return Kt.label++, {
                    value: Dt[1],
                    done: !1
                  };
                case 5:
                  Kt.label++, dt = Dt[1], Dt = [0];
                  continue;
                case 7:
                  Dt = Kt.ops.pop(), Kt.trys.pop();
                  continue;
                default:
                  if (!(qt = (qt = Kt.trys).length > 0 && qt[qt.length - 1]) && (6 === Dt[0] || 2 === Dt[0])) {
                    Kt = 0;
                    continue
                  }
                  if (3 === Dt[0] && (!qt || Dt[1] > qt[0] && Dt[1] < qt[3])) {
                    Kt.label = Dt[1];
                    break
                  }
                  if (6 === Dt[0] && Kt.label < qt[1]) {
                    Kt.label = qt[1], qt = Dt;
                    break
                  }
                  if (qt && Kt.label < qt[2]) {
                    Kt.label = qt[2], Kt.ops.push(Dt);
                    break
                  }
                  qt[2] && Kt.ops.pop(), Kt.trys.pop();
                  continue
              }
              Dt = jt.call(tt, Kt)
            } catch (Qt) {
              Dt = [6, Qt], dt = 0
            } finally {
              bt = qt = 0
            }
            if (5 & Dt[0]) throw Dt[1];
            return {
              value: Dt[0] ? Dt[1] : void 0,
              done: !0
            }
          }([Dt, Qt])
        }
      }
    }
    var ot = Object.create ? function(tt, jt, bt, dt) {
      void 0 === dt && (dt = bt);
      var qt = Object.getOwnPropertyDescriptor(jt, bt);
      qt && !("get" in qt ? !jt.__esModule : qt.writable || qt.configurable) || (qt = {
        enumerable: !0,
        get: function() {
          return jt[bt]
        }
      }), Object.defineProperty(tt, dt, qt)
    } : function(tt, jt, bt, dt) {
      void 0 === dt && (dt = bt), tt[dt] = jt[bt]
    };

    function rt(tt, jt) {
      for (var bt in tt) "default" === bt || Object.prototype.hasOwnProperty.call(jt, bt) || ot(jt, tt, bt)
    }

    function it(tt) {
      var jt = "function" === typeof Symbol && Symbol.iterator,
        bt = jt && tt[jt],
        dt = 0;
      if (bt) return bt.call(tt);
      if (tt && "number" === typeof tt.length) return {
        next: function() {
          return tt && dt >= tt.length && (tt = void 0), {
            value: tt && tt[dt++],
            done: !tt
          }
        }
      };
      throw new TypeError(jt ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function Rt(tt, jt) {
      var bt = "function" === typeof Symbol && tt[Symbol.iterator];
      if (!bt) return tt;
      var dt, qt, Kt = bt.call(tt),
        Wt = [];
      try {
        for (;
          (void 0 === jt || jt-- > 0) && !(dt = Kt.next()).done;) Wt.push(dt.value)
      } catch (Dt) {
        qt = {
          error: Dt
        }
      } finally {
        try {
          dt && !dt.done && (bt = Kt.return) && bt.call(Kt)
        } finally {
          if (qt) throw qt.error
        }
      }
      return Wt
    }

    function zt() {
      for (var tt = [], jt = 0; jt < arguments.length; jt++) tt = tt.concat(Rt(arguments[jt]));
      return tt
    }

    function lt() {
      for (var tt = 0, jt = 0, bt = arguments.length; jt < bt; jt++) tt += arguments[jt].length;
      var dt = Array(tt),
        qt = 0;
      for (jt = 0; jt < bt; jt++)
        for (var Kt = arguments[jt], Wt = 0, Dt = Kt.length; Wt < Dt; Wt++, qt++) dt[qt] = Kt[Wt];
      return dt
    }

    function Bt(tt, jt, bt) {
      if (bt || 2 === arguments.length)
        for (var dt, qt = 0, Kt = jt.length; qt < Kt; qt++) !dt && qt in jt || (dt || (dt = Array.prototype.slice.call(jt, 0, qt)), dt[qt] = jt[qt]);
      return tt.concat(dt || Array.prototype.slice.call(jt))
    }

    function Yt(tt) {
      return this instanceof Yt ? (this.v = tt, this) : new Yt(tt)
    }

    function Nt(tt, jt, bt) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var dt, qt = bt.apply(tt, jt || []),
        Kt = [];
      return dt = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Wt("next"), Wt("throw"), Wt("return", (function(tt) {
        return function(jt) {
          return Promise.resolve(jt).then(tt, Ct)
        }
      })), dt[Symbol.asyncIterator] = function() {
        return this
      }, dt;

      function Wt(tt, jt) {
        qt[tt] && (dt[tt] = function(jt) {
          return new Promise((function(bt, dt) {
            Kt.push([tt, jt, bt, dt]) > 1 || Dt(tt, jt)
          }))
        }, jt && (dt[tt] = jt(dt[tt])))
      }

      function Dt(tt, jt) {
        try {
          (bt = qt[tt](jt)).value instanceof Yt ? Promise.resolve(bt.value.v).then(Qt, Ct) : Jt(Kt[0][2], bt)
        } catch (dt) {
          Jt(Kt[0][3], dt)
        }
        var bt
      }

      function Qt(tt) {
        Dt("next", tt)
      }

      function Ct(tt) {
        Dt("throw", tt)
      }

      function Jt(tt, jt) {
        tt(jt), Kt.shift(), Kt.length && Dt(Kt[0][0], Kt[0][1])
      }
    }

    function vt(tt) {
      var jt, bt;
      return jt = {}, dt("next"), dt("throw", (function(tt) {
        throw tt
      })), dt("return"), jt[Symbol.iterator] = function() {
        return this
      }, jt;

      function dt(dt, qt) {
        jt[dt] = tt[dt] ? function(jt) {
          return (bt = !bt) ? {
            value: Yt(tt[dt](jt)),
            done: !1
          } : qt ? qt(jt) : jt
        } : qt
      }
    }

    function Ot(tt) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var jt, bt = tt[Symbol.asyncIterator];
      return bt ? bt.call(tt) : (tt = it(tt), jt = {}, dt("next"), dt("throw"), dt("return"), jt[Symbol.asyncIterator] = function() {
        return this
      }, jt);

      function dt(bt) {
        jt[bt] = tt[bt] && function(jt) {
          return new Promise((function(dt, qt) {
            (function(tt, jt, bt, dt) {
              Promise.resolve(dt).then((function(jt) {
                tt({
                  value: jt,
                  done: bt
                })
              }), jt)
            })(dt, qt, (jt = tt[bt](jt)).done, jt.value)
          }))
        }
      }
    }

    function St(tt, jt) {
      return Object.defineProperty ? Object.defineProperty(tt, "raw", {
        value: jt
      }) : tt.raw = jt, tt
    }
    var Mt = Object.create ? function(tt, jt) {
        Object.defineProperty(tt, "default", {
          enumerable: !0,
          value: jt
        })
      } : function(tt, jt) {
        tt.default = jt
      },
      Ht = function(tt) {
        return Ht = Object.getOwnPropertyNames || function(tt) {
          var jt = [];
          for (var bt in tt) Object.prototype.hasOwnProperty.call(tt, bt) && (jt[jt.length] = bt);
          return jt
        }, Ht(tt)
      };

    function ct(tt) {
      if (tt && tt.__esModule) return tt;
      var jt = {};
      if (null != tt)
        for (var bt = Ht(tt), dt = 0; dt < bt.length; dt++) "default" !== bt[dt] && ot(jt, tt, bt[dt]);
      return Mt(jt, tt), jt
    }

    function st(tt) {
      return tt && tt.__esModule ? tt : {
        default: tt
      }
    }

    function mt(tt, jt, bt, dt) {
      if ("a" === bt && !dt) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof jt ? tt !== jt || !dt : !jt.has(tt)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === bt ? dt : "a" === bt ? dt.call(tt) : dt ? dt.value : jt.get(tt)
    }

    function et(tt, jt, bt, dt, qt) {
      if ("m" === dt) throw new TypeError("Private method is not writable");
      if ("a" === dt && !qt) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof jt ? tt !== jt || !qt : !jt.has(tt)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === dt ? qt.call(tt, bt) : qt ? qt.value = bt : jt.set(tt, bt), bt
    }

    function Ut(tt, jt) {
      if (null === jt || "object" !== typeof jt && "function" !== typeof jt) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof tt ? jt === tt : tt.has(jt)
    }

    function Gt(tt, jt, bt) {
      if (null !== jt && void 0 !== jt) {
        if ("object" !== typeof jt && "function" !== typeof jt) throw new TypeError("Object expected.");
        var dt, qt;
        if (bt) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dt = jt[Symbol.asyncDispose]
        }
        if (void 0 === dt) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dt = jt[Symbol.dispose], bt && (qt = dt)
        }
        if ("function" !== typeof dt) throw new TypeError("Object not disposable.");
        qt && (dt = function() {
          try {
            qt.call(this)
          } catch (tt) {
            return Promise.reject(tt)
          }
        }), tt.stack.push({
          value: jt,
          dispose: dt,
          async: bt
        })
      } else bt && tt.stack.push({
        async: !0
      });
      return jt
    }
    var xt = "function" === typeof SuppressedError ? SuppressedError : function(tt, jt, bt) {
      var dt = new Error(bt);
      return dt.name = "SuppressedError", dt.error = tt, dt.suppressed = jt, dt
    };

    function ht(tt) {
      function jt(jt) {
        tt.error = tt.hasError ? new xt(jt, tt.error, "An error was suppressed during disposal.") : jt, tt.hasError = !0
      }
      var bt, dt = 0;
      return function qt() {
        for (; bt = tt.stack.pop();) try {
          if (!bt.async && 1 === dt) return dt = 0, tt.stack.push(bt), Promise.resolve().then(qt);
          if (bt.dispose) {
            var Kt = bt.dispose.call(bt.value);
            if (bt.async) return dt |= 2, Promise.resolve(Kt).then(qt, (function(tt) {
              return jt(tt), qt()
            }))
          } else dt |= 1
        } catch (Wt) {
          jt(Wt)
        }
        if (1 === dt) return tt.hasError ? Promise.reject(tt.error) : Promise.resolve();
        if (tt.hasError) throw tt.error
      }()
    }

    function Zt(tt, jt) {
      return "string" === typeof tt && /^\.\.?\//.test(tt) ? tt.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(tt, bt, dt, qt, Kt) {
        return bt ? jt ? ".jsx" : ".js" : !dt || qt && Kt ? dt + qt + "." + Kt.toLowerCase() + "js" : tt
      })) : tt
    }
    const Pt = {
      __extends: qt,
      __assign: Kt,
      __rest: Wt,
      __decorate: Dt,
      __param: Qt,
      __esDecorate: Ct,
      __runInitializers: Jt,
      __propKey: Vt,
      __setFunctionName: pt,
      __metadata: It,
      __awaiter: Tt,
      __generator: nt,
      __createBinding: ot,
      __exportStar: rt,
      __values: it,
      __read: Rt,
      __spread: zt,
      __spreadArrays: lt,
      __spreadArray: Bt,
      __await: Yt,
      __asyncGenerator: Nt,
      __asyncDelegator: vt,
      __asyncValues: Ot,
      __makeTemplateObject: St,
      __importStar: ct,
      __importDefault: st,
      __classPrivateFieldGet: mt,
      __classPrivateFieldSet: et,
      __classPrivateFieldIn: Ut,
      __addDisposableResource: Gt,
      __disposeResources: ht,
      __rewriteRelativeImportExtension: Zt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);