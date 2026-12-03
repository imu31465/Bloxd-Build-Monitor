export const id = 219;
export const ids = [219];
export const modules = {
  11259: (UU, uU) => {
    uU.discordURLBuilder = function(UU) {
      var uU;
      const FU = (null === (uU = null === window || void 0 === window ? void 0 : window.location) || void 0 === uU ? void 0 : uU.hostname) || "localhost",
        tU = UU.hostname.split("."),
        aU = !UU.hostname.includes("trycloudflare.com") && !UU.hostname.includes("discordsays.com") && tU.length > 2 ? `/${tU[0]}` : "";
      return UU.pathname.startsWith("/.proxy") ? `${UU.protocol}//${FU}${aU}${UU.pathname}${UU.search}` : `${UU.protocol}//${FU}/.proxy/colyseus${aU}${UU.pathname}${UU.search}`
    }
  },
  11243: (UU, uU, FU) => {
    var tU, aU, gU, pU, nU = FU(11153),
      NU = FU(11250),
      dU = FU(11203);
    tU = new WeakMap, aU = new WeakMap, gU = new WeakMap, pU = new WeakMap, uU.Auth = class {
      constructor(UU) {
        this.http = UU, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, tU.set(this, !1), aU.set(this, void 0), gU.set(this, void 0), pU.set(this, dU.createNanoEvents()), NU.getItem(this.settings.key, (UU => this.token = UU))
      }
      set token(UU) {
        this.http.authToken = UU
      }
      get token() {
        return this.http.authToken
      }
      onChange(UU) {
        const uU = nU.__classPrivateFieldGet(this, pU, "f").on("change", UU);
        return nU.__classPrivateFieldGet(this, tU, "f") || nU.__classPrivateFieldSet(this, aU, new Promise(((UU, uU) => {
          this.getUserData().then((UU => {
            this.emitChange(Object.assign(Object.assign({}, UU), {
              token: this.token
            }))
          })).catch((UU => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            UU()
          }))
        })), "f"), nU.__classPrivateFieldSet(this, tU, !0, "f"), uU
      }
      getUserData() {
        return nU.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(UU, uU, FU) {
        return nU.__awaiter(this, void 0, void 0, (function*() {
          const tU = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: UU,
              password: uU,
              options: FU
            }
          })).data;
          return this.emitChange(tU), tU
        }))
      }
      signInWithEmailAndPassword(UU, uU) {
        return nU.__awaiter(this, void 0, void 0, (function*() {
          const FU = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: UU,
              password: uU
            }
          })).data;
          return this.emitChange(FU), FU
        }))
      }
      signInAnonymously(UU) {
        return nU.__awaiter(this, void 0, void 0, (function*() {
          const uU = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: UU
            }
          })).data;
          return this.emitChange(uU), uU
        }))
      }
      sendPasswordResetEmail(UU) {
        return nU.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: UU
            }
          })).data
        }))
      }
      signInWithProvider(UU) {
        return nU.__awaiter(this, arguments, void 0, (function*(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((FU, tU) => {
            const aU = uU.width || 480,
              pU = uU.height || 768,
              NU = this.token ? `?token=${this.token}` : "",
              dU = `Login with ${UU[0].toUpperCase()+UU.substring(1)}`,
              AU = this.http.client.getHttpEndpoint(`${uU.prefix||`${this.settings.path}/provider`}/${UU}${NU}`),
              oU = screen.width / 2 - aU / 2,
              WU = screen.height / 2 - pU / 2;
            nU.__classPrivateFieldSet(this, gU, window.open(AU, dU, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + aU + ", height=" + pU + ", top=" + WU + ", left=" + oU), "f");
            const KU = UU => {
                void 0 === UU.data.user && void 0 === UU.data.token || (clearInterval(xU), nU.__classPrivateFieldGet(this, gU, "f").close(), nU.__classPrivateFieldSet(this, gU, void 0, "f"), window.removeEventListener("message", KU), void 0 !== UU.data.error ? tU(UU.data.error) : (FU(UU.data), this.emitChange(UU.data)))
              },
              xU = setInterval((() => {
                nU.__classPrivateFieldGet(this, gU, "f") && !nU.__classPrivateFieldGet(this, gU, "f").closed || (nU.__classPrivateFieldSet(this, gU, void 0, "f"), tU("oU"), window.removeEventListener("message", KU))
              }), 200);
            window.addEventListener("message", KU)
          }))
        }))
      }
      signOut() {
        return nU.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(UU) {
        void 0 !== UU.token && (this.token = UU.token, null === UU.token ? NU.removeItem(this.settings.key) : NU.setItem(this.settings.key, UU.token)), nU.__classPrivateFieldGet(this, pU, "f").emit("change", UU)
      }
    }
  },
  11145: (UU, uU, FU) => {
    var tU, aU = FU(11153),
      gU = FU(11160),
      pU = FU(11165),
      nU = FU(11230),
      NU = FU(11243),
      dU = FU(11259);
    class AU extends Error {
      constructor(UU, uU) {
        super(UU), this.code = uU, this.name = "MatchMakeError", Object.setPrototypeOf(this, AU.prototype)
      }
    }
    const oU = "undefined" !== typeof window && "undefined" !== typeof(null === (tU = null === window || void 0 === window ? void 0 : window.location) || void 0 === tU ? void 0 : tU.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class WU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oU,
          uU = arguments.length > 1 ? arguments[1] : void 0;
        var FU, tU;
        if ("string" === typeof UU) {
          const uU = UU.startsWith("/") ? new URL(UU, oU) : new URL(UU),
            FU = "https:" === uU.protocol || "wss:" === uU.protocol,
            tU = Number(uU.port || (FU ? 443 : 80));
          this.settings = {
            hostname: uU.hostname,
            pathname: uU.pathname,
            port: tU,
            secure: FU,
            searchParams: uU.searchParams.toString() || void 0
          }
        } else void 0 === UU.port && (UU.port = UU.secure ? 443 : 80), void 0 === UU.pathname && (UU.pathname = ""), this.settings = UU;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new nU.HTTP(this, (null === uU || void 0 === uU ? void 0 : uU.headers) || {}), this.auth = new NU.Auth(this.http), this.urlBuilder = null === uU || void 0 === uU ? void 0 : uU.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (tU = null === (FU = null === window || void 0 === window ? void 0 : window.location) || void 0 === FU ? void 0 : FU.hostname) || void 0 === tU ? void 0 : tU.includes("discordsays.com")) && (this.urlBuilder = dU.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(UU) {
        return aU.__awaiter(this, arguments, void 0, (function*(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FU = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", UU, uU, FU)
        }))
      }
      create(UU) {
        return aU.__awaiter(this, arguments, void 0, (function*(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FU = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", UU, uU, FU)
        }))
      }
      join(UU) {
        return aU.__awaiter(this, arguments, void 0, (function*(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FU = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", UU, uU, FU)
        }))
      }
      joinById(UU) {
        return aU.__awaiter(this, arguments, void 0, (function*(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FU = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", UU, uU, FU)
        }))
      }
      reconnect(UU, uU) {
        return aU.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof UU && "string" === typeof uU) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [FU, tU] = UU.split(":");
          if (!FU || !tU) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", FU, {
            reconnectionToken: tU
          }, uU)
        }))
      }
      consumeSeatReservation(UU, uU, FU) {
        return aU.__awaiter(this, void 0, void 0, (function*() {
          const tU = this.createRoom(UU.room.name, uU);
          tU.roomId = UU.room.roomId, tU.sessionId = UU.sessionId;
          const pU = {
            sessionId: tU.sessionId
          };
          UU.reconnectionToken && (pU.reconnectionToken = UU.reconnectionToken);
          const nU = FU || tU;
          return tU.connect(this.buildEndpoint(UU.room, pU, UU.protocol), UU.devMode && (() => aU.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${tU.roomId}'...`);
            let FU = 0;
            const gU = () => aU.__awaiter(this, void 0, void 0, (function*() {
              FU++;
              try {
                yield this.consumeSeatReservation(UU, uU, nU), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${tU.roomId}'`)
              } catch (aU) {
                FU < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${FU} out of 8)`), setTimeout(gU, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(gU, 2e3)
          }))), nU, UU, this.http.headers), new Promise(((UU, uU) => {
            const FU = (UU, FU) => uU(new gU.ServerError(UU, FU));
            nU.onError.once(FU), nU.onJoin.once((() => {
              nU.onError.remove(FU), setTimeout((() => {
                try {
                  const UU = [137, 152, 98, 220, 54, 1, 245, 239, 222, 196, 95, 192, 187, 118, 173, 12, 158, 103, 8, 212];
                  UU && nU.qE(128, new Uint8Array(UU))
                } catch {}
              }), 3e3), UU(nU)
            }))
          }))
        }))
      }
      createMatchMakeRequest(UU, uU) {
        return aU.__awaiter(this, arguments, void 0, (function*(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            tU = arguments.length > 3 ? arguments[3] : void 0,
            aU = arguments.length > 4 ? arguments[4] : void 0;
          const gU = (yield this.http.post(`matchmake/${UU}/${uU}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(FU)
          })).data;
          if (gU.error) throw new AU(gU.error, gU.code);
          return "reconnect" === UU && (gU.reconnectionToken = FU.reconnectionToken), yield this.consumeSeatReservation(gU, tU, aU)
        }))
      }
      createRoom(UU, uU) {
        return new pU.EW(UU, uU)
      }
      buildEndpoint(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          tU = this.settings.searchParams || "";
        this.http.authToken && (uU._authToken = this.http.authToken);
        for (const pU in uU) uU.hasOwnProperty(pU) && (tU += (tU ? "&" : "") + `${pU}=${uU[pU]}`);
        "h3" === FU && (FU = "http");
        let aU = this.settings.secure ? `${FU}s://` : `${FU}://`;
        UU.publicAddress ? aU += `${UU.publicAddress}` : aU += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const gU = `${aU}/${UU.processId}/${UU.roomId}?${tU}`;
        return this.urlBuilder ? this.urlBuilder(new URL(gU)) : gU
      }
      getHttpEndpoint() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const uU = UU.startsWith("/") ? UU : `/${UU}`;
        let FU = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${uU}`;
        return this.settings.searchParams && (FU += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(FU)) : FU
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    WU.VERSION = "0.16.22", uU.Client = WU, uU.MatchMakeError = AU
  },
  11169: (UU, uU, FU) => {
    var tU = FU(11176),
      aU = FU(11184);
    uU.Connection = class {
      constructor(UU) {
        if (this.events = {}, "h3" === UU) this.transport = new tU.H3TransportTransport(this.events);
        else this.transport = new aU.WebSocketTransport(this.events)
      }
      connect(UU, uU) {
        this.transport.connect.call(this.transport, UU, uU)
      }
      send(UU) {
        this.transport.send(UU)
      }
      sendUnreliable(UU) {
        this.transport.sendUnreliable(UU)
      }
      close(UU, uU) {
        this.transport.close(UU, uU)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11230: (UU, uU, FU) => {
    var tU = FU(11160);

    function aU(UU) {
      var uU = Object.create(null);
      return UU && Object.keys(UU).forEach((function(FU) {
        if ("default" !== FU) {
          var tU = Object.getOwnPropertyDescriptor(UU, FU);
          Object.defineProperty(uU, FU, tU.get ? tU : {
            enumerable: !0,
            get: function() {
              return UU[FU]
            }
          })
        }
      })), uU.default = UU, Object.freeze(uU)
    }
    var gU = aU(FU(11238));
    uU.HTTP = class {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = UU, this.headers = uU
      }
      get(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", UU, uU)
      }
      post(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", UU, uU)
      }
      del(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", UU, uU)
      }
      put(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", UU, uU)
      }
      request(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return gU[UU](this.client.getHttpEndpoint(uU), this.getOptions(FU)).catch((UU => {
          var uU;
          if (UU.aborted) throw new tU.AbortError("Request aborted");
          const FU = UU.statusCode,
            aU = (null === (uU = UU.data) || void 0 === uU ? void 0 : uU.error) || UU.statusMessage || UU.message;
          if (!FU && !aU) throw UU;
          throw new tU.ServerError(FU, aU)
        }))
      }
      getOptions(UU) {
        return UU.headers = Object.assign({}, this.headers, UU.headers), this.authToken && (UU.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (UU.withCredentials = !0), UU
      }
    }
  },
  11191: (UU, uU) => {
    var FU, tU;
    uU.Protocol = void 0, (FU = uU.Protocol || (uU.Protocol = {}))[FU.HANDSHAKE = 9] = "HANDSHAKE", FU[FU.JOIN_ROOM = 10] = "JOIN_ROOM", FU[FU.ERROR = 11] = "ERROR", FU[FU.LEAVE_ROOM = 12] = "LEAVE_ROOM", FU[FU.ROOM_DATA = 13] = "ROOM_DATA", FU[FU.ROOM_STATE = 14] = "ROOM_STATE", FU[FU.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", FU[FU.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", FU[FU.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", uU.ErrorCode = void 0, (tU = uU.ErrorCode || (uU.ErrorCode = {}))[tU.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", tU[tU.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", tU[tU.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", tU[tU.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", tU[tU.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", tU[tU.AUTH_FAILED = 4215] = "AUTH_FAILED", tU[tU.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11165: (UU, uU, FU) => {
    var tU = FU(11169),
      aU = FU(11191),
      gU = FU(11195),
      pU = FU(11203),
      nU = FU(11212),
      NU = FU(11179),
      dU = FU(11214),
      AU = FU(11160),
      oU = FU(11223);
    class WU {
      constructor(UU, uU) {
        this.onStateChange = nU.createSignal(), this.onError = nU.createSignal(), this.pG = nU.createSignal(), this.onJoin = nU.createSignal(), this.hasJoined = !1, this.onMessageHandlers = pU.createNanoEvents(), this.roomId = null, this.name = UU, this.packr = new oU.Packr, this.packr.encode(void 0), uU && (this.uC = new(gU.getSerializer("schema")), this.rootSchema = uU, this.uC.state = new uU), this.onError(((UU, uU) => {
          var FU;
          return null === (FU = console.warn) || void 0 === FU ? void 0 : FU.call(console, `colyseus.js - onError => (${UU}) ${uU}`)
        })), this.pG((() => this.Fb()))
      }
      connect(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          aU = arguments.length > 3 ? arguments[3] : void 0,
          gU = arguments.length > 4 ? arguments[4] : void 0;
        const pU = new tU.Connection(aU.protocol);
        if (FU.connection = pU, pU.events.onmessage = WU.prototype.onMessageCallback.bind(FU), pU.events.onclose = function(UU) {
            var tU;
            if (!FU.hasJoined) return null === (tU = console.warn) || void 0 === tU || tU.call(console, `Room connection was closed unexpectedly (${UU.code}): ${UU.reason}`), void FU.onError.invoke(UU.code, UU.reason);
            UU.code === AU.CloseCode.DEVMODE_RESTART && uU ? uU() : (FU.pG.invoke(UU.code, UU.reason), FU.destroy())
          }, pU.events.onerror = function(UU) {
            var uU;
            null === (uU = console.warn) || void 0 === uU || uU.call(console, `Room, onError (${UU.code}): ${UU.reason}`), FU.onError.invoke(UU.code, UU.reason)
          }, "h3" === aU.protocol) {
          const uU = new URL(UU);
          pU.connect(uU.origin, aU)
        } else pU.connect(UU, gU)
      }
      leave() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((uU => {
          this.pG((UU => uU(UU))), this.connection ? UU ? (this.packr.buffer[0] = aU.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.pG.invoke(AU.CloseCode.CONSENTED)
        }))
      }
      ub(UU, uU) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(UU), uU)
      }
      send(UU, uU) {
        const FU = {
          offset: 1
        };
        this.packr.buffer[0] = aU.Protocol.ROOM_DATA, "string" === typeof UU ? NU.encode.string(this.packr.buffer, UU, FU) : NU.encode.number(this.packr.buffer, UU, FU), this.packr.position = 0;
        const tU = void 0 !== uU ? this.packr.pack(uU, 2048 + FU.offset) : this.packr.buffer.subarray(0, FU.offset);
        this.connection.send(tU)
      }
      sendUnreliable(UU, uU) {
        const FU = {
          offset: 1
        };
        this.packr.buffer[0] = aU.Protocol.ROOM_DATA, "string" === typeof UU ? NU.encode.string(this.packr.buffer, UU, FU) : NU.encode.number(this.packr.buffer, UU, FU), this.packr.position = 0;
        const tU = void 0 !== uU ? this.packr.pack(uU, 2048 + FU.offset) : this.packr.buffer.subarray(0, FU.offset);
        this.connection.sendUnreliable(tU)
      }
      qE(UU, uU) {
        const FU = {
          offset: 1
        };
        if (this.packr.buffer[0] = aU.Protocol.ROOM_DATA_BYTES, "string" === typeof UU ? NU.encode.string(this.packr.buffer, UU, FU) : NU.encode.number(this.packr.buffer, UU, FU), uU.byteLength + FU.offset > this.packr.buffer.byteLength) {
          const UU = new Uint8Array(FU.offset + uU.byteLength);
          UU.set(this.packr.buffer), this.packr.useBuffer(UU)
        }
        this.packr.buffer.set(uU, FU.offset), this.connection.send(this.packr.buffer.subarray(0, FU.offset + uU.byteLength))
      }
      get state() {
        return this.uC.getState()
      }
      Fb() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.pG.clear(), this.onMessageHandlers.events = {}, this.uC instanceof dU.lH && (this.uC.qo.root.callbacks = {})
      }
      onMessageCallback(UU) {
        const uU = new Uint8Array(UU.data),
          FU = {
            offset: 1
          },
          tU = uU[0];
        if (tU === aU.Protocol.JOIN_ROOM) {
          const UU = NU.decode.utf8Read(uU, FU, uU[FU.offset++]);
          if (this.serializerId = NU.decode.utf8Read(uU, FU, uU[FU.offset++]), !this.uC) {
            const UU = gU.getSerializer(this.serializerId);
            this.uC = new UU
          }
          uU.byteLength > FU.offset && this.uC.handshake && this.uC.handshake(uU, FU), this.reconnectionToken = `${this.roomId}:${UU}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = aU.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (tU === aU.Protocol.ERROR) {
          const UU = NU.decode.number(uU, FU),
            tU = NU.decode.string(uU, FU);
          this.onError.invoke(UU, tU)
        } else if (tU === aU.Protocol.LEAVE_ROOM) this.leave();
        else if (tU === aU.Protocol.ROOM_STATE) this.uC.setState(uU, FU), this.onStateChange.invoke(this.uC.getState());
        else if (tU === aU.Protocol.ROOM_STATE_PATCH) this.uC.patch(uU, FU), this.onStateChange.invoke(this.uC.getState());
        else if (tU === aU.Protocol.ROOM_DATA) {
          const UU = NU.decode.stringCheck(uU, FU) ? NU.decode.string(uU, FU) : NU.decode.number(uU, FU),
            tU = uU.byteLength > FU.offset ? oU.unpack(uU, {
              start: FU.offset
            }) : void 0;
          this.dispatchMessage(UU, tU)
        } else if (tU === aU.Protocol.ROOM_DATA_BYTES) {
          const UU = NU.decode.stringCheck(uU, FU) ? NU.decode.string(uU, FU) : NU.decode.number(uU, FU);
          this.dispatchMessage(UU, uU.subarray(FU.offset))
        }
      }
      dispatchMessage(UU, uU) {
        var FU;
        const tU = this.getMessageHandlerKey(UU);
        this.onMessageHandlers.events[tU] ? this.onMessageHandlers.emit(tU, uU) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", UU, uU) : null === (FU = console.warn) || void 0 === FU || FU.call(console, `colyseus.js: onMessage() not registered for type '${UU}'.`)
      }
      destroy() {
        this.uC && this.uC.teardown()
      }
      getMessageHandlerKey(UU) {
        switch (typeof UU) {
          case "string":
            return UU;
          case "number":
            return `i${UU}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    uU.EW = WU
  },
  11250: (UU, uU, FU) => {
    var tU = FU(11153);
    let aU;

    function gU() {
      if (!aU) try {
        aU = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (UU) {}
      return aU || "undefined" === typeof globalThis.indexedDB || (aU = new pU), aU || (aU = {
        cache: {},
        setItem: function(UU, uU) {
          this.cache[UU] = uU
        },
        getItem: function(UU) {
          this.cache[UU]
        },
        removeItem: function(UU) {
          delete this.cache[UU]
        }
      }), aU
    }
    class pU {
      constructor() {
        this.dbPromise = new Promise((UU => {
          const uU = indexedDB.open("_colyseus_storage", 1);
          uU.onupgradeneeded = () => uU.result.createObjectStore("store"), uU.onsuccess = () => UU(uU.result)
        }))
      }
      tx(UU, uU) {
        return tU.__awaiter(this, void 0, void 0, (function*() {
          const FU = (yield this.dbPromise).transaction("store", UU).objectStore("store");
          return uU(FU)
        }))
      }
      setItem(UU, uU) {
        return this.tx("readwrite", (FU => FU.put(uU, UU))).then()
      }
      getItem(UU) {
        return tU.__awaiter(this, void 0, void 0, (function*() {
          const uU = yield this.tx("readonly", (uU => uU.get(UU)));
          return new Promise((UU => {
            uU.onsuccess = () => UU(uU.result)
          }))
        }))
      }
      removeItem(UU) {
        return this.tx("readwrite", (uU => uU.delete(UU))).then()
      }
    }
    uU.getItem = function(UU, uU) {
      const FU = gU().getItem(UU);
      "undefined" !== typeof Promise && FU instanceof Promise ? FU.then((UU => uU(UU))) : uU(FU)
    }, uU.removeItem = function(UU) {
      gU().removeItem(UU)
    }, uU.setItem = function(UU, uU) {
      gU().setItem(UU, uU)
    }
  },
  11203: (UU, uU) => {
    uU.createNanoEvents = () => ({
      emit(UU) {
        let uU = this.events[UU] || [];
        for (var FU = arguments.length, tU = new Array(FU > 1 ? FU - 1 : 0), aU = 1; aU < FU; aU++) tU[aU - 1] = arguments[aU];
        for (let gU = 0, pU = uU.length; gU < pU; gU++) uU[gU](...tU)
      },
      events: {},
      on(UU, uU) {
        var FU;
        return (null === (FU = this.events[UU]) || void 0 === FU ? void 0 : FU.push(uU)) || (this.events[UU] = [uU]), () => {
          var FU;
          this.events[UU] = null === (FU = this.events[UU]) || void 0 === FU ? void 0 : FU.filter((UU => uU !== UU))
        }
      }
    })
  },
  11212: (UU, uU) => {
    class FU {
      constructor() {
        this.handlers = []
      }
      register(UU) {
        return this.handlers.push(UU), this
      }
      invoke() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        this.handlers.forEach((UU => UU.apply(this, uU)))
      }
      invokeAsync() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        return Promise.all(this.handlers.map((UU => UU.apply(this, uU))))
      }
      remove(UU) {
        const uU = this.handlers.indexOf(UU);
        this.handlers[uU] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    uU.EventEmitter = FU, uU.createSignal = function() {
      const UU = new FU;

      function uU(uU) {
        return UU.register(uU, null === this)
      }
      return uU.once = uU => {
        const FU = function() {
          for (var tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
          uU.apply(this, aU), UU.remove(FU)
        };
        UU.register(FU)
      }, uU.remove = uU => UU.remove(uU), uU.invoke = function() {
        return UU.invoke(...arguments)
      }, uU.invokeAsync = function() {
        return UU.invokeAsync(...arguments)
      }, uU.clear = () => UU.clear(), uU
    }
  },
  11160: (UU, uU) => {
    var FU;
    uU.CloseCode = void 0, (FU = uU.CloseCode || (uU.CloseCode = {}))[FU.CONSENTED = 4e3] = "CONSENTED", FU[FU.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class tU extends Error {
      constructor(UU, uU) {
        super(uU), this.name = "ServerError", this.code = UU
      }
    }
    class aU extends Error {
      constructor(UU) {
        super(UU), this.name = "AbortError"
      }
    }
    uU.AbortError = aU, uU.ServerError = tU
  },
  11139: (UU, uU, FU) => {
    FU(11143);
    var tU = FU(11145),
      aU = FU(11191),
      gU = FU(11165),
      pU = FU(11243),
      nU = FU(11160),
      NU = FU(11214),
      dU = FU(11265),
      AU = FU(11195);
    AU.registerSerializer("schema", NU.lH), AU.registerSerializer("none", dU.NoneSerializer), uU.Client = tU.Client, uU.MatchMakeError = tU.MatchMakeError, Object.defineProperty(uU, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return aU.ErrorCode
      }
    }), Object.defineProperty(uU, "Protocol", {
      enumerable: !0,
      get: function() {
        return aU.Protocol
      }
    }), uU.EW = gU.EW, uU.Auth = pU.Auth, uU.ServerError = nU.ServerError, uU.lH = NU.lH, uU.getStateCallbacks = NU.getStateCallbacks, uU.registerSerializer = AU.registerSerializer
  },
  11143: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = UU => null !== UU && "object" === typeof UU && UU.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11265: (UU, uU) => {
    uU.NoneSerializer = class {
      setState(UU) {}
      getState() {
        return null
      }
      patch(UU) {}
      teardown() {}
      handshake(UU) {}
    }
  },
  11214: (UU, uU, FU) => {
    var tU = FU(11179);
    uU.lH = class {
      setState(UU, uU) {
        this.qo.decode(UU, uU)
      }
      getState() {
        return this.state
      }
      patch(UU, uU) {
        return this.qo.decode(UU, uU)
      }
      teardown() {
        this.qo.root.clearRefs()
      }
      handshake(UU, uU) {
        this.state ? (tU.Reflection.decode(UU, uU), this.qo = new tU.Decoder(this.state)) : (this.qo = tU.Reflection.decode(UU, uU), this.state = this.qo.state)
      }
    }, uU.getStateCallbacks = function(UU) {
      try {
        return tU.getDecoderStateCallbacks(UU.uC.qo)
      } catch (uU) {
        return
      }
    }
  },
  11195: (UU, uU) => {
    const FU = {};
    uU.getSerializer = function(UU) {
      const uU = FU[UU];
      if (!uU) throw new Error("missing serializer: " + UU);
      return uU
    }, uU.registerSerializer = function(UU, uU) {
      FU[UU] = uU
    }
  },
  11176: (UU, uU, FU) => {
    var tU = FU(11153),
      aU = FU(11179);
    uU.H3TransportTransport = class {
      constructor(UU) {
        this.events = UU, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FU = uU.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(uU.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(UU, FU), this.wt.ready.then((UU => {
          console.log("WebTransport ready!", UU), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((UU => {
            this.reader = UU.value.readable.getReader(), this.writer = UU.value.writable.getWriter(), this.sendSeatReservation(uU.room.roomId, uU.sessionId, uU.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((UU => {
            console.error("failed to read incoming stream", UU), console.error("TODO: close the connection")
          }))
        })).catch((UU => {
          console.log("WebTransport not ready!", UU), this._close()
        })), this.wt.closed.then((UU => {
          console.log("WebTransport closed w/ success", UU), this.events.onclose({
            code: UU.closeCode,
            reason: UU.reason
          })
        })).catch((UU => {
          console.log("WebTransport closed w/ error", UU), this.events.onerror(UU), this.events.onclose({
            code: UU.closeCode,
            reason: UU.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(UU) {
        const uU = aU.encode.number(this.lengthPrefixBuffer, UU.length, {
            offset: 0
          }),
          FU = new Uint8Array(uU + UU.length);
        FU.set(this.lengthPrefixBuffer.subarray(0, uU), 0), FU.set(UU, uU), this.writer.write(FU)
      }
      sendUnreliable(UU) {
        const uU = aU.encode.number(this.lengthPrefixBuffer, UU.length, {
            offset: 0
          }),
          FU = new Uint8Array(uU + UU.length);
        FU.set(this.lengthPrefixBuffer.subarray(0, uU), 0), FU.set(UU, uU), this.unreliableWriter.write(FU)
      }
      close(UU, uU) {
        try {
          this.wt.close({
            closeCode: UU,
            reason: uU
          })
        } catch (FU) {
          console.error(FU)
        }
      }
      readIncomingData() {
        return tU.__awaiter(this, void 0, void 0, (function*() {
          let UU;
          for (; this.isOpen;) {
            try {
              UU = yield this.reader.read();
              const uU = UU.value,
                FU = {
                  offset: 0
                };
              do {
                const UU = aU.decode.number(uU, FU);
                this.events.onmessage({
                  data: uU.subarray(FU.offset, FU.offset + UU)
                }), FU.offset += UU
              } while (FU.offset < uU.length)
            } catch (uU) {
              -1 === uU.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", uU);
              break
            }
            if (UU.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return tU.__awaiter(this, void 0, void 0, (function*() {
          let UU;
          for (; this.isOpen;) {
            try {
              UU = yield this.unreliableReader.read();
              const uU = UU.value,
                FU = {
                  offset: 0
                };
              do {
                const UU = aU.decode.number(uU, FU);
                this.events.onmessage({
                  data: uU.subarray(FU.offset, FU.offset + UU)
                }), FU.offset += UU
              } while (FU.offset < uU.length)
            } catch (uU) {
              -1 === uU.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", uU);
              break
            }
            if (UU.done) break
          }
        }))
      }
      sendSeatReservation(UU, uU, FU) {
        const tU = {
            offset: 0
          },
          gU = [];
        aU.encode.string(gU, UU, tU), aU.encode.string(gU, uU, tU), FU && aU.encode.string(gU, FU, tU), this.writer.write(new Uint8Array(gU).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11184: (UU, uU, FU) => {
    var tU = FU(11188);
    const aU = globalThis.WebSocket || tU;
    uU.WebSocketTransport = class {
      constructor(UU) {
        this.events = UU
      }
      send(UU) {
        this.ws.send(UU)
      }
      sendUnreliable(UU) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(UU, uU) {
        try {
          this.ws = new aU(UU, {
            headers: uU,
            protocols: this.protocols
          })
        } catch (FU) {
          this.ws = new aU(UU, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(UU, uU) {
        this.ws.close(UU, uU)
      }
      get isOpen() {
        return this.ws.readyState === aU.OPEN
      }
    }
  },
  11188: UU => {
    UU.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11238: (UU, uU, FU) => {
    function tU(UU, uU) {
      uU.headers = UU.headers || {}, uU.statusMessage = UU.statusText, uU.statusCode = UU.status, uU.data = UU.response
    }

    function aU(UU, uU, FU) {
      return new Promise((function(aU, gU) {
        FU = FU || {};
        var pU, nU, NU, dU = new XMLHttpRequest,
          AU = FU.body,
          oU = FU.headers || {};
        for (pU in FU.timeout && (dU.timeout = FU.timeout), dU.ontimeout = dU.onerror = function(UU) {
            UU.timeout = "timeout" == UU.type, gU(UU)
          }, dU.onabort = function(UU) {
            UU.aborted = !0, gU(UU)
          }, dU.open(UU, uU.href || uU), dU.onload = function() {
            for (NU = dU.getAllResponseHeaders().trim().split(/[\r\n]+/), tU(dU, dU); nU = NU.shift();) nU = nU.split(": "), dU.headers[nU.shift().toLowerCase()] = nU.join(": ");
            if ((nU = dU.headers["content-type"]) && ~nU.indexOf("application/json")) try {
              dU.data = JSON.parse(dU.data, FU.reviver)
            } catch (UU) {
              return tU(dU, UU), gU(UU)
            }(dU.status >= 400 ? gU : aU)(dU)
          }, typeof FormData < "u" && AU instanceof FormData || AU && "object" == typeof AU && (oU["content-type"] = "application/json", AU = JSON.stringify(AU)), dU.withCredentials = !!FU.withCredentials, oU) dU.setRequestHeader(pU, oU[pU]);
        dU.send(AU), FU.signal && FU.signal.addEventListener("abort", (function() {
          dU.abort()
        }))
      }))
    }
    FU.r(uU), FU.d(uU, {
      del: () => NU,
      get: () => gU,
      patch: () => nU,
      post: () => pU,
      put: () => dU,
      send: () => aU
    });
    var gU = aU.bind(aU, "GET"),
      pU = aU.bind(aU, "POST"),
      nU = aU.bind(aU, "PATCH"),
      NU = aU.bind(aU, "DELETE"),
      dU = aU.bind(aU, "PUT")
  },
  11223: (UU, uU, FU) => {
    var tU, aU, gU;
    FU.r(uU), FU.d(uU, {
      ALWAYS: () => Tu,
      C1: () => iU,
      DECIMAL_FIT: () => mu,
      DECIMAL_ROUND: () => Hu,
      Decoder: () => Nu,
      Encoder: () => lu,
      FLOAT32_OPTIONS: () => Ku,
      NEVER: () => Ou,
      Packr: () => ju,
      RESERVE_START_SPACE: () => Vu,
      RESET_BUFFER_MODE: () => Yu,
      REUSE_BUFFER_MODE: () => wu,
      Unpackr: () => yU,
      addExtension: () => Bu,
      clearSource: () => pu,
      decode: () => Wu,
      decodeIter: () => Du,
      encode: () => fu,
      encodeIter: () => UF,
      isNativeAccelerationEnabled: () => MU,
      mapsAsObjects: () => FF,
      pack: () => Ru,
      roundFloat32: () => Cu,
      unpack: () => Au,
      unpackMultiple: () => ou,
      useRecords: () => uF
    });
    try {
      tU = new TextDecoder
    } catch (tF) {}
    var pU = 0;
    const nU = [];
    var NU, dU, AU, oU, WU, KU = nU,
      xU = 0,
      LU = {},
      eU = 0,
      bU = 0,
      qU = [],
      CU = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class vU {}
    const iU = new vU;
    iU.name = "MessagePack 0xC1";
    var sU, GU, PU, hU = !1,
      EU = 2;
    try {
      new Function("")
    } catch (tF) {
      EU = 1 / 0
    }
    class yU {
      constructor(UU) {
        UU && (!1 === UU.useRecords && void 0 === UU.mapsAsObjects && (UU.mapsAsObjects = !0), UU.sequential && !1 !== UU.trusted && (UU.trusted = !0, UU.structures || 0 == UU.useRecords || (UU.structures = [], UU.maxSharedStructures || (UU.maxSharedStructures = 0))), UU.structures ? UU.structures.sharedLength = UU.structures.length : UU.getStructures && ((UU.structures = []).uninitialized = !0, UU.structures.sharedLength = 0), UU.int64AsNumber && (UU.int64AsType = "number")), Object.assign(this, UU)
      }
      unpack(UU, uU) {
        if (aU) return gu((() => (pu(), this ? this.unpack(UU, uU) : yU.prototype.unpack.call(CU, UU, uU))));
        UU.buffer || UU.constructor !== ArrayBuffer || (UU = "undefined" !== typeof Buffer ? Buffer.from(UU) : new Uint8Array(UU)), "object" === typeof uU ? (gU = uU.end || UU.length, pU = uU.start || 0) : (pU = 0, gU = uU > -1 ? uU : UU.length), xU = 0, bU = 0, dU = null, KU = nU, AU = null, aU = UU;
        try {
          WU = UU.dataView || (UU.dataView = new DataView(UU.buffer, UU.byteOffset, UU.byteLength))
        } catch (tF) {
          if (aU = null, UU instanceof Uint8Array) throw tF;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (UU && "object" == typeof UU ? UU.constructor.name : typeof UU))
        }
        if (this instanceof yU) {
          if (LU = this, this.structures) return NU = this.structures, cU(uU);
          (!NU || NU.length > 0) && (NU = [])
        } else LU = CU, (!NU || NU.length > 0) && (NU = []);
        return cU(uU)
      }
      unpackMultiple(UU, uU) {
        let FU, tU = 0;
        try {
          hU = !0;
          let aU = UU.length,
            gU = this ? this.unpack(UU, aU) : du.unpack(UU, aU);
          if (!uU) {
            for (FU = [gU]; pU < aU;) tU = pU, FU.push(cU());
            return FU
          }
          if (!1 === uU(gU, tU, pU)) return;
          for (; pU < aU;)
            if (tU = pU, !1 === uU(cU(), tU, pU)) return
        } catch (tF) {
          throw tF.lastPosition = tU, tF.values = FU, tF
        } finally {
          hU = !1, pu()
        }
      }
      _mergeStructures(UU, uU) {
        GU && (UU = GU.call(this, UU)), UU = UU || [], Object.isFrozen(UU) && (UU = UU.map((UU => UU.slice(0))));
        for (let FU = 0, tU = UU.length; FU < tU; FU++) {
          let uU = UU[FU];
          uU && (uU.isShared = !0, FU >= 32 && (uU.highByte = FU - 32 >> 5))
        }
        UU.sharedLength = UU.length;
        for (let FU in uU || [])
          if (FU >= 0) {
            let tU = UU[FU],
              aU = uU[FU];
            aU && (tU && ((UU.restoreStructures || (UU.restoreStructures = []))[FU] = tU), UU[FU] = aU)
          } return this.structures = UU
      }
      decode(UU, uU) {
        return this.unpack(UU, uU)
      }
    }

    function cU(UU) {
      try {
        if (!LU.trusted && !hU) {
          let UU = NU.sharedLength || 0;
          UU < NU.length && (NU.length = UU)
        }
        let uU;
        if (LU.randomAccessStructure && aU[pU] < 64 && aU[pU] >= 32 && sU ? (uU = sU(aU, pU, gU, LU), aU = null, UU && UU.lazy || !uU || (uU = uU.toJSON()), pU = gU) : uU = JU(), AU && (pU = AU.postBundlePosition, AU = null), hU && (NU.restoreStructures = null), pU == gU) NU && NU.restoreStructures && zU(), NU = null, aU = null, oU && (oU = null);
        else {
          if (pU > gU) throw new Error("Unexpected end of MessagePack data");
          if (!hU) {
            let UU;
            try {
              UU = JSON.stringify(uU, ((UU, uU) => "bigint" === typeof uU ? `${uU}n` : uU)).slice(0, 100)
            } catch (tF) {
              UU = "(JSON view not available " + tF + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + UU)
          }
        }
        return uU
      } catch (tF) {
        throw NU && NU.restoreStructures && zU(), pu(), (tF instanceof RangeError || tF.message.startsWith("Unexpected end of buffer") || pU > gU) && (tF.incomplete = !0), tF
      }
    }

    function zU() {
      for (let UU in NU.restoreStructures) NU[UU] = NU.restoreStructures[UU];
      NU.restoreStructures = null
    }

    function JU() {
      let UU = aU[pU++];
      if (UU < 160) {
        if (UU < 128) {
          if (UU < 64) return UU;
          {
            let uU = NU[63 & UU] || LU.getStructures && QU()[63 & UU];
            return uU ? (uU.read || (uU.read = ZU(uU, 63 & UU)), uU.read()) : UU
          }
        }
        if (UU < 144) {
          if (UU -= 128, LU.mapsAsObjects) {
            let uU = {};
            for (let FU = 0; FU < UU; FU++) {
              let UU = VU();
              "__proto__" === UU && (UU = "__proto_"), uU[UU] = JU()
            }
            return uU
          } {
            let uU = new Map;
            for (let FU = 0; FU < UU; FU++) uU.set(JU(), JU());
            return uU
          }
        } {
          UU -= 144;
          let uU = new Array(UU);
          for (let FU = 0; FU < UU; FU++) uU[FU] = JU();
          return LU.freezeData ? Object.freeze(uU) : uU
        }
      }
      if (UU < 192) {
        let uU = UU - 160;
        if (bU >= pU) return dU.slice(pU - eU, (pU += uU) - eU);
        if (0 == bU && gU < 140) {
          let UU = uU < 16 ? TU(uU) : OU(uU);
          if (null != UU) return UU
        }
        return rU(uU)
      } {
        let uU;
        switch (UU) {
          case 192:
            return null;
          case 193:
            return AU ? (uU = JU(), uU > 0 ? AU[1].slice(AU.position1, AU.position1 += uU) : AU[0].slice(AU.position0, AU.position0 -= uU)) : iU;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (uU = aU[pU++], void 0 === uU) throw new Error("Unexpected end of buffer");
            return mU(uU);
          case 197:
            return uU = WU.getUint16(pU), pU += 2, mU(uU);
          case 198:
            return uU = WU.getUint32(pU), pU += 4, mU(uU);
          case 199:
            return wU(aU[pU++]);
          case 200:
            return uU = WU.getUint16(pU), pU += 2, wU(uU);
          case 201:
            return uU = WU.getUint32(pU), pU += 4, wU(uU);
          case 202:
            if (uU = WU.getFloat32(pU), LU.useFloat32 > 2) {
              let UU = nu[(127 & aU[pU]) << 1 | aU[pU + 1] >> 7];
              return pU += 4, (UU * uU + (uU > 0 ? .5 : -.5) | 0) / UU
            }
            return pU += 4, uU;
          case 203:
            return uU = WU.getFloat64(pU), pU += 8, uU;
          case 204:
            return aU[pU++];
          case 205:
            return uU = WU.getUint16(pU), pU += 2, uU;
          case 206:
            return uU = WU.getUint32(pU), pU += 4, uU;
          case 207:
            return "number" === LU.int64AsType ? (uU = 4294967296 * WU.getUint32(pU), uU += WU.getUint32(pU + 4)) : "string" === LU.int64AsType ? uU = WU.getBigUint64(pU).toString() : "auto" === LU.int64AsType ? (uU = WU.getBigUint64(pU), uU <= BigInt(2) << BigInt(52) && (uU = Number(uU))) : uU = WU.getBigUint64(pU), pU += 8, uU;
          case 208:
            return WU.getInt8(pU++);
          case 209:
            return uU = WU.getInt16(pU), pU += 2, uU;
          case 210:
            return uU = WU.getInt32(pU), pU += 4, uU;
          case 211:
            return "number" === LU.int64AsType ? (uU = 4294967296 * WU.getInt32(pU), uU += WU.getUint32(pU + 4)) : "string" === LU.int64AsType ? uU = WU.getBigInt64(pU).toString() : "auto" === LU.int64AsType ? (uU = WU.getBigInt64(pU), uU >= BigInt(-2) << BigInt(52) && uU <= BigInt(2) << BigInt(52) && (uU = Number(uU))) : uU = WU.getBigInt64(pU), pU += 8, uU;
          case 212:
            if (uU = aU[pU++], 114 == uU) return Uu(63 & aU[pU++]);
            {
              let UU = qU[uU];
              if (UU) return UU.read ? (pU++, UU.read(JU())) : UU.noBuffer ? (pU++, UU()) : UU(aU.subarray(pU, ++pU));
              throw new Error("Unknown extension " + uU)
            }
          case 213:
            return uU = aU[pU], 114 == uU ? (pU++, Uu(63 & aU[pU++], aU[pU++])) : wU(2);
          case 214:
            return wU(4);
          case 215:
            return wU(8);
          case 216:
            return wU(16);
          case 217:
            return uU = aU[pU++], bU >= pU ? dU.slice(pU - eU, (pU += uU) - eU) : IU(uU);
          case 218:
            return uU = WU.getUint16(pU), bU >= (pU += 2) ? dU.slice(pU - eU, (pU += uU) - eU) : kU(uU);
          case 219:
            return uU = WU.getUint32(pU), bU >= (pU += 4) ? dU.slice(pU - eU, (pU += uU) - eU) : BU(uU);
          case 220:
            return uU = WU.getUint16(pU), pU += 2, RU(uU);
          case 221:
            return uU = WU.getUint32(pU), pU += 4, RU(uU);
          case 222:
            return uU = WU.getUint16(pU), pU += 2, fU(uU);
          case 223:
            return uU = WU.getUint32(pU), pU += 4, fU(uU);
          default:
            if (UU >= 224) return UU - 256;
            if (void 0 === UU) {
              let UU = new Error("Unexpected end of MessagePack data");
              throw UU.incomplete = !0, UU
            }
            throw new Error("Unknown MessagePack token " + UU)
        }
      }
    }
    const SU = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function ZU(UU, uU) {
      function FU() {
        if (FU.count++ > EU) {
          let FU = UU.read = new Function("r", "return function(){return " + (LU.freezeData ? "Object.freeze" : "") + "({" + UU.map((UU => "__proto__" === UU ? "__proto_:r()" : SU.test(UU) ? UU + ":r()" : "[" + JSON.stringify(UU) + "]:r()")).join(",") + "})}")(JU);
          return 0 === UU.highByte && (UU.read = jU(uU, UU.read)), FU()
        }
        let tU = {};
        for (let uU = 0, FU = UU.length; uU < FU; uU++) {
          let FU = UU[uU];
          "__proto__" === FU && (FU = "__proto_"), tU[FU] = JU()
        }
        return LU.freezeData ? Object.freeze(tU) : tU
      }
      return FU.count = 0, 0 === UU.highByte ? jU(uU, FU) : FU
    }
    const jU = (UU, uU) => function() {
      let FU = aU[pU++];
      if (0 === FU) return uU();
      let tU = UU < 32 ? -(UU + (FU << 5)) : UU + (FU << 5),
        gU = NU[tU] || QU()[tU];
      if (!gU) throw new Error("Record id is not defined for " + tU);
      return gU.read || (gU.read = ZU(gU, UU)), gU.read()
    };

    function QU() {
      let UU = gu((() => (aU = null, LU.getStructures())));
      return NU = LU._mergeStructures(UU, NU)
    }
    var rU = XU,
      IU = XU,
      kU = XU,
      BU = XU;
    let MU = !1;

    function XU(UU) {
      let uU;
      if (UU < 16 && (uU = TU(UU))) return uU;
      if (UU > 64 && tU) return tU.decode(aU.subarray(pU, pU += UU));
      const FU = pU + UU,
        gU = [];
      for (uU = ""; pU < FU;) {
        const UU = aU[pU++];
        if (0 === (128 & UU)) gU.push(UU);
        else if (192 === (224 & UU)) {
          const uU = 63 & aU[pU++];
          gU.push((31 & UU) << 6 | uU)
        } else if (224 === (240 & UU)) {
          const uU = 63 & aU[pU++],
            FU = 63 & aU[pU++];
          gU.push((31 & UU) << 12 | uU << 6 | FU)
        } else if (240 === (248 & UU)) {
          let uU = (7 & UU) << 18 | (63 & aU[pU++]) << 12 | (63 & aU[pU++]) << 6 | 63 & aU[pU++];
          uU > 65535 && (uU -= 65536, gU.push(uU >>> 10 & 1023 | 55296), uU = 56320 | 1023 & uU), gU.push(uU)
        } else gU.push(UU);
        gU.length >= 4096 && (uU += lU.apply(String, gU), gU.length = 0)
      }
      return gU.length > 0 && (uU += lU.apply(String, gU)), uU
    }

    function RU(UU) {
      let uU = new Array(UU);
      for (let FU = 0; FU < UU; FU++) uU[FU] = JU();
      return LU.freezeData ? Object.freeze(uU) : uU
    }

    function fU(UU) {
      if (LU.mapsAsObjects) {
        let uU = {};
        for (let FU = 0; FU < UU; FU++) {
          let UU = VU();
          "__proto__" === UU && (UU = "__proto_"), uU[UU] = JU()
        }
        return uU
      } {
        let uU = new Map;
        for (let FU = 0; FU < UU; FU++) uU.set(JU(), JU());
        return uU
      }
    }
    var lU = String.fromCharCode;

    function OU(UU) {
      let uU = pU,
        FU = new Array(UU);
      for (let tU = 0; tU < UU; tU++) {
        const UU = aU[pU++];
        if ((128 & UU) > 0) return void(pU = uU);
        FU[tU] = UU
      }
      return lU.apply(String, FU)
    }

    function TU(UU) {
      if (UU < 4) {
        if (UU < 2) {
          if (0 === UU) return "";
          {
            let UU = aU[pU++];
            return (128 & UU) > 1 ? void(pU -= 1) : lU(UU)
          }
        } {
          let uU = aU[pU++],
            FU = aU[pU++];
          if ((128 & uU) > 0 || (128 & FU) > 0) return void(pU -= 2);
          if (UU < 3) return lU(uU, FU);
          let tU = aU[pU++];
          return (128 & tU) > 0 ? void(pU -= 3) : lU(uU, FU, tU)
        }
      } {
        let uU = aU[pU++],
          FU = aU[pU++],
          tU = aU[pU++],
          gU = aU[pU++];
        if ((128 & uU) > 0 || (128 & FU) > 0 || (128 & tU) > 0 || (128 & gU) > 0) return void(pU -= 4);
        if (UU < 6) {
          if (4 === UU) return lU(uU, FU, tU, gU);
          {
            let UU = aU[pU++];
            return (128 & UU) > 0 ? void(pU -= 5) : lU(uU, FU, tU, gU, UU)
          }
        }
        if (UU < 8) {
          let nU = aU[pU++],
            NU = aU[pU++];
          if ((128 & nU) > 0 || (128 & NU) > 0) return void(pU -= 6);
          if (UU < 7) return lU(uU, FU, tU, gU, nU, NU);
          let dU = aU[pU++];
          return (128 & dU) > 0 ? void(pU -= 7) : lU(uU, FU, tU, gU, nU, NU, dU)
        } {
          let nU = aU[pU++],
            NU = aU[pU++],
            dU = aU[pU++],
            AU = aU[pU++];
          if ((128 & nU) > 0 || (128 & NU) > 0 || (128 & dU) > 0 || (128 & AU) > 0) return void(pU -= 8);
          if (UU < 10) {
            if (8 === UU) return lU(uU, FU, tU, gU, nU, NU, dU, AU);
            {
              let UU = aU[pU++];
              return (128 & UU) > 0 ? void(pU -= 9) : lU(uU, FU, tU, gU, nU, NU, dU, AU, UU)
            }
          }
          if (UU < 12) {
            let oU = aU[pU++],
              WU = aU[pU++];
            if ((128 & oU) > 0 || (128 & WU) > 0) return void(pU -= 10);
            if (UU < 11) return lU(uU, FU, tU, gU, nU, NU, dU, AU, oU, WU);
            let KU = aU[pU++];
            return (128 & KU) > 0 ? void(pU -= 11) : lU(uU, FU, tU, gU, nU, NU, dU, AU, oU, WU, KU)
          } {
            let oU = aU[pU++],
              WU = aU[pU++],
              KU = aU[pU++],
              xU = aU[pU++];
            if ((128 & oU) > 0 || (128 & WU) > 0 || (128 & KU) > 0 || (128 & xU) > 0) return void(pU -= 12);
            if (UU < 14) {
              if (12 === UU) return lU(uU, FU, tU, gU, nU, NU, dU, AU, oU, WU, KU, xU);
              {
                let UU = aU[pU++];
                return (128 & UU) > 0 ? void(pU -= 13) : lU(uU, FU, tU, gU, nU, NU, dU, AU, oU, WU, KU, xU, UU)
              }
            } {
              let LU = aU[pU++],
                eU = aU[pU++];
              if ((128 & LU) > 0 || (128 & eU) > 0) return void(pU -= 14);
              if (UU < 15) return lU(uU, FU, tU, gU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU);
              let bU = aU[pU++];
              return (128 & bU) > 0 ? void(pU -= 15) : lU(uU, FU, tU, gU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU)
            }
          }
        }
      }
    }

    function HU() {
      let UU, uU = aU[pU++];
      if (uU < 192) UU = uU - 160;
      else switch (uU) {
        case 217:
          UU = aU[pU++];
          break;
        case 218:
          UU = WU.getUint16(pU), pU += 2;
          break;
        case 219:
          UU = WU.getUint32(pU), pU += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return XU(UU)
    }

    function mU(UU) {
      return LU.copyBuffers ? Uint8Array.prototype.slice.call(aU, pU, pU += UU) : aU.subarray(pU, pU += UU)
    }

    function wU(UU) {
      let uU = aU[pU++];
      if (qU[uU]) {
        let FU;
        return qU[uU](aU.subarray(pU, FU = pU += UU), (UU => {
          pU = UU;
          try {
            return JU()
          } finally {
            pU = FU
          }
        }))
      }
      throw new Error("Unknown extension type " + uU)
    }
    var YU = new Array(4096);

    function VU() {
      let UU = aU[pU++];
      if (!(UU >= 160 && UU < 192)) return pU--, DU(JU());
      if (UU -= 160, bU >= pU) return dU.slice(pU - eU, (pU += UU) - eU);
      if (!(0 == bU && gU < 180)) return rU(UU);
      let uU, FU = 4095 & (UU << 5 ^ (UU > 1 ? WU.getUint16(pU) : UU > 0 ? aU[pU] : 0)),
        tU = YU[FU],
        nU = pU,
        NU = pU + UU - 3,
        AU = 0;
      if (tU && tU.bytes == UU) {
        for (; nU < NU;) {
          if (uU = WU.getUint32(nU), uU != tU[AU++]) {
            nU = 1879048192;
            break
          }
          nU += 4
        }
        for (NU += 3; nU < NU;)
          if (uU = aU[nU++], uU != tU[AU++]) {
            nU = 1879048192;
            break
          } if (nU === NU) return pU = nU, tU.string;
        NU -= 3, nU = pU
      }
      for (tU = [], YU[FU] = tU, tU.bytes = UU; nU < NU;) uU = WU.getUint32(nU), tU.push(uU), nU += 4;
      for (NU += 3; nU < NU;) uU = aU[nU++], tU.push(uU);
      let oU = UU < 16 ? TU(UU) : OU(UU);
      return tU.string = null != oU ? oU : rU(UU)
    }

    function DU(UU) {
      if ("string" === typeof UU) return UU;
      if ("number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU) return UU.toString();
      if (null == UU) return UU + "";
      if (LU.allowArraysInMapKeys && Array.isArray(UU) && UU.flat().every((UU => ["string", "number", "boolean", "bigint"].includes(typeof UU)))) return UU.flat().toString();
      throw new Error("Invalid property type for record: " + typeof UU)
    }
    const Uu = (UU, uU) => {
      let FU = JU().map(DU),
        tU = UU;
      void 0 !== uU && (UU = UU < 32 ? -((uU << 5) + UU) : (uU << 5) + UU, FU.highByte = uU);
      let aU = NU[UU];
      return aU && (aU.isShared || hU) && ((NU.restoreStructures || (NU.restoreStructures = []))[UU] = aU), NU[UU] = FU, FU.read = ZU(FU, tU), FU.read()
    };
    qU[0] = () => {}, qU[0].noBuffer = !0, qU[66] = UU => {
      let uU = UU.length,
        FU = BigInt(128 & UU[0] ? UU[0] - 256 : UU[0]);
      for (let tU = 1; tU < uU; tU++) FU <<= BigInt(8), FU += BigInt(UU[tU]);
      return FU
    };
    let uu = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    qU[101] = () => {
      let UU = JU();
      return (uu[UU[0]] || Error)(UU[1], {
        cause: UU[2]
      })
    }, qU[105] = UU => {
      if (!1 === LU.structuredClone) throw new Error("Structured clone extension is disabled");
      let uU = WU.getUint32(pU - 4);
      oU || (oU = new Map);
      let FU, tU = aU[pU];
      FU = tU >= 144 && tU < 160 || 220 == tU || 221 == tU ? [] : {};
      let gU = {
        target: FU
      };
      oU.set(uU, gU);
      let nU = JU();
      return gU.used ? Object.assign(FU, nU) : (gU.target = nU, nU)
    }, qU[112] = UU => {
      if (!1 === LU.structuredClone) throw new Error("Structured clone extension is disabled");
      let uU = WU.getUint32(pU - 4),
        FU = oU.get(uU);
      return FU.used = !0, FU.target
    }, qU[115] = () => new Set(JU());
    const Fu = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((UU => UU + "Array"));
    let tu = "object" === typeof globalThis ? globalThis : window;
    qU[116] = UU => {
      let uU = UU[0],
        FU = Fu[uU];
      if (!FU) {
        if (16 === uU) {
          let uU = new ArrayBuffer(UU.length - 1);
          return new Uint8Array(uU).set(UU.subarray(1)), uU
        }
        throw new Error("Could not find typed array for code " + uU)
      }
      return new tu[FU](Uint8Array.prototype.slice.call(UU, 1).buffer)
    }, qU[120] = () => {
      let UU = JU();
      return new RegExp(UU[0], UU[1])
    };
    const au = [];

    function gu(UU) {
      PU && PU();
      let uU = gU,
        FU = pU,
        tU = xU,
        nU = eU,
        qU = bU,
        CU = dU,
        vU = KU,
        iU = oU,
        sU = AU,
        GU = new Uint8Array(aU.slice(0, gU)),
        EU = NU,
        yU = NU.slice(0, NU.length),
        cU = LU,
        zU = hU,
        JU = UU();
      return gU = uU, pU = FU, xU = tU, eU = nU, bU = qU, dU = CU, KU = vU, oU = iU, AU = sU, aU = GU, hU = zU, (NU = EU).splice(0, NU.length, ...yU), LU = cU, WU = new DataView(aU.buffer, aU.byteOffset, aU.byteLength), JU
    }

    function pu() {
      aU = null, oU = null, NU = null
    }
    qU[98] = UU => {
      let uU = (UU[0] << 24) + (UU[1] << 16) + (UU[2] << 8) + UU[3],
        FU = pU;
      return pU += uU - UU.length, AU = au, (AU = [HU(), HU()]).position0 = 0, AU.position1 = 0, AU.postBundlePosition = pU, pU = FU, JU()
    }, qU[255] = UU => 4 == UU.length ? new Date(1e3 * (16777216 * UU[0] + (UU[1] << 16) + (UU[2] << 8) + UU[3])) : 8 == UU.length ? new Date(((UU[0] << 22) + (UU[1] << 14) + (UU[2] << 6) + (UU[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & UU[3]) + 16777216 * UU[4] + (UU[5] << 16) + (UU[6] << 8) + UU[7])) : 12 == UU.length ? new Date(((UU[0] << 24) + (UU[1] << 16) + (UU[2] << 8) + UU[3]) / 1e6 + 1e3 * ((128 & UU[4] ? -281474976710656 : 0) + 1099511627776 * UU[6] + 4294967296 * UU[7] + 16777216 * UU[8] + (UU[9] << 16) + (UU[10] << 8) + UU[11])) : new Date("invalid");
    const nu = new Array(147);
    for (let aF = 0; aF < 256; aF++) nu[aF] = +("1e" + Math.floor(45.15 - .30103 * aF));
    const Nu = yU;
    var du = new yU({
      useRecords: !1
    });
    const Au = du.unpack,
      ou = du.unpackMultiple,
      Wu = du.unpack,
      Ku = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let xu, Lu, eu, bu = new Float32Array(1),
      qu = new Uint8Array(bu.buffer, 0, 4);

    function Cu(UU) {
      bu[0] = UU;
      let uU = nu[(127 & qu[3]) << 1 | qu[2] >> 7];
      return (uU * UU + (UU > 0 ? .5 : -.5) | 0) / uU
    }
    try {
      xu = new TextEncoder
    } catch (tF) {}
    const vu = "undefined" !== typeof Buffer,
      iu = vu ? function(UU) {
        return Buffer.allocUnsafeSlow(UU)
      } : Uint8Array,
      su = vu ? Buffer : Uint8Array,
      Gu = vu ? 4294967296 : 2144337920;
    let Pu, hu, Eu, yu, cu, zu = 0,
      Ju = null;
    const Su = /[\u0080-\uFFFF]/,
      Zu = Symbol("record-id");
    class ju extends yU {
      constructor(UU) {
        let uU, FU, tU, aU;
        super(UU), this.offset = 0;
        let gU = su.prototype.utf8Write ? function(UU, uU) {
            return Pu.utf8Write(UU, uU, Pu.byteLength - uU)
          } : !(!xu || !xu.encodeInto) && function(UU, uU) {
            return xu.encodeInto(UU, Pu.subarray(uU)).written
          },
          pU = this;
        UU || (UU = {});
        let nU = UU && UU.sequential,
          NU = UU.structures || UU.saveStructures,
          dU = UU.maxSharedStructures;
        if (null == dU && (dU = NU ? 32 : 0), dU > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        UU.structuredClone && void 0 == UU.moreTypes && (this.moreTypes = !0);
        let AU = UU.maxOwnStructures;
        null == AU && (AU = NU ? 32 : 64), this.structures || 0 == UU.useRecords || (this.structures = []);
        let oU = dU > 32 || AU + dU > 64,
          WU = dU + 64,
          KU = dU + AU + 64;
        if (KU > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let xU = [],
          LU = 0,
          eU = 0;
        this.pack = this.encode = function(UU, gU) {
          if (Pu || (Pu = new iu(8192), Eu = Pu.dataView || (Pu.dataView = new DataView(Pu.buffer, 0, 8192)), zu = 0), yu = Pu.length - 10, yu - zu < 2048 ? (Pu = new iu(Pu.length), Eu = Pu.dataView || (Pu.dataView = new DataView(Pu.buffer, 0, Pu.length)), yu = Pu.length - 10, zu = 0) : zu = zu + 7 & 2147483640, uU = zu, gU & Vu && (zu += 255 & gU), aU = pU.structuredClone ? new Map : null, pU.bundleStrings && "string" !== typeof UU ? (Ju = [], Ju.size = 1 / 0) : Ju = null, tU = pU.structures, tU) {
            tU.uninitialized && (tU = pU._mergeStructures(pU.getStructures()));
            let UU = tU.sharedLength || 0;
            if (UU > dU) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + tU.sharedLength);
            if (!tU.transitions) {
              tU.transitions = Object.create(null);
              for (let uU = 0; uU < UU; uU++) {
                let UU = tU[uU];
                if (!UU) continue;
                let FU, aU = tU.transitions;
                for (let uU = 0, tU = UU.length; uU < tU; uU++) {
                  let tU = UU[uU];
                  FU = aU[tU], FU || (FU = aU[tU] = Object.create(null)), aU = FU
                }
                aU[Zu] = uU + 64
              }
              this.lastNamedStructuresLength = UU
            }
            nU || (tU.nextId = UU + 64)
          }
          let NU;
          FU && (FU = !1);
          try {
            pU.randomAccessStructure && UU && UU.constructor && UU.constructor === Object ? yU(UU) : CU(UU);
            let FU = Ju;
            if (Ju && ku(uU, CU, 0), aU && aU.idsToInsert) {
              let UU = aU.idsToInsert.sort(((UU, uU) => UU.offset > uU.offset ? 1 : -1)),
                tU = UU.length,
                gU = -1;
              for (; FU && tU > 0;) {
                let aU = UU[--tU].offset + uU;
                aU < FU.stringsPosition + uU && -1 === gU && (gU = 0), aU > FU.position + uU ? gU >= 0 && (gU += 6) : (gU >= 0 && (Eu.setUint32(FU.position + uU, Eu.getUint32(FU.position + uU) + gU), gU = -1), FU = FU.previous, tU++)
              }
              gU >= 0 && FU && Eu.setUint32(FU.position + uU, Eu.getUint32(FU.position + uU) + gU), zu += 6 * UU.length, zu > yu && PU(zu), pU.offset = zu;
              let nU = function(UU, uU) {
                let FU, tU = 6 * uU.length,
                  aU = UU.length - tU;
                for (; FU = uU.pop();) {
                  let uU = FU.offset,
                    gU = FU.id;
                  UU.copyWithin(uU + tU, uU, aU), tU -= 6;
                  let pU = uU + tU;
                  UU[pU++] = 214, UU[pU++] = 105, UU[pU++] = gU >> 24, UU[pU++] = gU >> 16 & 255, UU[pU++] = gU >> 8 & 255, UU[pU++] = 255 & gU, aU = uU
                }
                return UU
              }(Pu.subarray(uU, zu), UU);
              return aU = null, nU
            }
            return pU.offset = zu, gU & wu ? (Pu.start = uU, Pu.end = zu, Pu) : Pu.subarray(uU, zu)
          } catch (tF) {
            throw NU = tF, tF
          } finally {
            if (tU && (bU(), FU && pU.saveStructures)) {
              let FU = tU.sharedLength || 0,
                aU = Pu.subarray(uU, zu),
                nU = Mu(tU, pU);
              if (!NU) return !1 === pU.saveStructures(nU, nU.isCompatible) ? pU.pack(UU, gU) : (pU.lastNamedStructuresLength = FU, Pu.length > 1073741824 && (Pu = null), aU)
            }
            Pu.length > 1073741824 && (Pu = null), gU & Yu && (zu = uU)
          }
        };
        const bU = () => {
            eU < 10 && eU++;
            let UU = tU.sharedLength || 0;
            if (tU.length > UU && !nU && (tU.length = UU), LU > 1e4) tU.transitions = null, eU = 0, LU = 0, xU.length > 0 && (xU = []);
            else if (xU.length > 0 && !nU) {
              for (let UU = 0, uU = xU.length; UU < uU; UU++) xU[UU][Zu] = 0;
              xU = []
            }
          },
          qU = UU => {
            var uU = UU.length;
            uU < 16 ? Pu[zu++] = 144 | uU : uU < 65536 ? (Pu[zu++] = 220, Pu[zu++] = uU >> 8, Pu[zu++] = 255 & uU) : (Pu[zu++] = 221, Eu.setUint32(zu, uU), zu += 4);
            for (let FU = 0; FU < uU; FU++) CU(UU[FU])
          },
          CU = UU => {
            zu > yu && (Pu = PU(zu));
            var FU, tU = typeof UU;
            if ("string" === tU) {
              let tU, aU = UU.length;
              if (Ju && aU >= 4 && aU < 4096) {
                if ((Ju.size += aU) > 21760) {
                  let UU, FU, tU = (Ju[0] ? 3 * Ju[0].length + Ju[1].length : 0) + 10;
                  zu + tU > yu && (Pu = PU(zu + tU)), Ju.position ? (FU = Ju, Pu[zu] = 200, zu += 3, Pu[zu++] = 98, UU = zu - uU, zu += 4, ku(uU, CU, 0), Eu.setUint16(UU + uU - 3, zu - uU - UU)) : (Pu[zu++] = 214, Pu[zu++] = 98, UU = zu - uU, zu += 4), Ju = ["", ""], Ju.previous = FU, Ju.size = 0, Ju.position = UU
                }
                let FU = Su.test(UU);
                return Ju[FU ? 0 : 1] += UU, Pu[zu++] = 193, void CU(FU ? -aU : aU)
              }
              tU = aU < 32 ? 1 : aU < 256 ? 2 : aU < 65536 ? 3 : 5;
              let pU = 3 * aU;
              if (zu + pU > yu && (Pu = PU(zu + pU)), aU < 64 || !gU) {
                let uU, gU, pU, nU = zu + tU;
                for (uU = 0; uU < aU; uU++) gU = UU.charCodeAt(uU), gU < 128 ? Pu[nU++] = gU : gU < 2048 ? (Pu[nU++] = gU >> 6 | 192, Pu[nU++] = 63 & gU | 128) : 55296 === (64512 & gU) && 56320 === (64512 & (pU = UU.charCodeAt(uU + 1))) ? (gU = 65536 + ((1023 & gU) << 10) + (1023 & pU), uU++, Pu[nU++] = gU >> 18 | 240, Pu[nU++] = gU >> 12 & 63 | 128, Pu[nU++] = gU >> 6 & 63 | 128, Pu[nU++] = 63 & gU | 128) : (Pu[nU++] = gU >> 12 | 224, Pu[nU++] = gU >> 6 & 63 | 128, Pu[nU++] = 63 & gU | 128);
                FU = nU - zu - tU
              } else FU = gU(UU, zu + tU);
              FU < 32 ? Pu[zu++] = 160 | FU : FU < 256 ? (tU < 2 && Pu.copyWithin(zu + 2, zu + 1, zu + 1 + FU), Pu[zu++] = 217, Pu[zu++] = FU) : FU < 65536 ? (tU < 3 && Pu.copyWithin(zu + 3, zu + 2, zu + 2 + FU), Pu[zu++] = 218, Pu[zu++] = FU >> 8, Pu[zu++] = 255 & FU) : (tU < 5 && Pu.copyWithin(zu + 5, zu + 3, zu + 3 + FU), Pu[zu++] = 219, Eu.setUint32(zu, FU), zu += 4), zu += FU
            } else if ("number" === tU)
              if (UU >>> 0 === UU) UU < 32 || UU < 128 && !1 === this.useRecords || UU < 64 && !this.randomAccessStructure ? Pu[zu++] = UU : UU < 256 ? (Pu[zu++] = 204, Pu[zu++] = UU) : UU < 65536 ? (Pu[zu++] = 205, Pu[zu++] = UU >> 8, Pu[zu++] = 255 & UU) : (Pu[zu++] = 206, Eu.setUint32(zu, UU), zu += 4);
              else if ((UU | 0) === UU) UU >= -32 ? Pu[zu++] = 256 + UU : UU >= -128 ? (Pu[zu++] = 208, Pu[zu++] = UU + 256) : UU >= -32768 ? (Pu[zu++] = 209, Eu.setInt16(zu, UU), zu += 2) : (Pu[zu++] = 210, Eu.setInt32(zu, UU), zu += 4);
            else {
              let uU;
              if ((uU = this.useFloat32) > 0 && UU < 4294967296 && UU >= -2147483648) {
                let FU;
                if (Pu[zu++] = 202, Eu.setFloat32(zu, UU), uU < 4 || ((FU = UU * nu[(127 & Pu[zu]) << 1 | Pu[zu + 1] >> 7]) | 0) === FU) return void(zu += 4);
                zu--
              }
              Pu[zu++] = 203, Eu.setFloat64(zu, UU), zu += 8
            } else if ("object" === tU || "function" === tU)
              if (UU) {
                if (aU) {
                  let FU = aU.get(UU);
                  if (FU) {
                    if (!FU.id) {
                      let UU = aU.idsToInsert || (aU.idsToInsert = []);
                      FU.id = UU.push(FU)
                    }
                    return Pu[zu++] = 214, Pu[zu++] = 112, Eu.setUint32(zu, FU.id), void(zu += 4)
                  }
                  aU.set(UU, {
                    offset: zu - uU
                  })
                }
                let gU = UU.constructor;
                if (gU === Object) GU(UU);
                else if (gU === Array) qU(UU);
                else if (gU === Map)
                  if (this.mapAsEmptyObject) Pu[zu++] = 128;
                  else {
                    (FU = UU.size) < 16 ? Pu[zu++] = 128 | FU : FU < 65536 ? (Pu[zu++] = 222, Pu[zu++] = FU >> 8, Pu[zu++] = 255 & FU) : (Pu[zu++] = 223, Eu.setUint32(zu, FU), zu += 4);
                    for (let [uU, FU] of UU) CU(uU), CU(FU)
                  }
                else {
                  for (let uU = 0, FU = Lu.length; uU < FU; uU++) {
                    if (UU instanceof eu[uU]) {
                      let FU = Lu[uU];
                      if (FU.write) {
                        FU.type && (Pu[zu++] = 212, Pu[zu++] = FU.type, Pu[zu++] = 0);
                        let uU = FU.write.call(this, UU);
                        return void(uU === UU ? Array.isArray(UU) ? qU(UU) : GU(UU) : CU(uU))
                      }
                      let tU, aU = Pu,
                        gU = Eu,
                        pU = zu;
                      Pu = null;
                      try {
                        tU = FU.pack.call(this, UU, (UU => (Pu = aU, aU = null, zu += UU, zu > yu && PU(zu), {
                          target: Pu,
                          targetView: Eu,
                          position: zu - UU
                        })), CU)
                      } finally {
                        aU && (Pu = aU, Eu = gU, zu = pU, yu = Pu.length - 10)
                      }
                      return void(tU && (tU.length + zu > yu && PU(tU.length + zu), zu = Iu(tU, Pu, zu, FU.type)))
                    }
                  }
                  if (Array.isArray(UU)) qU(UU);
                  else {
                    if (UU.toJSON) {
                      const uU = UU.toJSON();
                      if (uU !== UU) return CU(uU)
                    }
                    if ("function" === tU) return CU(this.writeFunction && this.writeFunction(UU));
                    GU(UU)
                  }
                }
              } else Pu[zu++] = 192;
            else if ("boolean" === tU) Pu[zu++] = UU ? 195 : 194;
            else if ("bigint" === tU) {
              if (UU < BigInt(1) << BigInt(63) && UU >= -(BigInt(1) << BigInt(63))) Pu[zu++] = 211, Eu.setBigInt64(zu, UU);
              else if (UU < BigInt(1) << BigInt(64) && UU > 0) Pu[zu++] = 207, Eu.setBigUint64(zu, UU);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return CU(UU.toString());
                  if (this.useBigIntExtension && UU < BigInt(2) ** BigInt(1023) && UU > -(BigInt(2) ** BigInt(1023))) {
                    Pu[zu++] = 199, zu++, Pu[zu++] = 66;
                    let uU, FU = [];
                    do {
                      let tU = UU & BigInt(255);
                      uU = (tU & BigInt(128)) === (UU < BigInt(0) ? BigInt(128) : BigInt(0)), FU.push(tU), UU >>= BigInt(8)
                    } while (UU !== BigInt(0) && UU !== BigInt(-1) || !uU);
                    Pu[zu - 2] = FU.length;
                    for (let UU = FU.length; UU > 0;) Pu[zu++] = Number(FU[--UU]);
                    return
                  }
                  throw new RangeError(UU + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Pu[zu++] = 203, Eu.setFloat64(zu, Number(UU))
              }
              zu += 8
            } else {
              if ("undefined" !== tU) throw new Error("Unknown type: " + tU);
              this.encodeUndefinedAsNil ? Pu[zu++] = 192 : (Pu[zu++] = 212, Pu[zu++] = 0, Pu[zu++] = 0)
            }
          },
          vU = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? UU => {
            let uU;
            if (this.skipValues) {
              uU = [];
              for (let FU in UU) "function" === typeof UU.hasOwnProperty && !UU.hasOwnProperty(FU) || this.skipValues.includes(UU[FU]) || uU.push(FU)
            } else uU = Object.keys(UU);
            let FU, tU = uU.length;
            if (tU < 16 ? Pu[zu++] = 128 | tU : tU < 65536 ? (Pu[zu++] = 222, Pu[zu++] = tU >> 8, Pu[zu++] = 255 & tU) : (Pu[zu++] = 223, Eu.setUint32(zu, tU), zu += 4), this.coercibleKeyAsNumber)
              for (let aU = 0; aU < tU; aU++) {
                FU = uU[aU];
                let tU = Number(FU);
                CU(isNaN(tU) ? FU : tU), CU(UU[FU])
              } else
                for (let aU = 0; aU < tU; aU++) CU(FU = uU[aU]), CU(UU[FU])
          } : UU => {
            Pu[zu++] = 222;
            let FU = zu - uU;
            zu += 2;
            let tU = 0;
            for (let uU in UU)("function" !== typeof UU.hasOwnProperty || UU.hasOwnProperty(uU)) && (CU(uU), CU(UU[uU]), tU++);
            if (tU > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Pu[FU++ + uU] = tU >> 8, Pu[FU + uU] = 255 & tU
          },
          iU = !1 === this.useRecords ? vU : UU.progressiveRecords && !oU ? UU => {
            let FU, aU, gU = tU.transitions || (tU.transitions = Object.create(null)),
              pU = zu++ - uU;
            for (let nU in UU)
              if ("function" !== typeof UU.hasOwnProperty || UU.hasOwnProperty(nU)) {
                if (FU = gU[nU], FU) gU = FU;
                else {
                  let NU = Object.keys(UU),
                    dU = gU;
                  gU = tU.transitions;
                  let AU = 0;
                  for (let UU = 0, uU = NU.length; UU < uU; UU++) {
                    let uU = NU[UU];
                    FU = gU[uU], FU || (FU = gU[uU] = Object.create(null), AU++), gU = FU
                  }
                  pU + uU + 1 == zu ? (zu--, hU(gU, NU, AU)) : EU(gU, NU, pU, AU), aU = !0, gU = dU[nU]
                }
                CU(UU[nU])
              } if (!aU) {
              let FU = gU[Zu];
              FU ? Pu[pU + uU] = FU : EU(gU, Object.keys(UU), pU, 0)
            }
          } : UU => {
            let uU, FU = tU.transitions || (tU.transitions = Object.create(null)),
              aU = 0;
            for (let tU in UU)("function" !== typeof UU.hasOwnProperty || UU.hasOwnProperty(tU)) && (uU = FU[tU], uU || (uU = FU[tU] = Object.create(null), aU++), FU = uU);
            let gU = FU[Zu];
            gU ? gU >= 96 && oU ? (Pu[zu++] = 96 + (31 & (gU -= 96)), Pu[zu++] = gU >> 5) : Pu[zu++] = gU : hU(FU, FU.__keys__ || Object.keys(UU), aU);
            for (let tU in UU)("function" !== typeof UU.hasOwnProperty || UU.hasOwnProperty(tU)) && CU(UU[tU])
          },
          sU = "function" == typeof this.useRecords && this.useRecords,
          GU = sU ? UU => {
            sU(UU) ? iU(UU) : vU(UU)
          } : iU,
          PU = UU => {
            let FU;
            if (UU > 16777216) {
              if (UU - uU > Gu) throw new Error("Packed buffer would be larger than maximum buffer size");
              FU = Math.min(Gu, 4096 * Math.round(Math.max((UU - uU) * (UU > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else FU = 1 + (Math.max(UU - uU << 2, Pu.length - 1) >> 12) << 12;
            let tU = new iu(FU);
            return Eu = tU.dataView || (tU.dataView = new DataView(tU.buffer, 0, FU)), UU = Math.min(UU, Pu.length), Pu.copy ? Pu.copy(tU, 0, uU, UU) : tU.set(Pu.slice(uU, UU)), zu -= uU, uU = 0, yu = tU.length - 10, Pu = tU
          },
          hU = (UU, uU, aU) => {
            let gU = tU.nextId;
            gU || (gU = 64), gU < WU && this.shouldShareStructure && !this.shouldShareStructure(uU) ? (gU = tU.nextOwnId, gU < KU || (gU = WU), tU.nextOwnId = gU + 1) : (gU >= KU && (gU = WU), tU.nextId = gU + 1);
            let pU = uU.highByte = gU >= 96 && oU ? gU - 96 >> 5 : -1;
            UU[Zu] = gU, UU.__keys__ = uU, tU[gU - 64] = uU, gU < WU ? (uU.isShared = !0, tU.sharedLength = gU - 63, FU = !0, pU >= 0 ? (Pu[zu++] = 96 + (31 & gU), Pu[zu++] = pU) : Pu[zu++] = gU) : (pU >= 0 ? (Pu[zu++] = 213, Pu[zu++] = 114, Pu[zu++] = 96 + (31 & gU), Pu[zu++] = pU) : (Pu[zu++] = 212, Pu[zu++] = 114, Pu[zu++] = gU), aU && (LU += eU * aU), xU.length >= AU && (xU.shift()[Zu] = 0), xU.push(UU), CU(uU))
          },
          EU = (UU, FU, tU, aU) => {
            let gU = Pu,
              pU = zu,
              nU = yu,
              NU = uU;
            Pu = hu, zu = 0, uU = 0, Pu || (hu = Pu = new iu(8192)), yu = Pu.length - 10, hU(UU, FU, aU), hu = Pu;
            let dU = zu;
            if (Pu = gU, zu = pU, yu = nU, uU = NU, dU > 1) {
              let UU = zu + dU - 1;
              UU > yu && PU(UU);
              let FU = tU + uU;
              Pu.copyWithin(FU + dU, FU + 1, zu), Pu.set(hu.slice(0, dU), FU), zu = UU
            } else Pu[tU + uU] = hu[0]
          },
          yU = UU => {
            let aU = cu(UU, Pu, uU, zu, tU, PU, ((UU, uU, tU) => {
              if (tU) return FU = !0;
              zu = uU;
              let aU = Pu;
              return CU(UU), bU(), aU !== Pu ? {
                position: zu,
                targetView: Eu,
                target: Pu
              } : zu
            }), this);
            if (0 === aU) return GU(UU);
            zu = aU
          }
      }
      useBuffer(UU) {
        Pu = UU, Eu = Pu.dataView || (Pu.dataView = new DataView(Pu.buffer, Pu.byteOffset, Pu.byteLength)), zu = 0
      }
      set position(UU) {
        zu = UU
      }
      get position() {
        return zu
      }
      set buffer(UU) {
        Pu = UU
      }
      get buffer() {
        return Pu
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Qu(UU, uU, FU, tU) {
      let aU = UU.byteLength;
      if (aU + 1 < 256) {
        var {
          target: gU,
          position: pU
        } = FU(4 + aU);
        gU[pU++] = 199, gU[pU++] = aU + 1
      } else if (aU + 1 < 65536) {
        var {
          target: gU,
          position: pU
        } = FU(5 + aU);
        gU[pU++] = 200, gU[pU++] = aU + 1 >> 8, gU[pU++] = aU + 1 & 255
      } else {
        var {
          target: gU,
          position: pU,
          targetView: nU
        } = FU(7 + aU);
        gU[pU++] = 201, nU.setUint32(pU, aU + 1), pU += 4
      }
      gU[pU++] = 116, gU[pU++] = uU, UU.buffer || (UU = new Uint8Array(UU)), gU.set(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength), pU)
    }

    function ru(UU, uU) {
      let FU = UU.byteLength;
      var tU, aU;
      if (FU < 256) {
        var {
          target: tU,
          position: aU
        } = uU(FU + 2);
        tU[aU++] = 196, tU[aU++] = FU
      } else if (FU < 65536) {
        var {
          target: tU,
          position: aU
        } = uU(FU + 3);
        tU[aU++] = 197, tU[aU++] = FU >> 8, tU[aU++] = 255 & FU
      } else {
        var {
          target: tU,
          position: aU,
          targetView: gU
        } = uU(FU + 5);
        tU[aU++] = 198, gU.setUint32(aU, FU), aU += 4
      }
      tU.set(UU, aU)
    }

    function Iu(UU, uU, FU, tU) {
      let aU = UU.length;
      switch (aU) {
        case 1:
          uU[FU++] = 212;
          break;
        case 2:
          uU[FU++] = 213;
          break;
        case 4:
          uU[FU++] = 214;
          break;
        case 8:
          uU[FU++] = 215;
          break;
        case 16:
          uU[FU++] = 216;
          break;
        default:
          aU < 256 ? (uU[FU++] = 199, uU[FU++] = aU) : aU < 65536 ? (uU[FU++] = 200, uU[FU++] = aU >> 8, uU[FU++] = 255 & aU) : (uU[FU++] = 201, uU[FU++] = aU >> 24, uU[FU++] = aU >> 16 & 255, uU[FU++] = aU >> 8 & 255, uU[FU++] = 255 & aU)
      }
      return uU[FU++] = tU, uU.set(UU, FU), FU += aU
    }

    function ku(UU, uU, FU) {
      if (Ju.length > 0) {
        Eu.setUint32(Ju.position + UU, zu + FU - Ju.position - UU), Ju.stringsPosition = zu - UU;
        let tU = Ju;
        Ju = null, uU(tU[0]), uU(tU[1])
      }
    }

    function Bu(UU) {
      if (UU.Class) {
        if (!UU.pack && !UU.write) throw new Error("Extension has no pack or write function");
        if (UU.pack && !UU.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        eu.unshift(UU.Class), Lu.unshift(UU)
      }! function(UU) {
        UU.unpack ? qU[UU.type] = UU.unpack : qU[UU.type] = UU
      }(UU)
    }

    function Mu(UU, uU) {
      return UU.isCompatible = UU => {
        let FU = !UU || (uU.lastNamedStructuresLength || 0) === UU.length;
        return FU || uU._mergeStructures(UU), FU
      }, UU
    }
    eu = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, vU], Lu = [{
      pack(UU, uU, FU) {
        let tU = UU.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === UU.getMilliseconds()) && tU >= 0 && tU < 4294967296) {
          let {
            target: UU,
            targetView: FU,
            position: aU
          } = uU(6);
          UU[aU++] = 214, UU[aU++] = 255, FU.setUint32(aU, tU)
        } else if (tU > 0 && tU < 4294967296) {
          let {
            target: FU,
            targetView: aU,
            position: gU
          } = uU(10);
          FU[gU++] = 215, FU[gU++] = 255, aU.setUint32(gU, 4e6 * UU.getMilliseconds() + (tU / 1e3 / 4294967296 | 0)), aU.setUint32(gU + 4, tU)
        } else if (isNaN(tU)) {
          if (this.onInvalidDate) return uU(0), FU(this.onInvalidDate());
          let {
            target: UU,
            targetView: tU,
            position: aU
          } = uU(3);
          UU[aU++] = 212, UU[aU++] = 255, UU[aU++] = 255
        } else {
          let {
            target: FU,
            targetView: aU,
            position: gU
          } = uU(15);
          FU[gU++] = 199, FU[gU++] = 12, FU[gU++] = 255, aU.setUint32(gU, 1e6 * UU.getMilliseconds()), aU.setBigInt64(gU + 4, BigInt(Math.floor(tU)))
        }
      }
    }, {
      pack(UU, uU, FU) {
        if (this.setAsEmptyObject) return uU(0), FU({});
        let tU = Array.from(UU),
          {
            target: aU,
            position: gU
          } = uU(this.moreTypes ? 3 : 0);
        this.moreTypes && (aU[gU++] = 212, aU[gU++] = 115, aU[gU++] = 0), FU(tU)
      }
    }, {
      pack(UU, uU, FU) {
        let {
          target: tU,
          position: aU
        } = uU(this.moreTypes ? 3 : 0);
        this.moreTypes && (tU[aU++] = 212, tU[aU++] = 101, tU[aU++] = 0), FU([UU.name, UU.message, UU.cause])
      }
    }, {
      pack(UU, uU, FU) {
        let {
          target: tU,
          position: aU
        } = uU(this.moreTypes ? 3 : 0);
        this.moreTypes && (tU[aU++] = 212, tU[aU++] = 120, tU[aU++] = 0), FU([UU.source, UU.flags])
      }
    }, {
      pack(UU, uU) {
        this.moreTypes ? Qu(UU, 16, uU) : ru(vu ? Buffer.from(UU) : new Uint8Array(UU), uU)
      }
    }, {
      pack(UU, uU) {
        let FU = UU.constructor;
        FU !== su && this.moreTypes ? Qu(UU, Fu.indexOf(FU.name), uU) : ru(UU, uU)
      }
    }, {
      pack(UU, uU) {
        let {
          target: FU,
          position: tU
        } = uU(1);
        FU[tU] = 193
      }
    }];
    let Xu = new ju({
      useRecords: !1
    });
    const Ru = Xu.pack,
      fu = Xu.pack,
      lu = ju,
      {
        NEVER: Ou,
        ALWAYS: Tu,
        DECIMAL_ROUND: Hu,
        DECIMAL_FIT: mu
      } = Ku,
      wu = 512,
      Yu = 1024,
      Vu = 2048;
    const Du = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!UU || "object" !== typeof UU) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const FU = new yU(uU);
        let tU;
        const aU = UU => {
          let uU;
          tU && (UU = Buffer.concat([tU, UU]), tU = void 0);
          try {
            uU = FU.unpackMultiple(UU)
          } catch (aU) {
            if (!aU.incomplete) throw aU;
            tU = UU.slice(aU.lastPosition), uU = aU.values
          }
          return uU
        };
        return "function" === typeof UU[Symbol.iterator] ? function*() {
          for (const uU of UU) yield* aU(uU)
        }() : "function" === typeof UU[Symbol.asyncIterator] ? async function*() {
          for await (const uU of UU) yield* aU(uU)
        }(): void 0
      },
      UF = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (UU && "object" === typeof UU) {
          if ("function" === typeof UU[Symbol.iterator]) return function*(UU, uU) {
            const FU = new ju(uU);
            for (const tU of UU) yield FU.pack(tU)
          }(UU, uU);
          if ("function" === typeof UU.then || "function" === typeof UU[Symbol.asyncIterator]) return async function*(UU, uU) {
            const FU = new ju(uU);
            for await (const tU of UU) yield FU.pack(tU)
          }(UU, uU);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      uF = !1,
      FF = !0
  },
  11179: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      $changes: () => LU,
      $childType: () => eU,
      $decoder: () => AU,
      $deleteByIndex: () => KU,
      $encoder: () => dU,
      $filter: () => oU,
      $getByIndex: () => WU,
      $numFields: () => EU,
      $refId: () => nU,
      $track: () => NU,
      $values: () => iU,
      ArraySchema: () => Ft,
      Callbacks: () => ta,
      ChangeTree: () => zF,
      CollectionSchema: () => pt,
      Decoder: () => mt,
      Encoder: () => lt,
      FieldBuilder: () => dt,
      MapSchema: () => gt,
      Metadata: () => Hu,
      OPERATION: () => aU,
      Reflection: () => Dt,
      ReflectionField: () => Yt,
      ReflectionType: () => Vt,
      Root: () => St,
      Schema: () => zt,
      SetSchema: () => nt,
      StateCallbackStrategy: () => Fa,
      StateView: () => It,
      StreamSchema: () => Nt,
      TypeContext: () => Mu,
      createPool: () => ga,
      decode: () => Cu,
      decodeKeyValueOperation: () => wF,
      decodeSchemaOperation: () => mF,
      defineCustomTypes: () => Gu,
      defineTypes: () => Et,
      deprecated: () => Pt,
      dumpChanges: () => ct,
      encode: () => uu,
      encodeArray: () => kF,
      encodeIndexedEntry: () => rF,
      encodeKeyValueOperation: () => IF,
      encodeMapEntry: () => QF,
      encodeSchemaOperation: () => jF,
      Qx: () => et,
      fullStateOnly: () => vt,
      getDecoderStateCallbacks: () => Ua,
      getEncodeDescriptor: () => UF,
      getRawChangesCallback: () => ua,
      isBuilder: () => At,
      patchOnly: () => Ct,
      registerType: () => su,
      schema: () => yt,
      t: () => xt,
      type: () => it,
      unreliable: () => qt,
      view: () => bt
    });
    const tU = 255;
    var aU;

    function gU(UU) {
      Object.defineProperty(UU, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(UU) {
      UU[UU.ADD = 128] = "ADD", UU[UU.REPLACE = 0] = "REPLACE", UU[UU.DELETE = 64] = "DELETE", UU[UU.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", UU[UU.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", UU[UU.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", UU[UU.CLEAR = 10] = "CLEAR", UU[UU.REVERSE = 15] = "REVERSE", UU[UU.MOVE = 32] = "MOVE", UU[UU.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", UU[UU.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(aU || (aU = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const pU = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const UU = "colyseus.symbolRegistry",
        uU = pU[UU] || (pU[UU] = Object.create(null));
      Symbol.for = function(UU) {
        return uU[UU] || (uU[UU] = Symbol(UU))
      }, Symbol.keyFor = function(UU) {
        for (const FU in uU)
          if (uU[FU] === UU) return FU
      }
    }
    const nU = Symbol.for("$refId"),
      NU = "~track",
      dU = "~encoder",
      AU = "~decoder",
      oU = "~filter",
      WU = "~getByIndex",
      KU = "~deleteByIndex",
      xU = "~resyncPrune",
      LU = Symbol.for("$changes"),
      eU = Symbol.for("$childType"),
      bU = Symbol.for("$proxyTarget"),
      qU = "~onEncodeEnd",
      CU = "~reset",
      vU = "~onDecodeEnd",
      iU = Symbol.for("$values"),
      sU = "~builder",
      GU = "~descriptors",
      PU = "~__encodeDescriptor",
      hU = "~encoders",
      EU = "~__numFields",
      yU = "~__refTypeFieldIndexes",
      cU = "~__viewFieldIndexes",
      zU = "$__fieldIndexesByViewTag",
      JU = "~__unreliableFieldIndexes",
      SU = "~__patchOnlyFieldIndexes",
      ZU = "~__fullSyncSkipIndexes",
      jU = "~__fullStateOnlyFieldIndexes",
      QU = "~__streamFieldIndexes",
      rU = "~__streamPriorities";
    let IU;
    try {
      IU = new TextEncoder
    } catch (pa) {}
    const kU = new ArrayBuffer(8),
      BU = new Int32Array(kU),
      MU = new Float32Array(kU),
      XU = new Float64Array(kU),
      RU = new BigInt64Array(kU),
      fU = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(UU, uU) {
        for (var FU = 0, tU = 0, aU = 0, gU = UU.length; aU < gU; aU++)(FU = UU.charCodeAt(aU)) < 128 ? tU += 1 : FU < 2048 ? tU += 2 : FU < 55296 || FU >= 57344 ? tU += 3 : (aU++, tU += 4);
        return tU
      };

    function lU(UU, uU, FU) {
      for (var tU = 0, aU = 0, gU = uU.length; aU < gU; aU++)(tU = uU.charCodeAt(aU)) < 128 ? UU[FU.offset++] = tU : tU < 2048 ? (UU[FU.offset] = 192 | tU >> 6, UU[FU.offset + 1] = 128 | 63 & tU, FU.offset += 2) : tU < 55296 || tU >= 57344 ? (UU[FU.offset] = 224 | tU >> 12, UU[FU.offset + 1] = 128 | tU >> 6 & 63, UU[FU.offset + 2] = 128 | 63 & tU, FU.offset += 3) : (aU++, tU = 65536 + ((1023 & tU) << 10 | 1023 & uU.charCodeAt(aU)), UU[FU.offset] = 240 | tU >> 18, UU[FU.offset + 1] = 128 | tU >> 12 & 63, UU[FU.offset + 2] = 128 | tU >> 6 & 63, UU[FU.offset + 3] = 128 | 63 & tU, FU.offset += 4)
    }

    function OU(UU, uU, FU) {
      UU[FU.offset++] = 255 & uU
    }

    function TU(UU, uU, FU) {
      UU[FU.offset++] = 255 & uU, UU[FU.offset++] = uU >> 8 & 255
    }

    function HU(UU, uU, FU) {
      UU[FU.offset++] = 255 & uU, UU[FU.offset++] = uU >> 8 & 255
    }

    function mU(UU, uU, FU) {
      UU[FU.offset++] = 255 & uU, UU[FU.offset++] = uU >> 8 & 255, UU[FU.offset++] = uU >> 16 & 255, UU[FU.offset++] = uU >> 24 & 255
    }

    function wU(UU, uU, FU) {
      const tU = uU >> 24,
        aU = uU >> 16,
        gU = uU >> 8,
        pU = uU;
      UU[FU.offset++] = 255 & pU, UU[FU.offset++] = 255 & gU, UU[FU.offset++] = 255 & aU, UU[FU.offset++] = 255 & tU
    }

    function YU(UU, uU, FU) {
      const tU = Math.floor(uU / Math.pow(2, 32));
      wU(UU, uU >>> 0, FU), wU(UU, tU, FU)
    }

    function VU(UU, uU, FU) {
      const tU = uU / Math.pow(2, 32) | 0;
      wU(UU, uU >>> 0, FU), wU(UU, tU, FU)
    }

    function DU(UU, uU, FU) {
      MU[0] = uU, mU(UU, BU[0], FU)
    }

    function Uu(UU, uU, FU) {
      XU[0] = uU, mU(UU, BU[0], FU), mU(UU, BU[1], FU)
    }
    const uu = {
        int8: OU,
        uint8: function(UU, uU, FU) {
          UU[FU.offset++] = 255 & uU
        },
        int16: TU,
        uint16: HU,
        int32: mU,
        uint32: wU,
        int64: YU,
        uint64: VU,
        bigint64: function(UU, uU, FU) {
          RU[0] = BigInt.asIntN(64, uU), mU(UU, BU[0], FU), mU(UU, BU[1], FU)
        },
        biguint64: function(UU, uU, FU) {
          RU[0] = BigInt.asIntN(64, uU), mU(UU, BU[0], FU), mU(UU, BU[1], FU)
        },
        float32: DU,
        float64: Uu,
        boolean: function(UU, uU, FU) {
          UU[FU.offset++] = uU ? 1 : 0
        },
        string: function(UU, uU, FU) {
          uU || (uU = "");
          let tU = fU(uU, "utf8"),
            aU = 0;
          if (tU < 32) UU[FU.offset++] = 160 | tU, aU = 1;
          else if (tU < 256) UU[FU.offset++] = 217, UU[FU.offset++] = tU, aU = 2;
          else if (tU < 65536) UU[FU.offset++] = 218, HU(UU, tU, FU), aU = 3;
          else {
            if (!(tU < 4294967296)) throw new Error("String too long");
            UU[FU.offset++] = 219, wU(UU, tU, FU), aU = 5
          }
          return lU(UU, uU, FU), aU + tU
        },
        number: function UU(uU, FU, tU) {
          return isNaN(FU) ? UU(uU, 0, tU) : isFinite(FU) ? FU !== (0 | FU) ? Math.abs(FU) <= 34028235e31 && (MU[0] = FU, Math.abs(Math.abs(MU[0]) - Math.abs(FU)) < 1e-4) ? (uU[tU.offset++] = 202, DU(uU, FU, tU), 5) : (uU[tU.offset++] = 203, Uu(uU, FU, tU), 9) : FU >= 0 ? FU < 128 ? (uU[tU.offset++] = 255 & FU, 1) : FU < 256 ? (uU[tU.offset++] = 204, uU[tU.offset++] = 255 & FU, 2) : FU < 65536 ? (uU[tU.offset++] = 205, HU(uU, FU, tU), 3) : FU < 4294967296 ? (uU[tU.offset++] = 206, wU(uU, FU, tU), 5) : (uU[tU.offset++] = 207, VU(uU, FU, tU), 9) : FU >= -32 ? (uU[tU.offset++] = 224 | FU + 32, 1) : FU >= -128 ? (uU[tU.offset++] = 208, OU(uU, FU, tU), 2) : FU >= -32768 ? (uU[tU.offset++] = 209, TU(uU, FU, tU), 3) : FU >= -2147483648 ? (uU[tU.offset++] = 210, mU(uU, FU, tU), 5) : (uU[tU.offset++] = 211, YU(uU, FU, tU), 9) : UU(uU, FU > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, tU)
        },
        utf8Write: lU,
        utf8Length: fU
      },
      Fu = new ArrayBuffer(8),
      tu = new Int32Array(Fu),
      au = new Float32Array(Fu),
      gu = new Float64Array(Fu),
      pu = new BigUint64Array(Fu),
      nu = new BigInt64Array(Fu);

    function Nu(UU, uU, FU) {
      FU > UU.length - uU.offset && (FU = UU.length - uU.offset);
      for (var tU = "", aU = 0, gU = uU.offset, pU = uU.offset + FU; gU < pU; gU++) {
        var nU = UU[gU];
        if (0 !== (128 & nU))
          if (192 !== (224 & nU))
            if (224 !== (240 & nU)) {
              if (240 !== (248 & nU)) {
                console.error("decode.utf8Read(): Invalid byte " + nU + " at offset " + gU + ". Skip to end of string: " + (uU.offset + FU));
                break
              }(aU = (7 & nU) << 18 | (63 & UU[++gU]) << 12 | (63 & UU[++gU]) << 6 | 63 & UU[++gU]) >= 65536 ? (aU -= 65536, tU += String.fromCharCode(55296 + (aU >>> 10), 56320 + (1023 & aU))) : tU += String.fromCharCode(aU)
            } else tU += String.fromCharCode((15 & nU) << 12 | (63 & UU[++gU]) << 6 | 63 & UU[++gU]);
        else tU += String.fromCharCode((31 & nU) << 6 | 63 & UU[++gU]);
        else tU += String.fromCharCode(nU)
      }
      return uU.offset += FU, tU
    }

    function du(UU, uU) {
      return Au(UU, uU) << 24 >> 24
    }

    function Au(UU, uU) {
      return UU[uU.offset++]
    }

    function ou(UU, uU) {
      return Wu(UU, uU) << 16 >> 16
    }

    function Wu(UU, uU) {
      return UU[uU.offset++] | UU[uU.offset++] << 8
    }

    function Ku(UU, uU) {
      return UU[uU.offset++] | UU[uU.offset++] << 8 | UU[uU.offset++] << 16 | UU[uU.offset++] << 24
    }

    function xu(UU, uU) {
      return Ku(UU, uU) >>> 0
    }

    function Lu(UU, uU) {
      return tu[0] = Ku(UU, uU), au[0]
    }

    function eu(UU, uU) {
      return tu[0] = Ku(UU, uU), tu[1] = Ku(UU, uU), gu[0]
    }

    function bu(UU, uU) {
      const FU = xu(UU, uU);
      return Ku(UU, uU) * Math.pow(2, 32) + FU
    }

    function qu(UU, uU) {
      const FU = xu(UU, uU);
      return xu(UU, uU) * Math.pow(2, 32) + FU
    }
    const Cu = {
        utf8Read: Nu,
        int8: du,
        uint8: Au,
        int16: ou,
        uint16: Wu,
        int32: Ku,
        uint32: xu,
        float32: Lu,
        float64: eu,
        int64: bu,
        uint64: qu,
        bigint64: function(UU, uU) {
          return tu[0] = Ku(UU, uU), tu[1] = Ku(UU, uU), nu[0]
        },
        biguint64: function(UU, uU) {
          return tu[0] = Ku(UU, uU), tu[1] = Ku(UU, uU), pu[0]
        },
        boolean: function(UU, uU) {
          return Au(UU, uU) > 0
        },
        string: function(UU, uU) {
          const FU = UU[uU.offset++];
          let tU;
          return FU < 192 ? tU = 31 & FU : 217 === FU ? tU = Au(UU, uU) : 218 === FU ? tU = Wu(UU, uU) : 219 === FU && (tU = xu(UU, uU)), Nu(UU, uU, tU)
        },
        number: function(UU, uU) {
          const FU = UU[uU.offset++];
          return FU < 128 ? FU : 202 === FU ? Lu(UU, uU) : 203 === FU ? eu(UU, uU) : 204 === FU ? Au(UU, uU) : 205 === FU ? Wu(UU, uU) : 206 === FU ? xu(UU, uU) : 207 === FU ? qu(UU, uU) : 208 === FU ? du(UU, uU) : 209 === FU ? ou(UU, uU) : 210 === FU ? Ku(UU, uU) : 211 === FU ? bu(UU, uU) : FU > 223 ? -1 * (255 - FU + 1) : void 0
        },
        stringCheck: function(UU, uU) {
          const FU = UU[uU.offset];
          return FU < 192 && FU > 160 || 217 === FU || 218 === FU || 219 === FU
        }
      },
      vu = {},
      iu = new Map;

    function su(UU, uU) {
      uU.constructor && (Object.prototype.hasOwnProperty.call(uU, "constructor") && null == uU.constructor[Symbol.metadata] && gU(uU.constructor), iu.set(uU.constructor, UU), vu[UU] = uU), uU.encode && (uu[UU] = uU.encode), uU.decode && (Cu[UU] = uU.decode)
    }

    function Gu(UU) {
      for (const uU in UU) su(uU, UU[uU]);
      return UU => it(UU)
    }
    const Pu = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function hu() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Eu(UU) {
      return UU._stream ??= hu()
    }

    function yu(UU, uU, FU) {
      0 === uU.activeViews.size && Eu(UU).broadcastPending.add(FU)
    }

    function cu(UU, uU, FU, tU) {
      const gU = UU._stream;
      if (void 0 === gU) return !0;
      let pU = !1;
      return gU.broadcastPending.delete(tU) ? pU = !0 : gU.sentBroadcast.delete(tU) && gU.broadcastDeletes.add(tU), uU.forEachActiveView((UU => {
        const uU = gU.pendingByView.get(UU.id);
        if (uU?.has(tU)) return uU.delete(tU), void(pU = !0);
        const nU = gU.sentByView.get(UU.id);
        if (nU?.has(tU)) {
          nU.delete(tU);
          let uU = UU.changes.get(FU);
          void 0 === uU && (uU = new Map, UU.changes.set(FU, uU)), uU.set(tU, aU.DELETE)
        }
      })), pU
    }

    function zu(UU, uU) {
      const FU = UU._stream?.pendingByView;
      if (void 0 === FU) return !1;
      for (const [tU, aU] of FU)
        if (aU.size > 0 && void 0 !== uU.activeViews.get(tU)?.deref()) return !0;
      return !1
    }

    function Ju(UU) {
      const uU = UU._stream;
      return void 0 !== uU && (uU.broadcastPending.size > 0 || uU.broadcastDeletes.size > 0)
    }

    function Su(UU, uU, FU) {
      const tU = Eu(UU);
      let aU = tU.pendingByView.get(uU);
      void 0 === aU && (aU = new Set, tU.pendingByView.set(uU, aU)), aU.add(FU)
    }

    function Zu(UU, uU) {
      const FU = UU._stream;
      void 0 !== FU && (FU.pendingByView.delete(uU), FU.sentByView.delete(uU), FU.priorityByView?.delete(uU))
    }
    const ju = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Qu(UU) {
      if (null == UU || "object" !== typeof UU) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: uU,
        max: FU
      } = UU;
      if ("number" !== typeof uU || "number" !== typeof FU || !(FU > uU) || !Number.isFinite(uU) || !Number.isFinite(FU)) throw new Error(`t.quantized(): require finite min < max (got min=${uU}, max=${FU}).`);
      const tU = UU.bits ?? 16;
      if (8 !== tU && 16 !== tU && 32 !== tU) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${tU}).`);
      const aU = UU.mode ?? "clamp";
      if ("clamp" !== aU && "wrap" !== aU) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(aU)}).`);
      const gU = "wrap" === aU,
        pU = Math.pow(2, tU);
      return {
        min: uU,
        max: FU,
        bits: tU,
        wrap: gU,
        wire: ju[tU],
        range: FU - uU,
        span: gU ? pU : uU === -FU ? pU - 2 : pU - 1
      }
    }

    function ru(UU) {
      return null !== UU && "object" === typeof UU && void 0 !== UU.quantized
    }

    function Iu(UU, uU) {
      if (UU.wrap) {
        if (!Number.isFinite(uU)) return 0;
        const FU = UU.range;
        let tU = (uU - UU.min) % FU;
        tU < 0 && (tU += FU);
        const aU = UU.span;
        return Math.floor(tU / FU * aU + .5) % aU
      }
      if (uU !== uU) return 0;
      const FU = uU < UU.min ? UU.min : uU > UU.max ? UU.max : uU;
      return Math.floor((FU - UU.min) / UU.range * UU.span + .5)
    }

    function ku(UU, uU) {
      return UU.min + uU / UU.span * UU.range
    }

    function Bu(UU) {
      const uU = uu[UU.wire];
      return (FU, tU, aU) => uU(FU, Iu(UU, tU), aU)
    }
    class Mu {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(UU) {
        const uU = Object.getPrototypeOf(UU);
        if (uU !== zt) {
          let FU = Mu.inheritedTypes.get(uU);
          FU || (FU = new Set, Mu.inheritedTypes.set(uU, FU)), FU.add(UU)
        }
      }
      static cache(UU) {
        let uU = Mu.cachedContexts.get(UU);
        return uU || (uU = new Mu(UU), Mu.cachedContexts.set(UU, uU)), uU
      }
      constructor(UU) {
        UU && this.discoverTypes(UU)
      }
      has(UU) {
        return this.schemas.has(UU)
      }
      get(UU) {
        return this.types[UU]
      }
      add(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(UU) && (this.types[uU] = UU, null == UU[Symbol.metadata] && Hu.initialize(UU), this.schemas.set(UU, uU), !0)
      }
      getTypeId(UU) {
        return this.schemas.get(UU)
      }
      discoverTypes(UU) {
        if (!this.add(UU)) return;
        Mu.inheritedTypes.get(UU)?.forEach((UU => {
          this.discoverTypes(UU)
        }));
        let uU = UU;
        for (;
          (uU = Object.getPrototypeOf(uU)) && uU !== zt && uU !== Function.prototype;) this.discoverTypes(uU);
        const FU = UU[Symbol.metadata];
        (FU[cU] || FU[QU]) && (this.hasFilters = !0);
        for (const tU in FU) {
          const UU = FU[tU].type;
          if ("string" !== typeof UU && !ru(UU))
            if ("function" === typeof UU) this.discoverTypes(UU);
            else {
              const uU = Object.values(UU)[0];
              if ("string" === typeof uU) continue;
              this.discoverTypes(uU)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function Xu(UU) {
      const uU = fu(UU);
      return uU ? {
        complexTypeKlass: vu[uU],
        childType: UU[uU]
      } : {
        complexTypeKlass: !1,
        childType: UU
      }
    }

    function Ru(UU, uU) {
      const FU = lu(UU),
        tU = fu(FU),
        aU = tU && fu(FU[tU]);
      if (aU) throw new Error(`${uU?`${uU}: `:""}@colyseus/schema: nested collections are not supported ("${tU}" of "${aU}"). Collections can only hold primitive types or Schema classes, wrap the inner ${aU} in a Schema class.`);
      return FU
    }

    function fu(UU) {
      return "object" === typeof UU && null !== UU ? Object.keys(UU).find((UU => void 0 !== vu[UU])) : void 0
    }

    function lu(UU) {
      if ("object" !== typeof UU || null === UU) return UU;
      if (Array.isArray(UU)) return {
        array: lu(UU[0])
      };
      const uU = function(UU) {
        const uU = Object.keys(UU),
          FU = uU.filter((UU => /\d+/.test(UU)));
        if (FU.length > 0 && FU.length === uU.length / 2 && UU[UU[FU[0]]] == FU[0]) return "number";
        if (uU.length > 0 && uU.every((uU => UU[uU] === uU))) return "string"
      }(UU);
      if (uU) return uU;
      if (ru(UU)) return "string" === typeof UU.quantized.wire ? UU : {
        quantized: Qu(UU.quantized)
      };
      if (void 0 !== UU.type) return lu(UU.type);
      const FU = fu(UU);
      return FU && (UU[FU] = lu(UU[FU])), UU
    }
    const Ou = [yU, JU, SU, ZU, jU, QU, hU];

    function Tu(UU, uU, FU) {
      UU[uU] || Object.defineProperty(UU, uU, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), UU[uU].push(FU)
    }
    const Hu = {
        addField(UU, uU, FU, tU, aU) {
          if (uU >= 63) throw new Error(`Can't define field '${FU}'.\nSchema instances may only have up to 63 fields.`);
          UU[uU] = Object.assign(UU[uU] || {}, {
            type: tU,
            index: uU,
            name: FU
          }), Object.defineProperty(UU, GU, {
            value: UU[GU] || {},
            enumerable: !1,
            configurable: !0
          }), UU[GU][FU] = aU || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(UU, EU, {
            value: uU,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(UU, FU, {
            value: uU,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof UU[uU].type || ru(UU[uU].type) || (void 0 === UU[yU] && Object.defineProperty(UU, yU, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), UU[yU].push(uU));
          const gU = UU[uU].type;
          if (gU && "object" === typeof gU && void 0 !== gU.stream) {
            if (void 0 !== gU.array) throw new Error(Pu);
            UU[uU].stream = !0, UU[QU] || Object.defineProperty(UU, QU, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), UU[QU].includes(uU) || UU[QU].push(uU);
            const aU = tU?.priority;
            "function" === typeof aU && Hu.setStreamPriority(UU, FU, aU)
          }
        },
        setTag(UU, uU, FU) {
          const tU = UU[uU];
          if (UU[tU].tag = FU, UU[cU] || (Object.defineProperty(UU, cU, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(UU, zU, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), UU[cU].push(tU), FU < 0) UU[zU][FU] || (UU[zU][FU] = []), UU[zU][FU].push(tU);
          else
            for (let aU = FU; aU > 0; aU &= aU - 1) {
              const uU = aU & -aU;
              UU[zU][uU] || (UU[zU][uU] = []), UU[zU][uU].push(tU)
            }
        },
        setUnreliable(UU, uU) {
          const FU = UU[uU];
          if ("string" !== typeof UU[FU].type) throw new Error(`@unreliable cannot be applied to ref-type field "${uU}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          UU[FU].unreliable = !0, UU[JU] || Object.defineProperty(UU, JU, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), UU[JU].push(FU)
        },
        setPatchOnly(UU, uU) {
          const FU = UU[uU];
          if (UU[FU].fullStateOnly) throw new Error(`field "${uU}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          UU[FU].patchOnly = !0, Tu(UU, SU, FU), Tu(UU, ZU, FU)
        },
        setDeprecated(UU, uU) {
          const FU = UU[uU];
          UU[FU].deprecated = !0, Tu(UU, ZU, FU), Object.defineProperty(UU, FU, {
            value: UU[FU],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(UU, uU) {
          const FU = UU[uU];
          if (UU[FU].patchOnly) throw new Error(`field "${uU}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          UU[FU].fullStateOnly = !0, Tu(UU, jU, FU)
        },
        setStream(UU, uU) {
          const FU = UU[uU];
          UU[FU].stream = !0, UU[QU] || Object.defineProperty(UU, QU, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), UU[QU].push(FU)
        },
        setStreamPriority(UU, uU, FU) {
          const tU = UU[uU];
          UU[rU] || Object.defineProperty(UU, rU, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), UU[rU][tU] = FU
        },
        getStreamPriority: (UU, uU) => UU?.[rU]?.[uU],
        defineField(UU, uU, FU, tU, aU) {
          const gU = Ru(aU, `${UU.name}.${tU}`),
            {
              complexTypeKlass: pU,
              childType: nU
            } = Xu(gU);
          Hu.addField(uU, FU, tU, gU, Gt(tU, FU, nU, pU)), uU[GU][tU] && Object.defineProperty(UU.prototype, tU, uU[GU][tU]), ("string" === typeof gU || ru(gU)) && (uU[hU] || Object.defineProperty(uU, hU, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), uU[hU][FU] = "string" === typeof gU ? uu[gU] : Bu(gU.quantized))
        },
        setFields(UU, uU) {
          const FU = UU.prototype.constructor;
          Mu.register(FU);
          const tU = Object.getPrototypeOf(FU),
            aU = tU && tU[Symbol.metadata],
            gU = Hu.initialize(FU);
          FU[NU] || (FU[NU] = zt[NU]), FU[dU] || (FU[dU] = zt[dU]), FU[AU] || (FU[AU] = zt[AU]), FU.prototype.toJSON || (FU.prototype.toJSON = zt.prototype.toJSON);
          let pU = gU[EU] ?? (aU && aU[EU]) ?? -1;
          pU++, gU[hU] || Object.defineProperty(gU, hU, {
            value: aU?.[hU] ? [...aU[hU]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const nU in uU) {
            if (void 0 !== gU[nU]) throw new Error(`@colyseus/schema: Duplicate '${nU}' definition on '${FU.name||"(anonymous)"}'.`);
            Hu.defineField(FU, gU, pU, nU, uU[nU]), pU++
          }
          return UU
        },
        isDeprecated: (UU, uU) => !0 === UU[uU].deprecated,
        initialize(UU) {
          const uU = Object.getPrototypeOf(UU),
            FU = uU[Symbol.metadata];
          let tU = UU[Symbol.metadata] ?? Object.create(null);
          if (uU !== zt && tU === FU && (tU = Object.create(null), FU)) {
            Object.setPrototypeOf(tU, FU), Object.defineProperty(tU, EU, {
              value: FU[EU],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== FU[cU] && (Object.defineProperty(tU, cU, {
              value: [...FU[cU]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(tU, zU, {
              value: {
                ...FU[zU]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const UU of Ou) {
              const uU = FU[UU];
              void 0 !== uU && Object.defineProperty(tU, UU, {
                value: [...uU],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(tU, GU, {
              value: {
                ...FU[GU]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(UU, Symbol.metadata, {
            value: tU,
            writable: !1,
            configurable: !0
          }), tU
        },
        isValidInstance: UU => UU.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(UU.constructor[Symbol.metadata], EU),
        getFields(UU) {
          const uU = UU[Symbol.metadata],
            FU = {};
          for (let tU = 0; tU <= uU[EU]; tU++) FU[uU[tU].name] = uU[tU].type;
          return FU
        },
        hasViewTagAtIndex: (UU, uU) => UU?.[cU]?.includes(uU),
        hasUnreliableAtIndex: (UU, uU) => UU?.[JU]?.includes(uU),
        hasPatchOnlyAtIndex: (UU, uU) => UU?.[SU]?.includes(uU),
        hasFullStateOnlyAtIndex: (UU, uU) => UU?.[jU]?.includes(uU),
        hasStreamAtIndex: (UU, uU) => UU?.[QU]?.includes(uU)
      },
      mu = (UU, uU, FU) => UU(uU, FU);
    class wu {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(UU) {
        this.ops = new Uint8Array(Math.max(UU + 1, 1))
      }
      record(UU, uU) {
        const FU = this.ops[UU];
        0 === FU ? this.ops[UU] = uU : (FU === aU.DELETE || FU === aU.ADD && uU === aU.DELETE_AND_ADD) && (this.ops[UU] = aU.DELETE_AND_ADD), UU < 32 ? this.dirtyLow |= 1 << UU : this.dirtyHigh |= 1 << UU - 32
      }
      recordDelete(UU, uU) {
        this.ops[UU] = uU, UU < 32 ? this.dirtyLow |= 1 << UU : this.dirtyHigh |= 1 << UU - 32
      }
      recordRaw(UU, uU) {
        this.record(UU, uU)
      }
      operationAt(UU) {
        const uU = this.ops[UU];
        return 0 === uU ? void 0 : uU
      }
      setOperationAt(UU, uU) {
        this.ops[UU] = uU
      }
      forEach(UU) {
        this.forEachWithCtx(UU, mu)
      }
      forEachWithCtx(UU, uU) {
        let FU = this.dirtyLow,
          tU = this.dirtyHigh;
        const aU = this.ops;
        for (; 0 !== FU;) {
          const tU = FU & -FU,
            gU = 31 - Math.clz32(tU);
          FU ^= tU, uU(UU, gU, aU[gU])
        }
        for (; 0 !== tU;) {
          const FU = tU & -tU,
            gU = 31 - Math.clz32(FU) + 32;
          tU ^= FU, uU(UU, gU, aU[gU])
        }
      }
      size() {
        return Vu(this.dirtyLow) + Vu(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Yu {
      NL = new Map;
      pureOps = [];
      record(UU, uU) {
        const FU = this.NL.get(UU);
        void 0 === FU ? this.NL.set(UU, uU) : (FU === aU.DELETE || FU === aU.ADD && uU === aU.DELETE_AND_ADD) && this.NL.set(UU, aU.DELETE_AND_ADD)
      }
      recordDelete(UU, uU) {
        this.NL.set(UU, uU)
      }
      recordRaw(UU, uU) {
        this.NL.set(UU, uU)
      }
      recordPure(UU) {
        this.pureOps.push([this.NL.size, UU])
      }
      operationAt(UU) {
        return this.NL.get(UU)
      }
      setOperationAt(UU, uU) {
        this.NL.has(UU) && this.NL.set(UU, uU)
      }
      forEach(UU) {
        this.forEachWithCtx(UU, mu)
      }
      forEachWithCtx(UU, uU) {
        const FU = this.pureOps;
        if (FU.length > 0) {
          let tU = 0,
            aU = 0;
          for (const [gU, pU] of this.NL) {
            for (; tU < FU.length && FU[tU][0] <= aU;) {
              const aU = FU[tU++][1];
              uU(UU, -aU, aU)
            }
            uU(UU, gU, pU), aU++
          }
          for (; tU < FU.length;) {
            const aU = FU[tU++][1];
            uU(UU, -aU, aU)
          }
        } else
          for (const [tU, aU] of this.NL) uU(UU, tU, aU)
      }
      size() {
        return this.NL.size + this.pureOps.length
      }
      has() {
        return this.NL.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.NL.clear(), this.pureOps.length = 0
      }
      shift(UU) {
        const uU = new Map;
        for (const [FU, tU] of this.NL) uU.set(FU + UU, tU);
        this.NL = uU
      }
    }

    function Vu(UU) {
      return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
    }

    function Du(UU) {
      if (void 0 === UU) return 0;
      let uU = 0;
      for (let FU = 0, tU = UU.length; FU < tU; FU++) {
        const tU = UU[FU];
        tU < 32 && (uU |= 1 << tU)
      }
      return uU
    }

    function UF(UU) {
      const uU = UU.constructor;
      if (Object.prototype.hasOwnProperty.call(uU, PU)) return uU[PU];
      const FU = uU[Symbol.metadata],
        tU = Hu.isValidInstance(UU),
        aU = (FU?.[cU]?.length ?? 0) > 0,
        gU = function(UU) {
          const uU = [],
            FU = [],
            tU = [],
            aU = [],
            gU = UU?.[EU];
          if (void 0 === gU) return {
            names: uU,
            types: FU,
            tags: tU,
            encoders: aU
          };
          const pU = UU[hU];
          for (let nU = 0; nU <= gU; nU++) {
            const gU = UU[nU];
            void 0 !== gU ? (uU[nU] = gU.name, FU[nU] = gU.type, tU[nU] = gU.tag, aU[nU] = pU?.[nU]) : (uU[nU] = void 0, FU[nU] = void 0, tU[nU] = void 0, aU[nU] = void 0)
          }
          return {
            names: uU,
            types: FU,
            tags: tU,
            encoders: aU
          }
        }(FU),
        pU = tU && !aU ? void 0 : uU[oU],
        nU = {
          encoder: uU[dU],
          filter: pU,
          metadata: FU,
          isSchema: tU,
          filterBitmask: tU ? Du(FU?.[cU]) : 0,
          hasAnyFullStateOnly: (FU?.[jU]?.length ?? 0) > 0,
          hasAnyUnreliable: (FU?.[JU]?.length ?? 0) > 0,
          hasAnyStream: (FU?.[QU]?.length ?? 0) > 0,
          hasAnyView: aU,
          fullStateOnlyBitmask: Du(FU?.[jU]),
          unreliableBitmask: Du(FU?.[JU]),
          streamBitmask: Du(FU?.[QU]),
          names: gU.names,
          types: gU.types,
          tags: gU.tags,
          encoders: gU.encoders
        };
      return Object.defineProperty(uU, PU, {
        value: nU,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), nU
    }

    function uF(UU, uU) {
      if (void 0 !== UU.parentRef && uU(UU.parentRef, UU._parentIndex)) return !0;
      for (let FU = UU.extraParents; void 0 !== FU; FU = FU.next)
        if (uU(FU.ref, FU.index)) return !0;
      return !1
    }
    const FF = (UU, uU) => {
        UU.isFieldUnreliable(uU) ? UU.ensureUnreliableRecorder().record(uU, aU.ADD) : UU.record(uU, aU.ADD)
      },
      tF = (UU, uU) => UU(uU);

    function aF(UU, uU, FU) {
      const tU = UU.refTarget;
      if (void 0 !== tU[eU]) {
        if (UU.isPatchOnly) return;
        if (Array.isArray(tU.items)) {
          const UU = tU.items;
          for (let tU = 0, aU = UU.length; tU < aU; tU++) void 0 !== UU[tU] && FU(uU, tU)
        } else if (void 0 !== tU.journal)
          for (const [UU, aU] of tU.journal.keyByIndex) tU.$items.has(aU) && FU(uU, UU);
        else if (void 0 !== tU.$items)
          for (const UU of tU.$items.keys()) FU(uU, UU)
      } else {
        const aU = UU.metadata;
        if (!aU) return;
        const gU = aU[EU] ?? -1,
          pU = aU[ZU],
          nU = UU.encDescriptor.names;
        for (let UU = 0; UU <= gU; UU++) {
          const aU = nU[UU];
          if (void 0 === aU) continue;
          if (pU && pU.includes(UU)) continue;
          const gU = tU[aU];
          void 0 !== gU && null !== gU && FU(uU, UU)
        }
      }
    }

    function gF(UU, uU, FU, tU) {
      ! function(UU, uU, FU) {
        if (!uU) return;
        const tU = uU[LU],
          aU = !tU._isSchema;
        let gU;
        aU ? (uU = tU.parent, FU = tU.parentIndex, gU = uU?.[LU].metadata) : gU = tU.metadata;
        const pU = (gU?.[SU]?.includes(FU) ? PF : 0) | (gU?.[jU]?.includes(FU) ? hF : 0),
          nU = tU.flags & cF | pU,
          NU = UU.flags;
        UU.flags = NU | nU;
        nU & ~NU & hF && (UU.reset(), UU.unreliableRecorder?.reset());
        const dU = UU.root?.types;
        if (!dU?.hasFilters) return;
        const AU = gU?.[cU]?.includes(FU) ?? !1,
          oU = gU?.[QU]?.includes(FU) ?? !1,
          WU = tU.isFiltered || AU || oU;
        if (UU.isFiltered = WU, oU && !aU) {
          UU.isStreamCollection = !0;
          const uU = Eu(UU.ref);
          if (void 0 === uU.priority) {
            const UU = Hu.getStreamPriority(gU, FU);
            void 0 !== UU && (uU.priority = UU)
          }
          UU.root?.registerStream(UU.ref)
        }
        if (WU) {
          const uU = nF(UU);
          UU.isVisibilitySharedWithParent = tU.isFiltered && uU && !oU && (!AU || aU && gU[FU].tag !== Lt)
        }
      }(UU, uU, FU), UU.isFullStateOnly || (UU.has() && UU.root?.enqueueChangeTree(UU), UU.unreliableRecorder?.has() && UU.root?.enqueueUnreliable(UU), UU.has() || UU.unreliableRecorder?.has() || UU.root?.enqueueChangeTree(UU))
    }

    function pF(UU) {
      const uU = UU.pendingFilterRefresh;
      for (let FU = 0; FU < uU.length; FU++) {
        const UU = uU[FU];
        0 !== (UU.flags & yF) && NF(UU)
      }
      uU.length = 0
    }

    function nF(UU) {
      return UU._isSchema || "string" !== typeof UU.refTarget[eU]
    }

    function NF(UU) {
      UU.flags &= ~yF;
      const uU = UU.root;
      if (void 0 === uU || void 0 === UU.parentRef) return;
      const FU = nF(UU);
      let tU = KF(UU, UU.parentRef, UU._parentIndex, FU);
      for (let gU = UU.extraParents; void 0 !== gU && tU !== WF; gU = gU.next) tU |= KF(UU, gU.ref, gU.index, FU);
      if (0 === tU) return;
      UU.isVisibilitySharedWithParent = 0 !== (tU & oF);
      const aU = 0 === (tU & AF);
      aU !== UU.isFiltered && (UU.isFiltered = aU, aU || UU.isFullStateOnly || (UU.forEachLiveWithCtx(UU, FF), UU.has() && uU.enqueueChangeTree(UU), UU.unreliableRecorder?.has() && uU.enqueueUnreliable(UU)), UU.forEachChildWithCtx(UU, xF))
    }
    const dF = 1,
      AF = 2,
      oF = 4,
      WF = dF | AF | oF;

    function KF(UU, uU, FU, tU) {
      const aU = uU[LU];
      if (aU.root !== UU.root || ! function(UU, uU, FU) {
          const tU = uU.refTarget;
          if (uU.isArray) {
            const uU = tU.items,
              aU = uU[FU];
            if (void 0 !== aU && aU[LU] === UU) return !0;
            for (let FU = 0, tU = uU.length; FU < tU; FU++) {
              const tU = uU[FU];
              if (void 0 !== tU && tU[LU] === UU) return !0
            }
            return !1
          }
          const aU = uU.getValue(FU);
          return void 0 !== aU && aU[LU] === UU
        }(UU, aU, FU)) return 0;
      aU.flags & yF && NF(aU);
      let gU = dF;
      if (aU._isSchema) {
        void 0 !== aU.encDescriptor.tags[FU] || aU.isFieldStream(FU) || (aU.isFiltered ? tU && (gU |= oF) : gU |= AF)
      } else if (aU.isFiltered) {
        if (tU && !aU.isStreamCollection) {
          const UU = aU.parent?.[LU];
          (UU?._isSchema ? UU.encDescriptor.tags[aU.parentIndex] : void 0) !== Lt && (gU |= oF)
        }
      } else gU |= AF;
      return gU
    }
    const xF = (UU, uU, FU) => {
      NF(uU)
    };

    function LF(UU, uU, FU, tU) {
      if (UU.addParent(uU, tU), !FU) return;
      const aU = FU.add(UU);
      FU !== UU.root && (UU.root = FU, gF(UU, uU, tU));
      const gU = uU?.[LU];
      if (void 0 !== gU && void 0 !== gU.subscribedViews && void 0 !== uU[eU] && function(UU, uU, FU, tU) {
          const aU = UU.subscribedViews;
          if (void 0 === aU) return;
          const gU = UU.isStreamCollection,
            pU = gU ? UU.ref : void 0,
            nU = gU ? void 0 : FU[LU];
          for (let NU = 0, dU = aU.length; NU < dU; NU++) {
            let UU = aU[NU];
            for (; 0 !== UU;) {
              const FU = UU & -UU;
              UU ^= FU;
              const dU = 32 * NU + (31 - Math.clz32(FU)),
                AU = tU.activeViews.get(dU),
                oU = AU?.deref();
              void 0 !== oU ? gU ? Su(pU, dU, uU) : void 0 !== nU && oU.markVisible(nU) : aU[NU] &= ~FU
            }
          }
        }(gU, tU, UU.ref, FU), aU) {
        let uU = CF[vF];
        void 0 === uU && (uU = {
          parentRef: void 0,
          root: void 0
        }, CF[vF] = uU), uU.parentRef = UU.ref, uU.root = FU, vF++, bF(UU, uU, iF), vF--
      }
    }

    function eF(UU, uU, FU) {
      UU(uU, FU)
    }

    function bF(UU, uU, FU) {
      const tU = UU.refTarget;
      if (tU[eU]) {
        if ("string" !== typeof tU[eU]) {
          const UU = tU.items;
          if (void 0 !== UU)
            for (let tU = 0, aU = UU.length; tU < aU; tU++) {
              const aU = UU[tU];
              aU && FU(uU, aU[LU], tU)
            } else {
              const UU = tU.$items,
                aU = tU._collectionIndexes;
              for (const tU of UU.keys()) {
                const gU = UU.get(tU);
                gU && FU(uU, gU[LU], aU?.[tU] ?? tU)
              }
            }
        }
      } else {
        const aU = UU.metadata,
          gU = aU?.[yU];
        if (!gU) return;
        const pU = UU.encDescriptor.names;
        for (let UU = 0, nU = gU.length; UU < nU; UU++) {
          const aU = gU[UU],
            nU = tU[pU[aU]];
          nU && FU(uU, nU[LU], aU)
        }
      }
    }

    function qF(UU, uU, FU) {
      uU.root !== UU ? uU.setRoot(UU) : UU.add(uU)
    }
    const CF = [];
    let vF = 0;

    function iF(UU, uU, FU) {
      if (uU.root === UU.root) return UU.root.add(uU), void UU.root.moveNextToParent(uU);
      uU.setParent(UU.parentRef, UU.root, FU)
    }

    function sF(UU, uU, FU) {
      const tU = (3 & FU) << 3;
      return FU < 4 ? UU >>> tU & 255 : uU >>> tU & 255
    }
    const GF = (UU, uU, FU) => UU(uU, FU);
    const PF = 16,
      hF = 32,
      EF = 128,
      yF = 256,
      cF = PF | hF;
    class zF {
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
      set isFiltered(UU) {
        this.flags = UU ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(UU) {
        this.flags = UU ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(UU) {
        this.flags = UU ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(UU) {
        this.flags = UU ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & PF)
      }
      set isPatchOnly(UU) {
        this.flags = UU ? this.flags | PF : this.flags & ~PF
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & hF)
      }
      set isFullStateOnly(UU) {
        this.flags = UU ? this.flags | hF : this.flags & ~hF
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(UU) {
        this.flags = UU ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & EF)
      }
      set needsRestage(UU) {
        this.flags = UU ? this.flags | EF : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new wu(this.metadata?.[EU] ?? 0) : new Yu), this.unreliableRecorder
      }
      isFieldUnreliable(UU) {
        const uU = this.encDescriptor;
        return !!uU.hasAnyUnreliable && (UU < 32 ? 0 !== (uU.unreliableBitmask & 1 << UU) : Hu.hasUnreliableAtIndex(this.metadata, UU))
      }
      isFieldFullStateOnly(UU) {
        if (this.isFullStateOnly) return !0;
        const uU = this.encDescriptor;
        return !!uU.hasAnyFullStateOnly && (UU < 32 ? 0 !== (uU.fullStateOnlyBitmask & 1 << UU) : Hu.hasFullStateOnlyAtIndex(this.metadata, UU))
      }
      isFieldStream(UU) {
        const uU = this.encDescriptor;
        return !!uU.hasAnyStream && (UU < 32 ? 0 !== (uU.streamBitmask & 1 << UU) : Hu.hasStreamAtIndex(this.metadata, UU))
      }
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        this.ref = UU, this.refTarget = uU;
        const FU = UF(UU);
        this.encDescriptor = FU, this.metadata = FU.metadata;
        const tU = FU.isSchema;
        if (this._isSchema = tU, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, tU) {
          const UU = this.metadata?.[EU] ?? 0;
          UU > 7 && (this.ops = new Uint8Array(UU + 1))
        } else this.collDirty = new Map
      }
      _opAt(UU) {
        const uU = this.ops;
        if (void 0 !== uU) return uU[UU];
        const FU = (3 & UU) << 3;
        return UU < 4 ? this.opsLow >>> FU & 255 : this.opsHigh >>> FU & 255
      }
      _opPut(UU, uU) {
        const FU = this.ops;
        if (void 0 !== FU) return void(FU[UU] = uU);
        const tU = (3 & UU) << 3,
          aU = ~(255 << tU);
        UU < 4 ? this.opsLow = this.opsLow & aU | uU << tU : this.opsHigh = this.opsHigh & aU | uU << tU
      }
      _markDirty(UU) {
        UU < 32 ? this.dirtyLow |= 1 << UU : this.dirtyHigh |= 1 << UU - 32
      }
      record(UU, uU) {
        if (this._isSchema) {
          const FU = this._opAt(UU);
          0 === FU ? this._opPut(UU, uU) : (FU === aU.DELETE || FU === aU.ADD && uU === aU.DELETE_AND_ADD) && this._opPut(UU, aU.DELETE_AND_ADD), this._markDirty(UU)
        } else {
          const FU = this.collDirty,
            tU = FU.get(UU);
          let gU;
          gU = void 0 === tU ? uU : tU === aU.DELETE || tU === aU.ADD && uU === aU.DELETE_AND_ADD ? aU.DELETE_AND_ADD : tU, FU.set(UU, gU)
        }
      }
      recordDelete(UU, uU) {
        this._isSchema ? (this._opPut(UU, uU), this._markDirty(UU)) : this.collDirty.set(UU, uU)
      }
      recordRaw(UU, uU) {
        this._isSchema ? (this._opPut(UU, uU), this._markDirty(UU)) : this.collDirty.set(UU, uU)
      }
      recordPure(UU) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, UU])
      }
      operationAt(UU) {
        if (this._isSchema) {
          const uU = this._opAt(UU);
          return 0 === uU ? void 0 : uU
        }
        return this.collDirty.get(UU)
      }
      setOperationAt(UU, uU) {
        if (this._isSchema) this._opPut(UU, uU);
        else {
          const FU = this.collDirty;
          FU.has(UU) && FU.set(UU, uU)
        }
      }
      forEach(UU) {
        this.forEachWithCtx(UU, GF)
      }
      forEachWithCtx(UU, uU) {
        if (this._isSchema) {
          let FU = this.dirtyLow,
            tU = this.dirtyHigh;
          const aU = this.ops;
          if (void 0 !== aU) {
            for (; 0 !== FU;) {
              const tU = FU & -FU,
                gU = 31 - Math.clz32(tU);
              FU ^= tU, uU(UU, gU, aU[gU])
            }
            for (; 0 !== tU;) {
              const FU = tU & -tU,
                gU = 31 - Math.clz32(FU) + 32;
              tU ^= FU, uU(UU, gU, aU[gU])
            }
          } else {
            const tU = this.opsLow,
              aU = this.opsHigh;
            for (; 0 !== FU;) {
              const gU = FU & -FU,
                pU = 31 - Math.clz32(gU);
              FU ^= gU, uU(UU, pU, sF(tU, aU, pU))
            }
          }
          return
        }
        const FU = this.collDirty,
          tU = this.collPureOps;
        if (void 0 !== tU && tU.length > 0) {
          let aU = 0,
            gU = 0;
          for (const [pU, nU] of FU) {
            for (; aU < tU.length && tU[aU][0] <= gU;) {
              const FU = tU[aU++][1];
              uU(UU, -FU, FU)
            }
            uU(UU, pU, nU), gU++
          }
          for (; aU < tU.length;) {
            const FU = tU[aU++][1];
            uU(UU, -FU, FU)
          }
        } else
          for (const [aU, gU] of FU) uU(UU, aU, gU)
      }
      size() {
        return this._isSchema ? Vu(this.dirtyLow) + Vu(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(UU, uU) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const FU = this.collDirty,
          tU = new Map,
          gU = !this.paused && !this.isFullStateOnly;
        if (UU > 0)
          for (const [aU, pU] of FU) aU < UU && tU.set(aU, pU);
        if (gU)
          for (let pU = 0; pU < uU; pU++) tU.set(UU + pU, aU.ADD);
        for (const [aU, pU] of FU) aU >= UU && tU.set(aU + uU, pU);
        this.collDirty = tU, gU && this.root?.enqueueChangeTree(this)
      }
      removeAt(UU, uU) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const FU = this.collDirty,
          tU = UU + uU;
        let aU = !1;
        for (const pU of FU.keys())
          if (pU >= tU) {
            aU = !0;
            break
          } if (!aU) {
          for (let uU = UU; uU < tU; uU++) FU.delete(uU);
          return
        }
        const gU = new Map;
        for (const [pU, nU] of FU) pU < UU ? gU.set(pU, nU) : pU >= tU && gU.set(pU - uU, nU);
        this.collDirty = gU
      }
      unshift(UU) {
        this.insertAt(0, UU)
      }
      setRoot(UU) {
        ! function(UU, uU) {
          UU.root = uU;
          const FU = uU.add(UU);
          gF(UU, UU.parent, UU.parentIndex), FU && bF(UU, uU, qF)
        }(this, UU)
      }
      setParent(UU, uU, FU) {
        LF(this, UU, uU, FU)
      }
      forEachChild(UU) {
        bF(this, UU, eF)
      }
      forEachChildWithCtx(UU, uU) {
        bF(this, UU, uU)
      }
      forEachLive(UU) {
        aF(this, UU, tF)
      }
      forEachLiveWithCtx(UU, uU) {
        aF(this, UU, uU)
      }
      operation(UU) {
        this.paused || this.isFullStateOnly || (this.recordPure(UU), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(UU, uU, FU) {
        if (!this.paused && !this.isFieldFullStateOnly(UU)) {
          if (this.isFieldUnreliable(UU) && !this.isNew) {
            const tU = this.ensureUnreliableRecorder();
            return FU ? tU.recordRaw(UU, uU) : tU.record(UU, uU), void this.root?.enqueueUnreliable(this)
          }
          FU ? this.recordRaw(UU, uU) : this.record(UU, uU), this.root?.enqueueChangeTree(this)
        }
      }
      change(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU.ADD;
        this._routeAndRecord(UU, uU, !1)
      }
      indexedOperation(UU, uU) {
        this._routeAndRecord(UU, uU, !0)
      }
      getChange(UU) {
        return this.operationAt(UU)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(UU) {
        const uU = this.paused;
        this.paused = !0;
        try {
          return UU()
        } finally {
          this.paused = uU
        }
      }
      markDirty(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU.ADD;
        const FU = this.paused;
        this.paused = !1;
        try {
          this.change(UU, uU)
        } finally {
          this.paused = FU
        }
      }
      getValue(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[WU](UU, uU)
      }
      delete(UU, uU) {
        if (void 0 === UU) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${UU}'`)
          } catch (pa) {
            console.warn(pa)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(UU)) return this.getValue(UU);
        const FU = this.isFieldUnreliable(UU) && !this.isNew;
        FU ? this.ensureUnreliableRecorder().recordDelete(UU, uU ?? aU.DELETE) : this.recordDelete(UU, uU ?? aU.DELETE);
        const tU = this.getValue(UU);
        return tU && tU[LU] && this.root?.remove(tU[LU]), FU ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), tU
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[qU]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[qU]?.()
      }
      discard() {
        this._isSchema || this.refTarget[qU]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const UU = UU => {
          if (UU < 0) return;
          const uU = this.getValue(UU);
          uU && uU[LU] && uU[LU].discardAll()
        };
        this.forEach(UU), this.unreliableRecorder?.forEach(UU), this.discard()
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
      addParent(UU, uU) {
        ! function(UU, uU, FU) {
          if (UU.parentRef) {
            if (UU.parentRef[LU] === uU[LU]) return void(UU._parentIndex = FU);
            if (uF(UU, ((UU, FU) => UU[LU] === uU[LU]))) return void(UU._parentIndex = FU)
          }
          void 0 === UU.parentRef ? (UU.parentRef = uU, UU._parentIndex = FU) : (UU.extraParents = {
            ref: UU.parentRef,
            index: UU._parentIndex,
            next: UU.extraParents
          }, UU.parentRef = uU, UU._parentIndex = FU)
        }(this, UU, uU)
      }
      setParentIndex(UU, uU) {
        ! function(UU, uU, FU) {
          if (void 0 !== UU.extraParents)
            if (UU.parentRef[LU] !== uU[LU]) {
              for (let tU = UU.extraParents; void 0 !== tU; tU = tU.next)
                if (tU.ref[LU] === uU[LU]) return void(tU.index = FU)
            } else UU._parentIndex = FU;
          else UU._parentIndex = FU
        }(this, UU, uU)
      }
      removeParent() {
        return function(UU, uU) {
          if (UU.parentRef && UU.parentRef[LU] === uU[LU]) return UU.extraParents ? (UU.parentRef = UU.extraParents.ref, UU._parentIndex = UU.extraParents.index, UU.extraParents = UU.extraParents.next) : (UU.parentRef = void 0, UU._parentIndex = void 0), !0;
          let FU = UU.extraParents,
            tU = null;
          for (; FU;) {
            if (FU.ref[LU] === uU[LU]) return tU ? tU.next = FU.next : UU.extraParents = FU.next, !0;
            tU = FU, FU = FU.next
          }
          return void 0 === UU.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(UU) {
        return function(UU, uU) {
          if (void 0 !== UU.parentRef && uU(UU.parentRef, UU._parentIndex)) return {
            ref: UU.parentRef,
            index: UU._parentIndex
          };
          for (let FU = UU.extraParents; void 0 !== FU; FU = FU.next)
            if (uU(FU.ref, FU.index)) return {
              ref: FU.ref,
              index: FU.index
            }
        }(this, UU)
      }
      hasParent(UU) {
        return uF(this, UU)
      }
      indexInParent(UU) {
        return function(UU, uU) {
          if (UU.parentRef && UU.parentRef[LU] === uU[LU]) return UU._parentIndex;
          for (let FU = UU.extraParents; void 0 !== FU; FU = FU.next)
            if (FU.ref[LU] === uU[LU]) return FU.index
        }(this, UU)
      }
      getAllParents() {
        return function(UU) {
          const uU = [];
          UU.parentRef && uU.push({
            ref: UU.parentRef,
            index: UU._parentIndex
          });
          let FU = UU.extraParents;
          for (; FU;) uU.push({
            ref: FU.ref,
            index: FU.index
          }), FU = FU.next;
          return uU
        }(this)
      }
    }
    class JF {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(UU) {
        this.ref = UU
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
      untracked(UU) {
        return UU()
      }
      markDirty() {}
      forEachChild(UU) {
        const uU = this.ref;
        if (uU[eU]) {
          if ("string" !== typeof uU[eU])
            for (const [FU, tU] of uU.entries()) tU && UU(tU[LU], uU._collectionIndexes?.[FU] ?? FU);
          return
        }
        const FU = uU.constructor,
          tU = FU?.[Symbol.metadata];
        if (!tU) return;
        const aU = tU[yU] ?? [];
        for (let gU = 0; gU < aU.length; gU++) {
          const FU = aU[gU],
            pU = uU[tU[FU].name];
          pU && UU(pU[LU], FU)
        }
      }
      forEachChildWithCtx(UU, uU) {
        this.forEachChild(((FU, tU) => uU(UU, FU, tU)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function SF(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
      var FU;
      Object.defineProperty(UU, LU, {
        value: (FU = uU, new JF(FU)),
        enumerable: !1,
        writable: !0
      })
    }

    function ZF(UU, uU, FU, tU, gU, pU, NU) {
      void 0 !== NU ? NU(uU, tU, pU) : "string" === typeof FU ? uu[FU]?.(uU, tU, pU) : null != FU[Symbol.metadata] ? (uu.number(uU, tU[nU], pU), (gU & aU.ADD) === aU.ADD && UU.tryEncodeTypeId(uU, FU, tU.constructor, pU)) : uu.number(uU, tU[nU], pU)
    }
    const jF = function(UU, uU, FU, tU, gU, pU, nU, NU) {
        if (uU[pU.offset++] = 255 & (tU | gU), gU === aU.DELETE) return;
        const dU = FU.encDescriptor,
          AU = FU.ref,
          oU = AU[iU][tU] ?? AU[dU.names[tU]];
        ZF(UU, uU, dU.types[tU], oU, gU, pU, dU.encoders[tU])
      },
      QF = function(UU, uU, FU, tU, gU, pU) {
        if (uU[pU.offset++] = 255 & gU, uu.number(uU, tU, pU), gU === aU.DELETE) return;
        const nU = FU.ref;
        if ((gU & aU.ADD) === aU.ADD) {
          const UU = nU.$indexes.get(tU);
          uu.string(uU, UU, pU)
        }
        ZF(UU, uU, nU[eU], nU[WU](tU), gU, pU)
      },
      rF = function(UU, uU, FU, tU, gU, pU) {
        if (uU[pU.offset++] = 255 & gU, uu.number(uU, tU, pU), gU === aU.DELETE) return;
        const nU = FU.ref;
        ZF(UU, uU, nU[eU], nU[WU](tU), gU, pU)
      },
      IF = function(UU, uU, FU, tU, gU, pU) {
        const nU = FU.ref;
        (gU & aU.ADD) === aU.ADD && "function" === typeof nU.set ? QF(UU, uU, FU, tU, gU, pU) : rF(UU, uU, FU, tU, gU, pU)
      },
      kF = function(UU, uU, FU, tU, gU, pU, NU, dU) {
        const AU = FU.refTarget,
          oU = AU[eU],
          KU = "string" !== typeof oU;
        let xU;
        if (dU && FU.isFiltered && KU) {
          const UU = AU.tmpItems[tU];
          if (!UU) return;
          if (xU = UU[nU], gU === aU.DELETE) gU = aU.DELETE_BY_REFID;
          else if ((gU & aU.ADD) === aU.ADD) gU = aU.ADD_BY_REFID;
          else if ((gU & aU.MOVE) === aU.MOVE) return
        } else if (gU === aU.DELETE && KU) {
          const UU = AU.tmpItems[tU];
          if (!UU) return;
          xU = UU[nU], gU = aU.DELETE_BY_REFID
        } else xU = tU;
        if (uU[pU.offset++] = 255 & gU, uu.number(uU, xU, pU), gU === aU.DELETE || gU === aU.DELETE_BY_REFID) return;
        ZF(UU, uU, oU, AU[WU](tU, NU), gU, pU)
      };

    function BF(UU, uU, FU, tU, gU, pU, NU) {
      const dU = UU.resyncVisited;
      let AU = dU.get(UU.currentRefId);
      if (void 0 === AU && dU.set(UU.currentRefId, AU = new Set), AU.add(tU), void 0 !== gU && FU === aU.ADD && gU !== pU) {
        const FU = gU[nU];
        void 0 !== FU && (UU.root.removeRef(FU), NU?.push({
          ref: uU,
          refId: UU.currentRefId,
          op: aU.DELETE,
          dynamicIndex: tU,
          value: void 0,
          previousValue: gU
        }))
      }
    }

    function MF(UU, uU, FU, tU) {
      const aU = uU[nU];
      if (void 0 === aU || FU.has(aU)) return;
      FU.add(aU);
      const gU = uU.constructor[Symbol.metadata],
        pU = gU?.[yU];
      if (void 0 === pU) return;
      const NU = gU[SU];
      for (let nU = 0; nU < pU.length; nU++) {
        const aU = pU[nU];
        if (void 0 !== NU && NU.includes(aU)) continue;
        const dU = gU[aU],
          AU = uU[dU.name];
        AU && (zt.is(dU.type) ? MF(UU, AU, FU, tU) : XF(UU, AU, FU, tU))
      }
    }

    function XF(UU, uU, FU, tU) {
      const gU = uU[bU] ?? uU,
        pU = gU[nU];
      if (void 0 === pU || FU.has(pU)) return;
      FU.add(pU);
      const NU = UU.resyncVisited.get(pU);
      if (void 0 === NU) return;
      const dU = UU.root;
      gU[xU](NU, ((UU, FU) => {
        tU?.push({
          ref: uU,
          refId: pU,
          op: aU.DELETE,
          dynamicIndex: FU,
          value: void 0,
          previousValue: UU
        });
        const gU = UU?.[nU];
        void 0 !== gU && dU.removeRef(gU)
      }), (uU => {
        zt.isSchema(uU) && MF(UU, uU, FU, tU)
      }))
    }
    const RF = 1,
      fF = 2,
      lF = 3,
      OF = 4,
      TF = 5;

    function HF(UU, uU, FU, tU, gU, pU, NU, dU, AU) {
      const oU = UU.root;
      let WU;
      if ((uU & aU.DELETE) === aU.DELETE) {
        const UU = gU?.[nU];
        void 0 !== UU && oU.removeRef(UU), uU !== aU.DELETE_AND_ADD && FU[KU](tU), WU = void 0
      }
      if (uU === aU.DELETE);
      else if ("string" === typeof pU) WU = Cu[pU](NU, dU);
      else if (ru(pU)) WU = function(UU, uU, FU) {
        return ku(UU, (0, Cu[UU.wire])(uU, FU))
      }(pU.quantized, NU, dU);
      else if (zt.is(pU)) {
        const FU = Cu.number(NU, dU);
        if (WU = oU.refs.get(FU), (uU & aU.ADD) === aU.ADD) {
          const tU = UU.getInstanceType(NU, dU, pU);
          WU || (WU = UU.createInstanceOfType(tU)), oU.addRef(FU, WU, WU !== gU || uU === aU.DELETE_AND_ADD && WU === gU)
        }
      } else {
        const FU = (xU = Object.keys(pU)[0], vu[xU]),
          tU = Cu.number(NU, dU);
        null !== UU.resyncVisited && function(UU, uU) {
          const FU = UU.resyncVisited;
          FU.has(uU) || FU.set(uU, new Set)
        }(UU, tU);
        const KU = oU.refs.has(tU) ? gU || oU.refs.get(tU) : FU.constructor.initializeForDecoder();
        if (WU = KU.clone(!0), WU[eU] = Object.values(pU)[0], gU) {
          let UU = gU[nU];
          if (void 0 !== UU && tU !== UU) {
            (uU & aU.DELETE) !== aU.DELETE && oU.removeRef(UU);
            const FU = gU.entries();
            let tU;
            for (;
              (tU = FU.next()) && !tU.done;) {
              const [uU, FU] = tU.value;
              "object" === typeof FU && (UU = FU[nU]), AU?.push({
                ref: gU,
                refId: UU,
                op: aU.DELETE,
                field: uU,
                value: void 0,
                previousValue: FU
              })
            }
          }
        }
        oU.addRef(tU, WU, KU !== gU || uU === aU.DELETE_AND_ADD && KU === gU)
      }
      var xU;
      return WU
    }
    const mF = function(UU, uU, FU, tU, aU) {
        const gU = uU[FU.offset++],
          pU = tU.constructor[Symbol.metadata],
          nU = gU >> 6 << 6,
          NU = gU % (nU || 255),
          dU = pU[NU];
        if (void 0 === dU) return console.warn("@colyseus/schema: field not defined at", {
          index: NU,
          ref: tU.constructor.name,
          metadata: pU
        }), -1;
        const AU = !0 === dU.deprecated,
          oU = AU ? void 0 : tU[WU](NU),
          KU = HF(UU, nU, tU, NU, oU, dU.type, uU, FU, aU);
        AU || (null !== KU && void 0 !== KU && (tU[dU.name] = KU), oU !== KU && aU?.push({
          ref: tU,
          refId: UU.currentRefId,
          op: nU,
          field: dU.name,
          value: KU,
          previousValue: oU
        }))
      },
      wF = function(UU, uU, FU, tU, gU) {
        const pU = tU[bU] ?? tU,
          nU = uU[FU.offset++];
        if (nU === aU.CLEAR) return UU.removeChildRefs(pU, gU), void pU.clear();
        const NU = Cu.number(uU, FU),
          dU = pU[eU],
          AU = pU.constructor.COLLECTION_KIND;
        let oU;
        (nU & aU.ADD) === aU.ADD ? AU === RF ? (oU = Cu.string(uU, FU), pU.setIndex(NU, oU)) : oU = NU : oU = pU.getIndex(NU);
        const KU = pU[WU](NU),
          xU = HF(UU, nU, tU, NU, KU, dU, uU, FU, gU);
        if (null !== UU.resyncVisited && BF(UU, tU, nU, oU, KU, xU, gU), null !== xU && void 0 !== xU) switch (AU) {
          case RF:
            pU.$items.set(oU, xU);
            break;
          case fF:
            pU.$setAt(NU, xU, null !== UU.resyncVisited && nU === aU.ADD ? aU.REPLACE : nU);
            break;
          case lF:
          case OF:
          case TF:
            pU.$items.has(NU) || (pU.$items.set(NU, xU), "number" === typeof pU.$refId && NU >= pU.$refId && (pU.$refId = NU + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${pU.constructor?.name} \u2014 item at index ${NU} was not stored.`)
        }
        KU !== xU && gU?.push({
          ref: tU,
          refId: UU.currentRefId,
          op: nU,
          dynamicIndex: oU,
          value: xU,
          previousValue: KU
        })
      },
      YF = function(UU, uU, FU, tU, gU) {
        const pU = tU[bU] ?? tU;
        let nU, NU = uU[FU.offset++];
        if (NU === aU.CLEAR) return UU.removeChildRefs(pU, gU), void pU.clear();
        if (NU === aU.REVERSE) return void pU.items.reverse();
        if (NU === aU.DELETE_BY_REFID) {
          const NU = Cu.number(uU, FU),
            dU = UU.root.refs.get(NU);
          if (void 0 === dU) return;
          if (UU.root.removeRef(NU), nU = pU.findIndex((UU => UU === dU)), -1 === nU) return;
          return pU[KU](nU), void gU?.push({
            ref: tU,
            refId: UU.currentRefId,
            op: aU.DELETE,
            dynamicIndex: nU,
            value: void 0,
            previousValue: dU
          })
        }
        if (NU === aU.ADD_BY_REFID) {
          const tU = Cu.number(uU, FU),
            aU = UU.root.refs.get(tU);
          aU && (nU = pU.findIndex((UU => UU === aU))), -1 !== nU && void 0 !== nU || (nU = pU.length)
        } else nU = Cu.number(uU, FU);
        const dU = pU[eU];
        let AU = nU;
        const oU = pU.items[nU],
          WU = HF(UU, NU, tU, nU, oU, dU, uU, FU, gU);
        null !== UU.resyncVisited && BF(UU, tU, NU, nU, oU, WU, gU), null !== WU && void 0 !== WU && WU !== oU && pU.$setAt(nU, WU, null !== UU.resyncVisited && NU === aU.ADD ? aU.REPLACE : NU), oU !== WU && gU?.push({
          ref: tU,
          refId: UU.currentRefId,
          op: NU,
          dynamicIndex: AU,
          value: WU,
          previousValue: oU
        })
      };
    class VF extends Error {}

    function DF(UU, uU, FU, tU) {
      if (!(UU instanceof uU)) throw new VF(`a '${uU.name}' was expected, but '${UU&&UU.constructor.name}' was provided in ${FU.constructor.name}#${tU}`)
    }
    const Ut = (UU, uU) => {
        const FU = UU.toString(),
          tU = uU.toString();
        return FU < tU ? -1 : FU > tU ? 1 : 0
      },
      ut = {
        get: (UU, uU) => "symbol" === typeof uU || isNaN(uU) ? Reflect.get(UU, uU) : UU.items[uU],
        set: (UU, uU, FU) => {
          if ("symbol" !== typeof uU && !isNaN(uU)) {
            if (void 0 === FU || null === FU) UU.$deleteAt(uU);
            else {
              let tU;
              if (FU[LU]) {
                DF(FU, UU[eU], UU, uU);
                const gU = UU.items[uU];
                UU.isMovingItems ? (tU = UU.$wireIndex(Number(uU)), void 0 !== gU ? FU[LU].isNew ? UU[LU].indexedOperation(tU, aU.MOVE_AND_ADD) : (UU[LU].getChange(tU) & aU.DELETE) === aU.DELETE ? UU[LU].indexedOperation(tU, aU.DELETE_AND_MOVE) : UU[LU].indexedOperation(tU, aU.MOVE) : FU[LU].isNew && UU[LU].indexedOperation(tU, aU.ADD), FU[LU].setParent(UU, UU[LU].root, tU)) : tU = UU.$changeAt(Number(uU), FU), void 0 !== gU && gU[LU].root?.remove(gU[LU])
              } else tU = UU.$changeAt(Number(uU), FU);
              UU.items[uU] = FU, void 0 !== tU && (UU.tmpItems[tU] = FU)
            }
            return !0
          }
          return Reflect.set(UU, uU, FU)
        },
        deleteProperty: (UU, uU) => ("number" === typeof uU ? UU.$deleteAt(uU) : delete UU[uU], !0),
        has: (UU, uU) => "symbol" === typeof uU || isNaN(Number(uU)) ? Reflect.has(UU, uU) : Reflect.has(UU.items, uU)
      };
    class Ft {
      [LU];
      [nU];
      [bU];
      [eU];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[dU] = kF;
      static[AU] = YF;
      static COLLECTION_KIND = fF;
      static[oU](UU, uU, FU) {
        if (!FU) return !0;
        const tU = UU[bU] ?? UU;
        return "string" === typeof tU[eU] || FU.isChangeTreeVisible(tU.tmpItems[uU]?.[LU])
      }
      static is(UU) {
        return Array.isArray(UU) || void 0 !== UU.array
      }
      static from(UU) {
        return new Ft(...Array.from(UU))
      }
      constructor() {
        this[eU] = void 0, this[bU] = this;
        const UU = new Proxy(this, ut);
        return Object.defineProperty(this, LU, {
          value: new zF(UU, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), UU
      }
      static initializeForDecoder() {
        const UU = Object.create(Ft.prototype);
        UU.items = [], UU.isMovingItems = !1, UU._needsCompaction = !1, UU[eU] = void 0, UU[bU] = UU;
        const uU = new Proxy(UU, ut);
        return SF(UU, uU), uU
      }
      set length(UU) {
        0 === UU ? this.clear() : UU < this.items.length ? this.splice(UU, this.length - UU) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[LU].pause()
      }
      resumeTracking() {
        this[LU].resume()
      }
      untracked(UU) {
        return this[LU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[LU].paused
      }
      push() {
        const UU = this[bU],
          uU = UU.items,
          FU = UU.tmpItems,
          tU = UU[LU],
          gU = UU[eU];
        let pU = FU.length;
        for (let nU = 0, NU = arguments.length; nU < NU; nU++, pU++) {
          const NU = nU < 0 || arguments.length <= nU ? void 0 : arguments[nU];
          if (void 0 === NU || null === NU) return;
          "object" === typeof NU && gU && DF(NU, gU, UU, nU), tU.indexedOperation(pU, aU.ADD), uU.push(NU), FU.push(NU), NU[LU]?.setParent(this, tU.root, pU)
        }
        return pU
      }
      pop() {
        const UU = this[bU],
          uU = UU.tmpItems,
          FU = UU.deletedIndexes;
        let tU = -1;
        for (let gU = uU.length - 1; gU >= 0; gU--)
          if (!0 !== FU[gU]) {
            tU = gU;
            break
          } if (tU < 0) return;
        const aU = UU.$isUnsentAdd(tU);
        return UU[LU].delete(tU), aU ? UU.$cancelAdd(tU) : FU[tU] = !0, UU.items.pop()
      }
      at(UU) {
        return UU < 0 && (UU += this.length), this.items[UU]
      }
      $wireIndex(UU) {
        const uU = this.deletedIndexes;
        if (0 === uU.length) return UU;
        const FU = this.tmpItems;
        let tU = 0;
        for (let aU = 0; aU < FU.length; aU++)
          if (!0 !== uU[aU]) {
            if (tU === UU) return aU;
            tU++
          } return FU.length + (UU - tU)
      }
      $isUnsentAdd(UU) {
        const uU = this[LU];
        return 0 === (576 & uU.flags) && !uU.paused && "string" !== typeof this[eU] && uU.operationAt(UU) === aU.ADD
      }
      $cancelAdd(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FU = this[LU],
          tU = this.tmpItems[UU];
        this.tmpItems.splice(UU, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(UU, 1), FU.removeAt(UU, 1);
        const aU = tU?.[LU];
        void 0 !== aU && void 0 === aU.root && aU.removeParent(this), uU && this.$reindexChildren(UU)
      }
      $reindexChildren(UU, uU) {
        if (!this[LU].hasFilteredFields) return;
        if ("string" === typeof this[eU]) return;
        const FU = this.tmpItems,
          tU = FU.length;
        if (void 0 !== uU)
          for (; UU < tU && FU[UU] === uU[UU];) UU++;
        for (let aU = UU; aU < tU; aU++) FU[aU]?.[LU]?.setParentIndex(this, aU)
      }
      $changeAt(UU, uU) {
        if (void 0 === uU || null === uU) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[UU] === uU) return;
        const FU = void 0 !== this.items[UU] ? "object" === typeof uU ? aU.DELETE_AND_ADD : aU.REPLACE : aU.ADD,
          tU = this.$wireIndex(UU),
          gU = this[LU];
        return gU.change(tU, FU), uU[LU]?.setParent(this, gU.root, tU), tU
      }
      $deleteAt(UU, uU) {
        this[LU].delete(this.$wireIndex(UU), uU)
      }
      $setAt(UU, uU, FU) {
        FU === aU.ADD && void 0 !== this.items[UU] ? this.items.splice(UU, 0, uU) : FU === aU.DELETE_AND_MOVE ? (this.items.splice(UU, 1), this.items[UU] = uU) : (UU > this.items.length && (this._needsCompaction = !0), this.items[UU] = uU)
      }
      clear() {
        const UU = this[bU];
        if (0 === UU.items.length) return;
        const uU = UU[LU];
        uU.forEachChild(((UU, FU) => {
          uU.root?.remove(UU)
        })), uU.discard(), uU.operation(aU.CLEAR), UU.items.length = 0, UU.tmpItems.length = 0
      } [CU]() {
        const UU = this[bU] ?? this,
          uU = UU[LU];
        if (uU.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const FU = UU.items;
        for (let tU = 0; tU < FU.length; tU++) FU[tU]?.[CU]?.();
        UU.items.length = 0, UU.tmpItems.length = 0, UU.deletedIndexes.length = 0, uU.recycle(), UU[nU] = void 0
      }
      concat() {
        return new Ft(...this.items.concat(...arguments))
      }
      join(UU) {
        return this.items.join(UU)
      }
      reverse() {
        const UU = this[bU],
          uU = UU[LU];
        if (uU.has() || UU.deletedIndexes.length > 0) {
          const uU = UU.items.slice().reverse();
          return this.clear(), this.push(...uU), this
        }
        return uU.operation(aU.REVERSE), UU.items.reverse(), UU.tmpItems.reverse(), UU.$reindexChildren(0), this
      }
      shift() {
        const UU = this[bU],
          uU = UU.items;
        if (0 === uU.length) return;
        const FU = UU[LU],
          tU = UU.deletedIndexes;
        let gU = 0;
        for (; !0 === tU[gU];) gU++;
        const pU = UU.$isUnsentAdd(gU);
        return FU.delete(gU, aU.DELETE), pU ? UU.$cancelAdd(gU) : tU[gU] = !0, uU.shift()
      }
      slice(UU, uU) {
        const FU = new Ft;
        return FU.push(...this.items.slice(UU, uU)), FU
      }
      sort() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ut;
        const uU = this[bU];
        uU.isMovingItems = !0;
        const FU = uU[LU];
        return uU.items.sort(UU).forEach(((UU, uU) => FU.change(uU, aU.REPLACE))), uU.tmpItems.sort(UU), uU.$reindexChildren(0), uU.isMovingItems = !1, this
      }
      splice(UU, uU) {
        const FU = this[bU],
          tU = FU[LU],
          gU = FU.items,
          pU = FU.tmpItems,
          nU = FU.deletedIndexes,
          NU = gU.length,
          dU = pU.length;
        for (var AU = arguments.length, oU = new Array(AU > 2 ? AU - 2 : 0), WU = 2; WU < AU; WU++) oU[WU - 2] = arguments[WU];
        const KU = oU.length,
          xU = [];
        for (let aU = 0; aU < dU; aU++) !0 !== nU[aU] && xU.push(aU);
        let eU;
        if (NU > UU) {
          void 0 === uU && (uU = NU - UU);
          for (let gU = UU; gU < UU + uU; gU++) {
            const UU = xU[gU],
              uU = FU.$isUnsentAdd(UU);
            tU.delete(UU, aU.DELETE), uU ? (eU ??= []).push(UU) : nU[UU] = !0
          }
        } else uU = 0;
        if (KU > 0) {
          const gU = xU[UU] ?? NU,
            dU = Math.min(KU, uU);
          for (let UU = 0; UU < dU; UU++) {
            const uU = gU + UU;
            let FU;
            const NU = void 0 !== eU ? eU.indexOf(uU) : -1; - 1 !== NU ? (eU.splice(NU, 1), FU = aU.ADD) : FU = nU[uU] ? aU.DELETE_AND_ADD : aU.ADD, tU.indexedOperation(uU, FU), pU[uU] = oU[UU], nU[uU] = !1, oU[UU][LU]?.setParent(this, tU.root, uU)
          }
          const AU = KU - dU;
          if (AU > 0) {
            const UU = gU + dU;
            tU.insertAt(UU, AU);
            for (let uU = 0; uU < AU; uU++) oU[dU + uU][LU]?.setParent(this, tU.root, UU + uU);
            nU.length > 0 && nU.splice(UU, 0, ...new Array(AU).fill(!1)), pU.splice(UU, 0, ...oU.slice(dU)), FU.$reindexChildren(UU + AU)
          }
        }
        if (void 0 !== eU && eU.length > 0) {
          for (let UU = eU.length - 1; UU >= 0; UU--) FU.$cancelAdd(eU[UU], !1);
          FU.$reindexChildren(eU[0])
        }
        return tU.root?.enqueueChangeTree(tU), gU.splice(UU, uU, ...oU)
      }
      unshift() {
        const UU = this[bU],
          uU = UU[LU];
        uU.unshift(arguments.length);
        for (let tU = 0; tU < arguments.length; tU++)(tU < 0 || arguments.length <= tU ? void 0 : arguments[tU])?.[LU]?.setParent(this, uU.root, tU);
        const FU = UU.deletedIndexes;
        return FU.length > 0 && FU.unshift(...new Array(arguments.length).fill(!1)), UU.tmpItems.unshift(...arguments), UU.$reindexChildren(arguments.length), UU.items.unshift(...arguments)
      }
      indexOf(UU, uU) {
        return this.items.indexOf(UU, uU)
      }
      lastIndexOf(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(UU, uU)
      }
      every(UU, uU) {
        return this.items.every(UU, uU)
      }
      some(UU, uU) {
        return this.items.some(UU, uU)
      }
      forEach(UU, uU) {
        return this.items.forEach(UU, uU)
      }
      map(UU, uU) {
        return this.items.map(UU, uU)
      }
      filter(UU, uU) {
        return this.items.filter(UU, uU)
      }
      reduce(UU, uU) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(UU, uU) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(UU, uU) {
        return this.items.find(UU, uU)
      }
      findIndex(UU, uU) {
        return this.items.findIndex(UU, uU)
      }
      fill(UU, uU, FU) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(UU, uU, FU) {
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
        return Ft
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
      includes(UU, uU) {
        return this.items.includes(UU, uU)
      }
      flatMap(UU, uU) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(UU) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(UU, uU) {
        const FU = this.items.slice();
        return UU < 0 && (UU += this.length), FU[UU] = uU, new Ft(...FU)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(UU) {
        return this.items.slice().sort(UU)
      }
      toSpliced(UU, uU) {
        for (var FU = arguments.length, tU = new Array(FU > 2 ? FU - 2 : 0), aU = 2; aU < FU; aU++) tU[aU - 2] = arguments[aU];
        const gU = this.items.slice();
        return gU.splice.apply(gU, arguments), gU
      }
      shuffle() {
        return this.move((UU => {
          let uU = this.items.length;
          for (; 0 != uU;) {
            let UU = Math.floor(Math.random() * uU);
            uU--, [this[uU], this[UU]] = [this[UU], this[uU]]
          }
        }))
      }
      move(UU) {
        return this.isMovingItems = !0, UU(this), this.isMovingItems = !1, this
      } [WU](UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = this[bU] ?? this;
        return uU || FU.deletedIndexes[UU] ? FU.items[UU] : FU.tmpItems[UU] || FU.items[UU]
      } [KU](UU) {
        const uU = this[bU] ?? this;
        uU.items[UU] = void 0, uU._needsCompaction = !0
      } [qU]() {
        const UU = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, UU), this.deletedIndexes.length = 0)
      } [vU]() {
        const UU = this[bU] ?? this;
        UU._needsCompaction && (UU._needsCompaction = !1, UU.items = UU.items.filter((UU => void 0 !== UU)))
      } [xU](UU, uU, FU) {
        const tU = this[bU] ?? this,
          aU = tU.items;
        let gU = !1;
        for (let pU = 0; pU < aU.length; pU++) {
          const nU = aU[pU];
          UU.has(pU) ? FU(nU) : (gU = !0, uU(nU, pU), tU[KU](pU))
        }
        gU && tU[vU]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((UU => "function" === typeof UU.toJSON ? UU.toJSON() : UU))
      }
      clone(UU) {
        let uU;
        return UU ? (uU = new Ft, uU.push(...this.items)) : uU = new Ft(...this.map((UU => UU[LU] ? UU.clone() : UU))), uU
      }
    }
    su("array", {
      constructor: Ft
    });
    class tt {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(UU) {
        const uU = this.indexByKey[UU];
        return void 0 === uU ? void 0 : uU
      }
      assign(UU) {
        const uU = this.nextIndex++;
        return this.indexByKey[UU] = uU, this.keyByIndex.set(uU, UU), uU
      }
      snapshot(UU, uU) {
        (this.snapshots ??= new Map).set(UU, uU)
      }
      forgetSnapshot(UU) {
        this.snapshots?.delete(UU)
      }
      snapshotAt(UU) {
        return this.snapshots?.get(UU)
      }
      setIndex(UU, uU) {
        this.keyByIndex.set(UU, uU), this.indexByKey[uU] = UU
      }
      keyOf(UU) {
        return this.keyByIndex.get(UU)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [UU] of this.snapshots) {
            const uU = this.keyByIndex.get(UU);
            void 0 !== uU && (delete this.indexByKey[uU], this.keyByIndex.delete(UU))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class gt {
      [LU];
      [nU];
      childType;
      [eU];
      $items = new Map;
      journal = new tt;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(UU) {
        (this._stream ??= hu()).maxPerTick = UU
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(UU) {
        (this._stream ??= hu()).priority = UU
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[dU] = QF;
      static[AU] = wF;
      static COLLECTION_KIND = RF;
      static[oU](UU, uU, FU) {
        if (!FU || "string" === typeof UU[eU]) return !0;
        const tU = UU[WU](uU) ?? UU.journal.snapshotAt(uU);
        return FU.isChangeTreeVisible(tU[LU])
      }
      static is(UU) {
        return void 0 !== UU.map
      }
      constructor(UU) {
        if (Object.defineProperty(this, LU, {
            value: new zF(this),
            enumerable: !1,
            writable: !0
          }), this[eU] = void 0, UU)
          if (UU instanceof Map || UU instanceof gt) UU.forEach(((UU, uU) => this.set(uU, UU)));
          else
            for (const uU in UU) this.set(uU, UU[uU])
      }
      static initializeForDecoder() {
        const UU = Object.create(gt.prototype);
        return UU.$items = new Map, UU.journal = new tt, UU[eU] = void 0, SF(UU), UU
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return gt
      }
      set(UU, uU) {
        if (void 0 === uU || null === uU) throw new Error(`MapSchema#set('${UU}', ${uU}): trying to set ${uU} value on '${UU}'.`);
        "object" === typeof uU && this[eU] && DF(uU, this[eU], this, UU), UU = UU.toString();
        const FU = this[LU],
          tU = void 0 !== uU[LU],
          gU = this.journal;
        let pU, nU = gU.indexOf(UU);
        if (void 0 !== nU) {
          pU = aU.REPLACE;
          const FU = this.$items.get(UU);
          if (FU === uU) return;
          tU && (pU = aU.DELETE_AND_ADD, void 0 !== FU && FU[LU].root?.remove(FU[LU])), void 0 !== gU.snapshotAt(nU) && gU.forgetSnapshot(nU)
        } else nU = gU.assign(UU), pU = aU.ADD;
        return this.$items.set(UU, uU), pU === aU.ADD && FU.isStreamCollection ? void 0 !== FU.root && yu(this, FU.root, nU) : FU.change(nU, pU), tU && uU[LU].setParent(this, FU.root, nU), this
      }
      get(UU) {
        return this.$items.get(UU)
      }
      getOrInsert(UU, uU) {
        return this.$items.has(UU) ? this.$items.get(UU) : (this.set(UU, uU), uU)
      }
      getOrInsertComputed(UU, uU) {
        if (this.$items.has(UU)) return this.$items.get(UU);
        const FU = uU(UU);
        return this.set(UU, FU), FU
      }
      delete(UU) {
        if (!this.$items.has(UU)) return !1;
        const uU = this.journal.indexOf(UU),
          FU = this.$items.get(UU),
          tU = this[LU];
        if (tU.isStreamCollection) {
          const aU = tU.root;
          let gU = !1;
          return void 0 !== aU && (gU = cu(this, aU, this[nU], uU)), void 0 !== FU?.[LU] && aU?.remove(FU[LU]), this.$items.delete(UU), gU || this.journal.snapshot(uU, FU), !0
        }
        return this.journal.snapshot(uU, FU), tU.delete(uU), this.$items.delete(UU)
      }
      clear() {
        const UU = this[LU];
        UU.discard(), UU.forEachChild(((uU, FU) => {
          UU.root?.remove(uU)
        })), this.journal.reset(), this.$items.clear(), UU.operation(aU.CLEAR)
      } [CU]() {
        const UU = this[LU];
        if (UU.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((UU => UU?.[CU]?.())), this.$items.clear(), this.journal.reset(), UU.recycle(), this[nU] = void 0
      }
      has(UU) {
        return this.$items.has(UU)
      }
      forEach(UU) {
        this.$items.forEach(UU)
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
        this[LU].pause()
      }
      resumeTracking() {
        this[LU].resume()
      }
      untracked(UU) {
        return this[LU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[LU].paused
      }
      setIndex(UU, uU) {
        this.journal.setIndex(UU, uU)
      }
      getIndex(UU) {
        return this.journal.keyOf(UU)
      } [WU](UU) {
        const uU = this.journal.keyOf(UU);
        return void 0 !== uU ? this.$items.get(uU) : void 0
      } [KU](UU) {
        const uU = this.journal.keyOf(UU);
        void 0 !== uU && (this.$items.delete(uU), this.journal.keyByIndex.delete(UU))
      } [xU](UU, uU, FU) {
        let tU = null;
        if (this.$items.forEach(((aU, gU) => {
            UU.has(gU) ? FU(aU) : ((tU ??= new Set).add(gU), uU(aU, gU))
          })), null !== tU) {
          tU.forEach((UU => {
            this.$items.delete(UU), delete this.journal.indexByKey[UU]
          }));
          const UU = [];
          this.journal.keyByIndex.forEach(((uU, FU) => {
            tU.has(uU) && UU.push(FU)
          }));
          for (let uU = 0; uU < UU.length; uU++) this.journal.keyByIndex.delete(UU[uU])
        }
      } [qU]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(UU) {
        Zu(this, UU)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (UU => {
          let [uU, FU] = UU;
          return [uU, "function" === typeof FU.toJSON ? FU.toJSON() : FU]
        })))
      }
      clone(UU) {
        let uU;
        return UU ? uU = Object.assign(new gt, this) : (uU = new gt, this.forEach(((UU, FU) => {
          UU[LU] ? uU.set(FU, UU.clone()) : uU.set(FU, UU)
        }))), uU
      }
    }
    su("map", {
      constructor: gt
    });
    class pt {
      [LU];
      [nU];
      [eU];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(UU) {
        (this._stream ??= hu()).maxPerTick = UU
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(UU) {
        (this._stream ??= hu()).priority = UU
      }
      static[dU] = rF;
      static[AU] = wF;
      static COLLECTION_KIND = OF;
      static[oU](UU, uU, FU) {
        return !FU || "string" === typeof UU[eU] || FU.isChangeTreeVisible((UU[WU](uU) ?? UU.deletedItems[uU])[LU])
      }
      static is(UU) {
        return void 0 !== UU.collection
      }
      constructor(UU) {
        Object.defineProperty(this, LU, {
          value: new zF(this),
          enumerable: !1,
          writable: !0
        }), this[eU] = void 0, UU && UU.forEach((UU => this.add(UU)))
      }
      static initializeForDecoder() {
        const UU = Object.create(pt.prototype);
        return UU.$items = new Map, UU.deletedItems = {}, UU.$refId = 0, UU[eU] = void 0, SF(UU), UU
      }
      add(UU) {
        const uU = this.$refId++,
          FU = this[LU];
        return this.$items.set(uU, UU), FU.isStreamCollection ? void 0 !== FU.root && yu(this, FU.root, uU) : FU.change(uU), void 0 !== UU[LU] && UU[LU].setParent(this, FU.root, uU), uU
      }
      at(UU) {
        const uU = Array.from(this.$items.keys())[UU];
        return this.$items.get(uU)
      }
      entries() {
        return this.$items.entries()
      }
      delete(UU) {
        const uU = this.$items.entries();
        let FU, tU;
        for (;
          (tU = uU.next()) && !tU.done;)
          if (UU === tU.value[1]) {
            FU = tU.value[0];
            break
          } if (void 0 === FU) return !1;
        const aU = this[LU];
        if (aU.isStreamCollection) {
          const UU = aU.root,
            uU = this.$items.get(FU);
          return void 0 !== UU && cu(this, UU, this[nU], FU), void 0 !== uU?.[LU] && UU?.remove(uU[LU]), this.deletedItems[FU] = uU, this.$items.delete(FU)
        }
        return this.deletedItems[FU] = aU.delete(FU), this.$items.delete(FU)
      }
      clear() {
        const UU = this[LU];
        UU.discard(), UU.forEachChild(((uU, FU) => {
          UU.root?.remove(uU)
        })), this.$items.clear(), UU.operation(aU.CLEAR)
      } [CU]() {
        const UU = this[LU];
        if (UU.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((UU => UU?.[CU]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, UU.recycle(), this[nU] = void 0
      }
      has(UU) {
        return Array.from(this.$items.values()).some((uU => uU === UU))
      }
      forEach(UU) {
        this.$items.forEach(((uU, FU, tU) => UU(uU, FU, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[LU].pause()
      }
      resumeTracking() {
        this[LU].resume()
      }
      untracked(UU) {
        return this[LU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[LU].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(UU, uU) {}
      getIndex(UU) {
        return UU
      } [WU](UU) {
        return this.$items.get(UU)
      } [KU](UU) {
        this.$items.delete(UU)
      } [xU](UU, uU, FU) {
        let tU = null;
        if (this.$items.forEach(((aU, gU) => {
            UU.has(gU) ? FU(aU) : ((tU ??= []).push(gU), uU(aU, gU))
          })), null !== tU)
          for (let aU = 0; aU < tU.length; aU++) this[KU](tU[aU])
      } [qU]() {
        for (const UU in this.deletedItems) delete this.deletedItems[UU]
      }
      _dropView(UU) {
        Zu(this, UU)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const UU = [];
        return this.forEach(((uU, FU) => {
          UU.push("function" === typeof uU.toJSON ? uU.toJSON() : uU)
        })), UU
      }
      clone(UU) {
        let uU;
        return UU ? uU = Object.assign(new pt, this) : (uU = new pt, this.forEach((UU => {
          UU[LU] ? uU.add(UU.clone()) : uU.add(UU)
        }))), uU
      }
    }
    su("collection", {
      constructor: pt
    });
    class nt {
      [LU];
      [nU];
      [eU];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(UU) {
        (this._stream ??= hu()).maxPerTick = UU
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(UU) {
        (this._stream ??= hu()).priority = UU
      }
      static[dU] = rF;
      static[AU] = wF;
      static COLLECTION_KIND = lF;
      static[oU](UU, uU, FU) {
        return !FU || "string" === typeof UU[eU] || FU.isVisible((UU[WU](uU) ?? UU.deletedItems[uU])[LU])
      }
      static is(UU) {
        return void 0 !== UU.set
      }
      constructor(UU) {
        Object.defineProperty(this, LU, {
          value: new zF(this),
          enumerable: !1,
          writable: !0
        }), this[eU] = void 0, UU && UU.forEach((UU => this.add(UU)))
      }
      static initializeForDecoder() {
        const UU = Object.create(nt.prototype);
        return UU.$items = new Map, UU.deletedItems = {}, UU.$refId = 0, UU[eU] = void 0, SF(UU), UU
      }
      add(UU) {
        if (this.has(UU)) return !1;
        const uU = this.$refId++,
          FU = this[LU];
        return this.$items.set(uU, UU), FU.isStreamCollection ? void 0 !== FU.root && yu(this, FU.root, uU) : FU.change(uU, aU.ADD), void 0 !== UU[LU] && UU[LU].setParent(this, FU.root, uU), uU
      }
      entries() {
        return this.$items.entries()
      }
      delete(UU) {
        const uU = this.$items.entries();
        let FU, tU;
        for (;
          (tU = uU.next()) && !tU.done;)
          if (UU === tU.value[1]) {
            FU = tU.value[0];
            break
          } if (void 0 === FU) return !1;
        const aU = this[LU];
        if (aU.isStreamCollection) {
          const UU = aU.root,
            uU = this.$items.get(FU);
          return void 0 !== UU && cu(this, UU, this[nU], FU), void 0 !== uU?.[LU] && UU?.remove(uU[LU]), this.deletedItems[FU] = uU, this.$items.delete(FU)
        }
        return this.deletedItems[FU] = aU.delete(FU), this.$items.delete(FU)
      }
      clear() {
        const UU = this[LU];
        UU.discard(), this.$items.clear(), UU.operation(aU.CLEAR)
      } [CU]() {
        const UU = this[LU];
        if (UU.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((UU => UU?.[CU]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, UU.recycle(), this[nU] = void 0
      }
      has(UU) {
        const uU = this.$items.values();
        let FU, tU = !1;
        for (;
          (FU = uU.next()) && !FU.done;)
          if (UU === FU.value) {
            tU = !0;
            break
          } return tU
      }
      forEach(UU) {
        this.$items.forEach(((uU, FU, tU) => UU(uU, FU, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[LU].pause()
      }
      resumeTracking() {
        this[LU].resume()
      }
      untracked(UU) {
        return this[LU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[LU].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(UU, uU) {}
      getIndex(UU) {
        return UU
      } [WU](UU) {
        return this.$items.get(UU)
      } [KU](UU) {
        this.$items.delete(UU)
      } [xU](UU, uU, FU) {
        let tU = null;
        if (this.$items.forEach(((aU, gU) => {
            UU.has(gU) ? FU(aU) : ((tU ??= []).push(gU), uU(aU, gU))
          })), null !== tU)
          for (let aU = 0; aU < tU.length; aU++) this[KU](tU[aU])
      } [qU]() {
        for (const UU in this.deletedItems) delete this.deletedItems[UU]
      }
      _dropView(UU) {
        Zu(this, UU)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const UU = [];
        return this.forEach(((uU, FU) => {
          UU.push("function" === typeof uU.toJSON ? uU.toJSON() : uU)
        })), UU
      }
      clone(UU) {
        let uU;
        return UU ? uU = Object.assign(new nt, this) : (uU = new nt, this.forEach((UU => {
          UU[LU] ? uU.add(UU.clone()) : uU.add(UU)
        }))), uU
      }
    }
    su("set", {
      constructor: nt
    });
    class Nt {
      [LU];
      [nU];
      [eU];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(UU) {
        (this._stream ??= hu()).maxPerTick = UU
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(UU) {
        (this._stream ??= hu()).priority = UU
      }
      static $isStream = !0;
      static[dU] = rF;
      static[AU] = wF;
      static COLLECTION_KIND = TF;
      static[oU](UU, uU, FU) {
        if (!FU) return !0;
        const tU = UU[WU](uU);
        return void 0 !== tU && FU.isVisible(tU[LU])
      }
      static is(UU) {
        return UU && void 0 !== UU.stream
      }
      constructor() {
        Object.defineProperty(this, LU, {
          value: new zF(this),
          enumerable: !1,
          writable: !0
        }), this[eU] = void 0
      }
      static initializeForDecoder() {
        const UU = Object.create(Nt.prototype);
        return UU.$items = new Map, UU.$nextPosition = 0, UU._itemIndex = new Map, UU[eU] = void 0, SF(UU), UU
      }
      add(UU) {
        if (this._itemIndex.has(UU)) return -1;
        const uU = this.$nextPosition++;
        this.$items.set(uU, UU), this._itemIndex.set(UU, uU);
        const FU = this[LU].root;
        return void 0 !== UU[LU] && UU[LU].setParent(this, FU, uU), void 0 !== FU && yu(this, FU, uU), uU
      }
      remove(UU) {
        const uU = this._itemIndex.get(UU);
        if (void 0 === uU) return !1;
        this._itemIndex.delete(UU), this.$items.delete(uU);
        const FU = this[LU].root;
        return void 0 !== FU && (cu(this, FU, this[nU], uU), void 0 !== UU[LU] && FU.remove(UU[LU])), !0
      }
      has(UU) {
        return this._itemIndex.has(UU)
      }
      clear() {
        const UU = this[LU].root;
        if (void 0 !== UU) {
          ! function(UU, uU, FU) {
            const tU = UU._stream;
            if (void 0 !== tU) {
              tU.broadcastPending.clear();
              for (const UU of tU.sentBroadcast) tU.broadcastDeletes.add(UU);
              tU.sentBroadcast.clear(), uU.forEachActiveView((UU => {
                tU.pendingByView.get(UU.id)?.clear();
                const uU = tU.sentByView.get(UU.id);
                if (void 0 !== uU && uU.size > 0) {
                  let tU = UU.changes.get(FU);
                  void 0 === tU && (tU = new Map, UU.changes.set(FU, tU));
                  for (const UU of uU) tU.set(UU, aU.DELETE);
                  uU.clear()
                }
              }))
            }
          }(this, UU, this[nU]);
          for (const uU of this.$items.values()) void 0 !== uU[LU] && UU.remove(uU[LU])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(UU) {
        for (const [uU, FU] of this.$items) UU(FU, uU, this)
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
      setIndex(UU, uU) {}
      getIndex(UU) {
        return UU
      } [WU](UU) {
        return this.$items.get(UU)
      } [KU](UU) {
        const uU = this.$items.get(UU);
        void 0 !== uU && (this._itemIndex.delete(uU), this.$items.delete(UU))
      } [xU]() {} [qU]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const UU = [];
        return this.forEach((uU => {
          UU.push("function" === typeof uU?.toJSON ? uU.toJSON() : uU)
        })), UU
      }
      clone(UU) {
        if (UU) {
          return Object.assign(new Nt, this)
        }
        const uU = new Nt;
        return uU.maxPerTick = this.maxPerTick, this.forEach((UU => {
          uU.add("function" === typeof UU?.clone ? UU.clone() : UU)
        })), uU
      }
      _dropView(UU) {
        Zu(this, UU)
      }
      _unregister() {}
    }
    su("stream", {
      constructor: Nt
    });
    class dt {
      [sU] = !0;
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
      constructor(UU) {
        this._type = UU
      }
      default (UU) {
        return this._default = UU, this._hasDefault = !0, this
      }
      view(UU) {
        return this._view = UU ?? -1, this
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
        const UU = this._type;
        if (UU && "object" === typeof UU && void 0 !== UU.array) throw new Error(Pu);
        return this._stream = !0, this
      }
      priority(UU) {
        return this._streamPriority = UU, this
      }
      deprecated() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = UU, this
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

    function At(UU) {
      return null != UU && !0 === UU[sU]
    }

    function ot(UU) {
      return () => new dt(UU)
    }

    function Wt(UU) {
      if (At(UU)) {
        const uU = UU._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof uU?`use the type name instead: t.array("${uU}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return UU
    }

    function Kt(UU) {
      return new dt({
        quantized: Qu(UU)
      })
    }
    const xt = Object.freeze({
        string: ot("string"),
        number: ot("number"),
        boolean: ot("boolean"),
        int8: ot("int8"),
        uint8: ot("uint8"),
        int16: ot("int16"),
        uint16: ot("uint16"),
        int32: ot("int32"),
        uint32: ot("uint32"),
        int64: ot("int64"),
        uint64: ot("uint64"),
        float32: ot("float32"),
        float64: ot("float64"),
        bigint64: ot("bigint64"),
        biguint64: ot("biguint64"),
        ref: UU => new dt(UU),
        array: UU => new dt({
          array: Wt(UU)
        }),
        map: UU => new dt({
          map: Wt(UU)
        }),
        set: UU => new dt({
          set: Wt(UU)
        }),
        collection: UU => new dt({
          collection: Wt(UU)
        }),
        stream: UU => {
          const uU = new dt({
            stream: Wt(UU)
          });
          return uU._stream = !0, uU
        },
        quantized: Kt,
        angle: UU => Kt({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: UU?.bits ?? 16
        })
      }),
      Lt = -1;

    function et(UU) {
      return Mu.register(UU), UU
    }

    function bt() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lt;
      return function(uU, FU) {
        const tU = Hu.initialize(uU.constructor);
        Hu.setTag(tU, FU, UU)
      }
    }

    function qt(UU, uU) {
      const FU = Hu.initialize(UU.constructor);
      Hu.setUnreliable(FU, uU)
    }

    function Ct(UU, uU) {
      const FU = Hu.initialize(UU.constructor);
      Hu.setPatchOnly(FU, uU)
    }

    function vt(UU, uU) {
      const FU = Hu.initialize(UU.constructor);
      Hu.setFullStateOnly(FU, uU)
    }

    function it(UU, uU) {
      return function(FU, tU) {
        const aU = FU.constructor;
        if (!UU) throw new Error(`${aU.name}: @type() reference provided for "${tU}" is undefined. Make sure you don't have any circular dependencies.`);
        UU = Ru(UU, `${aU.name}.${tU}`), Mu.register(aU);
        const gU = Object.getPrototypeOf(aU)[Symbol.metadata],
          pU = Hu.initialize(aU);
        let nU = pU[tU];
        if (void 0 !== pU[nU]) {
          if (pU[nU].deprecated) return;
          if (void 0 !== pU[nU].type) {
            const UU = new Error(`@colyseus/schema: Duplicate '${tU}' definition on '${aU.name}'.\nCheck @type() annotation`);
            throw new Error(`${UU.message} ${UU.stack.split("\n")[4].trim()}`)
          }
        } else nU = pU[EU] ?? (gU && gU[EU]) ?? -1, nU++;
        if (uU && uU.manual) Hu.addField(pU, nU, tU, UU, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: uU,
            childType: FU
          } = Xu(UU);
          Hu.addField(pU, nU, tU, UU, Gt(tU, nU, FU, uU))
        }
        pU[GU][tU] && Object.defineProperty(FU, tU, pU[GU][tU]), ("string" === typeof UU || ru(UU)) && (pU[hU] || Object.defineProperty(pU, hU, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), pU[hU][nU] = "string" === typeof UU ? uu[UU] : Bu(UU.quantized))
      }
    }
    const st = {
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

    function Gt(UU, uU, FU, tU) {
      let gU;
      return gU = tU ? function(UU, uU, FU, tU) {
        const gU = tU.constructor === Ft,
          pU = tU.constructor === gt;
        return function(UU) {
          const tU = this[iU],
            nU = tU[uU];
          if (UU !== nU) {
            if (void 0 !== UU && null !== UU) {
              if (!gU || UU instanceof Ft)
                if (!pU || UU instanceof gt) UU[eU] = FU;
                else {
                  const uU = new gt;
                  if (uU[eU] = FU, UU instanceof Map) UU.forEach(((UU, FU) => uU.set(FU, UU)));
                  else
                    for (const FU in UU) uU.set(FU, UU[FU]);
                  UU = uU
                }
              else {
                const uU = new Ft;
                uU[eU] = FU, uU.push(...UU), UU = uU
              }
              const tU = this[LU],
                dU = this.constructor;
              void 0 !== nU && null !== nU && nU[LU] ? (tU.root?.remove(nU[LU]), dU[NU](tU, uU, aU.DELETE_AND_ADD)) : dU[NU](tU, uU, aU.ADD), UU[LU]?.setParent(this, tU.root, uU)
            } else void 0 !== nU && null !== nU && this[LU].delete(uU);
            tU[uU] = UU
          }
        }
      }(0, uU, FU, tU) : "string" === typeof FU ? function(UU, uU, FU) {
        const tU = st[FU],
          gU = "string" === FU,
          pU = "boolean" === FU;
        return function(FU) {
          const nU = this[iU],
            dU = nU[uU];
          if (FU !== dU) {
            if (void 0 !== FU && null !== FU) {
              if (!pU && void 0 !== tU && typeof FU !== tU && (!gU || null !== FU)) {
                const uU = FU && FU.constructor ? ` (${FU.constructor.name})` : "";
                throw new VF(`a '${tU}' was expected, but '${JSON.stringify(FU)}'${uU} was provided in ${this.constructor.name}#${UU}`)
              }
              this.constructor[NU](this[LU], uU, aU.ADD)
            } else void 0 !== dU && null !== dU && this[LU].delete(uU);
            nU[uU] = FU
          }
        }
      }(UU, uU, FU) : ru(FU) ? function(UU, uU, FU) {
        return function(tU) {
          const gU = this[iU],
            pU = gU[uU];
          if (void 0 !== tU && null !== tU) {
            if ("number" !== typeof tU) throw new VF(`a 'number' was expected, but '${JSON.stringify(tU)}' was provided in ${this.constructor.name}#${UU}`);
            if ((tU = ku(FU, Iu(FU, tU))) === pU) return;
            this.constructor[NU](this[LU], uU, aU.ADD)
          } else {
            if (tU === pU) return;
            void 0 !== pU && null !== pU && this[LU].delete(uU)
          }
          gU[uU] = tU
        }
      }(UU, uU, FU.quantized) : function(UU, uU, FU) {
        return function(tU) {
          const gU = this[iU],
            pU = gU[uU];
          if (tU !== pU) {
            if (void 0 !== tU && null !== tU) {
              DF(tU, FU, this, UU);
              const gU = this[LU],
                nU = this.constructor;
              void 0 !== pU && null !== pU && pU[LU] ? (gU.root?.remove(pU[LU]), nU[NU](gU, uU, aU.DELETE_AND_ADD)) : nU[NU](gU, uU, aU.ADD), tU[LU]?.setParent(this, gU.root, uU)
            } else void 0 !== pU && null !== pU && this[LU].delete(uU);
            gU[uU] = tU
          }
        }
      }(UU, uU, FU), {
        get: function() {
          return this[iU][uU]
        },
        set: gU,
        enumerable: !0,
        configurable: !0
      }
    }

    function Pt() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(uU, FU) {
        const tU = Hu.initialize(uU.constructor);
        Hu.setDeprecated(tU, FU), UU && (tU[GU] ??= {}, tU[GU][FU] = {
          get: function() {
            throw new Error(`${FU} is deprecated.`)
          },
          set: function(UU) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(uU, FU, tU[GU][FU]))
      }
    }
    let ht = !1;

    function Et(UU, uU, FU) {
      ht || (ht = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let tU in uU) it(uU[tU], FU)(UU.prototype, tU);
      return UU
    }

    function yt(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zt;
      if (null == UU || "object" !== typeof UU) throw new Error(`schema(): first argument must be a fields object (got ${typeof UU}).`);
      const tU = {},
        aU = {},
        gU = {},
        pU = {},
        nU = (UU, uU) => {
          if (uU.hasDefault)((UU, uU) => {
            "function" === typeof uU ? pU[UU] = uU : uU && "function" === typeof uU.clone ? pU[UU] = () => uU.clone() : gU[UU] = uU
          })(UU, uU.default);
          else if (!uU.optional) {
            const FU = function(UU) {
              if (UU && "object" === typeof UU) {
                if (void 0 !== UU.array) return () => new Ft;
                if (void 0 !== UU.map) return () => new gt;
                if (void 0 !== UU.set) return () => new nt;
                if (void 0 !== UU.collection) return () => new pt;
                if (void 0 !== UU.stream) return () => new Nt
              } else if ("function" === typeof UU && zt.is(UU) && (!UU.prototype.initialize || 0 === UU.prototype.initialize.length)) return () => new UU
            }(uU.type);
            FU && (pU[UU] = FU)
          }
        },
        NU = {},
        dU = [],
        AU = [],
        oU = {},
        WU = [],
        KU = [],
        xU = {},
        LU = [];
      for (const iU in UU) {
        const FU = UU[iU],
          gU = `schema(${uU?`'${uU}'`:""}): field '${iU}'`;
        if (At(FU)) {
          const UU = FU.toDefinition();
          if (UU.noSync) {
            if (void 0 !== UU.view || UU.unreliable || UU.patchOnly || UU.fullStateOnly || UU.stream) throw new Error(`${gU} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            nU(iU, UU);
            continue
          }
          if (UU.patchOnly && UU.fullStateOnly) throw new Error(`${gU} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const uU = Ru(UU.type, gU);
          if ("function" === typeof uU && !zt.is(uU)) throw new Error(`${gU} is a synced ref to non-Schema class '${uU.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          tU[iU] = uU, void 0 !== UU.view && (NU[iU] = UU.view), UU.unreliable && dU.push(iU), UU.patchOnly && AU.push(iU), UU.deprecated && (oU[iU] = UU.deprecatedThrows), UU.fullStateOnly && WU.push(iU), UU.stream && KU.push(iU), void 0 !== UU.streamPriority && (xU[iU] = UU.streamPriority), UU.optional && LU.push(iU), nU(iU, UU)
        } else {
          if ("function" !== typeof FU) throw new Error(`${gU} must be a t.* builder, Schema subclass, or method (got ${typeof FU}).`);
          zt.is(FU) ? (tU[iU] = FU, FU.prototype.initialize && 0 !== FU.prototype.initialize.length || (pU[iU] = () => new FU)) : aU[iU] = FU
        }
      }
      const eU = UU => {
          for (const uU in gU) UU[uU] = gU[uU];
          for (const uU in pU) UU[uU] = pU[uU]()
        },
        bU = () => {
          const UU = {};
          return eU(UU), UU
        },
        qU = "function" === typeof aU.initialize,
        CU = aU.initialize ?? FU._initialize,
        vU = class extends FU {
          constructor() {
            for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
            const aU = uU[0];
            void 0 === aU ? (super(), eU(this)) : super(Object.assign(bU(), qU ? (UU => {
              const uU = Object.keys(tU),
                FU = {};
              for (const tU in UU) uU.includes(tU) || (FU[tU] = UU[tU]);
              return FU
            })(aU) : aU)), CU && new.target === vU && CU.apply(this, uU)
          }
        };
      uU && Object.defineProperty(vU, "name", {
        value: uU
      }), Hu.setFields(vU, tU), vU._getDefaultValues = bU, vU._initialize = CU, Object.assign(vU.prototype, aU);
      for (const iU in NU) bt(NU[iU])(vU.prototype, iU);
      for (const iU of dU) qt(vU.prototype, iU);
      for (const iU of AU) Ct(vU.prototype, iU);
      for (const iU in oU) Pt(oU[iU])(vU.prototype, iU);
      if (WU.length > 0 || KU.length > 0) {
        const UU = vU[Symbol.metadata];
        for (const uU of WU) Hu.setFullStateOnly(UU, uU);
        for (const uU of KU) Hu.setStream(UU, uU);
        for (const uU in xU) Hu.setStreamPriority(UU, uU, xU[uU])
      }
      if (LU.length > 0) {
        const UU = vU[Symbol.metadata];
        for (const uU of LU) UU[UU[uU]].optional = !0
      }
      return vU.extend = (UU, uU) => yt(UU, uU, vU), vU
    }

    function ct(UU) {
      const uU = UU[LU].root,
        FU = {
          ops: {},
          refs: []
        };
      let tU = uU.changes.next;
      for (; tU;) {
        const UU = tU.changeTree;
        void 0 !== UU ? (FU.refs.push(`refId#${UU.ref[nU]}`), UU.forEach(((UU, uU) => {
          if (UU < 0 || !uU) return;
          const tU = aU[uU];
          FU.ops[tU] || (FU.ops[tU] = 0), FU.ops[tU]++
        })), tU = tU.next) : tU = tU.next
      }
      return FU
    }
    class zt {
      static[dU] = jF;
      static[AU] = mF;
      [nU];
      [iU];
      static initialize(UU) {
        Object.defineProperty(UU, LU, {
          value: new zF(UU),
          enumerable: !1,
          writable: !0
        }), UU[iU] = []
      }
      static initializeForDecoder() {
        const UU = Object.create(this.prototype);
        return SF(UU), UU[iU] = [], UU
      }
      static reset(UU) {
        const uU = UU?.[LU];
        if (void 0 === uU || "function" !== typeof uU.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== uU.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${UU.constructor.name}) with multiple parents.`);
        UU[CU]()
      } [CU]() {
        const UU = this.constructor[Symbol.metadata],
          uU = UU?.[yU] ?? [],
          FU = this[iU];
        for (let tU = 0; tU < uU.length; tU++) {
          const UU = FU[uU[tU]];
          UU?.[CU]?.()
        }
        this[LU].recycle(), this[nU] = void 0
      }
      static is(UU) {
        const uU = UU[Symbol.metadata];
        return "object" === typeof uU && null !== uU
      }
      static isSchema(UU) {
        return "function" === typeof UU?.assign
      }
      static[NU](UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU.ADD;
        UU.change(uU, FU)
      }
      static[oU](UU, uU, FU) {
        const tU = UU.constructor[Symbol.metadata],
          aU = tU[uU]?.tag;
        return void 0 === FU ? void 0 === aU : void 0 === aU || (aU === Lt ? FU.isChangeTreeVisible(UU[LU]) : FU.hasTagOnTree(UU[LU], aU))
      }
      constructor(UU) {
        zt.initialize(this), UU && zt.assignProps(this, UU)
      }
      assign(UU) {
        return zt.assignProps(this, UU), this
      }
      static assignProps(UU, uU) {
        const FU = UU.constructor[Symbol.metadata];
        if (FU && void 0 !== FU[EU])
          for (let aU = 0; aU <= FU[EU]; aU++) {
            const tU = FU[aU];
            if (!tU) continue;
            const gU = uU[tU.name];
            void 0 !== gU && (UU[tU.name] = gU)
          }
        const tU = Object.keys(uU);
        for (let aU = 0; aU < tU.length; aU++) {
          const gU = tU[aU];
          FU && void 0 !== FU[gU] || (UU[gU] = uU[gU])
        }
      }
      restore(UU) {
        const uU = this.constructor[Symbol.metadata];
        for (const FU in uU) {
          const tU = uU[FU],
            aU = tU.name,
            gU = tU.type,
            pU = UU[aU];
          if (void 0 !== pU && null !== pU)
            if ("string" === typeof gU) this[aU] = pU;
            else if (zt.is(gU)) {
            const UU = new gU;
            UU.restore(pU), this[aU] = UU
          } else if ("object" === typeof gU) {
            const UU = Object.keys(gU)[0],
              uU = gU[UU];
            if ("map" === UU) {
              const UU = this[aU];
              for (const FU in pU)
                if (zt.is(uU)) {
                  const tU = new uU;
                  tU.restore(pU[FU]), UU.set(FU, tU)
                } else UU.set(FU, pU[FU])
            } else if ("array" === UU) {
              const UU = this[aU];
              for (let FU = 0; FU < pU.length; FU++)
                if (zt.is(uU)) {
                  const tU = new uU;
                  tU.restore(pU[FU]), UU.push(tU)
                } else UU.push(pU[FU])
            }
          }
        }
        return this
      }
      setDirty(UU, uU) {
        const FU = this.constructor[Symbol.metadata];
        this[LU].change(FU[FU[UU]].index, uU)
      }
      pauseTracking() {
        this[LU].pause()
      }
      resumeTracking() {
        this[LU].resume()
      }
      untracked(UU) {
        return this[LU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[LU].paused
      }
      clone() {
        const UU = Object.create(this.constructor.prototype);
        zt.initialize(UU);
        const uU = this.constructor[Symbol.metadata];
        for (const FU in uU) {
          const tU = uU[FU].name;
          "object" === typeof this[tU] && "function" === typeof this[tU]?.clone ? UU[tU] = this[tU].clone() : UU[tU] = this[tU]
        }
        return UU
      }
      toJSON() {
        const UU = {},
          uU = this.constructor[Symbol.metadata];
        for (const FU in uU) {
          const tU = uU[FU],
            aU = tU.name;
          tU.deprecated || null === this[aU] || "undefined" === typeof this[aU] || (UU[aU] = "function" === typeof this[aU].toJSON ? this[aU].toJSON() : this[aU])
        }
        return UU
      }
      discardAllChanges() {
        this[LU].discardAll()
      } [WU](UU) {
        return this[this.constructor[Symbol.metadata][UU].name]
      } [KU](UU) {
        this[this.constructor[Symbol.metadata][UU].name] = void 0
      }
      static debugRefIds(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 ? arguments[3] : void 0,
          aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const gU = uU ? ` - ${JSON.stringify(UU.toJSON())}` : "",
          pU = UU[LU],
          NU = UU[nU],
          dU = tU ? tU.root.refCount[NU] : pU.refCount,
          AU = dU > 1 ? ` [\xd7${dU}]` : "";
        let oU = `${function(UU){return new Array(UU).fill(0).map(((uU,FU)=>FU===UU-1?"\u2514\u2500 ":"   ")).join("")}(FU)}${aU}${UU.constructor.name} (refId: ${NU})${AU}${gU}\n`;
        return pU.forEachChild(((aU, gU) => {
          let pU = gU;
          "number" === typeof gU && UU.$indexes && (pU = UU.$indexes.get(gU) ?? gU);
          const nU = void 0 !== UU.forEach && void 0 !== pU ? `["${pU}"]: ` : "";
          oU += this.debugRefIds(aU.ref, uU, FU + 1, tU, nU)
        })), oU
      }
      static debugRefIdEncodingOrder(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const FU = [],
          tU = UU[LU];
        if ("changes" === uU) {
          let UU = tU.root.changes?.next;
          for (; UU;) UU.changeTree && FU.push(UU.changeTree.ref[nU]), UU = UU.next;
          return FU
        }
        const aU = "allFilteredChanges" === uU,
          gU = new Set,
          pU = UU => {
            gU.has(UU) || (gU.add(UU), UU.isFiltered === aU && FU.push(UU.ref[nU]), UU.forEachChild(((UU, uU) => pU(UU))))
          };
        return pU(tU), FU
      }
      static debugRefIdsFromDecoder(UU) {
        return this.debugRefIds(UU.state, !1, 0, UU)
      }
      static debugChanges(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = UU[LU],
          tU = uU ? "allChanges" : "changes";
        let gU = `${UU.constructor.name} (${UU[nU]}) -> .${tU}:\n`;
        return uU ? FU.forEachLive((UU => {
          gU += `- [${UU}]: ADD (${JSON.stringify(FU.getValue(Number(UU),!0))})\n`
        })) : FU.forEach(((UU, uU) => {
          UU < 0 || !uU || (gU += `- [${UU}]: ${aU[uU]} (${JSON.stringify(FU.getValue(Number(UU),!1))})\n`)
        })), gU
      }
    }
    gU(zt);
    const Jt = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class St {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const UU = {};
        for (const uU in this.changeTrees) UU[uU] = this.changeTrees[uU].refCount;
        return UU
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
      enqueueFilterRefresh(UU) {
        this.types.hasFilters && (UU.flags & yF || (UU.flags |= yF, this.pendingFilterRefresh.push(UU)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(UU) {
        this._freeViewIds.push(UU)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(UU) {
        this.activeViews.set(UU.id, new WeakRef(UU))
      }
      unregisterView(UU) {
        this.activeViews.delete(UU.id);
        const uU = UU.id;
        for (const FU of this.streamTrees) FU._dropView(uU)
      }
      forEachActiveView(UU) {
        for (const [uU, FU] of this.activeViews) {
          const tU = FU.deref();
          if (void 0 !== tU) UU(tU);
          else {
            this.activeViews.delete(uU);
            for (const UU of this.streamTrees) UU._dropView(uU)
          }
        }
      }
      registerStream(UU) {
        this.streamTrees.add(UU)
      }
      unregisterStream(UU) {
        this.streamTrees.delete(UU)
      }
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = UU, this.nextUniqueId = uU
      }
      add(UU) {
        const uU = UU.ref;
        void 0 === uU[nU] && (Jt.value = this.nextUniqueId++, Object.defineProperty(uU, nU, Jt));
        const FU = uU[nU],
          tU = void 0 === this.changeTrees[FU];
        tU && (this.changeTrees[FU] = UU), UU.needsRestage && (UU.needsRestage = !1, UU.forEachLiveWithCtx(UU, FF));
        const aU = tU ? 0 : UU.refCount;
        return UU.refCount = aU + 1, aU > 0 && this.enqueueFilterRefresh(UU), tU
      }
      remove(UU) {
        const uU = UU.refCount - 1;
        if (uU <= 0) {
          if (UU.root = void 0, delete this.changeTrees[UU.ref[nU]], UU.isStreamCollection) {
            const uU = UU.ref;
            uU._unregister?.(), this.unregisterStream(uU)
          }
          this.removeFromQueue(UU), this.removeFromUnreliableQueue(UU), UU.refCount = 0, UU.needsRestage = !0, UU.forEachChild(((uU, FU) => {
            uU.removeParent(UU.ref) && (void 0 === uU.parentRef || uU.refCount > 0 ? this.remove(uU) : this.moveNextToParent(uU))
          }))
        } else UU.refCount = uU, this.enqueueFilterRefresh(UU), this.recursivelyMoveNextToParent(UU);
        return uU
      }
      recursivelyMoveNextToParent(UU) {
        this.moveNextToParent(UU), UU.forEachChild(((UU, uU) => this.recursivelyMoveNextToParent(UU)))
      }
      moveNextToParent(UU) {
        UU.changesNode && this._moveNextToParentInList(this.changes, UU, UU.changesNode, "changesNode"), UU.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, UU, UU.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(UU, uU, FU, tU) {
        const aU = uU.parent;
        if (!aU || !aU[LU]) return;
        const gU = aU[LU][tU];
        gU && gU !== FU && (FU.position > gU.position || (FU.prev ? FU.prev.next = FU.next : UU.next = FU.next, FU.next ? FU.next.prev = FU.prev : UU.tail = FU.prev, FU.prev = UU.tail, FU.next = void 0, UU.tail.next = FU, UU.tail = FU, FU.position = UU.nextPosition++))
      }
      enqueueChangeTree(UU) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.changesNode) || (UU.changesNode = this._appendToList(this.changes, UU))
      }
      enqueueUnreliable(UU) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.unreliableChangesNode) || (UU.unreliableChangesNode = this._appendToList(this.unreliableChanges, UU))
      }
      _appendToList(UU, uU) {
        const FU = this._nodePool;
        let tU;
        return FU.length > 0 ? (tU = FU.pop(), tU.changeTree = uU, tU.next = void 0, tU.prev = void 0) : tU = {
          changeTree: uU,
          next: void 0,
          prev: void 0,
          position: 0
        }, UU.next ? (tU.prev = UU.tail, UU.tail.next = tU, UU.tail = tU) : (UU.nextPosition = 0, UU.next = tU, UU.tail = tU), tU.position = UU.nextPosition++, tU
      }
      releaseNode(UU) {
        UU.changeTree = void 0, UU.prev = void 0, UU.next = void 0, this._nodePool.push(UU)
      }
      removeFromQueue(UU) {
        return this._removeNode(this.changes, UU, UU.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(UU) {
        return this._removeNode(this.unreliableChanges, UU, UU.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(UU, uU, FU, tU) {
        return !(!FU || FU.changeTree !== uU) && (FU.prev ? FU.prev.next = FU.next : UU.next = FU.next, FU.next ? FU.next.prev = FU.prev : UU.tail = FU.prev, uU[tU] = void 0, this.releaseNode(FU), !0)
      }
    }

    function Zt(UU, uU) {
      if (-1 === uU || uU >= UU.length) return !1;
      const FU = UU.length - 1;
      for (let tU = uU; tU < FU; tU++) UU[tU] = UU[tU + 1];
      return UU.length = FU, !0
    }

    function jt(UU, uU, FU) {
      const tU = ~FU,
        aU = UU.changeTrees;
      for (const gU in aU) {
        const UU = aU[gU],
          FU = UU.visibleViews;
        void 0 !== FU && uU < FU.length && (FU[uU] &= tU);
        const pU = UU.subscribedViews;
        void 0 !== pU && uU < pU.length && (pU[uU] &= tU);
        const nU = UU.tagViews;
        void 0 !== nU && nU.forEach((UU => {
          uU < UU.length && (UU[uU] &= tU)
        }))
      }
    }
    const Qt = new FinalizationRegistry((UU => {
      let {
        root: uU,
        id: FU,
        slot: tU,
        bit: aU
      } = UU;
      jt(uU, tU, aU), uU.activeViews.delete(FU);
      for (const gU of uU.streamTrees) gU._dropView(FU);
      uU.releaseViewId(FU)
    }));

    function rt(UU) {
      if (void 0 === UU) return "undefined";
      if (null === UU) return "null";
      const uU = typeof UU;
      return "string" === uU ? JSON.stringify(UU.length > 30 ? `${UU.slice(0,30)}\u2026` : UU) : "object" !== uU && "function" !== uU ? `${uU} ${String(UU)}` : Array.isArray(UU) ? `Array(${UU.length})` : UU.constructor?.name ?? "Object"
    }
    class It {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = UU, UU && (this.items = [])
      }
      _bindRoot(UU) {
        void 0 === this._root && (this._root = UU, this.id = UU.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), UU.registerView(this), Qt.register(this, {
          root: UU,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), jt(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Qt.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(UU) {
        const uU = UU.visibleViews,
          FU = this._slot;
        return void 0 !== uU && FU < uU.length && 0 !== (uU[FU] & this._bit)
      }
      markVisible(UU) {
        const uU = this._slot;
        let FU = UU.visibleViews;
        for (void 0 === FU && (FU = UU.visibleViews = []); FU.length <= uU;) FU.push(0);
        FU[uU] |= this._bit
      }
      unmarkVisible(UU) {
        const uU = UU.visibleViews;
        if (void 0 === uU) return;
        const FU = this._slot;
        FU < uU.length && (uU[FU] &= ~this._bit)
      }
      isSubscribed(UU) {
        const uU = UU.subscribedViews,
          FU = this._slot;
        return void 0 !== uU && FU < uU.length && 0 !== (uU[FU] & this._bit)
      }
      _setSubscribed(UU) {
        const uU = this._slot;
        let FU = UU.subscribedViews;
        for (void 0 === FU && (FU = UU.subscribedViews = []); FU.length <= uU;) FU.push(0);
        FU[uU] |= this._bit
      }
      _clearSubscribed(UU) {
        const uU = UU.subscribedViews;
        if (void 0 === uU) return;
        const FU = this._slot;
        FU < uU.length && (uU[FU] &= ~this._bit)
      }
      hasTagOnTree(UU, uU) {
        const FU = UU.tagViews;
        if (void 0 === FU) return !1;
        const tU = this._slot,
          aU = this._bit;
        for (let gU = uU; 0 !== gU; gU &= gU - 1) {
          const UU = FU.get(gU & -gU);
          if (void 0 !== UU && tU < UU.length && 0 !== (UU[tU] & aU)) return !0
        }
        return !1
      }
      addTag(UU, uU) {
        if (uU === Lt) return;
        let FU = UU.tagViews;
        void 0 === FU && (FU = UU.tagViews = new Map);
        const tU = this._slot,
          aU = this._bit;
        for (let gU = uU; gU > 0; gU &= gU - 1) {
          const UU = gU & -gU;
          let uU = FU.get(UU);
          for (void 0 === uU && (uU = [], FU.set(UU, uU)); uU.length <= tU;) uU.push(0);
          uU[tU] |= aU
        }
      }
      removeTag(UU, uU) {
        if (uU === Lt) return;
        const FU = UU.tagViews;
        if (void 0 === FU) return;
        const tU = this._slot,
          aU = ~this._bit;
        for (let gU = uU; gU > 0; gU &= gU - 1) {
          const UU = FU.get(gU & -gU);
          void 0 !== UU && tU < UU.length && (UU[tU] &= aU)
        }
      }
      removeAllTagsOnTree(UU) {
        const uU = UU.tagViews;
        if (void 0 === uU) return;
        const FU = this._slot,
          tU = ~this._bit;
        uU.forEach((UU => {
          FU < UU.length && (UU[FU] &= tU)
        }))
      }
      add(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt,
          FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(UU, uU, FU, !1)
      }
      _addImmediate(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt;
        this._add(UU, uU, !0, !0)
      }
      _add(UU, uU, FU, tU) {
        const gU = UU?.[LU];
        if (!gU) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${rt(UU)}`), !1;
        const pU = gU.parent;
        if (!pU && 0 !== UU[nU]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${gU.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== gU.root && this._bindRoot(gU.root);
        const NU = pU?.[LU];
        if (!tU && NU?.isStreamCollection) return Su(pU, this.id, gU.parentIndex), !0;
        const dU = UU.constructor[Symbol.metadata],
          AU = this.isVisible(gU);
        if (!this.iterable || !FU || AU && -1 !== this.items.indexOf(UU) || this.items.push(UU), this.markVisible(gU), FU && pU && this.addParentOf(gU, uU), !tU && gU.isStreamCollection) return !0;
        if (uU === Lt && gU.isNew) return this._markSubtreeVisible(gU, uU), !1;
        let oU = this.changes.get(UU[nU]);
        void 0 === oU && (oU = new Map, this.changes.set(UU[nU], oU));
        let WU = !1;
        const KU = gU.encDescriptor.tags;
        if (gU.forEachChild(((UU, FU) => {
            const tU = KU[FU];
            if (void 0 !== tU) {
              if (!(tU === Lt || uU !== Lt && 0 !== (tU & uU))) return
            }
            this.add(UU.ref, uU, !1) && (WU = !0)
          })), uU !== Lt) {
          this.addTag(gU, uU);
          const UU = dU?.[zU];
          if (void 0 !== UU)
            for (let FU = uU; FU > 0; FU &= FU - 1) UU[FU & -FU]?.forEach((UU => {
              gU.getChange(UU) !== aU.DELETE && oU.set(UU, aU.ADD)
            }))
        }
        if ((uU === Lt || !AU) && (!gU.isNew || WU))
          if (gU.isArray && "string" !== typeof gU.refTarget[eU]) gU.refTarget.items.length > 0 && (oU.set(-1, aU.ADD), WU = !0);
          else {
            const UU = gU.encDescriptor.tags;
            gU.forEachLive((FU => {
              const tU = UU[FU];
              (void 0 === tU || tU === Lt || uU !== Lt && 0 !== (tU & uU)) && (oU.set(FU, aU.ADD), WU = !0)
            }))
          } return WU
      }
      _markSubtreeVisible(UU, uU) {
        const FU = UU.encDescriptor.tags;
        UU.forEachChild(((UU, tU) => {
          const aU = FU[tU];
          if (void 0 !== aU) {
            if (!(aU === Lt || uU !== Lt && 0 !== (aU & uU))) return
          }
          UU.isNew ? (this.markVisible(UU), this._markSubtreeVisible(UU, uU)) : this._add(UU.ref, uU, !1, !1)
        }))
      }
      addParentOf(UU, uU) {
        const FU = UU.parent[LU],
          tU = UU.parentIndex;
        this.isVisible(FU) || this.markVisible(FU);
        const gU = FU.parent?.[LU];
        if (gU && this.addParentOf(FU, uU), FU.hasFilteredFields && FU.getChange(tU) !== aU.DELETE) {
          let gU = this.changes.get(FU.ref[nU]);
          void 0 === gU && (gU = new Map, this.changes.set(FU.ref[nU], gU));
          const pU = FU.encDescriptor.tags[tU];
          void 0 !== pU && pU !== Lt && 0 !== (pU & uU) && this.addTag(FU, uU), gU.set(FU.isArray ? UU : tU, aU.ADD)
        }
      }
      _touchAncestorsOf(UU) {
        let uU = UU.parent?.[LU];
        if (void 0 === uU) return;
        const FU = [];
        for (; void 0 !== uU;) {
          if (uU.hasFilteredFields) {
            const UU = uU.ref[nU];
            if (this.changes.has(UU)) break;
            FU.push(uU)
          }
          uU = uU.parent?.[LU]
        }
        for (let tU = FU.length - 1; tU >= 0; tU--) this.changes.set(FU[tU].ref[nU], new Map)
      }
      remove(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt,
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = UU?.[LU];
        if (!tU) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${rt(UU)}`), this;
        const gU = tU.parent?.[LU];
        if (gU?.isStreamCollection) return this.unmarkVisible(tU), this.iterable && !FU && Zt(this.items, this.items.indexOf(UU)),
          function(UU, uU, FU, tU, gU) {
            const pU = UU._stream;
            if (void 0 === pU) return !1;
            const nU = pU.pendingByView.get(uU);
            if (nU?.has(tU)) return nU.delete(tU), !1;
            const NU = pU.sentByView.get(uU);
            if (NU?.has(tU)) {
              NU.delete(tU);
              let UU = gU.get(FU);
              return void 0 === UU && (UU = new Map, gU.set(FU, UU)), UU.set(tU, aU.DELETE), !0
            }
          }(tU.parent, this.id, tU.parent[nU], tU.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(tU), this;
        if (tU.isStreamCollection) {
          this.unmarkVisible(tU), this.iterable && !FU && Zt(this.items, this.items.indexOf(UU));
          const uU = tU.ref,
            gU = uU._stream;
          if (void 0 !== gU) {
            gU.pendingByView.get(this.id)?.clear();
            const UU = gU.sentByView.get(this.id);
            if (void 0 !== UU && UU.size > 0) {
              const FU = uU[nU];
              let tU = this.changes.get(FU);
              void 0 === tU && (tU = new Map, this.changes.set(FU, tU));
              for (const uU of UU) tU.set(uU, aU.DELETE);
              UU.clear()
            }
          }
          return this
        }
        this.unmarkVisible(tU), this.iterable && !FU && Zt(this.items, this.items.indexOf(UU));
        const pU = tU.ref,
          NU = pU.constructor[Symbol.metadata],
          dU = pU[nU];
        this._touchAncestorsOf(tU);
        let AU = this.changes.get(dU);
        if (void 0 === AU && (AU = new Map, this.changes.set(dU, AU)), uU === Lt) {
          const UU = tU.parent;
          if (UU && !Hu.isValidInstance(UU) && tU.isFiltered) {
            const uU = gU.isArray ? tU : tU.parentIndex,
              FU = UU[nU];
            let pU = this.changes.get(FU);
            void 0 === pU ? (pU = new Map, this.changes.set(FU, pU)) : pU.get(uU) === aU.ADD && this._dropPendingEntries(tU), pU.set(uU, aU.DELETE), this._recursiveDeleteVisibleChangeTree(tU)
          } else NU?.[cU]?.forEach((UU => this._removeViewField(tU, AU, UU)))
        } else {
          const UU = NU?.[zU];
          if (void 0 !== UU)
            for (let FU = uU; FU > 0; FU &= FU - 1) UU[FU & -FU]?.forEach((UU => this._removeViewField(tU, AU, UU)))
        }
        return void 0 === uU ? this.removeAllTagsOnTree(tU) : this.removeTag(tU, uU), this
      }
      has(UU) {
        return this.isVisible(UU[LU])
      }
      hasTag(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt;
        return this.hasTagOnTree(UU[LU], uU)
      }
      subscribe(UU, uU) {
        const FU = UU?.[LU];
        if (!FU) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${rt(UU)}`), this;
        if (void 0 === this._root && void 0 !== FU.root && this._bindRoot(FU.root), void 0 !== uU)
          if (FU.isStreamCollection) {
            const FU = Eu(UU);
            null === uU ? FU.priorityByView?.delete(this.id) : (FU.priorityByView ??= new Map).set(this.id, uU)
          } else {
            const uU = UU?.constructor?.name ?? "collection",
              tU = FU.parent;
            if (void 0 === tU) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${uU} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const UU = tU?.constructor?.[Symbol.metadata]?.[FU.parentIndex]?.name,
                aU = UU ? `${tU.constructor.name}#${UU}` : uU;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${aU} is a ${uU}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(FU)) return this;
        const tU = void 0 !== FU.parent && !this.isVisible(FU);
        if (tU ? (this.addParentOf(FU, Lt), this._add(UU, Lt, !1, !1)) : this.markVisible(FU), this._setSubscribed(FU), FU.isStreamCollection) {
          const uU = UU;
          FU.forEachChild(((UU, FU) => {
            Su(uU, this.id, FU)
          }))
        } else tU || FU.forEachChild((UU => {
          this.markVisible(UU)
        }));
        return this
      }
      unsubscribe(UU) {
        const uU = UU?.[LU];
        if (!uU) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${rt(UU)}`), this;
        if (!this.isSubscribed(uU)) return this;
        this._clearSubscribed(uU);
        const FU = uU.ref[nU];
        if (uU.isStreamCollection) {
          const uU = UU._stream;
          if (void 0 !== uU) {
            uU.pendingByView.get(this.id)?.clear();
            const UU = uU.sentByView.get(this.id);
            if (void 0 !== UU && UU.size > 0) {
              let uU = this.changes.get(FU);
              void 0 === uU && (uU = new Map, this.changes.set(FU, uU));
              for (const FU of UU) uU.set(FU, aU.DELETE);
              UU.clear()
            }
          }
        } else {
          const UU = uU.isArray;
          let tU = this.changes.get(FU);
          uU.forEachChild(((uU, gU) => {
            void 0 === tU && (tU = new Map, this.changes.set(FU, tU)), tU.set(UU ? uU : gU, aU.DELETE), this.unmarkVisible(uU)
          }))
        }
        return this.unmarkVisible(uU), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let UU = 0, uU = this.items.length; UU < uU; UU++) this.remove(this.items[UU], Lt, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(UU) {
        let uU = this.isVisible(UU);
        if (!uU && UU.isVisibilitySharedWithParent)
          if (this.isVisible(UU.parent[LU])) this.markVisible(UU), uU = !0;
          else
            for (let FU = UU.extraParents; void 0 !== FU; FU = FU.next) {
              const tU = FU.ref[LU];
              if (tU.isFiltered && this.isVisible(tU)) {
                this.markVisible(UU), uU = !0;
                break
              }
            }
        return uU
      }
      _recursiveDeleteVisibleChangeTree(UU) {
        UU.forEachChild((UU => {
          this.unmarkVisible(UU), this._recursiveDeleteVisibleChangeTree(UU)
        }))
      }
      _dropPendingEntries(UU) {
        this.changes.delete(UU.ref[nU]), UU.forEachChild((UU => this._dropPendingEntries(UU)))
      }
      _removeViewField(UU, uU, FU) {
        const tU = uU.get(FU) === aU.ADD;
        uU.set(FU, aU.DELETE);
        const gU = UU.ref[UU.encDescriptor.names[FU]],
          pU = gU?.[LU];
        pU && (this.unmarkVisible(pU), this._recursiveDeleteVisibleChangeTree(pU), tU && this._dropPendingEntries(pU))
      }
    }

    function kt(UU) {
      UU.structSwitchEmitted || (UU.shouldEmitSwitch && (UU.buffer[UU.it.offset++] = 255, uu.number(UU.buffer, UU.ref[nU], UU.it)), UU.structSwitchEmitted = !0)
    }

    function Bt(UU, uU) {
      Rt(UU, uU, aU.ADD)
    }

    function Mt(UU, uU) {
      if (uU._fullSyncGen === UU.gen) return;
      uU._fullSyncGen = UU.gen;
      if (!UU.hasView || UU.view.isChangeTreeVisible(uU)) {
        const FU = uU.encDescriptor;
        UU.changeTree = uU, UU.ref = uU.ref, UU.encoder = FU.encoder, UU.filter = FU.filter, UU.metadata = FU.metadata, UU.treeIsFiltered = uU.isFiltered, UU.isSchema = FU.isSchema, UU.filterBitmask = FU.filterBitmask, UU.tags = FU.tags, UU.structSwitchEmitted = !1, UU.shouldEmitSwitch = UU.hasView || UU.it.offset > UU.initialOffset || uU !== UU.rootChangeTree, uU.isArray && uU.collDirty.size > 0 && (uU.flags |= 512), aF(uU, UU, Bt)
      }
      bF(uU, UU, Xt)
    }

    function Xt(UU, uU, FU) {
      Mt(UU, uU)
    }

    function Rt(UU, uU, FU) {
      if (uU < 0) {
        if (UU.treeIsFiltered !== UU.emitFiltered) return;
        return kt(UU), void(UU.buffer[UU.it.offset++] = 255 & Math.abs(uU))
      }
      if ((UU.isSchema ? UU.treeIsFiltered || (uU < 32 ? 0 !== (UU.filterBitmask & 1 << uU) : void 0 !== UU.tags[uU]) : UU.treeIsFiltered) !== UU.emitFiltered) return;
      const tU = UU.isEncodeAll ? aU.ADD : FU;
      void 0 !== tU && (void 0 === UU.filter || UU.filter(UU.ref, uU, UU.view)) && (kt(UU), UU.encoder(UU.self, UU.buffer, UU.changeTree, uU, tU, UU.it, UU.isEncodeAll, UU.hasView, UU.metadata))
    }

    function ft(UU, uU) {
      const FU = new Uint8Array(UU.length + uU.length);
      return FU.set(UU, 0), FU.set(uU, UU.length), FU
    }
    class lt {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(lt.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(UU, uU) {
        this.context = Mu.cache(UU.constructor), this.root = uU ?? new St(this.context), this.setState(UU)
      }
      setState(UU) {
        this.state = UU, this.state[LU].setRoot(this.root)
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
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.offset;
        return this._encodeChannel(UU, uU, FU, tU, !1)
      }
      encodeUnreliable() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.offset;
        return this._encodeChannel(UU, uU, FU, tU, !0)
      }
      _encodeChannel(UU, uU, FU, tU, aU) {
        this.root.pendingFilterRefresh.length > 0 && pF(this.root);
        const gU = void 0 !== uU,
          pU = this.state[LU],
          nU = this._encodeCtx;
        nU.self = this, nU.buffer = FU, nU.it = UU, nU.view = uU, nU.isEncodeAll = !1, nU.hasView = gU, nU.emitFiltered = gU;
        let NU = aU ? this.root.unreliableChanges : this.root.changes;
        for (; NU = NU.next;) {
          const FU = NU.changeTree;
          if (gU && !uU.isChangeTreeVisible(FU)) continue;
          const dU = aU ? FU.unreliableRecorder : FU;
          if (!dU || !dU.has()) continue;
          const AU = FU.encDescriptor;
          nU.changeTree = FU, nU.ref = FU.ref, nU.encoder = AU.encoder, nU.filter = AU.filter, nU.metadata = AU.metadata, nU.treeIsFiltered = FU.isFiltered, nU.isSchema = AU.isSchema, nU.filterBitmask = AU.filterBitmask, nU.tags = AU.tags, nU.structSwitchEmitted = !1, nU.isRootTree = FU === pU, nU.shouldEmitSwitch = gU || UU.offset > tU || !nU.isRootTree, dU.forEachWithCtx(nU, Rt)
        }
        return aU || gU || !this._isStreamBroadcastMode || this._emitStreamBroadcast(FU, UU), UU.offset > FU.byteLength ? (FU = this._resizeBuffer(FU, UU.offset), UU.offset = tU, this._encodeChannel(UU, uU, FU, tU, aU)) : FU.subarray(0, UU.offset)
      }
      encodeFullSync(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UU.offset;
        this.root.pendingFilterRefresh.length > 0 && pF(this.root);
        const gU = void 0 !== tU,
          pU = this.state[LU],
          nU = this._encodeCtx;
        return nU.self = this, nU.buffer = uU, nU.it = UU, nU.view = tU, nU.isEncodeAll = !0, nU.hasView = gU, nU.emitFiltered = FU, nU.gen = ++this._fullSyncGen, nU.initialOffset = aU, nU.rootChangeTree = pU, Mt(nU, pU), UU.offset > uU.byteLength ? (uU = this._resizeBuffer(uU, UU.offset), UU.offset = aU, this.encodeFullSync(UU, uU, FU, tU, aU)) : uU.subarray(0, UU.offset)
      }
      _resizeBuffer(UU, uU) {
        const FU = Math.ceil(uU / lt.BUFFER_SIZE) * lt.BUFFER_SIZE,
          tU = new Uint8Array(FU);
        return tU.set(UU), UU === this.sharedBuffer && (this.sharedBuffer = tU), tU
      }
      encodeAll() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(UU, uU, !1)
      }
      encodeAllView(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const aU = FU.offset;
        return tU = this.encodeFullSync(FU, tU, !0, UU, aU), ft(tU.subarray(0, uU), tU.subarray(aU, FU.offset))
      }
      ensureCapacity(UU, uU) {
        if (uU + lt.BUFFER_SIZE <= UU.byteLength) return UU;
        const FU = Math.ceil((uU + lt.BUFFER_SIZE) / lt.BUFFER_SIZE) * lt.BUFFER_SIZE,
          tU = new Uint8Array(FU);
        return tU.set(UU.subarray(0, uU)), UU === this.sharedBuffer && (this.sharedBuffer = tU), tU
      }
      encodeView(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          gU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const pU = FU.offset;
        this._emitStreamPriority(UU);
        for (const NU of UU.changes.keys()) {
          const uU = UU.changes.get(NU),
            gU = this.root.changeTrees[NU];
          if (void 0 === gU) {
            UU.changes.delete(NU);
            continue
          }
          if (0 === uU.size) continue;
          const pU = gU.encDescriptor,
            dU = pU.encoder,
            AU = pU.metadata,
            oU = gU.ref,
            KU = gU.refTarget;
          tU = this.ensureCapacity(tU, FU.offset), tU[FU.offset++] = 255, uu.number(tU, oU[nU], FU);
          for (const [NU, xU] of uU) {
            let uU;
            if (-1 === NU) {
              const UU = KU.tmpItems,
                uU = KU.deletedIndexes;
              for (let pU = 0; pU < UU.length; pU++) void 0 !== UU[pU] && !0 !== uU[pU] && dU(this, tU, gU, pU, aU.ADD, FU, !1, !0, AU);
              continue
            }
            if ("number" === typeof NU) uU = NU;
            else {
              const FU = NU.indexInParent(oU);
              if (void 0 === FU) continue;
              if (uU = FU, xU === aU.ADD && gU.getChange(uU) === aU.DELETE) {
                UU.changes.delete(NU.ref[nU]);
                continue
              }
            }
            dU(this, tU, gU, uU, void 0 !== KU[WU](uU) && xU || aU.DELETE, FU, !1, !0, AU)
          }
        }
        return UU.changes.clear(), tU = this.encode(FU, UU, tU), gU ? ft(tU.subarray(0, uU), tU.subarray(pU, FU.offset)) : tU.subarray(pU, FU.offset)
      }
      encodeUnreliableView(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const aU = FU.offset;
        return tU = this.encodeUnreliable(FU, UU, tU, aU), ft(tU.subarray(0, uU), tU.subarray(aU, FU.offset))
      }
      _emitStreamBroadcast(UU, uU) {
        const FU = this.root.streamTrees;
        for (const tU of FU) {
          const FU = tU,
            gU = FU[LU],
            pU = FU[nU];
          if (void 0 === pU) continue;
          const NU = FU._stream,
            dU = NU.broadcastDeletes,
            AU = NU.broadcastPending,
            oU = NU.sentBroadcast,
            KU = dU.size > 0,
            xU = AU.size > 0,
            eU = gU.encDescriptor,
            bU = eU.encoder,
            qU = eU.metadata;
          if (KU || xU) {
            if (UU[uU.offset++] = 255, uu.number(UU, pU, uU), KU) {
              for (const FU of dU) bU(this, UU, gU, FU, aU.DELETE, uU, !1, !1, qU);
              dU.clear()
            }
            const tU = NU.maxPerTick,
              xU = [];
            let eU = 0;
            const CU = [];
            for (const pU of AU) {
              if (eU >= tU) break;
              const nU = FU[WU](pU);
              void 0 !== nU ? (bU(this, UU, gU, pU, aU.ADD, uU, !1, !1, qU), oU.add(pU), xU.push(nU), CU.push(pU), eU++) : CU.push(pU)
            }
            for (const UU of CU) AU.delete(UU);
            for (const FU of xU) {
              const tU = FU[LU];
              if (void 0 === tU) continue;
              const gU = FU[nU];
              if (void 0 === gU) continue;
              UU[uU.offset++] = 255, uu.number(UU, gU, uU);
              const pU = tU.encDescriptor,
                NU = pU.encoder,
                dU = pU.metadata;
              tU.forEachLive((FU => {
                Hu.hasUnreliableAtIndex(dU, FU) || NU(this, UU, tU, FU, aU.ADD, uU, !1, !1, dU)
              }))
            }
          }
          for (const tU of oU) {
            const aU = FU[WU](tU);
            if (void 0 === aU) continue;
            const gU = aU[LU];
            if (void 0 === gU || !gU.has()) continue;
            const pU = aU[nU];
            if (void 0 === pU) continue;
            UU[uU.offset++] = 255, uu.number(UU, pU, uU);
            const NU = gU.encDescriptor,
              dU = NU.encoder,
              AU = NU.metadata;
            gU.forEach(((FU, tU) => {
              FU < 0 || Hu.hasUnreliableAtIndex(AU, FU) || dU(this, UU, gU, FU, tU, uU, !1, !1, AU)
            }))
          }
        }
      }
      _emitStreamPriority(UU) {
        const uU = this.root.streamTrees;
        if (0 === uU.size) return;
        const FU = UU.id;
        for (const tU of uU) {
          const uU = tU,
            gU = uU._stream,
            pU = gU.pendingByView.get(FU);
          if (void 0 === pU || 0 === pU.size) continue;
          const NU = gU.priorityByView?.get(FU),
            dU = void 0 !== NU,
            AU = gU.priority,
            oU = gU.maxPerTick,
            KU = [],
            xU = [];
          if (dU || void 0 !== AU) {
            const FU = [],
              tU = [];
            let aU = 0;
            for (const gU of pU) {
              const pU = uU[WU](gU);
              if (void 0 === pU) {
                xU.push(gU);
                continue
              }
              const nU = dU ? NU(pU) : AU(UU, pU);
              if (aU < oU) {
                let UU = aU++;
                for (; UU > 0 && tU[UU - 1] < nU;) tU[UU] = tU[UU - 1], FU[UU] = FU[UU - 1], UU--;
                tU[UU] = nU, FU[UU] = gU
              } else if (nU > tU[oU - 1]) {
                let UU = oU - 1;
                for (; UU > 0 && tU[UU - 1] < nU;) tU[UU] = tU[UU - 1], FU[UU] = FU[UU - 1], UU--;
                tU[UU] = nU, FU[UU] = gU
              }
            }
            for (let UU = 0; UU < aU; UU++) KU.push(FU[UU])
          } else
            for (const UU of pU) {
              if (KU.length >= oU) break;
              KU.push(UU)
            }
          for (const UU of xU) pU.delete(UU);
          const eU = KU.length;
          let bU = gU.sentByView.get(FU);
          void 0 === bU && (bU = new Set, gU.sentByView.set(FU, bU));
          for (let FU = 0; FU < eU; FU++) {
            const tU = KU[FU],
              gU = uU[WU](tU);
            if (void 0 === gU) {
              pU.delete(tU);
              continue
            }
            UU._addImmediate(gU);
            const NU = gU[LU];
            if (void 0 !== NU) {
              const uU = gU[nU];
              let FU = UU.changes.get(uU);
              void 0 === FU && (FU = new Map, UU.changes.set(uU, FU));
              const tU = NU.metadata;
              NU.forEachLive((UU => {
                Hu.hasUnreliableAtIndex(tU, UU) || FU.set(UU, aU.ADD)
              }))
            }
            pU.delete(tU), bU.add(tU)
          }
        }
      }
      discardChanges() {
        const UU = this.root.changes;
        let uU = UU.next;
        const FU = this.root;
        for (; uU;) {
          const UU = uU.next;
          uU.changeTree.endEncode(), FU.releaseNode(uU), uU = UU
        }
        UU.next = void 0, UU.tail = void 0
      }
      discardUnreliableChanges() {
        const UU = this.root.unreliableChanges;
        let uU = UU.next;
        const FU = this.root;
        for (; uU;) {
          const UU = uU.next;
          uU.changeTree.endEncodeUnreliable(), FU.releaseNode(uU), uU = UU
        }
        UU.next = void 0, UU.tail = void 0
      }
      tryEncodeTypeId(UU, uU, FU, tU) {
        const aU = this.context.getTypeId(uU),
          gU = this.context.getTypeId(FU);
        void 0 !== gU ? aU !== gU && (UU[tU.offset++] = 213, uu.number(UU, gU, tU)) : console.warn(`@colyseus/schema WARNING: Class "${FU.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const UU = this.root;
        if (0 === UU.streamTrees.size) return !1;
        const uU = 0 === UU.activeViews.size;
        for (const FU of UU.streamTrees)
          if (uU ? Ju(FU) : zu(FU, UU)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Ot extends Error {
      constructor(UU) {
        super(UU), this.name = "DecodingWarning"
      }
    }
    const Tt = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Ht {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(UU, uU), void 0 === uU[nU] ? (Tt.value = UU, Object.defineProperty(uU, nU, Tt)) : uU[nU] !== UU && (uU[nU] = UU), FU && (this.refCount[UU] = (this.refCount[UU] || 0) + 1), this.deletedRefs.has(UU) && this.deletedRefs.delete(UU)
      }
      removeRef(UU) {
        const uU = this.refCount[UU];
        if (void 0 !== uU)
          if (0 !== uU)(this.refCount[UU] = uU - 1) <= 0 && this.deletedRefs.add(UU);
          else try {
            const uU = this.refs.get(UU);
            throw new Ot(`trying to remove refId '${UU}' with 0 refCount (${uU.constructor.name}: ${JSON.stringify(uU)})`)
          } catch (pa) {
            console.warn(pa)
          } else try {
            throw new Ot("trying to remove refId that doesn't exist: " + UU)
          } catch (pa) {
            console.warn(pa)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((UU => {
          if (this.refCount[UU] > 0) return;
          const uU = this.refs.get(UU),
            FU = uU.constructor[Symbol.metadata];
          if (null != FU)
            for (const tU in FU) {
              const UU = uU[FU[tU].name];
              if ("object" === typeof UU && UU) {
                const uU = UU[nU];
                void 0 === uU || this.deletedRefs.has(uU) || this.removeRef(uU)
              }
            } else "function" === typeof uU[eU] && Array.from(uU.values()).forEach((UU => {
              const uU = UU[nU];
              void 0 === uU || this.deletedRefs.has(uU) || this.removeRef(uU)
            }));
          this.refs.delete(UU), delete this.refCount[UU], delete this.callbacks[UU]
        })), this.deletedRefs.clear()
      }
      addCallback(UU, uU, FU) {
        if (void 0 === UU) {
          const UU = "number" === typeof uU ? aU[uU] : uU;
          throw new Error(`Can't addCallback on '${UU}' (refId is undefined)`)
        }
        return this.callbacks[UU] || (this.callbacks[UU] = {}), this.callbacks[UU][uU] || (this.callbacks[UU][uU] = []), this.callbacks[UU][uU].push(FU), () => this.removeCallback(UU, uU, FU)
      }
      removeCallback(UU, uU, FU) {
        const tU = this.callbacks?.[UU]?.[uU]?.indexOf(FU);
        void 0 !== tU && -1 !== tU && Zt(this.callbacks[UU][uU], tU)
      }
    }
    class mt {
      context;
      state;
      root;
      currentRefId = 0;
      YH;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(UU, uU) {
        this.setState(UU), this.context = uU || new Mu(UU.constructor)
      }
      setState(UU) {
        this.state = UU, this.root = new Ht, this.root.addRef(0, UU)
      }
      decode(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const aU = void 0 !== this.YH ? [] : null,
          gU = this.root,
          pU = UU.byteLength;
        let nU = FU.constructor[AU];
        for (this.currentRefId = 0; uU.offset < pU;) {
          if (UU[uU.offset] == tU) {
            uU.offset++, FU[vU]?.();
            const tU = Cu.number(UU, uU),
              aU = gU.refs.get(tU);
            aU ? (FU = aU, nU = FU.constructor[AU], this.currentRefId = tU) : (console.error(`"refId" not found: ${tU}`, {
              previousRef: FU,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(UU, uU, pU));
            continue
          } - 1 !== nU(this, UU, uU, FU, aU) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(UU, uU, pU))
        }
        return FU[vU]?.(), null !== this.resyncVisited && function(UU, uU) {
          UU.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : MF(UU, UU.state, new Set, uU)
        }(this, aU), null !== aU && this.YH?.(aU), gU.garbageCollectDeletedRefs(), aU
      }
      decodeResync(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(UU, uU)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(UU, uU, FU) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const aU = {
          offset: uU.offset
        };
        for (; uU.offset < FU && (UU[uU.offset] !== tU || (aU.offset = uU.offset + 1, !this.root.refs.has(Cu.number(UU, aU))));) uU.offset++
      }
      getInstanceType(UU, uU, FU) {
        let tU;
        if (213 === UU[uU.offset]) {
          uU.offset++;
          const FU = Cu.number(UU, uU);
          tU = this.context.get(FU)
        }
        return tU || FU
      }
      createInstanceOfType(UU) {
        return UU.initializeForDecoder()
      }
      removeChildRefs(UU, uU) {
        const FU = "string" !== typeof UU[eU],
          tU = UU[nU];
        UU.forEach(((gU, pU) => {
          uU?.push({
            ref: UU,
            refId: tU,
            op: aU.DELETE,
            field: pU,
            value: void 0,
            previousValue: gU
          }), FU && this.root.removeRef(gU[nU])
        }))
      }
    }
    const wt = yt({
        min: xt.float64(),
        max: xt.float64(),
        bits: xt.uint8(),
        mode: xt.uint8()
      }, "QuantizedDescriptor"),
      Yt = yt({
        name: xt.string(),
        type: xt.string(),
        referencedType: xt.number(),
        childPrimitive: xt.string(),
        quantized: xt.ref(wt).optional()
      }, "ReflectionField"),
      Vt = yt({
        id: xt.number(),
        extendsId: xt.number(),
        fields: xt.array(Yt)
      }, "ReflectionType"),
      Dt = yt({
        types: xt.array(Vt),
        rootType: xt.number()
      }, "Reflection");

    function Ua(UU) {
      const uU = UU.root,
        FU = uU.callbacks,
        tU = new WeakMap;
      let gU;

      function pU(UU, FU) {
        let dU = FU.instance?.constructor[Symbol.metadata] || UU,
          AU = FU.instance && "function" === typeof FU.instance.forEach || UU && !zt.is(UU);
        if (dU && !AU) {
          const UU = function(UU, aU, pU, NU) {
            return NU && void 0 !== FU.instance[aU] && !tU.has(gU) && pU(FU.instance[aU], void 0), uU.addCallback(UU[nU], aU, pU)
          };
          return new Proxy({
            listen: function(uU, aU) {
              let pU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (FU.instance) return UU(FU.instance, uU, aU, pU);
              {
                let nU = () => {};
                return FU.onInstanceAvailable(((FU, NU) => {
                  nU = UU(FU, uU, aU, pU && NU && !tU.has(gU))
                })), () => nU()
              }
            },
            onChange: function(UU) {
              return uU.addCallback(FU.instance[nU], aU.REPLACE, UU)
            },
            bindTo: function(UU, tU) {
              return tU || (tU = Object.keys(dU).map((UU => dU[UU].name))), uU.addCallback(FU.instance[nU], aU.REPLACE, (() => {
                tU.forEach((uU => UU[uU] = FU.instance[uU]))
              }))
            }
          }, {
            get(UU, uU) {
              const tU = dU[dU[uU]];
              if (tU) {
                const UU = FU.instance?.[uU],
                  aU = tU => {
                    const aU = NU(FU.instance).listen(uU, ((UU, uU) => {
                      tU(UU, !1), aU?.()
                    }), !1);
                    void 0 !== UU?.[nU] && tU(UU, !0)
                  };
                return pU(tU.type, {
                  instance: void 0 !== UU?.[nU] && UU,
                  parentInstance: FU.instance,
                  onInstanceAvailable: aU
                })
              }
              return UU[uU]
            },
            has: (UU, uU) => void 0 !== dU[uU],
            set(UU, uU, FU) {
              throw new Error("not allowed")
            },
            deleteProperty(UU, uU) {
              throw new Error("not allowed")
            }
          })
        } {
          const UU = function(UU, FU, pU) {
              return pU && UU.forEach(((UU, uU) => FU(UU, uU))), uU.addCallback(UU[nU], aU.ADD, ((UU, uU) => {
                tU.set(FU, !0), gU = FU, FU(UU, uU), tU.delete(FU), gU = void 0
              }))
            },
            pU = function(UU, FU) {
              return uU.addCallback(UU[nU], aU.DELETE, FU)
            },
            NU = function(UU, FU) {
              return uU.addCallback(UU[nU], aU.REPLACE, FU)
            };
          return new Proxy({
            vy: function(uU) {
              let aU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (FU.instance) return UU(FU.instance, uU, aU && !tU.has(gU));
              if (FU.onInstanceAvailable) {
                let pU = () => {};
                return FU.onInstanceAvailable(((FU, nU) => {
                  pU = UU(FU, uU, aU && nU && !tU.has(gU))
                })), () => pU()
              }
            },
            qT: function(UU) {
              if (FU.instance) return pU(FU.instance, UU);
              if (FU.onInstanceAvailable) {
                let uU = () => {};
                return FU.onInstanceAvailable((FU => {
                  uU = pU(FU, UU)
                })), () => uU()
              }
            },
            onChange: function(UU) {
              if (FU.instance) return NU(FU.instance, UU);
              if (FU.onInstanceAvailable) {
                let uU = () => {};
                return FU.onInstanceAvailable((FU => {
                  uU = NU(FU, UU)
                })), () => uU()
              }
            }
          }, {
            get(UU, uU) {
              if (!UU[uU]) throw new Error(`Can't access '${uU}' through callback proxy. access the instance directly.`);
              return UU[uU]
            },
            has: (UU, uU) => void 0 !== UU[uU],
            set(UU, uU, FU) {
              throw new Error("not allowed")
            },
            deleteProperty(UU, uU) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function NU(UU) {
        return pU(void 0, {
          instance: UU
        })
      }
      return UU.YH = function(UU) {
        const uU = new Set;
        for (let tU = 0, gU = UU.length; tU < gU; tU++) {
          const gU = UU[tU],
            pU = gU.refId,
            NU = gU.ref,
            dU = FU[pU];
          if (dU) {
            if ((gU.op & aU.DELETE) === aU.DELETE && zt.isSchema(gU.previousValue)) {
              const UU = FU[gU.previousValue[nU]]?.[aU.DELETE];
              for (let uU = UU?.length - 1; uU >= 0; uU--) UU[uU]()
            }
            if (zt.isSchema(NU)) {
              if (!uU.has(pU)) {
                const UU = dU?.[aU.REPLACE];
                for (let uU = UU?.length - 1; uU >= 0; uU--) UU[uU]()
              }
              if (dU.hasOwnProperty(gU.field)) {
                const UU = dU[gU.field];
                for (let uU = UU?.length - 1; uU >= 0; uU--) UU[uU](gU.value, gU.previousValue)
              }
            } else {
              if ((gU.op & aU.DELETE) === aU.DELETE) {
                if (void 0 !== gU.previousValue) {
                  const UU = dU[aU.DELETE];
                  for (let uU = UU?.length - 1; uU >= 0; uU--) UU[uU](gU.previousValue, gU.dynamicIndex ?? gU.field)
                }
                if ((gU.op & aU.ADD) === aU.ADD) {
                  const UU = dU[aU.ADD];
                  for (let uU = UU?.length - 1; uU >= 0; uU--) UU[uU](gU.value, gU.dynamicIndex ?? gU.field)
                }
              } else if ((gU.op & aU.ADD) === aU.ADD && gU.previousValue !== gU.value) {
                const UU = dU[aU.ADD];
                for (let uU = UU?.length - 1; uU >= 0; uU--) UU[uU](gU.value, gU.dynamicIndex ?? gU.field)
              }
              if (gU.value !== gU.previousValue && (void 0 !== gU.value || void 0 !== gU.previousValue)) {
                const UU = dU[aU.REPLACE];
                for (let uU = UU?.length - 1; uU >= 0; uU--) UU[uU](gU.value, gU.dynamicIndex ?? gU.field)
              }
            }
            uU.add(pU)
          }
        }
      }, NU
    }

    function ua(UU, uU) {
      UU.YH = uU
    }
    Dt.encode = function(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const FU = UU.context,
        tU = new Dt,
        aU = new lt(tU),
        gU = FU.schemas.get(UU.state.constructor);
      gU > 0 && (tU.rootType = gU);
      const pU = new Set,
        nU = {},
        NU = UU => {
          if (void 0 === UU.extendsId || pU.has(UU.extendsId)) {
            pU.add(UU.id), tU.types.push(UU);
            const uU = nU[UU.id];
            void 0 !== uU && (delete nU[UU.id], uU.forEach((UU => NU(UU))))
          } else void 0 === nU[UU.extendsId] && (nU[UU.extendsId] = []), nU[UU.extendsId].push(UU)
        };
      FU.schemas.forEach(((UU, uU) => {
        const tU = new Vt;
        tU.id = Number(UU);
        const aU = Object.getPrototypeOf(uU);
        aU !== zt && (tU.extendsId = FU.schemas.get(aU));
        const gU = uU[Symbol.metadata];
        if (gU !== aU[Symbol.metadata]) {
          const UU = gU[EU] ?? -1;
          for (let uU = 0; uU <= UU; uU++) {
            const UU = gU[uU];
            if (void 0 === UU) continue;
            const aU = UU.name;
            if (!Object.prototype.hasOwnProperty.call(gU, aU)) continue;
            const pU = new Yt;
            let nU;
            if (pU.name = aU, "string" === typeof UU.type) nU = UU.type;
            else if (ru(UU.type)) {
              const uU = UU.type.quantized;
              nU = "quantized";
              const FU = new wt;
              FU.min = uU.min, FU.max = uU.max, FU.bits = uU.bits, FU.mode = uU.wrap ? 1 : 0, pU.quantized = FU
            } else {
              let uU;
              zt.is(UU.type) ? (nU = "ref", uU = UU.type) : (nU = Object.keys(UU.type)[0], "string" === typeof UU.type[nU] ? pU.childPrimitive = UU.type[nU] : uU = UU.type[nU]), pU.referencedType = uU ? FU.getTypeId(uU) : -1
            }
            pU.type = nU, tU.fields.push(pU)
          }
        }
        NU(tU)
      }));
      for (const dU in nU) nU[dU].forEach((UU => tU.types.push(UU)));
      return aU.encodeAll(uU).slice(0, uU.offset)
    }, Dt.decode = function(UU, uU) {
      const FU = new Dt;
      new mt(FU).decode(UU, uU);
      const tU = new Mu;
      FU.types.forEach((UU => {
        const uU = tU.get(UU.extendsId) ?? zt,
          FU = class extends uU {};
        Mu.register(FU), tU.add(FU, UU.id)
      }), {});
      FU.types.forEach((UU => {
        const uU = tU.get(UU.id),
          aU = Hu.initialize(uU),
          gU = [];
        let pU = UU;
        do {
          gU.push(pU), pU = FU.types.find((UU => UU.id === pU.extendsId))
        } while (pU);
        let nU = 0;
        gU.reverse().forEach((UU => {
          ((UU, uU, FU) => {
            uU.fields.forEach(((uU, aU) => {
              const gU = FU + aU;
              if (void 0 !== uU.quantized) {
                const FU = uU.quantized;
                Hu.addField(UU, gU, uU.name, {
                  quantized: Qu({
                    min: FU.min,
                    max: FU.max,
                    bits: FU.bits,
                    mode: 1 === FU.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== uU.referencedType) {
                const FU = uU.type,
                  aU = tU.get(uU.referencedType) ?? uU.childPrimitive;
                "ref" === FU ? Hu.addField(UU, gU, uU.name, aU) : Hu.addField(UU, gU, uU.name, {
                  [FU]: aU
                })
              } else Hu.addField(UU, gU, uU.name, uU.type)
            }))
          })(aU, UU, nU), nU += UU.fields.length
        }))
      }));
      const aU = new(tU.get(FU.rootType || 0));
      return new mt(aU, tU)
    }, Dt.makeEncodable = function(UU) {
      const uU = UU[Symbol.metadata];
      if (!uU) return UU;
      const FU = uU[EU];
      if (void 0 === FU) return UU;
      for (let tU = 0; tU <= FU; tU++) {
        const FU = uU[tU];
        FU && Hu.defineField(UU, uU, tU, FU.name, FU.type)
      }
      return Object.prototype.hasOwnProperty.call(UU, PU) && delete UU[PU], UU
    };
    class Fa {
      qo;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(UU) {
        this.qo = UU, this.qo.YH = this.YH.bind(this)
      }
      get callbacks() {
        return this.qo.root.callbacks
      }
      get state() {
        return this.qo.state
      }
      addCallback(UU, uU, FU) {
        return this.qo.root.addCallback(UU, uU, FU)
      }
      addCallbackOrWaitCollectionAvailable(UU, uU, FU, tU) {
        let gU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          pU = () => {};
        const NU = () => pU(),
          dU = UU[uU];
        if (dU && void 0 !== dU[nU]) return gU = gU && !1 === this.isTriggering, FU === aU.ADD && gU && dU.forEach(((UU, uU) => {
          tU(UU, uU)
        })), this.addCallback(dU[nU], FU, tU);
        {
          let aU;
          return aU = this.addCallback(UU[nU], uU, ((UU, uU) => {
            null !== UU && void 0 !== UU && (aU(), pU = this.addCallback(UU[nU], FU, tU))
          })), pU = aU, NU
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(UU, uU, FU) {
        let tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        tU = tU && !1 === this.isTriggering;
        const aU = UU[uU];
        return tU && null !== aU && void 0 !== aU && FU(aU, void 0), this.addCallback(UU[nU], uU, FU)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const UU = arguments.length <= 0 ? void 0 : arguments[0],
            uU = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(UU[nU], aU.REPLACE, uU)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], aU.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], aU.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      vy() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], aU.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], aU.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      qT() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], aU.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], aU.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(UU, uU, FU) {
        let tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const gU = UU.constructor[Symbol.metadata];
        FU || (FU = Object.keys(gU).filter((UU => !isNaN(Number(UU)))).map((UU => gU[UU].name)));
        const pU = () => {
          for (const tU of FU) {
            const FU = UU[tU];
            void 0 !== FU && (uU[tU] = FU)
          }
        };
        return tU && pU(), this.addCallback(UU[nU], aU.REPLACE, pU)
      }
      YH(UU) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let uU = 0, FU = UU.length; uU < FU; uU++) {
          const FU = UU[uU],
            tU = FU.refId,
            gU = FU.ref,
            pU = this.callbacks[tU];
          if (pU) {
            if ((FU.op & aU.DELETE) === aU.DELETE && zt.isSchema(FU.previousValue)) {
              const UU = FU.previousValue[nU],
                uU = this.callbacks[UU]?.[aU.DELETE];
              if (uU)
                for (let FU = uU.length - 1; FU >= 0; FU--) try {
                  uU[FU]()
                } catch (pa) {
                  console.error(pa)
                }
            }
            if (zt.isSchema(gU)) {
              if (!this.uniqueRefIds.has(tU)) {
                const UU = pU[aU.REPLACE];
                if (UU)
                  for (let uU = UU.length - 1; uU >= 0; uU--) try {
                    UU[uU]()
                  } catch (pa) {
                    console.error(pa)
                  }
              }
              const UU = pU[FU.field];
              if (UU)
                for (let uU = UU.length - 1; uU >= 0; uU--) try {
                  UU[uU](FU.value, FU.previousValue)
                } catch (pa) {
                  console.error(pa)
                }
            } else {
              const UU = FU.dynamicIndex ?? FU.field;
              if ((FU.op & aU.DELETE) === aU.DELETE) {
                if (void 0 !== FU.previousValue) {
                  const uU = pU[aU.DELETE];
                  if (uU)
                    for (let tU = uU.length - 1; tU >= 0; tU--) try {
                      uU[tU](FU.previousValue, UU)
                    } catch (pa) {
                      console.error(pa)
                    }
                }
                if ((FU.op & aU.ADD) === aU.ADD) {
                  const uU = pU[aU.ADD];
                  if (uU)
                    for (let tU = uU.length - 1; tU >= 0; tU--) try {
                      uU[tU](FU.value, UU)
                    } catch (pa) {
                      console.error(pa)
                    }
                }
              } else if ((FU.op & aU.ADD) === aU.ADD && FU.previousValue !== FU.value) {
                const uU = pU[aU.ADD];
                if (uU)
                  for (let tU = uU.length - 1; tU >= 0; tU--) try {
                    uU[tU](FU.value, UU)
                  } catch (pa) {
                    console.error(pa)
                  }
              }
              if (FU.value !== FU.previousValue) {
                const uU = pU[aU.REPLACE];
                if (uU)
                  for (let tU = uU.length - 1; tU >= 0; tU--) try {
                    uU[tU](UU, FU.value)
                  } catch (pa) {
                    console.error(pa)
                  }
              }
            }
            this.uniqueRefIds.add(tU)
          }
        }
        this.isTriggering = !1
      }
    }
    const ta = {
      get(UU) {
        if (UU instanceof mt) return new Fa(UU);
        if ("qo" in UU.uC) return new Fa(UU.uC.qo);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(UU) {
        if (UU instanceof mt) return Ua(UU);
        if ("qo" in UU.uC) return Ua(UU.uC.qo);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (UU, uU) => ua(UU, uU)
    };
    class aa {
      _free = [];
      _factory;
      _maxSize;
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = UU, this._maxSize = uU.maxSize ?? 1 / 0;
        const FU = uU.preallocate ?? 0;
        for (let tU = 0; tU < FU; tU++) this._free.push(UU())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(UU) {
        zt.reset(UU), this._free.length < this._maxSize && this._free.push(UU)
      }
      get size() {
        return this._free.length
      }
    }

    function ga(UU) {
      return new aa((() => new UU), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    su("map", {
      constructor: gt
    }), su("array", {
      constructor: Ft
    }), su("set", {
      constructor: nt
    }), su("collection", {
      constructor: pt
    })
  },
  11153: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      __addDisposableResource: () => rU,
      __assign: () => gU,
      __asyncDelegator: () => hU,
      __asyncGenerator: () => PU,
      __asyncValues: () => EU,
      __await: () => GU,
      __awaiter: () => xU,
      __classPrivateFieldGet: () => ZU,
      __classPrivateFieldIn: () => QU,
      __classPrivateFieldSet: () => jU,
      __createBinding: () => eU,
      __decorate: () => nU,
      __disposeResources: () => kU,
      __esDecorate: () => dU,
      __exportStar: () => bU,
      __extends: () => aU,
      __generator: () => LU,
      __importDefault: () => SU,
      __importStar: () => JU,
      __makeTemplateObject: () => yU,
      __metadata: () => KU,
      __param: () => NU,
      __propKey: () => oU,
      __read: () => CU,
      __rest: () => pU,
      __rewriteRelativeImportExtension: () => BU,
      __runInitializers: () => AU,
      __setFunctionName: () => WU,
      __spread: () => vU,
      __spreadArray: () => sU,
      __spreadArrays: () => iU,
      __values: () => qU,
      default: () => MU
    });
    var tU = function(UU, uU) {
      return tU = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(UU, uU) {
        UU.__proto__ = uU
      } || function(UU, uU) {
        for (var FU in uU) Object.prototype.hasOwnProperty.call(uU, FU) && (UU[FU] = uU[FU])
      }, tU(UU, uU)
    };

    function aU(UU, uU) {
      if ("function" !== typeof uU && null !== uU) throw new TypeError("Class extends value " + String(uU) + " is not a constructor or null");

      function FU() {
        this.constructor = UU
      }
      tU(UU, uU), UU.prototype = null === uU ? Object.create(uU) : (FU.prototype = uU.prototype, new FU)
    }
    var gU = function() {
      return gU = Object.assign || function(UU) {
        for (var uU, FU = 1, tU = arguments.length; FU < tU; FU++)
          for (var aU in uU = arguments[FU]) Object.prototype.hasOwnProperty.call(uU, aU) && (UU[aU] = uU[aU]);
        return UU
      }, gU.apply(this, arguments)
    };

    function pU(UU, uU) {
      var FU = {};
      for (var tU in UU) Object.prototype.hasOwnProperty.call(UU, tU) && uU.indexOf(tU) < 0 && (FU[tU] = UU[tU]);
      if (null != UU && "function" === typeof Object.getOwnPropertySymbols) {
        var aU = 0;
        for (tU = Object.getOwnPropertySymbols(UU); aU < tU.length; aU++) uU.indexOf(tU[aU]) < 0 && Object.prototype.propertyIsEnumerable.call(UU, tU[aU]) && (FU[tU[aU]] = UU[tU[aU]])
      }
      return FU
    }

    function nU(UU, uU, FU, tU) {
      var aU, gU = arguments.length,
        pU = gU < 3 ? uU : null === tU ? tU = Object.getOwnPropertyDescriptor(uU, FU) : tU;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) pU = Reflect.decorate(UU, uU, FU, tU);
      else
        for (var nU = UU.length - 1; nU >= 0; nU--)(aU = UU[nU]) && (pU = (gU < 3 ? aU(pU) : gU > 3 ? aU(uU, FU, pU) : aU(uU, FU)) || pU);
      return gU > 3 && pU && Object.defineProperty(uU, FU, pU), pU
    }

    function NU(UU, uU) {
      return function(FU, tU) {
        uU(FU, tU, UU)
      }
    }

    function dU(UU, uU, FU, tU, aU, gU) {
      function pU(UU) {
        if (void 0 !== UU && "function" !== typeof UU) throw new TypeError("Function expected");
        return UU
      }
      for (var nU, NU = tU.kind, dU = "getter" === NU ? "get" : "setter" === NU ? "set" : "value", AU = !uU && UU ? tU.static ? UU : UU.prototype : null, oU = uU || (AU ? Object.getOwnPropertyDescriptor(AU, tU.name) : {}), WU = !1, KU = FU.length - 1; KU >= 0; KU--) {
        var xU = {};
        for (var LU in tU) xU[LU] = "access" === LU ? {} : tU[LU];
        for (var LU in tU.access) xU.access[LU] = tU.access[LU];
        xU.addInitializer = function(UU) {
          if (WU) throw new TypeError("Cannot add initializers after decoration has completed");
          gU.push(pU(UU || null))
        };
        var eU = (0, FU[KU])("accessor" === NU ? {
          get: oU.get,
          set: oU.set
        } : oU[dU], xU);
        if ("accessor" === NU) {
          if (void 0 === eU) continue;
          if (null === eU || "object" !== typeof eU) throw new TypeError("Object expected");
          (nU = pU(eU.get)) && (oU.get = nU), (nU = pU(eU.set)) && (oU.set = nU), (nU = pU(eU.init)) && aU.unshift(nU)
        } else(nU = pU(eU)) && ("field" === NU ? aU.unshift(nU) : oU[dU] = nU)
      }
      AU && Object.defineProperty(AU, tU.name, oU), WU = !0
    }

    function AU(UU, uU, FU) {
      for (var tU = arguments.length > 2, aU = 0; aU < uU.length; aU++) FU = tU ? uU[aU].call(UU, FU) : uU[aU].call(UU);
      return tU ? FU : void 0
    }

    function oU(UU) {
      return "symbol" === typeof UU ? UU : "".concat(UU)
    }

    function WU(UU, uU, FU) {
      return "symbol" === typeof uU && (uU = uU.description ? "[".concat(uU.description, "]") : ""), Object.defineProperty(UU, "name", {
        configurable: !0,
        value: FU ? "".concat(FU, " ", uU) : uU
      })
    }

    function KU(UU, uU) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(UU, uU)
    }

    function xU(UU, uU, FU, tU) {
      return new(FU || (FU = Promise))((function(aU, gU) {
        function pU(UU) {
          try {
            NU(tU.next(UU))
          } catch (uU) {
            gU(uU)
          }
        }

        function nU(UU) {
          try {
            NU(tU.throw(UU))
          } catch (uU) {
            gU(uU)
          }
        }

        function NU(UU) {
          var uU;
          UU.done ? aU(UU.value) : (uU = UU.value, uU instanceof FU ? uU : new FU((function(UU) {
            UU(uU)
          }))).then(pU, nU)
        }
        NU((tU = tU.apply(UU, uU || [])).next())
      }))
    }

    function LU(UU, uU) {
      var FU, tU, aU, gU = {
          label: 0,
          sent: function() {
            if (1 & aU[0]) throw aU[1];
            return aU[1]
          },
          trys: [],
          ops: []
        },
        pU = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return pU.next = nU(0), pU.throw = nU(1), pU.return = nU(2), "function" === typeof Symbol && (pU[Symbol.iterator] = function() {
        return this
      }), pU;

      function nU(nU) {
        return function(NU) {
          return function(nU) {
            if (FU) throw new TypeError("Generator is already executing.");
            for (; pU && (pU = 0, nU[0] && (gU = 0)), gU;) try {
              if (FU = 1, tU && (aU = 2 & nU[0] ? tU.return : nU[0] ? tU.throw || ((aU = tU.return) && aU.call(tU), 0) : tU.next) && !(aU = aU.call(tU, nU[1])).done) return aU;
              switch (tU = 0, aU && (nU = [2 & nU[0], aU.value]), nU[0]) {
                case 0:
                case 1:
                  aU = nU;
                  break;
                case 4:
                  return gU.label++, {
                    value: nU[1],
                    done: !1
                  };
                case 5:
                  gU.label++, tU = nU[1], nU = [0];
                  continue;
                case 7:
                  nU = gU.ops.pop(), gU.trys.pop();
                  continue;
                default:
                  if (!(aU = (aU = gU.trys).length > 0 && aU[aU.length - 1]) && (6 === nU[0] || 2 === nU[0])) {
                    gU = 0;
                    continue
                  }
                  if (3 === nU[0] && (!aU || nU[1] > aU[0] && nU[1] < aU[3])) {
                    gU.label = nU[1];
                    break
                  }
                  if (6 === nU[0] && gU.label < aU[1]) {
                    gU.label = aU[1], aU = nU;
                    break
                  }
                  if (aU && gU.label < aU[2]) {
                    gU.label = aU[2], gU.ops.push(nU);
                    break
                  }
                  aU[2] && gU.ops.pop(), gU.trys.pop();
                  continue
              }
              nU = uU.call(UU, gU)
            } catch (NU) {
              nU = [6, NU], tU = 0
            } finally {
              FU = aU = 0
            }
            if (5 & nU[0]) throw nU[1];
            return {
              value: nU[0] ? nU[1] : void 0,
              done: !0
            }
          }([nU, NU])
        }
      }
    }
    var eU = Object.create ? function(UU, uU, FU, tU) {
      void 0 === tU && (tU = FU);
      var aU = Object.getOwnPropertyDescriptor(uU, FU);
      aU && !("get" in aU ? !uU.__esModule : aU.writable || aU.configurable) || (aU = {
        enumerable: !0,
        get: function() {
          return uU[FU]
        }
      }), Object.defineProperty(UU, tU, aU)
    } : function(UU, uU, FU, tU) {
      void 0 === tU && (tU = FU), UU[tU] = uU[FU]
    };

    function bU(UU, uU) {
      for (var FU in UU) "default" === FU || Object.prototype.hasOwnProperty.call(uU, FU) || eU(uU, UU, FU)
    }

    function qU(UU) {
      var uU = "function" === typeof Symbol && Symbol.iterator,
        FU = uU && UU[uU],
        tU = 0;
      if (FU) return FU.call(UU);
      if (UU && "number" === typeof UU.length) return {
        next: function() {
          return UU && tU >= UU.length && (UU = void 0), {
            value: UU && UU[tU++],
            done: !UU
          }
        }
      };
      throw new TypeError(uU ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function CU(UU, uU) {
      var FU = "function" === typeof Symbol && UU[Symbol.iterator];
      if (!FU) return UU;
      var tU, aU, gU = FU.call(UU),
        pU = [];
      try {
        for (;
          (void 0 === uU || uU-- > 0) && !(tU = gU.next()).done;) pU.push(tU.value)
      } catch (nU) {
        aU = {
          error: nU
        }
      } finally {
        try {
          tU && !tU.done && (FU = gU.return) && FU.call(gU)
        } finally {
          if (aU) throw aU.error
        }
      }
      return pU
    }

    function vU() {
      for (var UU = [], uU = 0; uU < arguments.length; uU++) UU = UU.concat(CU(arguments[uU]));
      return UU
    }

    function iU() {
      for (var UU = 0, uU = 0, FU = arguments.length; uU < FU; uU++) UU += arguments[uU].length;
      var tU = Array(UU),
        aU = 0;
      for (uU = 0; uU < FU; uU++)
        for (var gU = arguments[uU], pU = 0, nU = gU.length; pU < nU; pU++, aU++) tU[aU] = gU[pU];
      return tU
    }

    function sU(UU, uU, FU) {
      if (FU || 2 === arguments.length)
        for (var tU, aU = 0, gU = uU.length; aU < gU; aU++) !tU && aU in uU || (tU || (tU = Array.prototype.slice.call(uU, 0, aU)), tU[aU] = uU[aU]);
      return UU.concat(tU || Array.prototype.slice.call(uU))
    }

    function GU(UU) {
      return this instanceof GU ? (this.v = UU, this) : new GU(UU)
    }

    function PU(UU, uU, FU) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var tU, aU = FU.apply(UU, uU || []),
        gU = [];
      return tU = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), pU("next"), pU("throw"), pU("return", (function(UU) {
        return function(uU) {
          return Promise.resolve(uU).then(UU, dU)
        }
      })), tU[Symbol.asyncIterator] = function() {
        return this
      }, tU;

      function pU(UU, uU) {
        aU[UU] && (tU[UU] = function(uU) {
          return new Promise((function(FU, tU) {
            gU.push([UU, uU, FU, tU]) > 1 || nU(UU, uU)
          }))
        }, uU && (tU[UU] = uU(tU[UU])))
      }

      function nU(UU, uU) {
        try {
          (FU = aU[UU](uU)).value instanceof GU ? Promise.resolve(FU.value.v).then(NU, dU) : AU(gU[0][2], FU)
        } catch (tU) {
          AU(gU[0][3], tU)
        }
        var FU
      }

      function NU(UU) {
        nU("next", UU)
      }

      function dU(UU) {
        nU("throw", UU)
      }

      function AU(UU, uU) {
        UU(uU), gU.shift(), gU.length && nU(gU[0][0], gU[0][1])
      }
    }

    function hU(UU) {
      var uU, FU;
      return uU = {}, tU("next"), tU("throw", (function(UU) {
        throw UU
      })), tU("return"), uU[Symbol.iterator] = function() {
        return this
      }, uU;

      function tU(tU, aU) {
        uU[tU] = UU[tU] ? function(uU) {
          return (FU = !FU) ? {
            value: GU(UU[tU](uU)),
            done: !1
          } : aU ? aU(uU) : uU
        } : aU
      }
    }

    function EU(UU) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var uU, FU = UU[Symbol.asyncIterator];
      return FU ? FU.call(UU) : (UU = qU(UU), uU = {}, tU("next"), tU("throw"), tU("return"), uU[Symbol.asyncIterator] = function() {
        return this
      }, uU);

      function tU(FU) {
        uU[FU] = UU[FU] && function(uU) {
          return new Promise((function(tU, aU) {
            (function(UU, uU, FU, tU) {
              Promise.resolve(tU).then((function(uU) {
                UU({
                  value: uU,
                  done: FU
                })
              }), uU)
            })(tU, aU, (uU = UU[FU](uU)).done, uU.value)
          }))
        }
      }
    }

    function yU(UU, uU) {
      return Object.defineProperty ? Object.defineProperty(UU, "raw", {
        value: uU
      }) : UU.raw = uU, UU
    }
    var cU = Object.create ? function(UU, uU) {
        Object.defineProperty(UU, "default", {
          enumerable: !0,
          value: uU
        })
      } : function(UU, uU) {
        UU.default = uU
      },
      zU = function(UU) {
        return zU = Object.getOwnPropertyNames || function(UU) {
          var uU = [];
          for (var FU in UU) Object.prototype.hasOwnProperty.call(UU, FU) && (uU[uU.length] = FU);
          return uU
        }, zU(UU)
      };

    function JU(UU) {
      if (UU && UU.__esModule) return UU;
      var uU = {};
      if (null != UU)
        for (var FU = zU(UU), tU = 0; tU < FU.length; tU++) "default" !== FU[tU] && eU(uU, UU, FU[tU]);
      return cU(uU, UU), uU
    }

    function SU(UU) {
      return UU && UU.__esModule ? UU : {
        default: UU
      }
    }

    function ZU(UU, uU, FU, tU) {
      if ("a" === FU && !tU) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof uU ? UU !== uU || !tU : !uU.has(UU)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === FU ? tU : "a" === FU ? tU.call(UU) : tU ? tU.value : uU.get(UU)
    }

    function jU(UU, uU, FU, tU, aU) {
      if ("m" === tU) throw new TypeError("Private method is not writable");
      if ("a" === tU && !aU) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof uU ? UU !== uU || !aU : !uU.has(UU)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === tU ? aU.call(UU, FU) : aU ? aU.value = FU : uU.set(UU, FU), FU
    }

    function QU(UU, uU) {
      if (null === uU || "object" !== typeof uU && "function" !== typeof uU) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof UU ? uU === UU : UU.has(uU)
    }

    function rU(UU, uU, FU) {
      if (null !== uU && void 0 !== uU) {
        if ("object" !== typeof uU && "function" !== typeof uU) throw new TypeError("Object expected.");
        var tU, aU;
        if (FU) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          tU = uU[Symbol.asyncDispose]
        }
        if (void 0 === tU) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          tU = uU[Symbol.dispose], FU && (aU = tU)
        }
        if ("function" !== typeof tU) throw new TypeError("Object not disposable.");
        aU && (tU = function() {
          try {
            aU.call(this)
          } catch (UU) {
            return Promise.reject(UU)
          }
        }), UU.stack.push({
          value: uU,
          dispose: tU,
          async: FU
        })
      } else FU && UU.stack.push({
        async: !0
      });
      return uU
    }
    var IU = "function" === typeof SuppressedError ? SuppressedError : function(UU, uU, FU) {
      var tU = new Error(FU);
      return tU.name = "SuppressedError", tU.error = UU, tU.suppressed = uU, tU
    };

    function kU(UU) {
      function uU(uU) {
        UU.error = UU.hasError ? new IU(uU, UU.error, "An error was suppressed during disposal.") : uU, UU.hasError = !0
      }
      var FU, tU = 0;
      return function aU() {
        for (; FU = UU.stack.pop();) try {
          if (!FU.async && 1 === tU) return tU = 0, UU.stack.push(FU), Promise.resolve().then(aU);
          if (FU.dispose) {
            var gU = FU.dispose.call(FU.value);
            if (FU.async) return tU |= 2, Promise.resolve(gU).then(aU, (function(UU) {
              return uU(UU), aU()
            }))
          } else tU |= 1
        } catch (pU) {
          uU(pU)
        }
        if (1 === tU) return UU.hasError ? Promise.reject(UU.error) : Promise.resolve();
        if (UU.hasError) throw UU.error
      }()
    }

    function BU(UU, uU) {
      return "string" === typeof UU && /^\.\.?\//.test(UU) ? UU.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(UU, FU, tU, aU, gU) {
        return FU ? uU ? ".jsx" : ".js" : !tU || aU && gU ? tU + aU + "." + gU.toLowerCase() + "js" : UU
      })) : UU
    }
    const MU = {
      __extends: aU,
      __assign: gU,
      __rest: pU,
      __decorate: nU,
      __param: NU,
      __esDecorate: dU,
      __runInitializers: AU,
      __propKey: oU,
      __setFunctionName: WU,
      __metadata: KU,
      __awaiter: xU,
      __generator: LU,
      __createBinding: eU,
      __exportStar: bU,
      __values: qU,
      __read: CU,
      __spread: vU,
      __spreadArrays: iU,
      __spreadArray: sU,
      __await: GU,
      __asyncGenerator: PU,
      __asyncDelegator: hU,
      __asyncValues: EU,
      __makeTemplateObject: yU,
      __importStar: JU,
      __importDefault: SU,
      __classPrivateFieldGet: ZU,
      __classPrivateFieldSet: jU,
      __classPrivateFieldIn: QU,
      __addDisposableResource: rU,
      __disposeResources: kU,
      __rewriteRelativeImportExtension: BU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);