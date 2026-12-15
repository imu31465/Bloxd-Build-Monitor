export const id = 245;
export const ids = [245];
export const modules = {
  12597: (DD, JD) => {
    JD.discordURLBuilder = function(DD) {
      var JD;
      const FD = (null === (JD = null === window || void 0 === window ? void 0 : window.location) || void 0 === JD ? void 0 : JD.hostname) || "localhost",
        kD = DD.hostname.split("."),
        sD = !DD.hostname.includes("trycloudflare.com") && !DD.hostname.includes("discordsays.com") && kD.length > 2 ? `/${kD[0]}` : "";
      return DD.pathname.startsWith("/.proxy") ? `${DD.protocol}//${FD}${sD}${DD.pathname}${DD.search}` : `${DD.protocol}//${FD}/.proxy/colyseus${sD}${DD.pathname}${DD.search}`
    }
  },
  12580: (DD, JD, FD) => {
    var kD, sD, UD, xD, dD = FD(12493),
      uD = FD(12588),
      pD = FD(12547);
    kD = new WeakMap, sD = new WeakMap, UD = new WeakMap, xD = new WeakMap, JD.Auth = class {
      constructor(DD) {
        this.http = DD, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, kD.set(this, !1), sD.set(this, void 0), UD.set(this, void 0), xD.set(this, pD.createNanoEvents()), uD.getItem(this.settings.key, (DD => this.token = DD))
      }
      set token(DD) {
        this.http.authToken = DD
      }
      get token() {
        return this.http.authToken
      }
      onChange(DD) {
        const JD = dD.__classPrivateFieldGet(this, xD, "f").on("change", DD);
        return dD.__classPrivateFieldGet(this, kD, "f") || dD.__classPrivateFieldSet(this, sD, new Promise(((DD, JD) => {
          this.getUserData().then((DD => {
            this.emitChange(Object.assign(Object.assign({}, DD), {
              token: this.token
            }))
          })).catch((DD => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            DD()
          }))
        })), "f"), dD.__classPrivateFieldSet(this, kD, !0, "f"), JD
      }
      getUserData() {
        return dD.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(DD, JD, FD) {
        return dD.__awaiter(this, void 0, void 0, (function*() {
          const kD = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: DD,
              password: JD,
              options: FD
            }
          })).data;
          return this.emitChange(kD), kD
        }))
      }
      signInWithEmailAndPassword(DD, JD) {
        return dD.__awaiter(this, void 0, void 0, (function*() {
          const FD = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: DD,
              password: JD
            }
          })).data;
          return this.emitChange(FD), FD
        }))
      }
      signInAnonymously(DD) {
        return dD.__awaiter(this, void 0, void 0, (function*() {
          const JD = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: DD
            }
          })).data;
          return this.emitChange(JD), JD
        }))
      }
      sendPasswordResetEmail(DD) {
        return dD.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: DD
            }
          })).data
        }))
      }
      signInWithProvider(DD) {
        return dD.__awaiter(this, arguments, void 0, (function*(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((FD, kD) => {
            const sD = JD.width || 480,
              xD = JD.height || 768,
              uD = this.token ? `?token=${this.token}` : "",
              pD = `Login with ${DD[0].toUpperCase()+DD.substring(1)}`,
              zD = this.http.client.getHttpEndpoint(`${JD.prefix||`${this.settings.path}/provider`}/${DD}${uD}`),
              jD = screen.width / 2 - sD / 2,
              tD = screen.height / 2 - xD / 2;
            dD.__classPrivateFieldSet(this, UD, window.open(zD, pD, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + sD + ", height=" + xD + ", top=" + tD + ", left=" + jD), "f");
            const eD = DD => {
                void 0 === DD.data.user && void 0 === DD.data.token || (clearInterval(yD), dD.__classPrivateFieldGet(this, UD, "f").close(), dD.__classPrivateFieldSet(this, UD, void 0, "f"), window.removeEventListener("message", eD), void 0 !== DD.data.error ? kD(DD.data.error) : (FD(DD.data), this.emitChange(DD.data)))
              },
              yD = setInterval((() => {
                dD.__classPrivateFieldGet(this, UD, "f") && !dD.__classPrivateFieldGet(this, UD, "f").closed || (dD.__classPrivateFieldSet(this, UD, void 0, "f"), kD("yD"), window.removeEventListener("message", eD))
              }), 200);
            window.addEventListener("message", eD)
          }))
        }))
      }
      signOut() {
        return dD.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(DD) {
        void 0 !== DD.token && (this.token = DD.token, null === DD.token ? uD.removeItem(this.settings.key) : uD.setItem(this.settings.key, DD.token)), dD.__classPrivateFieldGet(this, xD, "f").emit("change", DD)
      }
    }
  },
  12485: (DD, JD, FD) => {
    var kD, sD = FD(12493),
      UD = FD(12502),
      xD = FD(12505),
      dD = FD(12567),
      uD = FD(12580),
      pD = FD(12597);
    class zD extends Error {
      constructor(DD, JD) {
        super(DD), this.code = JD, this.name = "MatchMakeError", Object.setPrototypeOf(this, zD.prototype)
      }
    }
    const jD = "undefined" !== typeof window && "undefined" !== typeof(null === (kD = null === window || void 0 === window ? void 0 : window.location) || void 0 === kD ? void 0 : kD.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class tD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jD,
          JD = arguments.length > 1 ? arguments[1] : void 0;
        var FD, kD;
        if ("string" === typeof DD) {
          const JD = DD.startsWith("/") ? new URL(DD, jD) : new URL(DD),
            FD = "https:" === JD.protocol || "wss:" === JD.protocol,
            kD = Number(JD.port || (FD ? 443 : 80));
          this.settings = {
            hostname: JD.hostname,
            pathname: JD.pathname,
            port: kD,
            secure: FD,
            searchParams: JD.searchParams.toString() || void 0
          }
        } else void 0 === DD.port && (DD.port = DD.secure ? 443 : 80), void 0 === DD.pathname && (DD.pathname = ""), this.settings = DD;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new dD.HTTP(this, (null === JD || void 0 === JD ? void 0 : JD.headers) || {}), this.auth = new uD.Auth(this.http), this.urlBuilder = null === JD || void 0 === JD ? void 0 : JD.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (kD = null === (FD = null === window || void 0 === window ? void 0 : window.location) || void 0 === FD ? void 0 : FD.hostname) || void 0 === kD ? void 0 : kD.includes("discordsays.com")) && (this.urlBuilder = pD.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(DD) {
        return sD.__awaiter(this, arguments, void 0, (function*(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FD = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", DD, JD, FD)
        }))
      }
      create(DD) {
        return sD.__awaiter(this, arguments, void 0, (function*(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FD = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", DD, JD, FD)
        }))
      }
      join(DD) {
        return sD.__awaiter(this, arguments, void 0, (function*(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FD = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", DD, JD, FD)
        }))
      }
      joinById(DD) {
        return sD.__awaiter(this, arguments, void 0, (function*(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FD = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", DD, JD, FD)
        }))
      }
      reconnect(DD, JD) {
        return sD.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof DD && "string" === typeof JD) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [FD, kD] = DD.split(":");
          if (!FD || !kD) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", FD, {
            reconnectionToken: kD
          }, JD)
        }))
      }
      consumeSeatReservation(DD, JD, FD) {
        return sD.__awaiter(this, void 0, void 0, (function*() {
          const kD = this.createRoom(DD.room.name, JD);
          kD.roomId = DD.room.roomId, kD.sessionId = DD.sessionId;
          const xD = {
            sessionId: kD.sessionId
          };
          DD.reconnectionToken && (xD.reconnectionToken = DD.reconnectionToken);
          const dD = FD || kD;
          return kD.connect(this.buildEndpoint(DD.room, xD, DD.protocol), DD.devMode && (() => sD.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${kD.roomId}'...`);
            let FD = 0;
            const UD = () => sD.__awaiter(this, void 0, void 0, (function*() {
              FD++;
              try {
                yield this.consumeSeatReservation(DD, JD, dD), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${kD.roomId}'`)
              } catch (sD) {
                FD < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${FD} out of 8)`), setTimeout(UD, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(UD, 2e3)
          }))), dD, DD, this.http.headers), new Promise(((DD, JD) => {
            const FD = (DD, FD) => JD(new UD.ServerError(DD, FD));
            dD.onError.once(FD), dD.onJoin.once((() => {
              dD.onError.remove(FD), setTimeout((() => {
                try {
                  const DD = [130, 221, 221, 13, 5, 78, 238, 153, 156, 75, 140, 180, 21, 75, 21, 6, 75, 43, 255, 59];
                  DD && dD.Fq(128, new Uint8Array(DD))
                } catch {}
              }), 3e3), DD(dD)
            }))
          }))
        }))
      }
      createMatchMakeRequest(DD, JD) {
        return sD.__awaiter(this, arguments, void 0, (function*(DD, JD) {
          let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            kD = arguments.length > 3 ? arguments[3] : void 0,
            sD = arguments.length > 4 ? arguments[4] : void 0;
          const UD = (yield this.http.post(`matchmake/${DD}/${JD}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(FD)
          })).data;
          if (UD.error) throw new zD(UD.error, UD.code);
          return "reconnect" === DD && (UD.reconnectionToken = FD.reconnectionToken), yield this.consumeSeatReservation(UD, kD, sD)
        }))
      }
      createRoom(DD, JD) {
        return new xD.de(DD, JD)
      }
      buildEndpoint(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          kD = this.settings.searchParams || "";
        this.http.authToken && (JD._authToken = this.http.authToken);
        for (const xD in JD) JD.hasOwnProperty(xD) && (kD += (kD ? "&" : "") + `${xD}=${JD[xD]}`);
        "h3" === FD && (FD = "http");
        let sD = this.settings.secure ? `${FD}s://` : `${FD}://`;
        DD.publicAddress ? sD += `${DD.publicAddress}` : sD += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const UD = `${sD}/${DD.processId}/${DD.roomId}?${kD}`;
        return this.urlBuilder ? this.urlBuilder(new URL(UD)) : UD
      }
      getHttpEndpoint() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const JD = DD.startsWith("/") ? DD : `/${DD}`;
        let FD = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${JD}`;
        return this.settings.searchParams && (FD += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(FD)) : FD
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    tD.VERSION = "0.16.22", JD.Client = tD, JD.MatchMakeError = zD
  },
  12509: (DD, JD, FD) => {
    var kD = FD(12516),
      sD = FD(12526);
    JD.Connection = class {
      constructor(DD) {
        if (this.events = {}, "h3" === DD) this.transport = new kD.H3TransportTransport(this.events);
        else this.transport = new sD.WebSocketTransport(this.events)
      }
      connect(DD, JD) {
        this.transport.connect.call(this.transport, DD, JD)
      }
      send(DD) {
        this.transport.send(DD)
      }
      sendUnreliable(DD) {
        this.transport.sendUnreliable(DD)
      }
      close(DD, JD) {
        this.transport.close(DD, JD)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  12567: (DD, JD, FD) => {
    var kD = FD(12502);

    function sD(DD) {
      var JD = Object.create(null);
      return DD && Object.keys(DD).forEach((function(FD) {
        if ("default" !== FD) {
          var kD = Object.getOwnPropertyDescriptor(DD, FD);
          Object.defineProperty(JD, FD, kD.get ? kD : {
            enumerable: !0,
            get: function() {
              return DD[FD]
            }
          })
        }
      })), JD.default = DD, Object.freeze(JD)
    }
    var UD = sD(FD(12574));
    JD.HTTP = class {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = DD, this.headers = JD
      }
      get(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", DD, JD)
      }
      post(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", DD, JD)
      }
      del(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", DD, JD)
      }
      put(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", DD, JD)
      }
      request(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return UD[DD](this.client.getHttpEndpoint(JD), this.getOptions(FD)).catch((DD => {
          var JD;
          if (DD.aborted) throw new kD.AbortError("Request aborted");
          const FD = DD.statusCode,
            sD = (null === (JD = DD.data) || void 0 === JD ? void 0 : JD.error) || DD.statusMessage || DD.message;
          if (!FD && !sD) throw DD;
          throw new kD.ServerError(FD, sD)
        }))
      }
      getOptions(DD) {
        return DD.headers = Object.assign({}, this.headers, DD.headers), this.authToken && (DD.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (DD.withCredentials = !0), DD
      }
    }
  },
  12535: (DD, JD) => {
    var FD, kD;
    JD.Protocol = void 0, (FD = JD.Protocol || (JD.Protocol = {}))[FD.HANDSHAKE = 9] = "HANDSHAKE", FD[FD.JOIN_ROOM = 10] = "JOIN_ROOM", FD[FD.ERROR = 11] = "ERROR", FD[FD.LEAVE_ROOM = 12] = "LEAVE_ROOM", FD[FD.ROOM_DATA = 13] = "ROOM_DATA", FD[FD.ROOM_STATE = 14] = "ROOM_STATE", FD[FD.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", FD[FD.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", FD[FD.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", JD.ErrorCode = void 0, (kD = JD.ErrorCode || (JD.ErrorCode = {}))[kD.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", kD[kD.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", kD[kD.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", kD[kD.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", kD[kD.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", kD[kD.AUTH_FAILED = 4215] = "AUTH_FAILED", kD[kD.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  12505: (DD, JD, FD) => {
    var kD = FD(12509),
      sD = FD(12535),
      UD = FD(12543),
      xD = FD(12547),
      dD = FD(12554),
      uD = FD(12519),
      pD = FD(12563),
      zD = FD(12502),
      jD = FD(12565);
    class tD {
      constructor(DD, JD) {
        this.onStateChange = dD.createSignal(), this.onError = dD.createSignal(), this.dL = dD.createSignal(), this.onJoin = dD.createSignal(), this.hasJoined = !1, this.onMessageHandlers = xD.createNanoEvents(), this.roomId = null, this.name = DD, this.packr = new jD.Packr, this.packr.encode(void 0), JD && (this.YG = new(UD.getSerializer("schema")), this.rootSchema = JD, this.YG.state = new JD), this.onError(((DD, JD) => {
          var FD;
          return null === (FD = console.warn) || void 0 === FD ? void 0 : FD.call(console, `colyseus.js - onError => (${DD}) ${JD}`)
        })), this.dL((() => this.dt()))
      }
      connect(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          sD = arguments.length > 3 ? arguments[3] : void 0,
          UD = arguments.length > 4 ? arguments[4] : void 0;
        const xD = new kD.Connection(sD.protocol);
        if (FD.connection = xD, xD.events.onmessage = tD.prototype.onMessageCallback.bind(FD), xD.events.onclose = function(DD) {
            var kD;
            if (!FD.hasJoined) return null === (kD = console.warn) || void 0 === kD || kD.call(console, `Room connection was closed unexpectedly (${DD.code}): ${DD.reason}`), void FD.onError.invoke(DD.code, DD.reason);
            DD.code === zD.CloseCode.DEVMODE_RESTART && JD ? JD() : (FD.dL.invoke(DD.code, DD.reason), FD.destroy())
          }, xD.events.onerror = function(DD) {
            var JD;
            null === (JD = console.warn) || void 0 === JD || JD.call(console, `Room, onError (${DD.code}): ${DD.reason}`), FD.onError.invoke(DD.code, DD.reason)
          }, "h3" === sD.protocol) {
          const JD = new URL(DD);
          xD.connect(JD.origin, sD)
        } else xD.connect(DD, UD)
      }
      leave() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((JD => {
          this.dL((DD => JD(DD))), this.connection ? DD ? (this.packr.buffer[0] = sD.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.dL.invoke(zD.CloseCode.CONSENTED)
        }))
      }
      Ut(DD, JD) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(DD), JD)
      }
      send(DD, JD) {
        const FD = {
          offset: 1
        };
        this.packr.buffer[0] = sD.Protocol.ROOM_DATA, "string" === typeof DD ? uD.encode.string(this.packr.buffer, DD, FD) : uD.encode.number(this.packr.buffer, DD, FD), this.packr.position = 0;
        const kD = void 0 !== JD ? this.packr.pack(JD, 2048 + FD.offset) : this.packr.buffer.subarray(0, FD.offset);
        this.connection.send(kD)
      }
      sendUnreliable(DD, JD) {
        const FD = {
          offset: 1
        };
        this.packr.buffer[0] = sD.Protocol.ROOM_DATA, "string" === typeof DD ? uD.encode.string(this.packr.buffer, DD, FD) : uD.encode.number(this.packr.buffer, DD, FD), this.packr.position = 0;
        const kD = void 0 !== JD ? this.packr.pack(JD, 2048 + FD.offset) : this.packr.buffer.subarray(0, FD.offset);
        this.connection.sendUnreliable(kD)
      }
      Fq(DD, JD) {
        const FD = {
          offset: 1
        };
        if (this.packr.buffer[0] = sD.Protocol.ROOM_DATA_BYTES, "string" === typeof DD ? uD.encode.string(this.packr.buffer, DD, FD) : uD.encode.number(this.packr.buffer, DD, FD), JD.byteLength + FD.offset > this.packr.buffer.byteLength) {
          const DD = new Uint8Array(FD.offset + JD.byteLength);
          DD.set(this.packr.buffer), this.packr.useBuffer(DD)
        }
        this.packr.buffer.set(JD, FD.offset), this.connection.send(this.packr.buffer.subarray(0, FD.offset + JD.byteLength))
      }
      get state() {
        return this.YG.getState()
      }
      dt() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.dL.clear(), this.onMessageHandlers.events = {}, this.YG instanceof pD.TE && (this.YG.Lj.root.callbacks = {})
      }
      onMessageCallback(DD) {
        const JD = new Uint8Array(DD.data),
          FD = {
            offset: 1
          },
          kD = JD[0];
        if (kD === sD.Protocol.JOIN_ROOM) {
          const DD = uD.decode.utf8Read(JD, FD, JD[FD.offset++]);
          if (this.serializerId = uD.decode.utf8Read(JD, FD, JD[FD.offset++]), !this.YG) {
            const DD = UD.getSerializer(this.serializerId);
            this.YG = new DD
          }
          JD.byteLength > FD.offset && this.YG.handshake && this.YG.handshake(JD, FD), this.reconnectionToken = `${this.roomId}:${DD}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = sD.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (kD === sD.Protocol.ERROR) {
          const DD = uD.decode.number(JD, FD),
            kD = uD.decode.string(JD, FD);
          this.onError.invoke(DD, kD)
        } else if (kD === sD.Protocol.LEAVE_ROOM) this.leave();
        else if (kD === sD.Protocol.ROOM_STATE) this.YG.setState(JD, FD), this.onStateChange.invoke(this.YG.getState());
        else if (kD === sD.Protocol.ROOM_STATE_PATCH) this.YG.patch(JD, FD), this.onStateChange.invoke(this.YG.getState());
        else if (kD === sD.Protocol.ROOM_DATA) {
          const DD = uD.decode.stringCheck(JD, FD) ? uD.decode.string(JD, FD) : uD.decode.number(JD, FD),
            kD = JD.byteLength > FD.offset ? jD.unpack(JD, {
              start: FD.offset
            }) : void 0;
          this.dispatchMessage(DD, kD)
        } else if (kD === sD.Protocol.ROOM_DATA_BYTES) {
          const DD = uD.decode.stringCheck(JD, FD) ? uD.decode.string(JD, FD) : uD.decode.number(JD, FD);
          this.dispatchMessage(DD, JD.subarray(FD.offset))
        }
      }
      dispatchMessage(DD, JD) {
        var FD;
        const kD = this.getMessageHandlerKey(DD);
        this.onMessageHandlers.events[kD] ? this.onMessageHandlers.emit(kD, JD) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", DD, JD) : null === (FD = console.warn) || void 0 === FD || FD.call(console, `colyseus.js: onMessage() not registered for type '${DD}'.`)
      }
      destroy() {
        this.YG && this.YG.teardown()
      }
      getMessageHandlerKey(DD) {
        switch (typeof DD) {
          case "string":
            return DD;
          case "number":
            return `i${DD}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    JD.de = tD
  },
  12588: (DD, JD, FD) => {
    var kD = FD(12493);
    let sD;

    function UD() {
      if (!sD) try {
        sD = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (DD) {}
      return sD || "undefined" === typeof globalThis.indexedDB || (sD = new xD), sD || (sD = {
        cache: {},
        setItem: function(DD, JD) {
          this.cache[DD] = JD
        },
        getItem: function(DD) {
          this.cache[DD]
        },
        removeItem: function(DD) {
          delete this.cache[DD]
        }
      }), sD
    }
    class xD {
      constructor() {
        this.dbPromise = new Promise((DD => {
          const JD = indexedDB.open("_colyseus_storage", 1);
          JD.onupgradeneeded = () => JD.result.createObjectStore("store"), JD.onsuccess = () => DD(JD.result)
        }))
      }
      tx(DD, JD) {
        return kD.__awaiter(this, void 0, void 0, (function*() {
          const FD = (yield this.dbPromise).transaction("store", DD).objectStore("store");
          return JD(FD)
        }))
      }
      setItem(DD, JD) {
        return this.tx("readwrite", (FD => FD.put(JD, DD))).then()
      }
      getItem(DD) {
        return kD.__awaiter(this, void 0, void 0, (function*() {
          const JD = yield this.tx("readonly", (JD => JD.get(DD)));
          return new Promise((DD => {
            JD.onsuccess = () => DD(JD.result)
          }))
        }))
      }
      removeItem(DD) {
        return this.tx("readwrite", (JD => JD.delete(DD))).then()
      }
    }
    JD.getItem = function(DD, JD) {
      const FD = UD().getItem(DD);
      "undefined" !== typeof Promise && FD instanceof Promise ? FD.then((DD => JD(DD))) : JD(FD)
    }, JD.removeItem = function(DD) {
      UD().removeItem(DD)
    }, JD.setItem = function(DD, JD) {
      UD().setItem(DD, JD)
    }
  },
  12547: (DD, JD) => {
    JD.createNanoEvents = () => ({
      emit(DD) {
        let JD = this.events[DD] || [];
        for (var FD = arguments.length, kD = new Array(FD > 1 ? FD - 1 : 0), sD = 1; sD < FD; sD++) kD[sD - 1] = arguments[sD];
        for (let UD = 0, xD = JD.length; UD < xD; UD++) JD[UD](...kD)
      },
      events: {},
      on(DD, JD) {
        var FD;
        return (null === (FD = this.events[DD]) || void 0 === FD ? void 0 : FD.push(JD)) || (this.events[DD] = [JD]), () => {
          var FD;
          this.events[DD] = null === (FD = this.events[DD]) || void 0 === FD ? void 0 : FD.filter((DD => JD !== DD))
        }
      }
    })
  },
  12554: (DD, JD) => {
    class FD {
      constructor() {
        this.handlers = []
      }
      register(DD) {
        return this.handlers.push(DD), this
      }
      invoke() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        this.handlers.forEach((DD => DD.apply(this, JD)))
      }
      invokeAsync() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        return Promise.all(this.handlers.map((DD => DD.apply(this, JD))))
      }
      remove(DD) {
        const JD = this.handlers.indexOf(DD);
        this.handlers[JD] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    JD.EventEmitter = FD, JD.createSignal = function() {
      const DD = new FD;

      function JD(JD) {
        return DD.register(JD, null === this)
      }
      return JD.once = JD => {
        const FD = function() {
          for (var kD = arguments.length, sD = new Array(kD), UD = 0; UD < kD; UD++) sD[UD] = arguments[UD];
          JD.apply(this, sD), DD.remove(FD)
        };
        DD.register(FD)
      }, JD.remove = JD => DD.remove(JD), JD.invoke = function() {
        return DD.invoke(...arguments)
      }, JD.invokeAsync = function() {
        return DD.invokeAsync(...arguments)
      }, JD.clear = () => DD.clear(), JD
    }
  },
  12502: (DD, JD) => {
    var FD;
    JD.CloseCode = void 0, (FD = JD.CloseCode || (JD.CloseCode = {}))[FD.CONSENTED = 4e3] = "CONSENTED", FD[FD.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class kD extends Error {
      constructor(DD, JD) {
        super(JD), this.name = "ServerError", this.code = DD
      }
    }
    class sD extends Error {
      constructor(DD) {
        super(DD), this.name = "AbortError"
      }
    }
    JD.AbortError = sD, JD.ServerError = kD
  },
  12474: (DD, JD, FD) => {
    FD(12476);
    var kD = FD(12485),
      sD = FD(12535),
      UD = FD(12505),
      xD = FD(12580),
      dD = FD(12502),
      uD = FD(12563),
      pD = FD(12605),
      zD = FD(12543);
    zD.registerSerializer("schema", uD.TE), zD.registerSerializer("none", pD.NoneSerializer), JD.Client = kD.Client, JD.MatchMakeError = kD.MatchMakeError, Object.defineProperty(JD, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return sD.ErrorCode
      }
    }), Object.defineProperty(JD, "Protocol", {
      enumerable: !0,
      get: function() {
        return sD.Protocol
      }
    }), JD.de = UD.de, JD.Auth = xD.Auth, JD.ServerError = dD.ServerError, JD.TE = uD.TE, JD.getStateCallbacks = uD.getStateCallbacks, JD.registerSerializer = zD.registerSerializer
  },
  12476: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = DD => null !== DD && "object" === typeof DD && DD.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  12605: (DD, JD) => {
    JD.NoneSerializer = class {
      setState(DD) {}
      getState() {
        return null
      }
      patch(DD) {}
      teardown() {}
      handshake(DD) {}
    }
  },
  12563: (DD, JD, FD) => {
    var kD = FD(12519);
    JD.TE = class {
      setState(DD, JD) {
        this.Lj.decode(DD, JD)
      }
      getState() {
        return this.state
      }
      patch(DD, JD) {
        return this.Lj.decode(DD, JD)
      }
      teardown() {
        this.Lj.root.clearRefs()
      }
      handshake(DD, JD) {
        this.state ? (kD.Reflection.decode(DD, JD), this.Lj = new kD.Decoder(this.state)) : (this.Lj = kD.Reflection.decode(DD, JD), this.state = this.Lj.state)
      }
    }, JD.getStateCallbacks = function(DD) {
      try {
        return kD.getDecoderStateCallbacks(DD.YG.Lj)
      } catch (JD) {
        return
      }
    }
  },
  12543: (DD, JD) => {
    const FD = {};
    JD.getSerializer = function(DD) {
      const JD = FD[DD];
      if (!JD) throw new Error("missing serializer: " + DD);
      return JD
    }, JD.registerSerializer = function(DD, JD) {
      FD[DD] = JD
    }
  },
  12516: (DD, JD, FD) => {
    var kD = FD(12493),
      sD = FD(12519);
    JD.H3TransportTransport = class {
      constructor(DD) {
        this.events = DD, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FD = JD.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(JD.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(DD, FD), this.wt.ready.then((DD => {
          console.log("WebTransport ready!", DD), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((DD => {
            this.reader = DD.value.readable.getReader(), this.writer = DD.value.writable.getWriter(), this.sendSeatReservation(JD.room.roomId, JD.sessionId, JD.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((DD => {
            console.error("failed to read incoming stream", DD), console.error("TODO: close the connection")
          }))
        })).catch((DD => {
          console.log("WebTransport not ready!", DD), this._close()
        })), this.wt.closed.then((DD => {
          console.log("WebTransport closed w/ success", DD), this.events.onclose({
            code: DD.closeCode,
            reason: DD.reason
          })
        })).catch((DD => {
          console.log("WebTransport closed w/ error", DD), this.events.onerror(DD), this.events.onclose({
            code: DD.closeCode,
            reason: DD.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(DD) {
        const JD = sD.encode.number(this.lengthPrefixBuffer, DD.length, {
            offset: 0
          }),
          FD = new Uint8Array(JD + DD.length);
        FD.set(this.lengthPrefixBuffer.subarray(0, JD), 0), FD.set(DD, JD), this.writer.write(FD)
      }
      sendUnreliable(DD) {
        const JD = sD.encode.number(this.lengthPrefixBuffer, DD.length, {
            offset: 0
          }),
          FD = new Uint8Array(JD + DD.length);
        FD.set(this.lengthPrefixBuffer.subarray(0, JD), 0), FD.set(DD, JD), this.unreliableWriter.write(FD)
      }
      close(DD, JD) {
        try {
          this.wt.close({
            closeCode: DD,
            reason: JD
          })
        } catch (FD) {
          console.error(FD)
        }
      }
      readIncomingData() {
        return kD.__awaiter(this, void 0, void 0, (function*() {
          let DD;
          for (; this.isOpen;) {
            try {
              DD = yield this.reader.read();
              const JD = DD.value,
                FD = {
                  offset: 0
                };
              do {
                const DD = sD.decode.number(JD, FD);
                this.events.onmessage({
                  data: JD.subarray(FD.offset, FD.offset + DD)
                }), FD.offset += DD
              } while (FD.offset < JD.length)
            } catch (JD) {
              -1 === JD.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", JD);
              break
            }
            if (DD.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return kD.__awaiter(this, void 0, void 0, (function*() {
          let DD;
          for (; this.isOpen;) {
            try {
              DD = yield this.unreliableReader.read();
              const JD = DD.value,
                FD = {
                  offset: 0
                };
              do {
                const DD = sD.decode.number(JD, FD);
                this.events.onmessage({
                  data: JD.subarray(FD.offset, FD.offset + DD)
                }), FD.offset += DD
              } while (FD.offset < JD.length)
            } catch (JD) {
              -1 === JD.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", JD);
              break
            }
            if (DD.done) break
          }
        }))
      }
      sendSeatReservation(DD, JD, FD) {
        const kD = {
            offset: 0
          },
          UD = [];
        sD.encode.string(UD, DD, kD), sD.encode.string(UD, JD, kD), FD && sD.encode.string(UD, FD, kD), this.writer.write(new Uint8Array(UD).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  12526: (DD, JD, FD) => {
    var kD = FD(12533);
    const sD = globalThis.WebSocket || kD;
    JD.WebSocketTransport = class {
      constructor(DD) {
        this.events = DD
      }
      send(DD) {
        this.ws.send(DD)
      }
      sendUnreliable(DD) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(DD, JD) {
        try {
          this.ws = new sD(DD, {
            headers: JD,
            protocols: this.protocols
          })
        } catch (FD) {
          this.ws = new sD(DD, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(DD, JD) {
        this.ws.close(DD, JD)
      }
      get isOpen() {
        return this.ws.readyState === sD.OPEN
      }
    }
  },
  12533: DD => {
    DD.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  12574: (DD, JD, FD) => {
    function kD(DD, JD) {
      JD.headers = DD.headers || {}, JD.statusMessage = DD.statusText, JD.statusCode = DD.status, JD.data = DD.response
    }

    function sD(DD, JD, FD) {
      return new Promise((function(sD, UD) {
        FD = FD || {};
        var xD, dD, uD, pD = new XMLHttpRequest,
          zD = FD.body,
          jD = FD.headers || {};
        for (xD in FD.timeout && (pD.timeout = FD.timeout), pD.ontimeout = pD.onerror = function(DD) {
            DD.timeout = "timeout" == DD.type, UD(DD)
          }, pD.onabort = function(DD) {
            DD.aborted = !0, UD(DD)
          }, pD.open(DD, JD.href || JD), pD.onload = function() {
            for (uD = pD.getAllResponseHeaders().trim().split(/[\r\n]+/), kD(pD, pD); dD = uD.shift();) dD = dD.split(": "), pD.headers[dD.shift().toLowerCase()] = dD.join(": ");
            if ((dD = pD.headers["content-type"]) && ~dD.indexOf("application/json")) try {
              pD.data = JSON.parse(pD.data, FD.reviver)
            } catch (DD) {
              return kD(pD, DD), UD(DD)
            }(pD.status >= 400 ? UD : sD)(pD)
          }, typeof FormData < "u" && zD instanceof FormData || zD && "object" == typeof zD && (jD["content-type"] = "application/json", zD = JSON.stringify(zD)), pD.withCredentials = !!FD.withCredentials, jD) pD.setRequestHeader(xD, jD[xD]);
        pD.send(zD), FD.signal && FD.signal.addEventListener("abort", (function() {
          pD.abort()
        }))
      }))
    }
    FD.r(JD), FD.d(JD, {
      del: () => uD,
      get: () => UD,
      patch: () => dD,
      post: () => xD,
      put: () => pD,
      send: () => sD
    });
    var UD = sD.bind(sD, "GET"),
      xD = sD.bind(sD, "POST"),
      dD = sD.bind(sD, "PATCH"),
      uD = sD.bind(sD, "DELETE"),
      pD = sD.bind(sD, "PUT")
  },
  12565: (DD, JD, FD) => {
    var kD, sD, UD;
    FD.r(JD), FD.d(JD, {
      ALWAYS: () => lJ,
      C1: () => fD,
      DECIMAL_FIT: () => QJ,
      DECIMAL_ROUND: () => OJ,
      Decoder: () => uJ,
      Encoder: () => vJ,
      FLOAT32_OPTIONS: () => eJ,
      NEVER: () => PJ,
      Packr: () => KJ,
      RESERVE_START_SPACE: () => WJ,
      RESET_BUFFER_MODE: () => wJ,
      REUSE_BUFFER_MODE: () => XJ,
      Unpackr: () => ZD,
      addExtension: () => aJ,
      clearSource: () => xJ,
      decode: () => tJ,
      decodeIter: () => AJ,
      encode: () => gJ,
      encodeIter: () => DF,
      isNativeAccelerationEnabled: () => RD,
      mapsAsObjects: () => FF,
      pack: () => oJ,
      roundFloat32: () => LJ,
      unpack: () => zJ,
      unpackMultiple: () => jJ,
      useRecords: () => JF
    });
    try {
      kD = new TextDecoder
    } catch (kF) {}
    var xD = 0;
    const dD = [];
    var uD, pD, zD, jD, tD, eD = dD,
      yD = 0,
      hD = {},
      rD = 0,
      GD = 0,
      BD = [],
      LD = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class SD {}
    const fD = new SD;
    fD.name = "MessagePack 0xC1";
    var nD, qD, ID, cD = !1,
      CD = 2;
    try {
      new Function("")
    } catch (kF) {
      CD = 1 / 0
    }
    class ZD {
      constructor(DD) {
        DD && (!1 === DD.useRecords && void 0 === DD.mapsAsObjects && (DD.mapsAsObjects = !0), DD.sequential && !1 !== DD.trusted && (DD.trusted = !0, DD.structures || 0 == DD.useRecords || (DD.structures = [], DD.maxSharedStructures || (DD.maxSharedStructures = 0))), DD.structures ? DD.structures.sharedLength = DD.structures.length : DD.getStructures && ((DD.structures = []).uninitialized = !0, DD.structures.sharedLength = 0), DD.int64AsNumber && (DD.int64AsType = "number")), Object.assign(this, DD)
      }
      unpack(DD, JD) {
        if (sD) return UJ((() => (xJ(), this ? this.unpack(DD, JD) : ZD.prototype.unpack.call(LD, DD, JD))));
        DD.buffer || DD.constructor !== ArrayBuffer || (DD = "undefined" !== typeof Buffer ? Buffer.from(DD) : new Uint8Array(DD)), "object" === typeof JD ? (UD = JD.end || DD.length, xD = JD.start || 0) : (xD = 0, UD = JD > -1 ? JD : DD.length), yD = 0, GD = 0, pD = null, eD = dD, zD = null, sD = DD;
        try {
          tD = DD.dataView || (DD.dataView = new DataView(DD.buffer, DD.byteOffset, DD.byteLength))
        } catch (kF) {
          if (sD = null, DD instanceof Uint8Array) throw kF;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (DD && "object" == typeof DD ? DD.constructor.name : typeof DD))
        }
        if (this instanceof ZD) {
          if (hD = this, this.structures) return uD = this.structures, VD(JD);
          (!uD || uD.length > 0) && (uD = [])
        } else hD = LD, (!uD || uD.length > 0) && (uD = []);
        return VD(JD)
      }
      unpackMultiple(DD, JD) {
        let FD, kD = 0;
        try {
          cD = !0;
          let sD = DD.length,
            UD = this ? this.unpack(DD, sD) : pJ.unpack(DD, sD);
          if (!JD) {
            for (FD = [UD]; xD < sD;) kD = xD, FD.push(VD());
            return FD
          }
          if (!1 === JD(UD, kD, xD)) return;
          for (; xD < sD;)
            if (kD = xD, !1 === JD(VD(), kD, xD)) return
        } catch (kF) {
          throw kF.lastPosition = kD, kF.values = FD, kF
        } finally {
          cD = !1, xJ()
        }
      }
      _mergeStructures(DD, JD) {
        qD && (DD = qD.call(this, DD)), DD = DD || [], Object.isFrozen(DD) && (DD = DD.map((DD => DD.slice(0))));
        for (let FD = 0, kD = DD.length; FD < kD; FD++) {
          let JD = DD[FD];
          JD && (JD.isShared = !0, FD >= 32 && (JD.highByte = FD - 32 >> 5))
        }
        DD.sharedLength = DD.length;
        for (let FD in JD || [])
          if (FD >= 0) {
            let kD = DD[FD],
              sD = JD[FD];
            sD && (kD && ((DD.restoreStructures || (DD.restoreStructures = []))[FD] = kD), DD[FD] = sD)
          } return this.structures = DD
      }
      decode(DD, JD) {
        return this.unpack(DD, JD)
      }
    }

    function VD(DD) {
      try {
        if (!hD.trusted && !cD) {
          let DD = uD.sharedLength || 0;
          DD < uD.length && (uD.length = DD)
        }
        let JD;
        if (hD.randomAccessStructure && sD[xD] < 64 && sD[xD] >= 32 && nD ? (JD = nD(sD, xD, UD, hD), sD = null, DD && DD.lazy || !JD || (JD = JD.toJSON()), xD = UD) : JD = TD(), zD && (xD = zD.postBundlePosition, zD = null), cD && (uD.restoreStructures = null), xD == UD) uD && uD.restoreStructures && bD(), uD = null, sD = null, jD && (jD = null);
        else {
          if (xD > UD) throw new Error("Unexpected end of MessagePack data");
          if (!cD) {
            let DD;
            try {
              DD = JSON.stringify(JD, ((DD, JD) => "bigint" === typeof JD ? `${JD}n` : JD)).slice(0, 100)
            } catch (kF) {
              DD = "(JSON view not available " + kF + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + DD)
          }
        }
        return JD
      } catch (kF) {
        throw uD && uD.restoreStructures && bD(), xJ(), (kF instanceof RangeError || kF.message.startsWith("Unexpected end of buffer") || xD > UD) && (kF.incomplete = !0), kF
      }
    }

    function bD() {
      for (let DD in uD.restoreStructures) uD[DD] = uD.restoreStructures[DD];
      uD.restoreStructures = null
    }

    function TD() {
      let DD = sD[xD++];
      if (DD < 160) {
        if (DD < 128) {
          if (DD < 64) return DD;
          {
            let JD = uD[63 & DD] || hD.getStructures && ED()[63 & DD];
            return JD ? (JD.read || (JD.read = mD(JD, 63 & DD)), JD.read()) : DD
          }
        }
        if (DD < 144) {
          if (DD -= 128, hD.mapsAsObjects) {
            let JD = {};
            for (let FD = 0; FD < DD; FD++) {
              let DD = WD();
              "__proto__" === DD && (DD = "__proto_"), JD[DD] = TD()
            }
            return JD
          } {
            let JD = new Map;
            for (let FD = 0; FD < DD; FD++) JD.set(TD(), TD());
            return JD
          }
        } {
          DD -= 144;
          let JD = new Array(DD);
          for (let FD = 0; FD < DD; FD++) JD[FD] = TD();
          return hD.freezeData ? Object.freeze(JD) : JD
        }
      }
      if (DD < 192) {
        let JD = DD - 160;
        if (GD >= xD) return pD.slice(xD - rD, (xD += JD) - rD);
        if (0 == GD && UD < 140) {
          let DD = JD < 16 ? lD(JD) : PD(JD);
          if (null != DD) return DD
        }
        return YD(JD)
      } {
        let JD;
        switch (DD) {
          case 192:
            return null;
          case 193:
            return zD ? (JD = TD(), JD > 0 ? zD[1].slice(zD.position1, zD.position1 += JD) : zD[0].slice(zD.position0, zD.position0 -= JD)) : fD;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (JD = sD[xD++], void 0 === JD) throw new Error("Unexpected end of buffer");
            return QD(JD);
          case 197:
            return JD = tD.getUint16(xD), xD += 2, QD(JD);
          case 198:
            return JD = tD.getUint32(xD), xD += 4, QD(JD);
          case 199:
            return XD(sD[xD++]);
          case 200:
            return JD = tD.getUint16(xD), xD += 2, XD(JD);
          case 201:
            return JD = tD.getUint32(xD), xD += 4, XD(JD);
          case 202:
            if (JD = tD.getFloat32(xD), hD.useFloat32 > 2) {
              let DD = dJ[(127 & sD[xD]) << 1 | sD[xD + 1] >> 7];
              return xD += 4, (DD * JD + (JD > 0 ? .5 : -.5) | 0) / DD
            }
            return xD += 4, JD;
          case 203:
            return JD = tD.getFloat64(xD), xD += 8, JD;
          case 204:
            return sD[xD++];
          case 205:
            return JD = tD.getUint16(xD), xD += 2, JD;
          case 206:
            return JD = tD.getUint32(xD), xD += 4, JD;
          case 207:
            return "number" === hD.int64AsType ? (JD = 4294967296 * tD.getUint32(xD), JD += tD.getUint32(xD + 4)) : "string" === hD.int64AsType ? JD = tD.getBigUint64(xD).toString() : "auto" === hD.int64AsType ? (JD = tD.getBigUint64(xD), JD <= BigInt(2) << BigInt(52) && (JD = Number(JD))) : JD = tD.getBigUint64(xD), xD += 8, JD;
          case 208:
            return tD.getInt8(xD++);
          case 209:
            return JD = tD.getInt16(xD), xD += 2, JD;
          case 210:
            return JD = tD.getInt32(xD), xD += 4, JD;
          case 211:
            return "number" === hD.int64AsType ? (JD = 4294967296 * tD.getInt32(xD), JD += tD.getUint32(xD + 4)) : "string" === hD.int64AsType ? JD = tD.getBigInt64(xD).toString() : "auto" === hD.int64AsType ? (JD = tD.getBigInt64(xD), JD >= BigInt(-2) << BigInt(52) && JD <= BigInt(2) << BigInt(52) && (JD = Number(JD))) : JD = tD.getBigInt64(xD), xD += 8, JD;
          case 212:
            if (JD = sD[xD++], 114 == JD) return DJ(63 & sD[xD++]);
            {
              let DD = BD[JD];
              if (DD) return DD.read ? (xD++, DD.read(TD())) : DD.noBuffer ? (xD++, DD()) : DD(sD.subarray(xD, ++xD));
              throw new Error("Unknown extension " + JD)
            }
          case 213:
            return JD = sD[xD], 114 == JD ? (xD++, DJ(63 & sD[xD++], sD[xD++])) : XD(2);
          case 214:
            return XD(4);
          case 215:
            return XD(8);
          case 216:
            return XD(16);
          case 217:
            return JD = sD[xD++], GD >= xD ? pD.slice(xD - rD, (xD += JD) - rD) : MD(JD);
          case 218:
            return JD = tD.getUint16(xD), GD >= (xD += 2) ? pD.slice(xD - rD, (xD += JD) - rD) : ND(JD);
          case 219:
            return JD = tD.getUint32(xD), GD >= (xD += 4) ? pD.slice(xD - rD, (xD += JD) - rD) : aD(JD);
          case 220:
            return JD = tD.getUint16(xD), xD += 2, oD(JD);
          case 221:
            return JD = tD.getUint32(xD), xD += 4, oD(JD);
          case 222:
            return JD = tD.getUint16(xD), xD += 2, gD(JD);
          case 223:
            return JD = tD.getUint32(xD), xD += 4, gD(JD);
          default:
            if (DD >= 224) return DD - 256;
            if (void 0 === DD) {
              let DD = new Error("Unexpected end of MessagePack data");
              throw DD.incomplete = !0, DD
            }
            throw new Error("Unknown MessagePack token " + DD)
        }
      }
    }
    const iD = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function mD(DD, JD) {
      function FD() {
        if (FD.count++ > CD) {
          let FD = DD.read = new Function("r", "return function(){return " + (hD.freezeData ? "Object.freeze" : "") + "({" + DD.map((DD => "__proto__" === DD ? "__proto_:r()" : iD.test(DD) ? DD + ":r()" : "[" + JSON.stringify(DD) + "]:r()")).join(",") + "})}")(TD);
          return 0 === DD.highByte && (DD.read = KD(JD, DD.read)), FD()
        }
        let kD = {};
        for (let JD = 0, FD = DD.length; JD < FD; JD++) {
          let FD = DD[JD];
          "__proto__" === FD && (FD = "__proto_"), kD[FD] = TD()
        }
        return hD.freezeData ? Object.freeze(kD) : kD
      }
      return FD.count = 0, 0 === DD.highByte ? KD(JD, FD) : FD
    }
    const KD = (DD, JD) => function() {
      let FD = sD[xD++];
      if (0 === FD) return JD();
      let kD = DD < 32 ? -(DD + (FD << 5)) : DD + (FD << 5),
        UD = uD[kD] || ED()[kD];
      if (!UD) throw new Error("Record id is not defined for " + kD);
      return UD.read || (UD.read = mD(UD, DD)), UD.read()
    };

    function ED() {
      let DD = UJ((() => (sD = null, hD.getStructures())));
      return uD = hD._mergeStructures(DD, uD)
    }
    var YD = HD,
      MD = HD,
      ND = HD,
      aD = HD;
    let RD = !1;

    function HD(DD) {
      let JD;
      if (DD < 16 && (JD = lD(DD))) return JD;
      if (DD > 64 && kD) return kD.decode(sD.subarray(xD, xD += DD));
      const FD = xD + DD,
        UD = [];
      for (JD = ""; xD < FD;) {
        const DD = sD[xD++];
        if (0 === (128 & DD)) UD.push(DD);
        else if (192 === (224 & DD)) {
          const JD = 63 & sD[xD++];
          UD.push((31 & DD) << 6 | JD)
        } else if (224 === (240 & DD)) {
          const JD = 63 & sD[xD++],
            FD = 63 & sD[xD++];
          UD.push((31 & DD) << 12 | JD << 6 | FD)
        } else if (240 === (248 & DD)) {
          let JD = (7 & DD) << 18 | (63 & sD[xD++]) << 12 | (63 & sD[xD++]) << 6 | 63 & sD[xD++];
          JD > 65535 && (JD -= 65536, UD.push(JD >>> 10 & 1023 | 55296), JD = 56320 | 1023 & JD), UD.push(JD)
        } else UD.push(DD);
        UD.length >= 4096 && (JD += vD.apply(String, UD), UD.length = 0)
      }
      return UD.length > 0 && (JD += vD.apply(String, UD)), JD
    }

    function oD(DD) {
      let JD = new Array(DD);
      for (let FD = 0; FD < DD; FD++) JD[FD] = TD();
      return hD.freezeData ? Object.freeze(JD) : JD
    }

    function gD(DD) {
      if (hD.mapsAsObjects) {
        let JD = {};
        for (let FD = 0; FD < DD; FD++) {
          let DD = WD();
          "__proto__" === DD && (DD = "__proto_"), JD[DD] = TD()
        }
        return JD
      } {
        let JD = new Map;
        for (let FD = 0; FD < DD; FD++) JD.set(TD(), TD());
        return JD
      }
    }
    var vD = String.fromCharCode;

    function PD(DD) {
      let JD = xD,
        FD = new Array(DD);
      for (let kD = 0; kD < DD; kD++) {
        const DD = sD[xD++];
        if ((128 & DD) > 0) return void(xD = JD);
        FD[kD] = DD
      }
      return vD.apply(String, FD)
    }

    function lD(DD) {
      if (DD < 4) {
        if (DD < 2) {
          if (0 === DD) return "";
          {
            let DD = sD[xD++];
            return (128 & DD) > 1 ? void(xD -= 1) : vD(DD)
          }
        } {
          let JD = sD[xD++],
            FD = sD[xD++];
          if ((128 & JD) > 0 || (128 & FD) > 0) return void(xD -= 2);
          if (DD < 3) return vD(JD, FD);
          let kD = sD[xD++];
          return (128 & kD) > 0 ? void(xD -= 3) : vD(JD, FD, kD)
        }
      } {
        let JD = sD[xD++],
          FD = sD[xD++],
          kD = sD[xD++],
          UD = sD[xD++];
        if ((128 & JD) > 0 || (128 & FD) > 0 || (128 & kD) > 0 || (128 & UD) > 0) return void(xD -= 4);
        if (DD < 6) {
          if (4 === DD) return vD(JD, FD, kD, UD);
          {
            let DD = sD[xD++];
            return (128 & DD) > 0 ? void(xD -= 5) : vD(JD, FD, kD, UD, DD)
          }
        }
        if (DD < 8) {
          let dD = sD[xD++],
            uD = sD[xD++];
          if ((128 & dD) > 0 || (128 & uD) > 0) return void(xD -= 6);
          if (DD < 7) return vD(JD, FD, kD, UD, dD, uD);
          let pD = sD[xD++];
          return (128 & pD) > 0 ? void(xD -= 7) : vD(JD, FD, kD, UD, dD, uD, pD)
        } {
          let dD = sD[xD++],
            uD = sD[xD++],
            pD = sD[xD++],
            zD = sD[xD++];
          if ((128 & dD) > 0 || (128 & uD) > 0 || (128 & pD) > 0 || (128 & zD) > 0) return void(xD -= 8);
          if (DD < 10) {
            if (8 === DD) return vD(JD, FD, kD, UD, dD, uD, pD, zD);
            {
              let DD = sD[xD++];
              return (128 & DD) > 0 ? void(xD -= 9) : vD(JD, FD, kD, UD, dD, uD, pD, zD, DD)
            }
          }
          if (DD < 12) {
            let jD = sD[xD++],
              tD = sD[xD++];
            if ((128 & jD) > 0 || (128 & tD) > 0) return void(xD -= 10);
            if (DD < 11) return vD(JD, FD, kD, UD, dD, uD, pD, zD, jD, tD);
            let eD = sD[xD++];
            return (128 & eD) > 0 ? void(xD -= 11) : vD(JD, FD, kD, UD, dD, uD, pD, zD, jD, tD, eD)
          } {
            let jD = sD[xD++],
              tD = sD[xD++],
              eD = sD[xD++],
              yD = sD[xD++];
            if ((128 & jD) > 0 || (128 & tD) > 0 || (128 & eD) > 0 || (128 & yD) > 0) return void(xD -= 12);
            if (DD < 14) {
              if (12 === DD) return vD(JD, FD, kD, UD, dD, uD, pD, zD, jD, tD, eD, yD);
              {
                let DD = sD[xD++];
                return (128 & DD) > 0 ? void(xD -= 13) : vD(JD, FD, kD, UD, dD, uD, pD, zD, jD, tD, eD, yD, DD)
              }
            } {
              let hD = sD[xD++],
                rD = sD[xD++];
              if ((128 & hD) > 0 || (128 & rD) > 0) return void(xD -= 14);
              if (DD < 15) return vD(JD, FD, kD, UD, dD, uD, pD, zD, jD, tD, eD, yD, hD, rD);
              let GD = sD[xD++];
              return (128 & GD) > 0 ? void(xD -= 15) : vD(JD, FD, kD, UD, dD, uD, pD, zD, jD, tD, eD, yD, hD, rD, GD)
            }
          }
        }
      }
    }

    function OD() {
      let DD, JD = sD[xD++];
      if (JD < 192) DD = JD - 160;
      else switch (JD) {
        case 217:
          DD = sD[xD++];
          break;
        case 218:
          DD = tD.getUint16(xD), xD += 2;
          break;
        case 219:
          DD = tD.getUint32(xD), xD += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return HD(DD)
    }

    function QD(DD) {
      return hD.copyBuffers ? Uint8Array.prototype.slice.call(sD, xD, xD += DD) : sD.subarray(xD, xD += DD)
    }

    function XD(DD) {
      let JD = sD[xD++];
      if (BD[JD]) {
        let FD;
        return BD[JD](sD.subarray(xD, FD = xD += DD), (DD => {
          xD = DD;
          try {
            return TD()
          } finally {
            xD = FD
          }
        }))
      }
      throw new Error("Unknown extension type " + JD)
    }
    var wD = new Array(4096);

    function WD() {
      let DD = sD[xD++];
      if (!(DD >= 160 && DD < 192)) return xD--, AD(TD());
      if (DD -= 160, GD >= xD) return pD.slice(xD - rD, (xD += DD) - rD);
      if (!(0 == GD && UD < 180)) return YD(DD);
      let JD, FD = 4095 & (DD << 5 ^ (DD > 1 ? tD.getUint16(xD) : DD > 0 ? sD[xD] : 0)),
        kD = wD[FD],
        dD = xD,
        uD = xD + DD - 3,
        zD = 0;
      if (kD && kD.bytes == DD) {
        for (; dD < uD;) {
          if (JD = tD.getUint32(dD), JD != kD[zD++]) {
            dD = 1879048192;
            break
          }
          dD += 4
        }
        for (uD += 3; dD < uD;)
          if (JD = sD[dD++], JD != kD[zD++]) {
            dD = 1879048192;
            break
          } if (dD === uD) return xD = dD, kD.string;
        uD -= 3, dD = xD
      }
      for (kD = [], wD[FD] = kD, kD.bytes = DD; dD < uD;) JD = tD.getUint32(dD), kD.push(JD), dD += 4;
      for (uD += 3; dD < uD;) JD = sD[dD++], kD.push(JD);
      let jD = DD < 16 ? lD(DD) : PD(DD);
      return kD.string = null != jD ? jD : YD(DD)
    }

    function AD(DD) {
      if ("string" === typeof DD) return DD;
      if ("number" === typeof DD || "boolean" === typeof DD || "bigint" === typeof DD) return DD.toString();
      if (null == DD) return DD + "";
      if (hD.allowArraysInMapKeys && Array.isArray(DD) && DD.flat().every((DD => ["string", "number", "boolean", "bigint"].includes(typeof DD)))) return DD.flat().toString();
      throw new Error("Invalid property type for record: " + typeof DD)
    }
    const DJ = (DD, JD) => {
      let FD = TD().map(AD),
        kD = DD;
      void 0 !== JD && (DD = DD < 32 ? -((JD << 5) + DD) : (JD << 5) + DD, FD.highByte = JD);
      let sD = uD[DD];
      return sD && (sD.isShared || cD) && ((uD.restoreStructures || (uD.restoreStructures = []))[DD] = sD), uD[DD] = FD, FD.read = mD(FD, kD), FD.read()
    };
    BD[0] = () => {}, BD[0].noBuffer = !0, BD[66] = DD => {
      let JD = DD.length,
        FD = BigInt(128 & DD[0] ? DD[0] - 256 : DD[0]);
      for (let kD = 1; kD < JD; kD++) FD <<= BigInt(8), FD += BigInt(DD[kD]);
      return FD
    };
    let JJ = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    BD[101] = () => {
      let DD = TD();
      return (JJ[DD[0]] || Error)(DD[1], {
        cause: DD[2]
      })
    }, BD[105] = DD => {
      if (!1 === hD.structuredClone) throw new Error("Structured clone extension is disabled");
      let JD = tD.getUint32(xD - 4);
      jD || (jD = new Map);
      let FD, kD = sD[xD];
      FD = kD >= 144 && kD < 160 || 220 == kD || 221 == kD ? [] : {};
      let UD = {
        target: FD
      };
      jD.set(JD, UD);
      let dD = TD();
      return UD.used ? Object.assign(FD, dD) : (UD.target = dD, dD)
    }, BD[112] = DD => {
      if (!1 === hD.structuredClone) throw new Error("Structured clone extension is disabled");
      let JD = tD.getUint32(xD - 4),
        FD = jD.get(JD);
      return FD.used = !0, FD.target
    }, BD[115] = () => new Set(TD());
    const FJ = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((DD => DD + "Array"));
    let kJ = "object" === typeof globalThis ? globalThis : window;
    BD[116] = DD => {
      let JD = DD[0],
        FD = FJ[JD];
      if (!FD) {
        if (16 === JD) {
          let JD = new ArrayBuffer(DD.length - 1);
          return new Uint8Array(JD).set(DD.subarray(1)), JD
        }
        throw new Error("Could not find typed array for code " + JD)
      }
      return new kJ[FD](Uint8Array.prototype.slice.call(DD, 1).buffer)
    }, BD[120] = () => {
      let DD = TD();
      return new RegExp(DD[0], DD[1])
    };
    const sJ = [];

    function UJ(DD) {
      ID && ID();
      let JD = UD,
        FD = xD,
        kD = yD,
        dD = rD,
        BD = GD,
        LD = pD,
        SD = eD,
        fD = jD,
        nD = zD,
        qD = new Uint8Array(sD.slice(0, UD)),
        CD = uD,
        ZD = uD.slice(0, uD.length),
        VD = hD,
        bD = cD,
        TD = DD();
      return UD = JD, xD = FD, yD = kD, rD = dD, GD = BD, pD = LD, eD = SD, jD = fD, zD = nD, sD = qD, cD = bD, (uD = CD).splice(0, uD.length, ...ZD), hD = VD, tD = new DataView(sD.buffer, sD.byteOffset, sD.byteLength), TD
    }

    function xJ() {
      sD = null, jD = null, uD = null
    }
    BD[98] = DD => {
      let JD = (DD[0] << 24) + (DD[1] << 16) + (DD[2] << 8) + DD[3],
        FD = xD;
      return xD += JD - DD.length, zD = sJ, (zD = [OD(), OD()]).position0 = 0, zD.position1 = 0, zD.postBundlePosition = xD, xD = FD, TD()
    }, BD[255] = DD => 4 == DD.length ? new Date(1e3 * (16777216 * DD[0] + (DD[1] << 16) + (DD[2] << 8) + DD[3])) : 8 == DD.length ? new Date(((DD[0] << 22) + (DD[1] << 14) + (DD[2] << 6) + (DD[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & DD[3]) + 16777216 * DD[4] + (DD[5] << 16) + (DD[6] << 8) + DD[7])) : 12 == DD.length ? new Date(((DD[0] << 24) + (DD[1] << 16) + (DD[2] << 8) + DD[3]) / 1e6 + 1e3 * ((128 & DD[4] ? -281474976710656 : 0) + 1099511627776 * DD[6] + 4294967296 * DD[7] + 16777216 * DD[8] + (DD[9] << 16) + (DD[10] << 8) + DD[11])) : new Date("invalid");
    const dJ = new Array(147);
    for (let sF = 0; sF < 256; sF++) dJ[sF] = +("1e" + Math.floor(45.15 - .30103 * sF));
    const uJ = ZD;
    var pJ = new ZD({
      useRecords: !1
    });
    const zJ = pJ.unpack,
      jJ = pJ.unpackMultiple,
      tJ = pJ.unpack,
      eJ = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let yJ, hJ, rJ, GJ = new Float32Array(1),
      BJ = new Uint8Array(GJ.buffer, 0, 4);

    function LJ(DD) {
      GJ[0] = DD;
      let JD = dJ[(127 & BJ[3]) << 1 | BJ[2] >> 7];
      return (JD * DD + (DD > 0 ? .5 : -.5) | 0) / JD
    }
    try {
      yJ = new TextEncoder
    } catch (kF) {}
    const SJ = "undefined" !== typeof Buffer,
      fJ = SJ ? function(DD) {
        return Buffer.allocUnsafeSlow(DD)
      } : Uint8Array,
      nJ = SJ ? Buffer : Uint8Array,
      qJ = SJ ? 4294967296 : 2144337920;
    let IJ, cJ, CJ, ZJ, VJ, bJ = 0,
      TJ = null;
    const iJ = /[\u0080-\uFFFF]/,
      mJ = Symbol("record-id");
    class KJ extends ZD {
      constructor(DD) {
        let JD, FD, kD, sD;
        super(DD), this.offset = 0;
        let UD = nJ.prototype.utf8Write ? function(DD, JD) {
            return IJ.utf8Write(DD, JD, IJ.byteLength - JD)
          } : !(!yJ || !yJ.encodeInto) && function(DD, JD) {
            return yJ.encodeInto(DD, IJ.subarray(JD)).written
          },
          xD = this;
        DD || (DD = {});
        let dD = DD && DD.sequential,
          uD = DD.structures || DD.saveStructures,
          pD = DD.maxSharedStructures;
        if (null == pD && (pD = uD ? 32 : 0), pD > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        DD.structuredClone && void 0 == DD.moreTypes && (this.moreTypes = !0);
        let zD = DD.maxOwnStructures;
        null == zD && (zD = uD ? 32 : 64), this.structures || 0 == DD.useRecords || (this.structures = []);
        let jD = pD > 32 || zD + pD > 64,
          tD = pD + 64,
          eD = pD + zD + 64;
        if (eD > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let yD = [],
          hD = 0,
          rD = 0;
        this.pack = this.encode = function(DD, UD) {
          if (IJ || (IJ = new fJ(8192), CJ = IJ.dataView || (IJ.dataView = new DataView(IJ.buffer, 0, 8192)), bJ = 0), ZJ = IJ.length - 10, ZJ - bJ < 2048 ? (IJ = new fJ(IJ.length), CJ = IJ.dataView || (IJ.dataView = new DataView(IJ.buffer, 0, IJ.length)), ZJ = IJ.length - 10, bJ = 0) : bJ = bJ + 7 & 2147483640, JD = bJ, UD & WJ && (bJ += 255 & UD), sD = xD.structuredClone ? new Map : null, xD.bundleStrings && "string" !== typeof DD ? (TJ = [], TJ.size = 1 / 0) : TJ = null, kD = xD.structures, kD) {
            kD.uninitialized && (kD = xD._mergeStructures(xD.getStructures()));
            let DD = kD.sharedLength || 0;
            if (DD > pD) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + kD.sharedLength);
            if (!kD.transitions) {
              kD.transitions = Object.create(null);
              for (let JD = 0; JD < DD; JD++) {
                let DD = kD[JD];
                if (!DD) continue;
                let FD, sD = kD.transitions;
                for (let JD = 0, kD = DD.length; JD < kD; JD++) {
                  let kD = DD[JD];
                  FD = sD[kD], FD || (FD = sD[kD] = Object.create(null)), sD = FD
                }
                sD[mJ] = JD + 64
              }
              this.lastNamedStructuresLength = DD
            }
            dD || (kD.nextId = DD + 64)
          }
          let uD;
          FD && (FD = !1);
          try {
            xD.randomAccessStructure && DD && DD.constructor && DD.constructor === Object ? ZD(DD) : LD(DD);
            let FD = TJ;
            if (TJ && NJ(JD, LD, 0), sD && sD.idsToInsert) {
              let DD = sD.idsToInsert.sort(((DD, JD) => DD.offset > JD.offset ? 1 : -1)),
                kD = DD.length,
                UD = -1;
              for (; FD && kD > 0;) {
                let sD = DD[--kD].offset + JD;
                sD < FD.stringsPosition + JD && -1 === UD && (UD = 0), sD > FD.position + JD ? UD >= 0 && (UD += 6) : (UD >= 0 && (CJ.setUint32(FD.position + JD, CJ.getUint32(FD.position + JD) + UD), UD = -1), FD = FD.previous, kD++)
              }
              UD >= 0 && FD && CJ.setUint32(FD.position + JD, CJ.getUint32(FD.position + JD) + UD), bJ += 6 * DD.length, bJ > ZJ && ID(bJ), xD.offset = bJ;
              let dD = function(DD, JD) {
                let FD, kD = 6 * JD.length,
                  sD = DD.length - kD;
                for (; FD = JD.pop();) {
                  let JD = FD.offset,
                    UD = FD.id;
                  DD.copyWithin(JD + kD, JD, sD), kD -= 6;
                  let xD = JD + kD;
                  DD[xD++] = 214, DD[xD++] = 105, DD[xD++] = UD >> 24, DD[xD++] = UD >> 16 & 255, DD[xD++] = UD >> 8 & 255, DD[xD++] = 255 & UD, sD = JD
                }
                return DD
              }(IJ.subarray(JD, bJ), DD);
              return sD = null, dD
            }
            return xD.offset = bJ, UD & XJ ? (IJ.start = JD, IJ.end = bJ, IJ) : IJ.subarray(JD, bJ)
          } catch (kF) {
            throw uD = kF, kF
          } finally {
            if (kD && (GD(), FD && xD.saveStructures)) {
              let FD = kD.sharedLength || 0,
                sD = IJ.subarray(JD, bJ),
                dD = RJ(kD, xD);
              if (!uD) return !1 === xD.saveStructures(dD, dD.isCompatible) ? xD.pack(DD, UD) : (xD.lastNamedStructuresLength = FD, IJ.length > 1073741824 && (IJ = null), sD)
            }
            IJ.length > 1073741824 && (IJ = null), UD & wJ && (bJ = JD)
          }
        };
        const GD = () => {
            rD < 10 && rD++;
            let DD = kD.sharedLength || 0;
            if (kD.length > DD && !dD && (kD.length = DD), hD > 1e4) kD.transitions = null, rD = 0, hD = 0, yD.length > 0 && (yD = []);
            else if (yD.length > 0 && !dD) {
              for (let DD = 0, JD = yD.length; DD < JD; DD++) yD[DD][mJ] = 0;
              yD = []
            }
          },
          BD = DD => {
            var JD = DD.length;
            JD < 16 ? IJ[bJ++] = 144 | JD : JD < 65536 ? (IJ[bJ++] = 220, IJ[bJ++] = JD >> 8, IJ[bJ++] = 255 & JD) : (IJ[bJ++] = 221, CJ.setUint32(bJ, JD), bJ += 4);
            for (let FD = 0; FD < JD; FD++) LD(DD[FD])
          },
          LD = DD => {
            bJ > ZJ && (IJ = ID(bJ));
            var FD, kD = typeof DD;
            if ("string" === kD) {
              let kD, sD = DD.length;
              if (TJ && sD >= 4 && sD < 4096) {
                if ((TJ.size += sD) > 21760) {
                  let DD, FD, kD = (TJ[0] ? 3 * TJ[0].length + TJ[1].length : 0) + 10;
                  bJ + kD > ZJ && (IJ = ID(bJ + kD)), TJ.position ? (FD = TJ, IJ[bJ] = 200, bJ += 3, IJ[bJ++] = 98, DD = bJ - JD, bJ += 4, NJ(JD, LD, 0), CJ.setUint16(DD + JD - 3, bJ - JD - DD)) : (IJ[bJ++] = 214, IJ[bJ++] = 98, DD = bJ - JD, bJ += 4), TJ = ["", ""], TJ.previous = FD, TJ.size = 0, TJ.position = DD
                }
                let FD = iJ.test(DD);
                return TJ[FD ? 0 : 1] += DD, IJ[bJ++] = 193, void LD(FD ? -sD : sD)
              }
              kD = sD < 32 ? 1 : sD < 256 ? 2 : sD < 65536 ? 3 : 5;
              let xD = 3 * sD;
              if (bJ + xD > ZJ && (IJ = ID(bJ + xD)), sD < 64 || !UD) {
                let JD, UD, xD, dD = bJ + kD;
                for (JD = 0; JD < sD; JD++) UD = DD.charCodeAt(JD), UD < 128 ? IJ[dD++] = UD : UD < 2048 ? (IJ[dD++] = UD >> 6 | 192, IJ[dD++] = 63 & UD | 128) : 55296 === (64512 & UD) && 56320 === (64512 & (xD = DD.charCodeAt(JD + 1))) ? (UD = 65536 + ((1023 & UD) << 10) + (1023 & xD), JD++, IJ[dD++] = UD >> 18 | 240, IJ[dD++] = UD >> 12 & 63 | 128, IJ[dD++] = UD >> 6 & 63 | 128, IJ[dD++] = 63 & UD | 128) : (IJ[dD++] = UD >> 12 | 224, IJ[dD++] = UD >> 6 & 63 | 128, IJ[dD++] = 63 & UD | 128);
                FD = dD - bJ - kD
              } else FD = UD(DD, bJ + kD);
              FD < 32 ? IJ[bJ++] = 160 | FD : FD < 256 ? (kD < 2 && IJ.copyWithin(bJ + 2, bJ + 1, bJ + 1 + FD), IJ[bJ++] = 217, IJ[bJ++] = FD) : FD < 65536 ? (kD < 3 && IJ.copyWithin(bJ + 3, bJ + 2, bJ + 2 + FD), IJ[bJ++] = 218, IJ[bJ++] = FD >> 8, IJ[bJ++] = 255 & FD) : (kD < 5 && IJ.copyWithin(bJ + 5, bJ + 3, bJ + 3 + FD), IJ[bJ++] = 219, CJ.setUint32(bJ, FD), bJ += 4), bJ += FD
            } else if ("number" === kD)
              if (DD >>> 0 === DD) DD < 32 || DD < 128 && !1 === this.useRecords || DD < 64 && !this.randomAccessStructure ? IJ[bJ++] = DD : DD < 256 ? (IJ[bJ++] = 204, IJ[bJ++] = DD) : DD < 65536 ? (IJ[bJ++] = 205, IJ[bJ++] = DD >> 8, IJ[bJ++] = 255 & DD) : (IJ[bJ++] = 206, CJ.setUint32(bJ, DD), bJ += 4);
              else if ((DD | 0) === DD) DD >= -32 ? IJ[bJ++] = 256 + DD : DD >= -128 ? (IJ[bJ++] = 208, IJ[bJ++] = DD + 256) : DD >= -32768 ? (IJ[bJ++] = 209, CJ.setInt16(bJ, DD), bJ += 2) : (IJ[bJ++] = 210, CJ.setInt32(bJ, DD), bJ += 4);
            else {
              let JD;
              if ((JD = this.useFloat32) > 0 && DD < 4294967296 && DD >= -2147483648) {
                let FD;
                if (IJ[bJ++] = 202, CJ.setFloat32(bJ, DD), JD < 4 || ((FD = DD * dJ[(127 & IJ[bJ]) << 1 | IJ[bJ + 1] >> 7]) | 0) === FD) return void(bJ += 4);
                bJ--
              }
              IJ[bJ++] = 203, CJ.setFloat64(bJ, DD), bJ += 8
            } else if ("object" === kD || "function" === kD)
              if (DD) {
                if (sD) {
                  let FD = sD.get(DD);
                  if (FD) {
                    if (!FD.id) {
                      let DD = sD.idsToInsert || (sD.idsToInsert = []);
                      FD.id = DD.push(FD)
                    }
                    return IJ[bJ++] = 214, IJ[bJ++] = 112, CJ.setUint32(bJ, FD.id), void(bJ += 4)
                  }
                  sD.set(DD, {
                    offset: bJ - JD
                  })
                }
                let UD = DD.constructor;
                if (UD === Object) qD(DD);
                else if (UD === Array) BD(DD);
                else if (UD === Map)
                  if (this.mapAsEmptyObject) IJ[bJ++] = 128;
                  else {
                    (FD = DD.size) < 16 ? IJ[bJ++] = 128 | FD : FD < 65536 ? (IJ[bJ++] = 222, IJ[bJ++] = FD >> 8, IJ[bJ++] = 255 & FD) : (IJ[bJ++] = 223, CJ.setUint32(bJ, FD), bJ += 4);
                    for (let [JD, FD] of DD) LD(JD), LD(FD)
                  }
                else {
                  for (let JD = 0, FD = hJ.length; JD < FD; JD++) {
                    if (DD instanceof rJ[JD]) {
                      let FD = hJ[JD];
                      if (FD.write) {
                        FD.type && (IJ[bJ++] = 212, IJ[bJ++] = FD.type, IJ[bJ++] = 0);
                        let JD = FD.write.call(this, DD);
                        return void(JD === DD ? Array.isArray(DD) ? BD(DD) : qD(DD) : LD(JD))
                      }
                      let kD, sD = IJ,
                        UD = CJ,
                        xD = bJ;
                      IJ = null;
                      try {
                        kD = FD.pack.call(this, DD, (DD => (IJ = sD, sD = null, bJ += DD, bJ > ZJ && ID(bJ), {
                          target: IJ,
                          targetView: CJ,
                          position: bJ - DD
                        })), LD)
                      } finally {
                        sD && (IJ = sD, CJ = UD, bJ = xD, ZJ = IJ.length - 10)
                      }
                      return void(kD && (kD.length + bJ > ZJ && ID(kD.length + bJ), bJ = MJ(kD, IJ, bJ, FD.type)))
                    }
                  }
                  if (Array.isArray(DD)) BD(DD);
                  else {
                    if (DD.toJSON) {
                      const JD = DD.toJSON();
                      if (JD !== DD) return LD(JD)
                    }
                    if ("function" === kD) return LD(this.writeFunction && this.writeFunction(DD));
                    qD(DD)
                  }
                }
              } else IJ[bJ++] = 192;
            else if ("boolean" === kD) IJ[bJ++] = DD ? 195 : 194;
            else if ("bigint" === kD) {
              if (DD < BigInt(1) << BigInt(63) && DD >= -(BigInt(1) << BigInt(63))) IJ[bJ++] = 211, CJ.setBigInt64(bJ, DD);
              else if (DD < BigInt(1) << BigInt(64) && DD > 0) IJ[bJ++] = 207, CJ.setBigUint64(bJ, DD);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return LD(DD.toString());
                  if (this.useBigIntExtension && DD < BigInt(2) ** BigInt(1023) && DD > -(BigInt(2) ** BigInt(1023))) {
                    IJ[bJ++] = 199, bJ++, IJ[bJ++] = 66;
                    let JD, FD = [];
                    do {
                      let kD = DD & BigInt(255);
                      JD = (kD & BigInt(128)) === (DD < BigInt(0) ? BigInt(128) : BigInt(0)), FD.push(kD), DD >>= BigInt(8)
                    } while (DD !== BigInt(0) && DD !== BigInt(-1) || !JD);
                    IJ[bJ - 2] = FD.length;
                    for (let DD = FD.length; DD > 0;) IJ[bJ++] = Number(FD[--DD]);
                    return
                  }
                  throw new RangeError(DD + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                IJ[bJ++] = 203, CJ.setFloat64(bJ, Number(DD))
              }
              bJ += 8
            } else {
              if ("undefined" !== kD) throw new Error("Unknown type: " + kD);
              this.encodeUndefinedAsNil ? IJ[bJ++] = 192 : (IJ[bJ++] = 212, IJ[bJ++] = 0, IJ[bJ++] = 0)
            }
          },
          SD = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? DD => {
            let JD;
            if (this.skipValues) {
              JD = [];
              for (let FD in DD) "function" === typeof DD.hasOwnProperty && !DD.hasOwnProperty(FD) || this.skipValues.includes(DD[FD]) || JD.push(FD)
            } else JD = Object.keys(DD);
            let FD, kD = JD.length;
            if (kD < 16 ? IJ[bJ++] = 128 | kD : kD < 65536 ? (IJ[bJ++] = 222, IJ[bJ++] = kD >> 8, IJ[bJ++] = 255 & kD) : (IJ[bJ++] = 223, CJ.setUint32(bJ, kD), bJ += 4), this.coercibleKeyAsNumber)
              for (let sD = 0; sD < kD; sD++) {
                FD = JD[sD];
                let kD = Number(FD);
                LD(isNaN(kD) ? FD : kD), LD(DD[FD])
              } else
                for (let sD = 0; sD < kD; sD++) LD(FD = JD[sD]), LD(DD[FD])
          } : DD => {
            IJ[bJ++] = 222;
            let FD = bJ - JD;
            bJ += 2;
            let kD = 0;
            for (let JD in DD)("function" !== typeof DD.hasOwnProperty || DD.hasOwnProperty(JD)) && (LD(JD), LD(DD[JD]), kD++);
            if (kD > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            IJ[FD++ + JD] = kD >> 8, IJ[FD + JD] = 255 & kD
          },
          fD = !1 === this.useRecords ? SD : DD.progressiveRecords && !jD ? DD => {
            let FD, sD, UD = kD.transitions || (kD.transitions = Object.create(null)),
              xD = bJ++ - JD;
            for (let dD in DD)
              if ("function" !== typeof DD.hasOwnProperty || DD.hasOwnProperty(dD)) {
                if (FD = UD[dD], FD) UD = FD;
                else {
                  let uD = Object.keys(DD),
                    pD = UD;
                  UD = kD.transitions;
                  let zD = 0;
                  for (let DD = 0, JD = uD.length; DD < JD; DD++) {
                    let JD = uD[DD];
                    FD = UD[JD], FD || (FD = UD[JD] = Object.create(null), zD++), UD = FD
                  }
                  xD + JD + 1 == bJ ? (bJ--, cD(UD, uD, zD)) : CD(UD, uD, xD, zD), sD = !0, UD = pD[dD]
                }
                LD(DD[dD])
              } if (!sD) {
              let FD = UD[mJ];
              FD ? IJ[xD + JD] = FD : CD(UD, Object.keys(DD), xD, 0)
            }
          } : DD => {
            let JD, FD = kD.transitions || (kD.transitions = Object.create(null)),
              sD = 0;
            for (let kD in DD)("function" !== typeof DD.hasOwnProperty || DD.hasOwnProperty(kD)) && (JD = FD[kD], JD || (JD = FD[kD] = Object.create(null), sD++), FD = JD);
            let UD = FD[mJ];
            UD ? UD >= 96 && jD ? (IJ[bJ++] = 96 + (31 & (UD -= 96)), IJ[bJ++] = UD >> 5) : IJ[bJ++] = UD : cD(FD, FD.__keys__ || Object.keys(DD), sD);
            for (let kD in DD)("function" !== typeof DD.hasOwnProperty || DD.hasOwnProperty(kD)) && LD(DD[kD])
          },
          nD = "function" == typeof this.useRecords && this.useRecords,
          qD = nD ? DD => {
            nD(DD) ? fD(DD) : SD(DD)
          } : fD,
          ID = DD => {
            let FD;
            if (DD > 16777216) {
              if (DD - JD > qJ) throw new Error("Packed buffer would be larger than maximum buffer size");
              FD = Math.min(qJ, 4096 * Math.round(Math.max((DD - JD) * (DD > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else FD = 1 + (Math.max(DD - JD << 2, IJ.length - 1) >> 12) << 12;
            let kD = new fJ(FD);
            return CJ = kD.dataView || (kD.dataView = new DataView(kD.buffer, 0, FD)), DD = Math.min(DD, IJ.length), IJ.copy ? IJ.copy(kD, 0, JD, DD) : kD.set(IJ.slice(JD, DD)), bJ -= JD, JD = 0, ZJ = kD.length - 10, IJ = kD
          },
          cD = (DD, JD, sD) => {
            let UD = kD.nextId;
            UD || (UD = 64), UD < tD && this.shouldShareStructure && !this.shouldShareStructure(JD) ? (UD = kD.nextOwnId, UD < eD || (UD = tD), kD.nextOwnId = UD + 1) : (UD >= eD && (UD = tD), kD.nextId = UD + 1);
            let xD = JD.highByte = UD >= 96 && jD ? UD - 96 >> 5 : -1;
            DD[mJ] = UD, DD.__keys__ = JD, kD[UD - 64] = JD, UD < tD ? (JD.isShared = !0, kD.sharedLength = UD - 63, FD = !0, xD >= 0 ? (IJ[bJ++] = 96 + (31 & UD), IJ[bJ++] = xD) : IJ[bJ++] = UD) : (xD >= 0 ? (IJ[bJ++] = 213, IJ[bJ++] = 114, IJ[bJ++] = 96 + (31 & UD), IJ[bJ++] = xD) : (IJ[bJ++] = 212, IJ[bJ++] = 114, IJ[bJ++] = UD), sD && (hD += rD * sD), yD.length >= zD && (yD.shift()[mJ] = 0), yD.push(DD), LD(JD))
          },
          CD = (DD, FD, kD, sD) => {
            let UD = IJ,
              xD = bJ,
              dD = ZJ,
              uD = JD;
            IJ = cJ, bJ = 0, JD = 0, IJ || (cJ = IJ = new fJ(8192)), ZJ = IJ.length - 10, cD(DD, FD, sD), cJ = IJ;
            let pD = bJ;
            if (IJ = UD, bJ = xD, ZJ = dD, JD = uD, pD > 1) {
              let DD = bJ + pD - 1;
              DD > ZJ && ID(DD);
              let FD = kD + JD;
              IJ.copyWithin(FD + pD, FD + 1, bJ), IJ.set(cJ.slice(0, pD), FD), bJ = DD
            } else IJ[kD + JD] = cJ[0]
          },
          ZD = DD => {
            let sD = VJ(DD, IJ, JD, bJ, kD, ID, ((DD, JD, kD) => {
              if (kD) return FD = !0;
              bJ = JD;
              let sD = IJ;
              return LD(DD), GD(), sD !== IJ ? {
                position: bJ,
                targetView: CJ,
                target: IJ
              } : bJ
            }), this);
            if (0 === sD) return qD(DD);
            bJ = sD
          }
      }
      useBuffer(DD) {
        IJ = DD, CJ = IJ.dataView || (IJ.dataView = new DataView(IJ.buffer, IJ.byteOffset, IJ.byteLength)), bJ = 0
      }
      set position(DD) {
        bJ = DD
      }
      get position() {
        return bJ
      }
      set buffer(DD) {
        IJ = DD
      }
      get buffer() {
        return IJ
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function EJ(DD, JD, FD, kD) {
      let sD = DD.byteLength;
      if (sD + 1 < 256) {
        var {
          target: UD,
          position: xD
        } = FD(4 + sD);
        UD[xD++] = 199, UD[xD++] = sD + 1
      } else if (sD + 1 < 65536) {
        var {
          target: UD,
          position: xD
        } = FD(5 + sD);
        UD[xD++] = 200, UD[xD++] = sD + 1 >> 8, UD[xD++] = sD + 1 & 255
      } else {
        var {
          target: UD,
          position: xD,
          targetView: dD
        } = FD(7 + sD);
        UD[xD++] = 201, dD.setUint32(xD, sD + 1), xD += 4
      }
      UD[xD++] = 116, UD[xD++] = JD, DD.buffer || (DD = new Uint8Array(DD)), UD.set(new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength), xD)
    }

    function YJ(DD, JD) {
      let FD = DD.byteLength;
      var kD, sD;
      if (FD < 256) {
        var {
          target: kD,
          position: sD
        } = JD(FD + 2);
        kD[sD++] = 196, kD[sD++] = FD
      } else if (FD < 65536) {
        var {
          target: kD,
          position: sD
        } = JD(FD + 3);
        kD[sD++] = 197, kD[sD++] = FD >> 8, kD[sD++] = 255 & FD
      } else {
        var {
          target: kD,
          position: sD,
          targetView: UD
        } = JD(FD + 5);
        kD[sD++] = 198, UD.setUint32(sD, FD), sD += 4
      }
      kD.set(DD, sD)
    }

    function MJ(DD, JD, FD, kD) {
      let sD = DD.length;
      switch (sD) {
        case 1:
          JD[FD++] = 212;
          break;
        case 2:
          JD[FD++] = 213;
          break;
        case 4:
          JD[FD++] = 214;
          break;
        case 8:
          JD[FD++] = 215;
          break;
        case 16:
          JD[FD++] = 216;
          break;
        default:
          sD < 256 ? (JD[FD++] = 199, JD[FD++] = sD) : sD < 65536 ? (JD[FD++] = 200, JD[FD++] = sD >> 8, JD[FD++] = 255 & sD) : (JD[FD++] = 201, JD[FD++] = sD >> 24, JD[FD++] = sD >> 16 & 255, JD[FD++] = sD >> 8 & 255, JD[FD++] = 255 & sD)
      }
      return JD[FD++] = kD, JD.set(DD, FD), FD += sD
    }

    function NJ(DD, JD, FD) {
      if (TJ.length > 0) {
        CJ.setUint32(TJ.position + DD, bJ + FD - TJ.position - DD), TJ.stringsPosition = bJ - DD;
        let kD = TJ;
        TJ = null, JD(kD[0]), JD(kD[1])
      }
    }

    function aJ(DD) {
      if (DD.Class) {
        if (!DD.pack && !DD.write) throw new Error("Extension has no pack or write function");
        if (DD.pack && !DD.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        rJ.unshift(DD.Class), hJ.unshift(DD)
      }! function(DD) {
        DD.unpack ? BD[DD.type] = DD.unpack : BD[DD.type] = DD
      }(DD)
    }

    function RJ(DD, JD) {
      return DD.isCompatible = DD => {
        let FD = !DD || (JD.lastNamedStructuresLength || 0) === DD.length;
        return FD || JD._mergeStructures(DD), FD
      }, DD
    }
    rJ = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, SD], hJ = [{
      pack(DD, JD, FD) {
        let kD = DD.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === DD.getMilliseconds()) && kD >= 0 && kD < 4294967296) {
          let {
            target: DD,
            targetView: FD,
            position: sD
          } = JD(6);
          DD[sD++] = 214, DD[sD++] = 255, FD.setUint32(sD, kD)
        } else if (kD > 0 && kD < 4294967296) {
          let {
            target: FD,
            targetView: sD,
            position: UD
          } = JD(10);
          FD[UD++] = 215, FD[UD++] = 255, sD.setUint32(UD, 4e6 * DD.getMilliseconds() + (kD / 1e3 / 4294967296 | 0)), sD.setUint32(UD + 4, kD)
        } else if (isNaN(kD)) {
          if (this.onInvalidDate) return JD(0), FD(this.onInvalidDate());
          let {
            target: DD,
            targetView: kD,
            position: sD
          } = JD(3);
          DD[sD++] = 212, DD[sD++] = 255, DD[sD++] = 255
        } else {
          let {
            target: FD,
            targetView: sD,
            position: UD
          } = JD(15);
          FD[UD++] = 199, FD[UD++] = 12, FD[UD++] = 255, sD.setUint32(UD, 1e6 * DD.getMilliseconds()), sD.setBigInt64(UD + 4, BigInt(Math.floor(kD)))
        }
      }
    }, {
      pack(DD, JD, FD) {
        if (this.setAsEmptyObject) return JD(0), FD({});
        let kD = Array.from(DD),
          {
            target: sD,
            position: UD
          } = JD(this.moreTypes ? 3 : 0);
        this.moreTypes && (sD[UD++] = 212, sD[UD++] = 115, sD[UD++] = 0), FD(kD)
      }
    }, {
      pack(DD, JD, FD) {
        let {
          target: kD,
          position: sD
        } = JD(this.moreTypes ? 3 : 0);
        this.moreTypes && (kD[sD++] = 212, kD[sD++] = 101, kD[sD++] = 0), FD([DD.name, DD.message, DD.cause])
      }
    }, {
      pack(DD, JD, FD) {
        let {
          target: kD,
          position: sD
        } = JD(this.moreTypes ? 3 : 0);
        this.moreTypes && (kD[sD++] = 212, kD[sD++] = 120, kD[sD++] = 0), FD([DD.source, DD.flags])
      }
    }, {
      pack(DD, JD) {
        this.moreTypes ? EJ(DD, 16, JD) : YJ(SJ ? Buffer.from(DD) : new Uint8Array(DD), JD)
      }
    }, {
      pack(DD, JD) {
        let FD = DD.constructor;
        FD !== nJ && this.moreTypes ? EJ(DD, FJ.indexOf(FD.name), JD) : YJ(DD, JD)
      }
    }, {
      pack(DD, JD) {
        let {
          target: FD,
          position: kD
        } = JD(1);
        FD[kD] = 193
      }
    }];
    let HJ = new KJ({
      useRecords: !1
    });
    const oJ = HJ.pack,
      gJ = HJ.pack,
      vJ = KJ,
      {
        NEVER: PJ,
        ALWAYS: lJ,
        DECIMAL_ROUND: OJ,
        DECIMAL_FIT: QJ
      } = eJ,
      XJ = 512,
      wJ = 1024,
      WJ = 2048;
    const AJ = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!DD || "object" !== typeof DD) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const FD = new ZD(JD);
        let kD;
        const sD = DD => {
          let JD;
          kD && (DD = Buffer.concat([kD, DD]), kD = void 0);
          try {
            JD = FD.unpackMultiple(DD)
          } catch (sD) {
            if (!sD.incomplete) throw sD;
            kD = DD.slice(sD.lastPosition), JD = sD.values
          }
          return JD
        };
        return "function" === typeof DD[Symbol.iterator] ? function*() {
          for (const JD of DD) yield* sD(JD)
        }() : "function" === typeof DD[Symbol.asyncIterator] ? async function*() {
          for await (const JD of DD) yield* sD(JD)
        }(): void 0
      },
      DF = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (DD && "object" === typeof DD) {
          if ("function" === typeof DD[Symbol.iterator]) return function*(DD, JD) {
            const FD = new KJ(JD);
            for (const kD of DD) yield FD.pack(kD)
          }(DD, JD);
          if ("function" === typeof DD.then || "function" === typeof DD[Symbol.asyncIterator]) return async function*(DD, JD) {
            const FD = new KJ(JD);
            for await (const kD of DD) yield FD.pack(kD)
          }(DD, JD);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      JF = !1,
      FF = !0
  },
  12519: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      $changes: () => hD,
      $childType: () => rD,
      $decoder: () => zD,
      $deleteByIndex: () => eD,
      $encoder: () => pD,
      $filter: () => jD,
      $getByIndex: () => tD,
      $numFields: () => CD,
      $refId: () => dD,
      $track: () => uD,
      $values: () => fD,
      ArraySchema: () => Fk,
      Callbacks: () => ss,
      ChangeTree: () => bF,
      CollectionSchema: () => Uk,
      Decoder: () => Qk,
      Encoder: () => vk,
      FieldBuilder: () => uk,
      MapSchema: () => sk,
      Metadata: () => OJ,
      OPERATION: () => sD,
      Reflection: () => Ak,
      ReflectionField: () => wk,
      ReflectionType: () => Wk,
      Root: () => Tk,
      Schema: () => Vk,
      SetSchema: () => xk,
      StateCallbackStrategy: () => ks,
      StateView: () => Yk,
      StreamSchema: () => dk,
      TypeContext: () => RJ,
      createPool: () => xs,
      decode: () => LJ,
      decodeKeyValueOperation: () => XF,
      decodeSchemaOperation: () => QF,
      defineCustomTypes: () => qJ,
      defineTypes: () => ck,
      deprecated: () => qk,
      dumpChanges: () => Zk,
      encode: () => JJ,
      encodeArray: () => NF,
      encodeIndexedEntry: () => YF,
      encodeKeyValueOperation: () => MF,
      encodeMapEntry: () => EF,
      encodeSchemaOperation: () => KF,
      ut: () => hk,
      fullStateOnly: () => Lk,
      getDecoderStateCallbacks: () => Ds,
      getEncodeDescriptor: () => DF,
      getRawChangesCallback: () => Fs,
      isBuilder: () => pk,
      patchOnly: () => Bk,
      registerType: () => nJ,
      schema: () => Ck,
      t: () => ek,
      type: () => Sk,
      unreliable: () => Gk,
      view: () => rk
    });
    const kD = 255;
    var sD;

    function UD(DD) {
      Object.defineProperty(DD, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(DD) {
      DD[DD.ADD = 128] = "ADD", DD[DD.REPLACE = 0] = "REPLACE", DD[DD.DELETE = 64] = "DELETE", DD[DD.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", DD[DD.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", DD[DD.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", DD[DD.CLEAR = 10] = "CLEAR", DD[DD.REVERSE = 15] = "REVERSE", DD[DD.MOVE = 32] = "MOVE", DD[DD.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", DD[DD.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(sD || (sD = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const xD = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const DD = "colyseus.symbolRegistry",
        JD = xD[DD] || (xD[DD] = Object.create(null));
      Symbol.for = function(DD) {
        return JD[DD] || (JD[DD] = Symbol(DD))
      }, Symbol.keyFor = function(DD) {
        for (const FD in JD)
          if (JD[FD] === DD) return FD
      }
    }
    const dD = Symbol.for("$refId"),
      uD = "~track",
      pD = "~encoder",
      zD = "~decoder",
      jD = "~filter",
      tD = "~getByIndex",
      eD = "~deleteByIndex",
      yD = "~resyncPrune",
      hD = Symbol.for("$changes"),
      rD = Symbol.for("$childType"),
      GD = Symbol.for("$proxyTarget"),
      BD = "~onEncodeEnd",
      LD = "~reset",
      SD = "~onDecodeEnd",
      fD = Symbol.for("$values"),
      nD = "~builder",
      qD = "~descriptors",
      ID = "~__encodeDescriptor",
      cD = "~encoders",
      CD = "~__numFields",
      ZD = "~__refTypeFieldIndexes",
      VD = "~__viewFieldIndexes",
      bD = "$__fieldIndexesByViewTag",
      TD = "~__unreliableFieldIndexes",
      iD = "~__patchOnlyFieldIndexes",
      mD = "~__fullSyncSkipIndexes",
      KD = "~__fullStateOnlyFieldIndexes",
      ED = "~__streamFieldIndexes",
      YD = "~__streamPriorities";
    let MD;
    try {
      MD = new TextEncoder
    } catch (ds) {}
    const ND = new ArrayBuffer(8),
      aD = new Int32Array(ND),
      RD = new Float32Array(ND),
      HD = new Float64Array(ND),
      oD = new BigInt64Array(ND),
      gD = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(DD, JD) {
        for (var FD = 0, kD = 0, sD = 0, UD = DD.length; sD < UD; sD++)(FD = DD.charCodeAt(sD)) < 128 ? kD += 1 : FD < 2048 ? kD += 2 : FD < 55296 || FD >= 57344 ? kD += 3 : (sD++, kD += 4);
        return kD
      };

    function vD(DD, JD, FD) {
      for (var kD = 0, sD = 0, UD = JD.length; sD < UD; sD++)(kD = JD.charCodeAt(sD)) < 128 ? DD[FD.offset++] = kD : kD < 2048 ? (DD[FD.offset] = 192 | kD >> 6, DD[FD.offset + 1] = 128 | 63 & kD, FD.offset += 2) : kD < 55296 || kD >= 57344 ? (DD[FD.offset] = 224 | kD >> 12, DD[FD.offset + 1] = 128 | kD >> 6 & 63, DD[FD.offset + 2] = 128 | 63 & kD, FD.offset += 3) : (sD++, kD = 65536 + ((1023 & kD) << 10 | 1023 & JD.charCodeAt(sD)), DD[FD.offset] = 240 | kD >> 18, DD[FD.offset + 1] = 128 | kD >> 12 & 63, DD[FD.offset + 2] = 128 | kD >> 6 & 63, DD[FD.offset + 3] = 128 | 63 & kD, FD.offset += 4)
    }

    function PD(DD, JD, FD) {
      DD[FD.offset++] = 255 & JD
    }

    function lD(DD, JD, FD) {
      DD[FD.offset++] = 255 & JD, DD[FD.offset++] = JD >> 8 & 255
    }

    function OD(DD, JD, FD) {
      DD[FD.offset++] = 255 & JD, DD[FD.offset++] = JD >> 8 & 255
    }

    function QD(DD, JD, FD) {
      DD[FD.offset++] = 255 & JD, DD[FD.offset++] = JD >> 8 & 255, DD[FD.offset++] = JD >> 16 & 255, DD[FD.offset++] = JD >> 24 & 255
    }

    function XD(DD, JD, FD) {
      const kD = JD >> 24,
        sD = JD >> 16,
        UD = JD >> 8,
        xD = JD;
      DD[FD.offset++] = 255 & xD, DD[FD.offset++] = 255 & UD, DD[FD.offset++] = 255 & sD, DD[FD.offset++] = 255 & kD
    }

    function wD(DD, JD, FD) {
      const kD = Math.floor(JD / Math.pow(2, 32));
      XD(DD, JD >>> 0, FD), XD(DD, kD, FD)
    }

    function WD(DD, JD, FD) {
      const kD = JD / Math.pow(2, 32) | 0;
      XD(DD, JD >>> 0, FD), XD(DD, kD, FD)
    }

    function AD(DD, JD, FD) {
      RD[0] = JD, QD(DD, aD[0], FD)
    }

    function DJ(DD, JD, FD) {
      HD[0] = JD, QD(DD, aD[0], FD), QD(DD, aD[1], FD)
    }
    const JJ = {
        int8: PD,
        uint8: function(DD, JD, FD) {
          DD[FD.offset++] = 255 & JD
        },
        int16: lD,
        uint16: OD,
        int32: QD,
        uint32: XD,
        int64: wD,
        uint64: WD,
        bigint64: function(DD, JD, FD) {
          oD[0] = BigInt.asIntN(64, JD), QD(DD, aD[0], FD), QD(DD, aD[1], FD)
        },
        biguint64: function(DD, JD, FD) {
          oD[0] = BigInt.asIntN(64, JD), QD(DD, aD[0], FD), QD(DD, aD[1], FD)
        },
        float32: AD,
        float64: DJ,
        boolean: function(DD, JD, FD) {
          DD[FD.offset++] = JD ? 1 : 0
        },
        string: function(DD, JD, FD) {
          JD || (JD = "");
          let kD = gD(JD, "utf8"),
            sD = 0;
          if (kD < 32) DD[FD.offset++] = 160 | kD, sD = 1;
          else if (kD < 256) DD[FD.offset++] = 217, DD[FD.offset++] = kD, sD = 2;
          else if (kD < 65536) DD[FD.offset++] = 218, OD(DD, kD, FD), sD = 3;
          else {
            if (!(kD < 4294967296)) throw new Error("String too long");
            DD[FD.offset++] = 219, XD(DD, kD, FD), sD = 5
          }
          return vD(DD, JD, FD), sD + kD
        },
        number: function DD(JD, FD, kD) {
          return isNaN(FD) ? DD(JD, 0, kD) : isFinite(FD) ? FD !== (0 | FD) ? Math.abs(FD) <= 34028235e31 && (RD[0] = FD, Math.abs(Math.abs(RD[0]) - Math.abs(FD)) < 1e-4) ? (JD[kD.offset++] = 202, AD(JD, FD, kD), 5) : (JD[kD.offset++] = 203, DJ(JD, FD, kD), 9) : FD >= 0 ? FD < 128 ? (JD[kD.offset++] = 255 & FD, 1) : FD < 256 ? (JD[kD.offset++] = 204, JD[kD.offset++] = 255 & FD, 2) : FD < 65536 ? (JD[kD.offset++] = 205, OD(JD, FD, kD), 3) : FD < 4294967296 ? (JD[kD.offset++] = 206, XD(JD, FD, kD), 5) : (JD[kD.offset++] = 207, WD(JD, FD, kD), 9) : FD >= -32 ? (JD[kD.offset++] = 224 | FD + 32, 1) : FD >= -128 ? (JD[kD.offset++] = 208, PD(JD, FD, kD), 2) : FD >= -32768 ? (JD[kD.offset++] = 209, lD(JD, FD, kD), 3) : FD >= -2147483648 ? (JD[kD.offset++] = 210, QD(JD, FD, kD), 5) : (JD[kD.offset++] = 211, wD(JD, FD, kD), 9) : DD(JD, FD > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, kD)
        },
        utf8Write: vD,
        utf8Length: gD
      },
      FJ = new ArrayBuffer(8),
      kJ = new Int32Array(FJ),
      sJ = new Float32Array(FJ),
      UJ = new Float64Array(FJ),
      xJ = new BigUint64Array(FJ),
      dJ = new BigInt64Array(FJ);

    function uJ(DD, JD, FD) {
      FD > DD.length - JD.offset && (FD = DD.length - JD.offset);
      for (var kD = "", sD = 0, UD = JD.offset, xD = JD.offset + FD; UD < xD; UD++) {
        var dD = DD[UD];
        if (0 !== (128 & dD))
          if (192 !== (224 & dD))
            if (224 !== (240 & dD)) {
              if (240 !== (248 & dD)) {
                console.error("decode.utf8Read(): Invalid byte " + dD + " at offset " + UD + ". Skip to end of string: " + (JD.offset + FD));
                break
              }(sD = (7 & dD) << 18 | (63 & DD[++UD]) << 12 | (63 & DD[++UD]) << 6 | 63 & DD[++UD]) >= 65536 ? (sD -= 65536, kD += String.fromCharCode(55296 + (sD >>> 10), 56320 + (1023 & sD))) : kD += String.fromCharCode(sD)
            } else kD += String.fromCharCode((15 & dD) << 12 | (63 & DD[++UD]) << 6 | 63 & DD[++UD]);
        else kD += String.fromCharCode((31 & dD) << 6 | 63 & DD[++UD]);
        else kD += String.fromCharCode(dD)
      }
      return JD.offset += FD, kD
    }

    function pJ(DD, JD) {
      return zJ(DD, JD) << 24 >> 24
    }

    function zJ(DD, JD) {
      return DD[JD.offset++]
    }

    function jJ(DD, JD) {
      return tJ(DD, JD) << 16 >> 16
    }

    function tJ(DD, JD) {
      return DD[JD.offset++] | DD[JD.offset++] << 8
    }

    function eJ(DD, JD) {
      return DD[JD.offset++] | DD[JD.offset++] << 8 | DD[JD.offset++] << 16 | DD[JD.offset++] << 24
    }

    function yJ(DD, JD) {
      return eJ(DD, JD) >>> 0
    }

    function hJ(DD, JD) {
      return kJ[0] = eJ(DD, JD), sJ[0]
    }

    function rJ(DD, JD) {
      return kJ[0] = eJ(DD, JD), kJ[1] = eJ(DD, JD), UJ[0]
    }

    function GJ(DD, JD) {
      const FD = yJ(DD, JD);
      return eJ(DD, JD) * Math.pow(2, 32) + FD
    }

    function BJ(DD, JD) {
      const FD = yJ(DD, JD);
      return yJ(DD, JD) * Math.pow(2, 32) + FD
    }
    const LJ = {
        utf8Read: uJ,
        int8: pJ,
        uint8: zJ,
        int16: jJ,
        uint16: tJ,
        int32: eJ,
        uint32: yJ,
        float32: hJ,
        float64: rJ,
        int64: GJ,
        uint64: BJ,
        bigint64: function(DD, JD) {
          return kJ[0] = eJ(DD, JD), kJ[1] = eJ(DD, JD), dJ[0]
        },
        biguint64: function(DD, JD) {
          return kJ[0] = eJ(DD, JD), kJ[1] = eJ(DD, JD), xJ[0]
        },
        boolean: function(DD, JD) {
          return zJ(DD, JD) > 0
        },
        string: function(DD, JD) {
          const FD = DD[JD.offset++];
          let kD;
          return FD < 192 ? kD = 31 & FD : 217 === FD ? kD = zJ(DD, JD) : 218 === FD ? kD = tJ(DD, JD) : 219 === FD && (kD = yJ(DD, JD)), uJ(DD, JD, kD)
        },
        number: function(DD, JD) {
          const FD = DD[JD.offset++];
          return FD < 128 ? FD : 202 === FD ? hJ(DD, JD) : 203 === FD ? rJ(DD, JD) : 204 === FD ? zJ(DD, JD) : 205 === FD ? tJ(DD, JD) : 206 === FD ? yJ(DD, JD) : 207 === FD ? BJ(DD, JD) : 208 === FD ? pJ(DD, JD) : 209 === FD ? jJ(DD, JD) : 210 === FD ? eJ(DD, JD) : 211 === FD ? GJ(DD, JD) : FD > 223 ? -1 * (255 - FD + 1) : void 0
        },
        stringCheck: function(DD, JD) {
          const FD = DD[JD.offset];
          return FD < 192 && FD > 160 || 217 === FD || 218 === FD || 219 === FD
        }
      },
      SJ = {},
      fJ = new Map;

    function nJ(DD, JD) {
      JD.constructor && (Object.prototype.hasOwnProperty.call(JD, "constructor") && null == JD.constructor[Symbol.metadata] && UD(JD.constructor), fJ.set(JD.constructor, DD), SJ[DD] = JD), JD.encode && (JJ[DD] = JD.encode), JD.decode && (LJ[DD] = JD.decode)
    }

    function qJ(DD) {
      for (const JD in DD) nJ(JD, DD[JD]);
      return DD => Sk(DD)
    }
    const IJ = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function cJ() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function CJ(DD) {
      return DD._stream ??= cJ()
    }

    function ZJ(DD, JD, FD) {
      0 === JD.activeViews.size && CJ(DD).broadcastPending.add(FD)
    }

    function VJ(DD, JD, FD, kD) {
      const UD = DD._stream;
      if (void 0 === UD) return !0;
      let xD = !1;
      return UD.broadcastPending.delete(kD) ? xD = !0 : UD.sentBroadcast.delete(kD) && UD.broadcastDeletes.add(kD), JD.forEachActiveView((DD => {
        const JD = UD.pendingByView.get(DD.id);
        if (JD?.has(kD)) return JD.delete(kD), void(xD = !0);
        const dD = UD.sentByView.get(DD.id);
        if (dD?.has(kD)) {
          dD.delete(kD);
          let JD = DD.changes.get(FD);
          void 0 === JD && (JD = new Map, DD.changes.set(FD, JD)), JD.set(kD, sD.DELETE)
        }
      })), xD
    }

    function bJ(DD, JD) {
      const FD = DD._stream?.pendingByView;
      if (void 0 === FD) return !1;
      for (const [kD, sD] of FD)
        if (sD.size > 0 && void 0 !== JD.activeViews.get(kD)?.deref()) return !0;
      return !1
    }

    function TJ(DD) {
      const JD = DD._stream;
      return void 0 !== JD && (JD.broadcastPending.size > 0 || JD.broadcastDeletes.size > 0)
    }

    function iJ(DD, JD, FD) {
      const kD = CJ(DD);
      let sD = kD.pendingByView.get(JD);
      void 0 === sD && (sD = new Set, kD.pendingByView.set(JD, sD)), sD.add(FD)
    }

    function mJ(DD, JD) {
      const FD = DD._stream;
      void 0 !== FD && (FD.pendingByView.delete(JD), FD.sentByView.delete(JD), FD.priorityByView?.delete(JD))
    }
    const KJ = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function EJ(DD) {
      if (null == DD || "object" !== typeof DD) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: JD,
        max: FD
      } = DD;
      if ("number" !== typeof JD || "number" !== typeof FD || !(FD > JD) || !Number.isFinite(JD) || !Number.isFinite(FD)) throw new Error(`t.quantized(): require finite min < max (got min=${JD}, max=${FD}).`);
      const kD = DD.bits ?? 16;
      if (8 !== kD && 16 !== kD && 32 !== kD) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${kD}).`);
      const sD = DD.mode ?? "clamp";
      if ("clamp" !== sD && "wrap" !== sD) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(sD)}).`);
      const UD = "wrap" === sD,
        xD = Math.pow(2, kD);
      return {
        min: JD,
        max: FD,
        bits: kD,
        wrap: UD,
        wire: KJ[kD],
        range: FD - JD,
        span: UD ? xD : JD === -FD ? xD - 2 : xD - 1
      }
    }

    function YJ(DD) {
      return null !== DD && "object" === typeof DD && void 0 !== DD.quantized
    }

    function MJ(DD, JD) {
      if (DD.wrap) {
        if (!Number.isFinite(JD)) return 0;
        const FD = DD.range;
        let kD = (JD - DD.min) % FD;
        kD < 0 && (kD += FD);
        const sD = DD.span;
        return Math.floor(kD / FD * sD + .5) % sD
      }
      if (JD !== JD) return 0;
      const FD = JD < DD.min ? DD.min : JD > DD.max ? DD.max : JD;
      return Math.floor((FD - DD.min) / DD.range * DD.span + .5)
    }

    function NJ(DD, JD) {
      return DD.min + JD / DD.span * DD.range
    }

    function aJ(DD) {
      const JD = JJ[DD.wire];
      return (FD, kD, sD) => JD(FD, MJ(DD, kD), sD)
    }
    class RJ {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(DD) {
        const JD = Object.getPrototypeOf(DD);
        if (JD !== Vk) {
          let FD = RJ.inheritedTypes.get(JD);
          FD || (FD = new Set, RJ.inheritedTypes.set(JD, FD)), FD.add(DD)
        }
      }
      static cache(DD) {
        let JD = RJ.cachedContexts.get(DD);
        return JD || (JD = new RJ(DD), RJ.cachedContexts.set(DD, JD)), JD
      }
      constructor(DD) {
        DD && this.discoverTypes(DD)
      }
      has(DD) {
        return this.schemas.has(DD)
      }
      get(DD) {
        return this.types[DD]
      }
      add(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(DD) && (this.types[JD] = DD, null == DD[Symbol.metadata] && OJ.initialize(DD), this.schemas.set(DD, JD), !0)
      }
      getTypeId(DD) {
        return this.schemas.get(DD)
      }
      discoverTypes(DD) {
        if (!this.add(DD)) return;
        RJ.inheritedTypes.get(DD)?.forEach((DD => {
          this.discoverTypes(DD)
        }));
        let JD = DD;
        for (;
          (JD = Object.getPrototypeOf(JD)) && JD !== Vk && JD !== Function.prototype;) this.discoverTypes(JD);
        const FD = DD[Symbol.metadata];
        (FD[VD] || FD[ED]) && (this.hasFilters = !0);
        for (const kD in FD) {
          const DD = FD[kD].type;
          if ("string" !== typeof DD && !YJ(DD))
            if ("function" === typeof DD) this.discoverTypes(DD);
            else {
              const JD = Object.values(DD)[0];
              if ("string" === typeof JD) continue;
              this.discoverTypes(JD)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function HJ(DD) {
      const JD = gJ(DD);
      return JD ? {
        complexTypeKlass: SJ[JD],
        childType: DD[JD]
      } : {
        complexTypeKlass: !1,
        childType: DD
      }
    }

    function oJ(DD, JD) {
      const FD = vJ(DD),
        kD = gJ(FD),
        sD = kD && gJ(FD[kD]);
      if (sD) throw new Error(`${JD?`${JD}: `:""}@colyseus/schema: nested collections are not supported ("${kD}" of "${sD}"). Collections can only hold primitive types or Schema classes, wrap the inner ${sD} in a Schema class.`);
      return FD
    }

    function gJ(DD) {
      return "object" === typeof DD && null !== DD ? Object.keys(DD).find((DD => void 0 !== SJ[DD])) : void 0
    }

    function vJ(DD) {
      if ("object" !== typeof DD || null === DD) return DD;
      if (Array.isArray(DD)) return {
        array: vJ(DD[0])
      };
      const JD = function(DD) {
        const JD = Object.keys(DD),
          FD = JD.filter((DD => /\d+/.test(DD)));
        if (FD.length > 0 && FD.length === JD.length / 2 && DD[DD[FD[0]]] == FD[0]) return "number";
        if (JD.length > 0 && JD.every((JD => DD[JD] === JD))) return "string"
      }(DD);
      if (JD) return JD;
      if (YJ(DD)) return "string" === typeof DD.quantized.wire ? DD : {
        quantized: EJ(DD.quantized)
      };
      if (void 0 !== DD.type) return vJ(DD.type);
      const FD = gJ(DD);
      return FD && (DD[FD] = vJ(DD[FD])), DD
    }
    const PJ = [ZD, TD, iD, mD, KD, ED, cD];

    function lJ(DD, JD, FD) {
      DD[JD] || Object.defineProperty(DD, JD, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), DD[JD].push(FD)
    }
    const OJ = {
        addField(DD, JD, FD, kD, sD) {
          if (JD >= 63) throw new Error(`Can't define field '${FD}'.\nSchema instances may only have up to 63 fields.`);
          DD[JD] = Object.assign(DD[JD] || {}, {
            type: kD,
            index: JD,
            name: FD
          }), Object.defineProperty(DD, qD, {
            value: DD[qD] || {},
            enumerable: !1,
            configurable: !0
          }), DD[qD][FD] = sD || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(DD, CD, {
            value: JD,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(DD, FD, {
            value: JD,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof DD[JD].type || YJ(DD[JD].type) || (void 0 === DD[ZD] && Object.defineProperty(DD, ZD, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), DD[ZD].push(JD));
          const UD = DD[JD].type;
          if (UD && "object" === typeof UD && void 0 !== UD.stream) {
            if (void 0 !== UD.array) throw new Error(IJ);
            DD[JD].stream = !0, DD[ED] || Object.defineProperty(DD, ED, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), DD[ED].includes(JD) || DD[ED].push(JD);
            const sD = kD?.priority;
            "function" === typeof sD && OJ.setStreamPriority(DD, FD, sD)
          }
        },
        setTag(DD, JD, FD) {
          const kD = DD[JD];
          if (DD[kD].tag = FD, DD[VD] || (Object.defineProperty(DD, VD, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(DD, bD, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), DD[VD].push(kD), FD < 0) DD[bD][FD] || (DD[bD][FD] = []), DD[bD][FD].push(kD);
          else
            for (let sD = FD; sD > 0; sD &= sD - 1) {
              const JD = sD & -sD;
              DD[bD][JD] || (DD[bD][JD] = []), DD[bD][JD].push(kD)
            }
        },
        setUnreliable(DD, JD) {
          const FD = DD[JD];
          if ("string" !== typeof DD[FD].type) throw new Error(`@unreliable cannot be applied to ref-type field "${JD}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          DD[FD].unreliable = !0, DD[TD] || Object.defineProperty(DD, TD, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), DD[TD].push(FD)
        },
        setPatchOnly(DD, JD) {
          const FD = DD[JD];
          if (DD[FD].fullStateOnly) throw new Error(`field "${JD}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          DD[FD].patchOnly = !0, lJ(DD, iD, FD), lJ(DD, mD, FD)
        },
        setDeprecated(DD, JD) {
          const FD = DD[JD];
          DD[FD].deprecated = !0, lJ(DD, mD, FD), Object.defineProperty(DD, FD, {
            value: DD[FD],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(DD, JD) {
          const FD = DD[JD];
          if (DD[FD].patchOnly) throw new Error(`field "${JD}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          DD[FD].fullStateOnly = !0, lJ(DD, KD, FD)
        },
        setStream(DD, JD) {
          const FD = DD[JD];
          DD[FD].stream = !0, DD[ED] || Object.defineProperty(DD, ED, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), DD[ED].push(FD)
        },
        setStreamPriority(DD, JD, FD) {
          const kD = DD[JD];
          DD[YD] || Object.defineProperty(DD, YD, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), DD[YD][kD] = FD
        },
        getStreamPriority: (DD, JD) => DD?.[YD]?.[JD],
        defineField(DD, JD, FD, kD, sD) {
          const UD = oJ(sD, `${DD.name}.${kD}`),
            {
              complexTypeKlass: xD,
              childType: dD
            } = HJ(UD);
          OJ.addField(JD, FD, kD, UD, nk(kD, FD, dD, xD)), JD[qD][kD] && Object.defineProperty(DD.prototype, kD, JD[qD][kD]), ("string" === typeof UD || YJ(UD)) && (JD[cD] || Object.defineProperty(JD, cD, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), JD[cD][FD] = "string" === typeof UD ? JJ[UD] : aJ(UD.quantized))
        },
        setFields(DD, JD) {
          const FD = DD.prototype.constructor;
          RJ.register(FD);
          const kD = Object.getPrototypeOf(FD),
            sD = kD && kD[Symbol.metadata],
            UD = OJ.initialize(FD);
          FD[uD] || (FD[uD] = Vk[uD]), FD[pD] || (FD[pD] = Vk[pD]), FD[zD] || (FD[zD] = Vk[zD]), FD.prototype.toJSON || (FD.prototype.toJSON = Vk.prototype.toJSON);
          let xD = UD[CD] ?? (sD && sD[CD]) ?? -1;
          xD++, UD[cD] || Object.defineProperty(UD, cD, {
            value: sD?.[cD] ? [...sD[cD]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const dD in JD) {
            if (void 0 !== UD[dD]) throw new Error(`@colyseus/schema: Duplicate '${dD}' definition on '${FD.name||"(anonymous)"}'.`);
            OJ.defineField(FD, UD, xD, dD, JD[dD]), xD++
          }
          return DD
        },
        isDeprecated: (DD, JD) => !0 === DD[JD].deprecated,
        initialize(DD) {
          const JD = Object.getPrototypeOf(DD),
            FD = JD[Symbol.metadata];
          let kD = DD[Symbol.metadata] ?? Object.create(null);
          if (JD !== Vk && kD === FD && (kD = Object.create(null), FD)) {
            Object.setPrototypeOf(kD, FD), Object.defineProperty(kD, CD, {
              value: FD[CD],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== FD[VD] && (Object.defineProperty(kD, VD, {
              value: [...FD[VD]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(kD, bD, {
              value: {
                ...FD[bD]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const DD of PJ) {
              const JD = FD[DD];
              void 0 !== JD && Object.defineProperty(kD, DD, {
                value: [...JD],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(kD, qD, {
              value: {
                ...FD[qD]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(DD, Symbol.metadata, {
            value: kD,
            writable: !1,
            configurable: !0
          }), kD
        },
        isValidInstance: DD => DD.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(DD.constructor[Symbol.metadata], CD),
        getFields(DD) {
          const JD = DD[Symbol.metadata],
            FD = {};
          for (let kD = 0; kD <= JD[CD]; kD++) FD[JD[kD].name] = JD[kD].type;
          return FD
        },
        hasViewTagAtIndex: (DD, JD) => DD?.[VD]?.includes(JD),
        hasUnreliableAtIndex: (DD, JD) => DD?.[TD]?.includes(JD),
        hasPatchOnlyAtIndex: (DD, JD) => DD?.[iD]?.includes(JD),
        hasFullStateOnlyAtIndex: (DD, JD) => DD?.[KD]?.includes(JD),
        hasStreamAtIndex: (DD, JD) => DD?.[ED]?.includes(JD)
      },
      QJ = (DD, JD, FD) => DD(JD, FD);
    class XJ {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(DD) {
        this.ops = new Uint8Array(Math.max(DD + 1, 1))
      }
      record(DD, JD) {
        const FD = this.ops[DD];
        0 === FD ? this.ops[DD] = JD : (FD === sD.DELETE || FD === sD.ADD && JD === sD.DELETE_AND_ADD) && (this.ops[DD] = sD.DELETE_AND_ADD), DD < 32 ? this.dirtyLow |= 1 << DD : this.dirtyHigh |= 1 << DD - 32
      }
      recordDelete(DD, JD) {
        this.ops[DD] = JD, DD < 32 ? this.dirtyLow |= 1 << DD : this.dirtyHigh |= 1 << DD - 32
      }
      recordRaw(DD, JD) {
        this.record(DD, JD)
      }
      operationAt(DD) {
        const JD = this.ops[DD];
        return 0 === JD ? void 0 : JD
      }
      setOperationAt(DD, JD) {
        this.ops[DD] = JD
      }
      forEach(DD) {
        this.forEachWithCtx(DD, QJ)
      }
      forEachWithCtx(DD, JD) {
        let FD = this.dirtyLow,
          kD = this.dirtyHigh;
        const sD = this.ops;
        for (; 0 !== FD;) {
          const kD = FD & -FD,
            UD = 31 - Math.clz32(kD);
          FD ^= kD, JD(DD, UD, sD[UD])
        }
        for (; 0 !== kD;) {
          const FD = kD & -kD,
            UD = 31 - Math.clz32(FD) + 32;
          kD ^= FD, JD(DD, UD, sD[UD])
        }
      }
      size() {
        return WJ(this.dirtyLow) + WJ(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class wJ {
      rK = new Map;
      pureOps = [];
      record(DD, JD) {
        const FD = this.rK.get(DD);
        void 0 === FD ? this.rK.set(DD, JD) : (FD === sD.DELETE || FD === sD.ADD && JD === sD.DELETE_AND_ADD) && this.rK.set(DD, sD.DELETE_AND_ADD)
      }
      recordDelete(DD, JD) {
        this.rK.set(DD, JD)
      }
      recordRaw(DD, JD) {
        this.rK.set(DD, JD)
      }
      recordPure(DD) {
        this.pureOps.push([this.rK.size, DD])
      }
      operationAt(DD) {
        return this.rK.get(DD)
      }
      setOperationAt(DD, JD) {
        this.rK.has(DD) && this.rK.set(DD, JD)
      }
      forEach(DD) {
        this.forEachWithCtx(DD, QJ)
      }
      forEachWithCtx(DD, JD) {
        const FD = this.pureOps;
        if (FD.length > 0) {
          let kD = 0,
            sD = 0;
          for (const [UD, xD] of this.rK) {
            for (; kD < FD.length && FD[kD][0] <= sD;) {
              const sD = FD[kD++][1];
              JD(DD, -sD, sD)
            }
            JD(DD, UD, xD), sD++
          }
          for (; kD < FD.length;) {
            const sD = FD[kD++][1];
            JD(DD, -sD, sD)
          }
        } else
          for (const [kD, sD] of this.rK) JD(DD, kD, sD)
      }
      size() {
        return this.rK.size + this.pureOps.length
      }
      has() {
        return this.rK.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.rK.clear(), this.pureOps.length = 0
      }
      shift(DD) {
        const JD = new Map;
        for (const [FD, kD] of this.rK) JD.set(FD + DD, kD);
        this.rK = JD
      }
    }

    function WJ(DD) {
      return 16843009 * ((DD = (858993459 & (DD -= DD >>> 1 & 1431655765)) + (DD >>> 2 & 858993459)) + (DD >>> 4) & 252645135) >>> 24
    }

    function AJ(DD) {
      if (void 0 === DD) return 0;
      let JD = 0;
      for (let FD = 0, kD = DD.length; FD < kD; FD++) {
        const kD = DD[FD];
        kD < 32 && (JD |= 1 << kD)
      }
      return JD
    }

    function DF(DD) {
      const JD = DD.constructor;
      if (Object.prototype.hasOwnProperty.call(JD, ID)) return JD[ID];
      const FD = JD[Symbol.metadata],
        kD = OJ.isValidInstance(DD),
        sD = (FD?.[VD]?.length ?? 0) > 0,
        UD = function(DD) {
          const JD = [],
            FD = [],
            kD = [],
            sD = [],
            UD = DD?.[CD];
          if (void 0 === UD) return {
            names: JD,
            types: FD,
            tags: kD,
            encoders: sD
          };
          const xD = DD[cD];
          for (let dD = 0; dD <= UD; dD++) {
            const UD = DD[dD];
            void 0 !== UD ? (JD[dD] = UD.name, FD[dD] = UD.type, kD[dD] = UD.tag, sD[dD] = xD?.[dD]) : (JD[dD] = void 0, FD[dD] = void 0, kD[dD] = void 0, sD[dD] = void 0)
          }
          return {
            names: JD,
            types: FD,
            tags: kD,
            encoders: sD
          }
        }(FD),
        xD = kD && !sD ? void 0 : JD[jD],
        dD = {
          encoder: JD[pD],
          filter: xD,
          metadata: FD,
          isSchema: kD,
          filterBitmask: kD ? AJ(FD?.[VD]) : 0,
          hasAnyFullStateOnly: (FD?.[KD]?.length ?? 0) > 0,
          hasAnyUnreliable: (FD?.[TD]?.length ?? 0) > 0,
          hasAnyStream: (FD?.[ED]?.length ?? 0) > 0,
          hasAnyView: sD,
          fullStateOnlyBitmask: AJ(FD?.[KD]),
          unreliableBitmask: AJ(FD?.[TD]),
          streamBitmask: AJ(FD?.[ED]),
          names: UD.names,
          types: UD.types,
          tags: UD.tags,
          encoders: UD.encoders
        };
      return Object.defineProperty(JD, ID, {
        value: dD,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), dD
    }

    function JF(DD, JD) {
      if (void 0 !== DD.parentRef && JD(DD.parentRef, DD._parentIndex)) return !0;
      for (let FD = DD.extraParents; void 0 !== FD; FD = FD.next)
        if (JD(FD.ref, FD.index)) return !0;
      return !1
    }
    const FF = (DD, JD) => {
        DD.isFieldUnreliable(JD) ? DD.ensureUnreliableRecorder().record(JD, sD.ADD) : DD.record(JD, sD.ADD)
      },
      kF = (DD, JD) => DD(JD);

    function sF(DD, JD, FD) {
      const kD = DD.refTarget;
      if (void 0 !== kD[rD]) {
        if (DD.isPatchOnly) return;
        if (Array.isArray(kD.items)) {
          const DD = kD.items;
          for (let kD = 0, sD = DD.length; kD < sD; kD++) void 0 !== DD[kD] && FD(JD, kD)
        } else if (void 0 !== kD.journal)
          for (const [DD, sD] of kD.journal.keyByIndex) kD.$items.has(sD) && FD(JD, DD);
        else if (void 0 !== kD.$items)
          for (const DD of kD.$items.keys()) FD(JD, DD)
      } else {
        const sD = DD.metadata;
        if (!sD) return;
        const UD = sD[CD] ?? -1,
          xD = sD[mD],
          dD = DD.encDescriptor.names;
        for (let DD = 0; DD <= UD; DD++) {
          const sD = dD[DD];
          if (void 0 === sD) continue;
          if (xD && xD.includes(DD)) continue;
          const UD = kD[sD];
          void 0 !== UD && null !== UD && FD(JD, DD)
        }
      }
    }

    function UF(DD, JD, FD, kD) {
      ! function(DD, JD, FD) {
        if (!JD) return;
        const kD = JD[hD],
          sD = !kD._isSchema;
        let UD;
        sD ? (JD = kD.parent, FD = kD.parentIndex, UD = JD?.[hD].metadata) : UD = kD.metadata;
        const xD = (UD?.[iD]?.includes(FD) ? IF : 0) | (UD?.[KD]?.includes(FD) ? cF : 0),
          dD = kD.flags & VF | xD,
          uD = DD.flags;
        DD.flags = uD | dD;
        dD & ~uD & cF && (DD.reset(), DD.unreliableRecorder?.reset());
        const pD = DD.root?.types;
        if (!pD?.hasFilters) return;
        const zD = UD?.[VD]?.includes(FD) ?? !1,
          jD = UD?.[ED]?.includes(FD) ?? !1,
          tD = kD.isFiltered || zD || jD;
        if (DD.isFiltered = tD, jD && !sD) {
          DD.isStreamCollection = !0;
          const JD = CJ(DD.ref);
          if (void 0 === JD.priority) {
            const DD = OJ.getStreamPriority(UD, FD);
            void 0 !== DD && (JD.priority = DD)
          }
          DD.root?.registerStream(DD.ref)
        }
        if (tD) {
          const JD = dF(DD);
          DD.isVisibilitySharedWithParent = kD.isFiltered && JD && !jD && (!zD || sD && UD[FD].tag !== yk)
        }
      }(DD, JD, FD), DD.isFullStateOnly || (DD.has() && DD.root?.enqueueChangeTree(DD), DD.unreliableRecorder?.has() && DD.root?.enqueueUnreliable(DD), DD.has() || DD.unreliableRecorder?.has() || DD.root?.enqueueChangeTree(DD))
    }

    function xF(DD) {
      const JD = DD.pendingFilterRefresh;
      for (let FD = 0; FD < JD.length; FD++) {
        const DD = JD[FD];
        0 !== (DD.flags & ZF) && uF(DD)
      }
      JD.length = 0
    }

    function dF(DD) {
      return DD._isSchema || "string" !== typeof DD.refTarget[rD]
    }

    function uF(DD) {
      DD.flags &= ~ZF;
      const JD = DD.root;
      if (void 0 === JD || void 0 === DD.parentRef) return;
      const FD = dF(DD);
      let kD = eF(DD, DD.parentRef, DD._parentIndex, FD);
      for (let UD = DD.extraParents; void 0 !== UD && kD !== tF; UD = UD.next) kD |= eF(DD, UD.ref, UD.index, FD);
      if (0 === kD) return;
      DD.isVisibilitySharedWithParent = 0 !== (kD & jF);
      const sD = 0 === (kD & zF);
      sD !== DD.isFiltered && (DD.isFiltered = sD, sD || DD.isFullStateOnly || (DD.forEachLiveWithCtx(DD, FF), DD.has() && JD.enqueueChangeTree(DD), DD.unreliableRecorder?.has() && JD.enqueueUnreliable(DD)), DD.forEachChildWithCtx(DD, yF))
    }
    const pF = 1,
      zF = 2,
      jF = 4,
      tF = pF | zF | jF;

    function eF(DD, JD, FD, kD) {
      const sD = JD[hD];
      if (sD.root !== DD.root || ! function(DD, JD, FD) {
          const kD = JD.refTarget;
          if (JD.isArray) {
            const JD = kD.items,
              sD = JD[FD];
            if (void 0 !== sD && sD[hD] === DD) return !0;
            for (let FD = 0, kD = JD.length; FD < kD; FD++) {
              const kD = JD[FD];
              if (void 0 !== kD && kD[hD] === DD) return !0
            }
            return !1
          }
          const sD = JD.getValue(FD);
          return void 0 !== sD && sD[hD] === DD
        }(DD, sD, FD)) return 0;
      sD.flags & ZF && uF(sD);
      let UD = pF;
      if (sD._isSchema) {
        void 0 !== sD.encDescriptor.tags[FD] || sD.isFieldStream(FD) || (sD.isFiltered ? kD && (UD |= jF) : UD |= zF)
      } else if (sD.isFiltered) {
        if (kD && !sD.isStreamCollection) {
          const DD = sD.parent?.[hD];
          (DD?._isSchema ? DD.encDescriptor.tags[sD.parentIndex] : void 0) !== yk && (UD |= jF)
        }
      } else UD |= zF;
      return UD
    }
    const yF = (DD, JD, FD) => {
      uF(JD)
    };

    function hF(DD, JD, FD, kD) {
      if (DD.addParent(JD, kD), !FD) return;
      const sD = FD.add(DD);
      FD !== DD.root && (DD.root = FD, UF(DD, JD, kD));
      const UD = JD?.[hD];
      if (void 0 !== UD && void 0 !== UD.subscribedViews && void 0 !== JD[rD] && function(DD, JD, FD, kD) {
          const sD = DD.subscribedViews;
          if (void 0 === sD) return;
          const UD = DD.isStreamCollection,
            xD = UD ? DD.ref : void 0,
            dD = UD ? void 0 : FD[hD];
          for (let uD = 0, pD = sD.length; uD < pD; uD++) {
            let DD = sD[uD];
            for (; 0 !== DD;) {
              const FD = DD & -DD;
              DD ^= FD;
              const pD = 32 * uD + (31 - Math.clz32(FD)),
                zD = kD.activeViews.get(pD),
                jD = zD?.deref();
              void 0 !== jD ? UD ? iJ(xD, pD, JD) : void 0 !== dD && jD.markVisible(dD) : sD[uD] &= ~FD
            }
          }
        }(UD, kD, DD.ref, FD), sD) {
        let JD = LF[SF];
        void 0 === JD && (JD = {
          parentRef: void 0,
          root: void 0
        }, LF[SF] = JD), JD.parentRef = DD.ref, JD.root = FD, SF++, GF(DD, JD, fF), SF--
      }
    }

    function rF(DD, JD, FD) {
      DD(JD, FD)
    }

    function GF(DD, JD, FD) {
      const kD = DD.refTarget;
      if (kD[rD]) {
        if ("string" !== typeof kD[rD]) {
          const DD = kD.items;
          if (void 0 !== DD)
            for (let kD = 0, sD = DD.length; kD < sD; kD++) {
              const sD = DD[kD];
              sD && FD(JD, sD[hD], kD)
            } else {
              const DD = kD.$items,
                sD = kD._collectionIndexes;
              for (const kD of DD.keys()) {
                const UD = DD.get(kD);
                UD && FD(JD, UD[hD], sD?.[kD] ?? kD)
              }
            }
        }
      } else {
        const sD = DD.metadata,
          UD = sD?.[ZD];
        if (!UD) return;
        const xD = DD.encDescriptor.names;
        for (let DD = 0, dD = UD.length; DD < dD; DD++) {
          const sD = UD[DD],
            dD = kD[xD[sD]];
          dD && FD(JD, dD[hD], sD)
        }
      }
    }

    function BF(DD, JD, FD) {
      JD.root !== DD ? JD.setRoot(DD) : DD.add(JD)
    }
    const LF = [];
    let SF = 0;

    function fF(DD, JD, FD) {
      if (JD.root === DD.root) return DD.root.add(JD), void DD.root.moveNextToParent(JD);
      JD.setParent(DD.parentRef, DD.root, FD)
    }

    function nF(DD, JD, FD) {
      const kD = (3 & FD) << 3;
      return FD < 4 ? DD >>> kD & 255 : JD >>> kD & 255
    }
    const qF = (DD, JD, FD) => DD(JD, FD);
    const IF = 16,
      cF = 32,
      CF = 128,
      ZF = 256,
      VF = IF | cF;
    class bF {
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
      set isFiltered(DD) {
        this.flags = DD ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(DD) {
        this.flags = DD ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(DD) {
        this.flags = DD ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(DD) {
        this.flags = DD ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & IF)
      }
      set isPatchOnly(DD) {
        this.flags = DD ? this.flags | IF : this.flags & ~IF
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & cF)
      }
      set isFullStateOnly(DD) {
        this.flags = DD ? this.flags | cF : this.flags & ~cF
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(DD) {
        this.flags = DD ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & CF)
      }
      set needsRestage(DD) {
        this.flags = DD ? this.flags | CF : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new XJ(this.metadata?.[CD] ?? 0) : new wJ), this.unreliableRecorder
      }
      isFieldUnreliable(DD) {
        const JD = this.encDescriptor;
        return !!JD.hasAnyUnreliable && (DD < 32 ? 0 !== (JD.unreliableBitmask & 1 << DD) : OJ.hasUnreliableAtIndex(this.metadata, DD))
      }
      isFieldFullStateOnly(DD) {
        if (this.isFullStateOnly) return !0;
        const JD = this.encDescriptor;
        return !!JD.hasAnyFullStateOnly && (DD < 32 ? 0 !== (JD.fullStateOnlyBitmask & 1 << DD) : OJ.hasFullStateOnlyAtIndex(this.metadata, DD))
      }
      isFieldStream(DD) {
        const JD = this.encDescriptor;
        return !!JD.hasAnyStream && (DD < 32 ? 0 !== (JD.streamBitmask & 1 << DD) : OJ.hasStreamAtIndex(this.metadata, DD))
      }
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        this.ref = DD, this.refTarget = JD;
        const FD = DF(DD);
        this.encDescriptor = FD, this.metadata = FD.metadata;
        const kD = FD.isSchema;
        if (this._isSchema = kD, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, kD) {
          const DD = this.metadata?.[CD] ?? 0;
          DD > 7 && (this.ops = new Uint8Array(DD + 1))
        } else this.collDirty = new Map
      }
      _opAt(DD) {
        const JD = this.ops;
        if (void 0 !== JD) return JD[DD];
        const FD = (3 & DD) << 3;
        return DD < 4 ? this.opsLow >>> FD & 255 : this.opsHigh >>> FD & 255
      }
      _opPut(DD, JD) {
        const FD = this.ops;
        if (void 0 !== FD) return void(FD[DD] = JD);
        const kD = (3 & DD) << 3,
          sD = ~(255 << kD);
        DD < 4 ? this.opsLow = this.opsLow & sD | JD << kD : this.opsHigh = this.opsHigh & sD | JD << kD
      }
      _markDirty(DD) {
        DD < 32 ? this.dirtyLow |= 1 << DD : this.dirtyHigh |= 1 << DD - 32
      }
      record(DD, JD) {
        if (this._isSchema) {
          const FD = this._opAt(DD);
          0 === FD ? this._opPut(DD, JD) : (FD === sD.DELETE || FD === sD.ADD && JD === sD.DELETE_AND_ADD) && this._opPut(DD, sD.DELETE_AND_ADD), this._markDirty(DD)
        } else {
          const FD = this.collDirty,
            kD = FD.get(DD);
          let UD;
          UD = void 0 === kD ? JD : kD === sD.DELETE || kD === sD.ADD && JD === sD.DELETE_AND_ADD ? sD.DELETE_AND_ADD : kD, FD.set(DD, UD)
        }
      }
      recordDelete(DD, JD) {
        this._isSchema ? (this._opPut(DD, JD), this._markDirty(DD)) : this.collDirty.set(DD, JD)
      }
      recordRaw(DD, JD) {
        this._isSchema ? (this._opPut(DD, JD), this._markDirty(DD)) : this.collDirty.set(DD, JD)
      }
      recordPure(DD) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, DD])
      }
      operationAt(DD) {
        if (this._isSchema) {
          const JD = this._opAt(DD);
          return 0 === JD ? void 0 : JD
        }
        return this.collDirty.get(DD)
      }
      setOperationAt(DD, JD) {
        if (this._isSchema) this._opPut(DD, JD);
        else {
          const FD = this.collDirty;
          FD.has(DD) && FD.set(DD, JD)
        }
      }
      forEach(DD) {
        this.forEachWithCtx(DD, qF)
      }
      forEachWithCtx(DD, JD) {
        if (this._isSchema) {
          let FD = this.dirtyLow,
            kD = this.dirtyHigh;
          const sD = this.ops;
          if (void 0 !== sD) {
            for (; 0 !== FD;) {
              const kD = FD & -FD,
                UD = 31 - Math.clz32(kD);
              FD ^= kD, JD(DD, UD, sD[UD])
            }
            for (; 0 !== kD;) {
              const FD = kD & -kD,
                UD = 31 - Math.clz32(FD) + 32;
              kD ^= FD, JD(DD, UD, sD[UD])
            }
          } else {
            const kD = this.opsLow,
              sD = this.opsHigh;
            for (; 0 !== FD;) {
              const UD = FD & -FD,
                xD = 31 - Math.clz32(UD);
              FD ^= UD, JD(DD, xD, nF(kD, sD, xD))
            }
          }
          return
        }
        const FD = this.collDirty,
          kD = this.collPureOps;
        if (void 0 !== kD && kD.length > 0) {
          let sD = 0,
            UD = 0;
          for (const [xD, dD] of FD) {
            for (; sD < kD.length && kD[sD][0] <= UD;) {
              const FD = kD[sD++][1];
              JD(DD, -FD, FD)
            }
            JD(DD, xD, dD), UD++
          }
          for (; sD < kD.length;) {
            const FD = kD[sD++][1];
            JD(DD, -FD, FD)
          }
        } else
          for (const [sD, UD] of FD) JD(DD, sD, UD)
      }
      size() {
        return this._isSchema ? WJ(this.dirtyLow) + WJ(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(DD, JD) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const FD = this.collDirty,
          kD = new Map,
          UD = !this.paused && !this.isFullStateOnly;
        if (DD > 0)
          for (const [sD, xD] of FD) sD < DD && kD.set(sD, xD);
        if (UD)
          for (let xD = 0; xD < JD; xD++) kD.set(DD + xD, sD.ADD);
        for (const [sD, xD] of FD) sD >= DD && kD.set(sD + JD, xD);
        this.collDirty = kD, UD && this.root?.enqueueChangeTree(this)
      }
      removeAt(DD, JD) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const FD = this.collDirty,
          kD = DD + JD;
        let sD = !1;
        for (const xD of FD.keys())
          if (xD >= kD) {
            sD = !0;
            break
          } if (!sD) {
          for (let JD = DD; JD < kD; JD++) FD.delete(JD);
          return
        }
        const UD = new Map;
        for (const [xD, dD] of FD) xD < DD ? UD.set(xD, dD) : xD >= kD && UD.set(xD - JD, dD);
        this.collDirty = UD
      }
      unshift(DD) {
        this.insertAt(0, DD)
      }
      setRoot(DD) {
        ! function(DD, JD) {
          DD.root = JD;
          const FD = JD.add(DD);
          UF(DD, DD.parent, DD.parentIndex), FD && GF(DD, JD, BF)
        }(this, DD)
      }
      setParent(DD, JD, FD) {
        hF(this, DD, JD, FD)
      }
      forEachChild(DD) {
        GF(this, DD, rF)
      }
      forEachChildWithCtx(DD, JD) {
        GF(this, DD, JD)
      }
      forEachLive(DD) {
        sF(this, DD, kF)
      }
      forEachLiveWithCtx(DD, JD) {
        sF(this, DD, JD)
      }
      operation(DD) {
        this.paused || this.isFullStateOnly || (this.recordPure(DD), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(DD, JD, FD) {
        if (!this.paused && !this.isFieldFullStateOnly(DD)) {
          if (this.isFieldUnreliable(DD) && !this.isNew) {
            const kD = this.ensureUnreliableRecorder();
            return FD ? kD.recordRaw(DD, JD) : kD.record(DD, JD), void this.root?.enqueueUnreliable(this)
          }
          FD ? this.recordRaw(DD, JD) : this.record(DD, JD), this.root?.enqueueChangeTree(this)
        }
      }
      change(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD.ADD;
        this._routeAndRecord(DD, JD, !1)
      }
      indexedOperation(DD, JD) {
        this._routeAndRecord(DD, JD, !0)
      }
      getChange(DD) {
        return this.operationAt(DD)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(DD) {
        const JD = this.paused;
        this.paused = !0;
        try {
          return DD()
        } finally {
          this.paused = JD
        }
      }
      markDirty(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD.ADD;
        const FD = this.paused;
        this.paused = !1;
        try {
          this.change(DD, JD)
        } finally {
          this.paused = FD
        }
      }
      getValue(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[tD](DD, JD)
      }
      delete(DD, JD) {
        if (void 0 === DD) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${DD}'`)
          } catch (ds) {
            console.warn(ds)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(DD)) return this.getValue(DD);
        const FD = this.isFieldUnreliable(DD) && !this.isNew;
        FD ? this.ensureUnreliableRecorder().recordDelete(DD, JD ?? sD.DELETE) : this.recordDelete(DD, JD ?? sD.DELETE);
        const kD = this.getValue(DD);
        return kD && kD[hD] && this.root?.remove(kD[hD]), FD ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), kD
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[BD]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[BD]?.()
      }
      discard() {
        this._isSchema || this.refTarget[BD]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const DD = DD => {
          if (DD < 0) return;
          const JD = this.getValue(DD);
          JD && JD[hD] && JD[hD].discardAll()
        };
        this.forEach(DD), this.unreliableRecorder?.forEach(DD), this.discard()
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
      addParent(DD, JD) {
        ! function(DD, JD, FD) {
          if (DD.parentRef) {
            if (DD.parentRef[hD] === JD[hD]) return void(DD._parentIndex = FD);
            if (JF(DD, ((DD, FD) => DD[hD] === JD[hD]))) return void(DD._parentIndex = FD)
          }
          void 0 === DD.parentRef ? (DD.parentRef = JD, DD._parentIndex = FD) : (DD.extraParents = {
            ref: DD.parentRef,
            index: DD._parentIndex,
            next: DD.extraParents
          }, DD.parentRef = JD, DD._parentIndex = FD)
        }(this, DD, JD)
      }
      setParentIndex(DD, JD) {
        ! function(DD, JD, FD) {
          if (void 0 !== DD.extraParents)
            if (DD.parentRef[hD] !== JD[hD]) {
              for (let kD = DD.extraParents; void 0 !== kD; kD = kD.next)
                if (kD.ref[hD] === JD[hD]) return void(kD.index = FD)
            } else DD._parentIndex = FD;
          else DD._parentIndex = FD
        }(this, DD, JD)
      }
      removeParent() {
        return function(DD, JD) {
          if (DD.parentRef && DD.parentRef[hD] === JD[hD]) return DD.extraParents ? (DD.parentRef = DD.extraParents.ref, DD._parentIndex = DD.extraParents.index, DD.extraParents = DD.extraParents.next) : (DD.parentRef = void 0, DD._parentIndex = void 0), !0;
          let FD = DD.extraParents,
            kD = null;
          for (; FD;) {
            if (FD.ref[hD] === JD[hD]) return kD ? kD.next = FD.next : DD.extraParents = FD.next, !0;
            kD = FD, FD = FD.next
          }
          return void 0 === DD.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(DD) {
        return function(DD, JD) {
          if (void 0 !== DD.parentRef && JD(DD.parentRef, DD._parentIndex)) return {
            ref: DD.parentRef,
            index: DD._parentIndex
          };
          for (let FD = DD.extraParents; void 0 !== FD; FD = FD.next)
            if (JD(FD.ref, FD.index)) return {
              ref: FD.ref,
              index: FD.index
            }
        }(this, DD)
      }
      hasParent(DD) {
        return JF(this, DD)
      }
      indexInParent(DD) {
        return function(DD, JD) {
          if (DD.parentRef && DD.parentRef[hD] === JD[hD]) return DD._parentIndex;
          for (let FD = DD.extraParents; void 0 !== FD; FD = FD.next)
            if (FD.ref[hD] === JD[hD]) return FD.index
        }(this, DD)
      }
      getAllParents() {
        return function(DD) {
          const JD = [];
          DD.parentRef && JD.push({
            ref: DD.parentRef,
            index: DD._parentIndex
          });
          let FD = DD.extraParents;
          for (; FD;) JD.push({
            ref: FD.ref,
            index: FD.index
          }), FD = FD.next;
          return JD
        }(this)
      }
    }
    class TF {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(DD) {
        this.ref = DD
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
      untracked(DD) {
        return DD()
      }
      markDirty() {}
      forEachChild(DD) {
        const JD = this.ref;
        if (JD[rD]) {
          if ("string" !== typeof JD[rD])
            for (const [FD, kD] of JD.entries()) kD && DD(kD[hD], JD._collectionIndexes?.[FD] ?? FD);
          return
        }
        const FD = JD.constructor,
          kD = FD?.[Symbol.metadata];
        if (!kD) return;
        const sD = kD[ZD] ?? [];
        for (let UD = 0; UD < sD.length; UD++) {
          const FD = sD[UD],
            xD = JD[kD[FD].name];
          xD && DD(xD[hD], FD)
        }
      }
      forEachChildWithCtx(DD, JD) {
        this.forEachChild(((FD, kD) => JD(DD, FD, kD)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function iF(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
      var FD;
      Object.defineProperty(DD, hD, {
        value: (FD = JD, new TF(FD)),
        enumerable: !1,
        writable: !0
      })
    }

    function mF(DD, JD, FD, kD, UD, xD, uD) {
      void 0 !== uD ? uD(JD, kD, xD) : "string" === typeof FD ? JJ[FD]?.(JD, kD, xD) : null != FD[Symbol.metadata] ? (JJ.number(JD, kD[dD], xD), (UD & sD.ADD) === sD.ADD && DD.tryEncodeTypeId(JD, FD, kD.constructor, xD)) : JJ.number(JD, kD[dD], xD)
    }
    const KF = function(DD, JD, FD, kD, UD, xD, dD, uD) {
        if (JD[xD.offset++] = 255 & (kD | UD), UD === sD.DELETE) return;
        const pD = FD.encDescriptor,
          zD = FD.ref,
          jD = zD[fD][kD] ?? zD[pD.names[kD]];
        mF(DD, JD, pD.types[kD], jD, UD, xD, pD.encoders[kD])
      },
      EF = function(DD, JD, FD, kD, UD, xD) {
        if (JD[xD.offset++] = 255 & UD, JJ.number(JD, kD, xD), UD === sD.DELETE) return;
        const dD = FD.ref;
        if ((UD & sD.ADD) === sD.ADD) {
          const DD = dD.$indexes.get(kD);
          JJ.string(JD, DD, xD)
        }
        mF(DD, JD, dD[rD], dD[tD](kD), UD, xD)
      },
      YF = function(DD, JD, FD, kD, UD, xD) {
        if (JD[xD.offset++] = 255 & UD, JJ.number(JD, kD, xD), UD === sD.DELETE) return;
        const dD = FD.ref;
        mF(DD, JD, dD[rD], dD[tD](kD), UD, xD)
      },
      MF = function(DD, JD, FD, kD, UD, xD) {
        const dD = FD.ref;
        (UD & sD.ADD) === sD.ADD && "function" === typeof dD.set ? EF(DD, JD, FD, kD, UD, xD) : YF(DD, JD, FD, kD, UD, xD)
      },
      NF = function(DD, JD, FD, kD, UD, xD, uD, pD) {
        const zD = FD.refTarget,
          jD = zD[rD],
          eD = "string" !== typeof jD;
        let yD;
        if (pD && FD.isFiltered && eD) {
          const DD = zD.tmpItems[kD];
          if (!DD) return;
          if (yD = DD[dD], UD === sD.DELETE) UD = sD.DELETE_BY_REFID;
          else if ((UD & sD.ADD) === sD.ADD) UD = sD.ADD_BY_REFID;
          else if ((UD & sD.MOVE) === sD.MOVE) return
        } else if (UD === sD.DELETE && eD) {
          const DD = zD.tmpItems[kD];
          if (!DD) return;
          yD = DD[dD], UD = sD.DELETE_BY_REFID
        } else yD = kD;
        if (JD[xD.offset++] = 255 & UD, JJ.number(JD, yD, xD), UD === sD.DELETE || UD === sD.DELETE_BY_REFID) return;
        mF(DD, JD, jD, zD[tD](kD, uD), UD, xD)
      };

    function aF(DD, JD, FD, kD, UD, xD, uD) {
      const pD = DD.resyncVisited;
      let zD = pD.get(DD.currentRefId);
      if (void 0 === zD && pD.set(DD.currentRefId, zD = new Set), zD.add(kD), void 0 !== UD && FD === sD.ADD && UD !== xD) {
        const FD = UD[dD];
        void 0 !== FD && (DD.root.removeRef(FD), uD?.push({
          ref: JD,
          refId: DD.currentRefId,
          op: sD.DELETE,
          dynamicIndex: kD,
          value: void 0,
          previousValue: UD
        }))
      }
    }

    function RF(DD, JD, FD, kD) {
      const sD = JD[dD];
      if (void 0 === sD || FD.has(sD)) return;
      FD.add(sD);
      const UD = JD.constructor[Symbol.metadata],
        xD = UD?.[ZD];
      if (void 0 === xD) return;
      const uD = UD[iD];
      for (let dD = 0; dD < xD.length; dD++) {
        const sD = xD[dD];
        if (void 0 !== uD && uD.includes(sD)) continue;
        const pD = UD[sD],
          zD = JD[pD.name];
        zD && (Vk.is(pD.type) ? RF(DD, zD, FD, kD) : HF(DD, zD, FD, kD))
      }
    }

    function HF(DD, JD, FD, kD) {
      const UD = JD[GD] ?? JD,
        xD = UD[dD];
      if (void 0 === xD || FD.has(xD)) return;
      FD.add(xD);
      const uD = DD.resyncVisited.get(xD);
      if (void 0 === uD) return;
      const pD = DD.root;
      UD[yD](uD, ((DD, FD) => {
        kD?.push({
          ref: JD,
          refId: xD,
          op: sD.DELETE,
          dynamicIndex: FD,
          value: void 0,
          previousValue: DD
        });
        const UD = DD?.[dD];
        void 0 !== UD && pD.removeRef(UD)
      }), (JD => {
        Vk.isSchema(JD) && RF(DD, JD, FD, kD)
      }))
    }
    const oF = 1,
      gF = 2,
      vF = 3,
      PF = 4,
      lF = 5;

    function OF(DD, JD, FD, kD, UD, xD, uD, pD, zD) {
      const jD = DD.root;
      let tD;
      if ((JD & sD.DELETE) === sD.DELETE) {
        const DD = UD?.[dD];
        void 0 !== DD && jD.removeRef(DD), JD !== sD.DELETE_AND_ADD && FD[eD](kD), tD = void 0
      }
      if (JD === sD.DELETE);
      else if ("string" === typeof xD) tD = LJ[xD](uD, pD);
      else if (YJ(xD)) tD = function(DD, JD, FD) {
        return NJ(DD, (0, LJ[DD.wire])(JD, FD))
      }(xD.quantized, uD, pD);
      else if (Vk.is(xD)) {
        const FD = LJ.number(uD, pD);
        if (tD = jD.refs.get(FD), (JD & sD.ADD) === sD.ADD) {
          const kD = DD.getInstanceType(uD, pD, xD);
          tD || (tD = DD.createInstanceOfType(kD)), jD.addRef(FD, tD, tD !== UD || JD === sD.DELETE_AND_ADD && tD === UD)
        }
      } else {
        const FD = (yD = Object.keys(xD)[0], SJ[yD]),
          kD = LJ.number(uD, pD);
        null !== DD.resyncVisited && function(DD, JD) {
          const FD = DD.resyncVisited;
          FD.has(JD) || FD.set(JD, new Set)
        }(DD, kD);
        const eD = jD.refs.has(kD) ? UD || jD.refs.get(kD) : FD.constructor.initializeForDecoder();
        if (tD = eD.clone(!0), tD[rD] = Object.values(xD)[0], UD) {
          let DD = UD[dD];
          if (void 0 !== DD && kD !== DD) {
            (JD & sD.DELETE) !== sD.DELETE && jD.removeRef(DD);
            const FD = UD.entries();
            let kD;
            for (;
              (kD = FD.next()) && !kD.done;) {
              const [JD, FD] = kD.value;
              "object" === typeof FD && (DD = FD[dD]), zD?.push({
                ref: UD,
                refId: DD,
                op: sD.DELETE,
                field: JD,
                value: void 0,
                previousValue: FD
              })
            }
          }
        }
        jD.addRef(kD, tD, eD !== UD || JD === sD.DELETE_AND_ADD && eD === UD)
      }
      var yD;
      return tD
    }
    const QF = function(DD, JD, FD, kD, sD) {
        const UD = JD[FD.offset++],
          xD = kD.constructor[Symbol.metadata],
          dD = UD >> 6 << 6,
          uD = UD % (dD || 255),
          pD = xD[uD];
        if (void 0 === pD) return console.warn("@colyseus/schema: field not defined at", {
          index: uD,
          ref: kD.constructor.name,
          metadata: xD
        }), -1;
        const zD = !0 === pD.deprecated,
          jD = zD ? void 0 : kD[tD](uD),
          eD = OF(DD, dD, kD, uD, jD, pD.type, JD, FD, sD);
        zD || (null !== eD && void 0 !== eD && (kD[pD.name] = eD), jD !== eD && sD?.push({
          ref: kD,
          refId: DD.currentRefId,
          op: dD,
          field: pD.name,
          value: eD,
          previousValue: jD
        }))
      },
      XF = function(DD, JD, FD, kD, UD) {
        const xD = kD[GD] ?? kD,
          dD = JD[FD.offset++];
        if (dD === sD.CLEAR) return DD.removeChildRefs(xD, UD), void xD.clear();
        const uD = LJ.number(JD, FD),
          pD = xD[rD],
          zD = xD.constructor.COLLECTION_KIND;
        let jD;
        (dD & sD.ADD) === sD.ADD ? zD === oF ? (jD = LJ.string(JD, FD), xD.setIndex(uD, jD)) : jD = uD : jD = xD.getIndex(uD);
        const eD = xD[tD](uD),
          yD = OF(DD, dD, kD, uD, eD, pD, JD, FD, UD);
        if (null !== DD.resyncVisited && aF(DD, kD, dD, jD, eD, yD, UD), null !== yD && void 0 !== yD) switch (zD) {
          case oF:
            xD.$items.set(jD, yD);
            break;
          case gF:
            xD.$setAt(uD, yD, null !== DD.resyncVisited && dD === sD.ADD ? sD.REPLACE : dD);
            break;
          case vF:
          case PF:
          case lF:
            xD.$items.has(uD) || (xD.$items.set(uD, yD), "number" === typeof xD.$refId && uD >= xD.$refId && (xD.$refId = uD + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${xD.constructor?.name} \u2014 item at index ${uD} was not stored.`)
        }
        eD !== yD && UD?.push({
          ref: kD,
          refId: DD.currentRefId,
          op: dD,
          dynamicIndex: jD,
          value: yD,
          previousValue: eD
        })
      },
      wF = function(DD, JD, FD, kD, UD) {
        const xD = kD[GD] ?? kD;
        let dD, uD = JD[FD.offset++];
        if (uD === sD.CLEAR) return DD.removeChildRefs(xD, UD), void xD.clear();
        if (uD === sD.REVERSE) return void xD.items.reverse();
        if (uD === sD.DELETE_BY_REFID) {
          const uD = LJ.number(JD, FD),
            pD = DD.root.refs.get(uD);
          if (void 0 === pD) return;
          if (DD.root.removeRef(uD), dD = xD.findIndex((DD => DD === pD)), -1 === dD) return;
          return xD[eD](dD), void UD?.push({
            ref: kD,
            refId: DD.currentRefId,
            op: sD.DELETE,
            dynamicIndex: dD,
            value: void 0,
            previousValue: pD
          })
        }
        if (uD === sD.ADD_BY_REFID) {
          const kD = LJ.number(JD, FD),
            sD = DD.root.refs.get(kD);
          sD && (dD = xD.findIndex((DD => DD === sD))), -1 !== dD && void 0 !== dD || (dD = xD.length)
        } else dD = LJ.number(JD, FD);
        const pD = xD[rD];
        let zD = dD;
        const jD = xD.items[dD],
          tD = OF(DD, uD, kD, dD, jD, pD, JD, FD, UD);
        null !== DD.resyncVisited && aF(DD, kD, uD, dD, jD, tD, UD), null !== tD && void 0 !== tD && tD !== jD && xD.$setAt(dD, tD, null !== DD.resyncVisited && uD === sD.ADD ? sD.REPLACE : uD), jD !== tD && UD?.push({
          ref: kD,
          refId: DD.currentRefId,
          op: uD,
          dynamicIndex: zD,
          value: tD,
          previousValue: jD
        })
      };
    class WF extends Error {}

    function AF(DD, JD, FD, kD) {
      if (!(DD instanceof JD)) throw new WF(`a '${JD.name}' was expected, but '${DD&&DD.constructor.name}' was provided in ${FD.constructor.name}#${kD}`)
    }
    const Dk = (DD, JD) => {
        const FD = DD.toString(),
          kD = JD.toString();
        return FD < kD ? -1 : FD > kD ? 1 : 0
      },
      Jk = {
        get: (DD, JD) => "symbol" === typeof JD || isNaN(JD) ? Reflect.get(DD, JD) : DD.items[JD],
        set: (DD, JD, FD) => {
          if ("symbol" !== typeof JD && !isNaN(JD)) {
            if (void 0 === FD || null === FD) DD.$deleteAt(JD);
            else {
              let kD;
              if (FD[hD]) {
                AF(FD, DD[rD], DD, JD);
                const UD = DD.items[JD];
                DD.isMovingItems ? (kD = DD.$wireIndex(Number(JD)), void 0 !== UD ? FD[hD].isNew ? DD[hD].indexedOperation(kD, sD.MOVE_AND_ADD) : (DD[hD].getChange(kD) & sD.DELETE) === sD.DELETE ? DD[hD].indexedOperation(kD, sD.DELETE_AND_MOVE) : DD[hD].indexedOperation(kD, sD.MOVE) : FD[hD].isNew && DD[hD].indexedOperation(kD, sD.ADD), FD[hD].setParent(DD, DD[hD].root, kD)) : kD = DD.$changeAt(Number(JD), FD), void 0 !== UD && UD[hD].root?.remove(UD[hD])
              } else kD = DD.$changeAt(Number(JD), FD);
              DD.items[JD] = FD, void 0 !== kD && (DD.tmpItems[kD] = FD)
            }
            return !0
          }
          return Reflect.set(DD, JD, FD)
        },
        deleteProperty: (DD, JD) => ("number" === typeof JD ? DD.$deleteAt(JD) : delete DD[JD], !0),
        has: (DD, JD) => "symbol" === typeof JD || isNaN(Number(JD)) ? Reflect.has(DD, JD) : Reflect.has(DD.items, JD)
      };
    class Fk {
      [hD];
      [dD];
      [GD];
      [rD];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[pD] = NF;
      static[zD] = wF;
      static COLLECTION_KIND = gF;
      static[jD](DD, JD, FD) {
        if (!FD) return !0;
        const kD = DD[GD] ?? DD;
        return "string" === typeof kD[rD] || FD.isChangeTreeVisible(kD.tmpItems[JD]?.[hD])
      }
      static is(DD) {
        return Array.isArray(DD) || void 0 !== DD.array
      }
      static from(DD) {
        return new Fk(...Array.from(DD))
      }
      constructor() {
        this[rD] = void 0, this[GD] = this;
        const DD = new Proxy(this, Jk);
        return Object.defineProperty(this, hD, {
          value: new bF(DD, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), DD
      }
      static initializeForDecoder() {
        const DD = Object.create(Fk.prototype);
        DD.items = [], DD.isMovingItems = !1, DD._needsCompaction = !1, DD[rD] = void 0, DD[GD] = DD;
        const JD = new Proxy(DD, Jk);
        return iF(DD, JD), JD
      }
      set length(DD) {
        0 === DD ? this.clear() : DD < this.items.length ? this.splice(DD, this.length - DD) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[hD].pause()
      }
      resumeTracking() {
        this[hD].resume()
      }
      untracked(DD) {
        return this[hD].untracked(DD)
      }
      get isTrackingPaused() {
        return this[hD].paused
      }
      push() {
        const DD = this[GD],
          JD = DD.items,
          FD = DD.tmpItems,
          kD = DD[hD],
          UD = DD[rD];
        let xD = FD.length;
        for (let dD = 0, uD = arguments.length; dD < uD; dD++, xD++) {
          const uD = dD < 0 || arguments.length <= dD ? void 0 : arguments[dD];
          if (void 0 === uD || null === uD) return;
          "object" === typeof uD && UD && AF(uD, UD, DD, dD), kD.indexedOperation(xD, sD.ADD), JD.push(uD), FD.push(uD), uD[hD]?.setParent(this, kD.root, xD)
        }
        return xD
      }
      pop() {
        const DD = this[GD],
          JD = DD.tmpItems,
          FD = DD.deletedIndexes;
        let kD = -1;
        for (let UD = JD.length - 1; UD >= 0; UD--)
          if (!0 !== FD[UD]) {
            kD = UD;
            break
          } if (kD < 0) return;
        const sD = DD.$isUnsentAdd(kD);
        return DD[hD].delete(kD), sD ? DD.$cancelAdd(kD) : FD[kD] = !0, DD.items.pop()
      }
      at(DD) {
        return DD < 0 && (DD += this.length), this.items[DD]
      }
      $wireIndex(DD) {
        const JD = this.deletedIndexes;
        if (0 === JD.length) return DD;
        const FD = this.tmpItems;
        let kD = 0;
        for (let sD = 0; sD < FD.length; sD++)
          if (!0 !== JD[sD]) {
            if (kD === DD) return sD;
            kD++
          } return FD.length + (DD - kD)
      }
      $isUnsentAdd(DD) {
        const JD = this[hD];
        return 0 === (576 & JD.flags) && !JD.paused && "string" !== typeof this[rD] && JD.operationAt(DD) === sD.ADD
      }
      $cancelAdd(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FD = this[hD],
          kD = this.tmpItems[DD];
        this.tmpItems.splice(DD, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(DD, 1), FD.removeAt(DD, 1);
        const sD = kD?.[hD];
        void 0 !== sD && void 0 === sD.root && sD.removeParent(this), JD && this.$reindexChildren(DD)
      }
      $reindexChildren(DD, JD) {
        if (!this[hD].hasFilteredFields) return;
        if ("string" === typeof this[rD]) return;
        const FD = this.tmpItems,
          kD = FD.length;
        if (void 0 !== JD)
          for (; DD < kD && FD[DD] === JD[DD];) DD++;
        for (let sD = DD; sD < kD; sD++) FD[sD]?.[hD]?.setParentIndex(this, sD)
      }
      $changeAt(DD, JD) {
        if (void 0 === JD || null === JD) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[DD] === JD) return;
        const FD = void 0 !== this.items[DD] ? "object" === typeof JD ? sD.DELETE_AND_ADD : sD.REPLACE : sD.ADD,
          kD = this.$wireIndex(DD),
          UD = this[hD];
        return UD.change(kD, FD), JD[hD]?.setParent(this, UD.root, kD), kD
      }
      $deleteAt(DD, JD) {
        this[hD].delete(this.$wireIndex(DD), JD)
      }
      $setAt(DD, JD, FD) {
        FD === sD.ADD && void 0 !== this.items[DD] ? this.items.splice(DD, 0, JD) : FD === sD.DELETE_AND_MOVE ? (this.items.splice(DD, 1), this.items[DD] = JD) : (DD > this.items.length && (this._needsCompaction = !0), this.items[DD] = JD)
      }
      clear() {
        const DD = this[GD];
        if (0 === DD.items.length) return;
        const JD = DD[hD];
        JD.forEachChild(((DD, FD) => {
          JD.root?.remove(DD)
        })), JD.discard(), JD.operation(sD.CLEAR), DD.items.length = 0, DD.tmpItems.length = 0
      } [LD]() {
        const DD = this[GD] ?? this,
          JD = DD[hD];
        if (JD.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const FD = DD.items;
        for (let kD = 0; kD < FD.length; kD++) FD[kD]?.[LD]?.();
        DD.items.length = 0, DD.tmpItems.length = 0, DD.deletedIndexes.length = 0, JD.recycle(), DD[dD] = void 0
      }
      concat() {
        return new Fk(...this.items.concat(...arguments))
      }
      join(DD) {
        return this.items.join(DD)
      }
      reverse() {
        const DD = this[GD],
          JD = DD[hD];
        if (JD.has() || DD.deletedIndexes.length > 0) {
          const JD = DD.items.slice().reverse();
          return this.clear(), this.push(...JD), this
        }
        return JD.operation(sD.REVERSE), DD.items.reverse(), DD.tmpItems.reverse(), DD.$reindexChildren(0), this
      }
      shift() {
        const DD = this[GD],
          JD = DD.items;
        if (0 === JD.length) return;
        const FD = DD[hD],
          kD = DD.deletedIndexes;
        let UD = 0;
        for (; !0 === kD[UD];) UD++;
        const xD = DD.$isUnsentAdd(UD);
        return FD.delete(UD, sD.DELETE), xD ? DD.$cancelAdd(UD) : kD[UD] = !0, JD.shift()
      }
      slice(DD, JD) {
        const FD = new Fk;
        return FD.push(...this.items.slice(DD, JD)), FD
      }
      sort() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dk;
        const JD = this[GD];
        JD.isMovingItems = !0;
        const FD = JD[hD];
        return JD.items.sort(DD).forEach(((DD, JD) => FD.change(JD, sD.REPLACE))), JD.tmpItems.sort(DD), JD.$reindexChildren(0), JD.isMovingItems = !1, this
      }
      splice(DD, JD) {
        const FD = this[GD],
          kD = FD[hD],
          UD = FD.items,
          xD = FD.tmpItems,
          dD = FD.deletedIndexes,
          uD = UD.length,
          pD = xD.length;
        for (var zD = arguments.length, jD = new Array(zD > 2 ? zD - 2 : 0), tD = 2; tD < zD; tD++) jD[tD - 2] = arguments[tD];
        const eD = jD.length,
          yD = [];
        for (let sD = 0; sD < pD; sD++) !0 !== dD[sD] && yD.push(sD);
        let rD;
        if (uD > DD) {
          void 0 === JD && (JD = uD - DD);
          for (let UD = DD; UD < DD + JD; UD++) {
            const DD = yD[UD],
              JD = FD.$isUnsentAdd(DD);
            kD.delete(DD, sD.DELETE), JD ? (rD ??= []).push(DD) : dD[DD] = !0
          }
        } else JD = 0;
        if (eD > 0) {
          const UD = yD[DD] ?? uD,
            pD = Math.min(eD, JD);
          for (let DD = 0; DD < pD; DD++) {
            const JD = UD + DD;
            let FD;
            const uD = void 0 !== rD ? rD.indexOf(JD) : -1; - 1 !== uD ? (rD.splice(uD, 1), FD = sD.ADD) : FD = dD[JD] ? sD.DELETE_AND_ADD : sD.ADD, kD.indexedOperation(JD, FD), xD[JD] = jD[DD], dD[JD] = !1, jD[DD][hD]?.setParent(this, kD.root, JD)
          }
          const zD = eD - pD;
          if (zD > 0) {
            const DD = UD + pD;
            kD.insertAt(DD, zD);
            for (let JD = 0; JD < zD; JD++) jD[pD + JD][hD]?.setParent(this, kD.root, DD + JD);
            dD.length > 0 && dD.splice(DD, 0, ...new Array(zD).fill(!1)), xD.splice(DD, 0, ...jD.slice(pD)), FD.$reindexChildren(DD + zD)
          }
        }
        if (void 0 !== rD && rD.length > 0) {
          for (let DD = rD.length - 1; DD >= 0; DD--) FD.$cancelAdd(rD[DD], !1);
          FD.$reindexChildren(rD[0])
        }
        return kD.root?.enqueueChangeTree(kD), UD.splice(DD, JD, ...jD)
      }
      unshift() {
        const DD = this[GD],
          JD = DD[hD];
        JD.unshift(arguments.length);
        for (let kD = 0; kD < arguments.length; kD++)(kD < 0 || arguments.length <= kD ? void 0 : arguments[kD])?.[hD]?.setParent(this, JD.root, kD);
        const FD = DD.deletedIndexes;
        return FD.length > 0 && FD.unshift(...new Array(arguments.length).fill(!1)), DD.tmpItems.unshift(...arguments), DD.$reindexChildren(arguments.length), DD.items.unshift(...arguments)
      }
      indexOf(DD, JD) {
        return this.items.indexOf(DD, JD)
      }
      lastIndexOf(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(DD, JD)
      }
      every(DD, JD) {
        return this.items.every(DD, JD)
      }
      some(DD, JD) {
        return this.items.some(DD, JD)
      }
      forEach(DD, JD) {
        return this.items.forEach(DD, JD)
      }
      map(DD, JD) {
        return this.items.map(DD, JD)
      }
      filter(DD, JD) {
        return this.items.filter(DD, JD)
      }
      reduce(DD, JD) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(DD, JD) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(DD, JD) {
        return this.items.find(DD, JD)
      }
      findIndex(DD, JD) {
        return this.items.findIndex(DD, JD)
      }
      fill(DD, JD, FD) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(DD, JD, FD) {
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
        return Fk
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
      includes(DD, JD) {
        return this.items.includes(DD, JD)
      }
      flatMap(DD, JD) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(DD) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(DD, JD) {
        const FD = this.items.slice();
        return DD < 0 && (DD += this.length), FD[DD] = JD, new Fk(...FD)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(DD) {
        return this.items.slice().sort(DD)
      }
      toSpliced(DD, JD) {
        for (var FD = arguments.length, kD = new Array(FD > 2 ? FD - 2 : 0), sD = 2; sD < FD; sD++) kD[sD - 2] = arguments[sD];
        const UD = this.items.slice();
        return UD.splice.apply(UD, arguments), UD
      }
      shuffle() {
        return this.move((DD => {
          let JD = this.items.length;
          for (; 0 != JD;) {
            let DD = Math.floor(Math.random() * JD);
            JD--, [this[JD], this[DD]] = [this[DD], this[JD]]
          }
        }))
      }
      move(DD) {
        return this.isMovingItems = !0, DD(this), this.isMovingItems = !1, this
      } [tD](DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FD = this[GD] ?? this;
        return JD || FD.deletedIndexes[DD] ? FD.items[DD] : FD.tmpItems[DD] || FD.items[DD]
      } [eD](DD) {
        const JD = this[GD] ?? this;
        JD.items[DD] = void 0, JD._needsCompaction = !0
      } [BD]() {
        const DD = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, DD), this.deletedIndexes.length = 0)
      } [SD]() {
        const DD = this[GD] ?? this;
        DD._needsCompaction && (DD._needsCompaction = !1, DD.items = DD.items.filter((DD => void 0 !== DD)))
      } [yD](DD, JD, FD) {
        const kD = this[GD] ?? this,
          sD = kD.items;
        let UD = !1;
        for (let xD = 0; xD < sD.length; xD++) {
          const dD = sD[xD];
          DD.has(xD) ? FD(dD) : (UD = !0, JD(dD, xD), kD[eD](xD))
        }
        UD && kD[SD]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((DD => "function" === typeof DD.toJSON ? DD.toJSON() : DD))
      }
      clone(DD) {
        let JD;
        return DD ? (JD = new Fk, JD.push(...this.items)) : JD = new Fk(...this.map((DD => DD[hD] ? DD.clone() : DD))), JD
      }
    }
    nJ("array", {
      constructor: Fk
    });
    class kk {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(DD) {
        const JD = this.indexByKey[DD];
        return void 0 === JD ? void 0 : JD
      }
      assign(DD) {
        const JD = this.nextIndex++;
        return this.indexByKey[DD] = JD, this.keyByIndex.set(JD, DD), JD
      }
      snapshot(DD, JD) {
        (this.snapshots ??= new Map).set(DD, JD)
      }
      forgetSnapshot(DD) {
        this.snapshots?.delete(DD)
      }
      snapshotAt(DD) {
        return this.snapshots?.get(DD)
      }
      setIndex(DD, JD) {
        this.keyByIndex.set(DD, JD), this.indexByKey[JD] = DD
      }
      keyOf(DD) {
        return this.keyByIndex.get(DD)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [DD] of this.snapshots) {
            const JD = this.keyByIndex.get(DD);
            void 0 !== JD && (delete this.indexByKey[JD], this.keyByIndex.delete(DD))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class sk {
      [hD];
      [dD];
      childType;
      [rD];
      $items = new Map;
      journal = new kk;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(DD) {
        (this._stream ??= cJ()).maxPerTick = DD
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(DD) {
        (this._stream ??= cJ()).priority = DD
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[pD] = EF;
      static[zD] = XF;
      static COLLECTION_KIND = oF;
      static[jD](DD, JD, FD) {
        if (!FD || "string" === typeof DD[rD]) return !0;
        const kD = DD[tD](JD) ?? DD.journal.snapshotAt(JD);
        return FD.isChangeTreeVisible(kD[hD])
      }
      static is(DD) {
        return void 0 !== DD.map
      }
      constructor(DD) {
        if (Object.defineProperty(this, hD, {
            value: new bF(this),
            enumerable: !1,
            writable: !0
          }), this[rD] = void 0, DD)
          if (DD instanceof Map || DD instanceof sk) DD.forEach(((DD, JD) => this.set(JD, DD)));
          else
            for (const JD in DD) this.set(JD, DD[JD])
      }
      static initializeForDecoder() {
        const DD = Object.create(sk.prototype);
        return DD.$items = new Map, DD.journal = new kk, DD[rD] = void 0, iF(DD), DD
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return sk
      }
      set(DD, JD) {
        if (void 0 === JD || null === JD) throw new Error(`MapSchema#set('${DD}', ${JD}): trying to set ${JD} value on '${DD}'.`);
        "object" === typeof JD && this[rD] && AF(JD, this[rD], this, DD), DD = DD.toString();
        const FD = this[hD],
          kD = void 0 !== JD[hD],
          UD = this.journal;
        let xD, dD = UD.indexOf(DD);
        if (void 0 !== dD) {
          xD = sD.REPLACE;
          const FD = this.$items.get(DD);
          if (FD === JD) return;
          kD && (xD = sD.DELETE_AND_ADD, void 0 !== FD && FD[hD].root?.remove(FD[hD])), void 0 !== UD.snapshotAt(dD) && UD.forgetSnapshot(dD)
        } else dD = UD.assign(DD), xD = sD.ADD;
        return this.$items.set(DD, JD), xD === sD.ADD && FD.isStreamCollection ? void 0 !== FD.root && ZJ(this, FD.root, dD) : FD.change(dD, xD), kD && JD[hD].setParent(this, FD.root, dD), this
      }
      get(DD) {
        return this.$items.get(DD)
      }
      getOrInsert(DD, JD) {
        return this.$items.has(DD) ? this.$items.get(DD) : (this.set(DD, JD), JD)
      }
      getOrInsertComputed(DD, JD) {
        if (this.$items.has(DD)) return this.$items.get(DD);
        const FD = JD(DD);
        return this.set(DD, FD), FD
      }
      delete(DD) {
        if (!this.$items.has(DD)) return !1;
        const JD = this.journal.indexOf(DD),
          FD = this.$items.get(DD),
          kD = this[hD];
        if (kD.isStreamCollection) {
          const sD = kD.root;
          let UD = !1;
          return void 0 !== sD && (UD = VJ(this, sD, this[dD], JD)), void 0 !== FD?.[hD] && sD?.remove(FD[hD]), this.$items.delete(DD), UD || this.journal.snapshot(JD, FD), !0
        }
        return this.journal.snapshot(JD, FD), kD.delete(JD), this.$items.delete(DD)
      }
      clear() {
        const DD = this[hD];
        DD.discard(), DD.forEachChild(((JD, FD) => {
          DD.root?.remove(JD)
        })), this.journal.reset(), this.$items.clear(), DD.operation(sD.CLEAR)
      } [LD]() {
        const DD = this[hD];
        if (DD.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((DD => DD?.[LD]?.())), this.$items.clear(), this.journal.reset(), DD.recycle(), this[dD] = void 0
      }
      has(DD) {
        return this.$items.has(DD)
      }
      forEach(DD) {
        this.$items.forEach(DD)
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
        this[hD].pause()
      }
      resumeTracking() {
        this[hD].resume()
      }
      untracked(DD) {
        return this[hD].untracked(DD)
      }
      get isTrackingPaused() {
        return this[hD].paused
      }
      setIndex(DD, JD) {
        this.journal.setIndex(DD, JD)
      }
      getIndex(DD) {
        return this.journal.keyOf(DD)
      } [tD](DD) {
        const JD = this.journal.keyOf(DD);
        return void 0 !== JD ? this.$items.get(JD) : void 0
      } [eD](DD) {
        const JD = this.journal.keyOf(DD);
        void 0 !== JD && (this.$items.delete(JD), this.journal.keyByIndex.delete(DD))
      } [yD](DD, JD, FD) {
        let kD = null;
        if (this.$items.forEach(((sD, UD) => {
            DD.has(UD) ? FD(sD) : ((kD ??= new Set).add(UD), JD(sD, UD))
          })), null !== kD) {
          kD.forEach((DD => {
            this.$items.delete(DD), delete this.journal.indexByKey[DD]
          }));
          const DD = [];
          this.journal.keyByIndex.forEach(((JD, FD) => {
            kD.has(JD) && DD.push(FD)
          }));
          for (let JD = 0; JD < DD.length; JD++) this.journal.keyByIndex.delete(DD[JD])
        }
      } [BD]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(DD) {
        mJ(this, DD)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (DD => {
          let [JD, FD] = DD;
          return [JD, "function" === typeof FD.toJSON ? FD.toJSON() : FD]
        })))
      }
      clone(DD) {
        let JD;
        return DD ? JD = Object.assign(new sk, this) : (JD = new sk, this.forEach(((DD, FD) => {
          DD[hD] ? JD.set(FD, DD.clone()) : JD.set(FD, DD)
        }))), JD
      }
    }
    nJ("map", {
      constructor: sk
    });
    class Uk {
      [hD];
      [dD];
      [rD];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(DD) {
        (this._stream ??= cJ()).maxPerTick = DD
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(DD) {
        (this._stream ??= cJ()).priority = DD
      }
      static[pD] = YF;
      static[zD] = XF;
      static COLLECTION_KIND = PF;
      static[jD](DD, JD, FD) {
        return !FD || "string" === typeof DD[rD] || FD.isChangeTreeVisible((DD[tD](JD) ?? DD.deletedItems[JD])[hD])
      }
      static is(DD) {
        return void 0 !== DD.collection
      }
      constructor(DD) {
        Object.defineProperty(this, hD, {
          value: new bF(this),
          enumerable: !1,
          writable: !0
        }), this[rD] = void 0, DD && DD.forEach((DD => this.add(DD)))
      }
      static initializeForDecoder() {
        const DD = Object.create(Uk.prototype);
        return DD.$items = new Map, DD.deletedItems = {}, DD.$refId = 0, DD[rD] = void 0, iF(DD), DD
      }
      add(DD) {
        const JD = this.$refId++,
          FD = this[hD];
        return this.$items.set(JD, DD), FD.isStreamCollection ? void 0 !== FD.root && ZJ(this, FD.root, JD) : FD.change(JD), void 0 !== DD[hD] && DD[hD].setParent(this, FD.root, JD), JD
      }
      at(DD) {
        const JD = Array.from(this.$items.keys())[DD];
        return this.$items.get(JD)
      }
      entries() {
        return this.$items.entries()
      }
      delete(DD) {
        const JD = this.$items.entries();
        let FD, kD;
        for (;
          (kD = JD.next()) && !kD.done;)
          if (DD === kD.value[1]) {
            FD = kD.value[0];
            break
          } if (void 0 === FD) return !1;
        const sD = this[hD];
        if (sD.isStreamCollection) {
          const DD = sD.root,
            JD = this.$items.get(FD);
          return void 0 !== DD && VJ(this, DD, this[dD], FD), void 0 !== JD?.[hD] && DD?.remove(JD[hD]), this.deletedItems[FD] = JD, this.$items.delete(FD)
        }
        return this.deletedItems[FD] = sD.delete(FD), this.$items.delete(FD)
      }
      clear() {
        const DD = this[hD];
        DD.discard(), DD.forEachChild(((JD, FD) => {
          DD.root?.remove(JD)
        })), this.$items.clear(), DD.operation(sD.CLEAR)
      } [LD]() {
        const DD = this[hD];
        if (DD.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((DD => DD?.[LD]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, DD.recycle(), this[dD] = void 0
      }
      has(DD) {
        return Array.from(this.$items.values()).some((JD => JD === DD))
      }
      forEach(DD) {
        this.$items.forEach(((JD, FD, kD) => DD(JD, FD, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[hD].pause()
      }
      resumeTracking() {
        this[hD].resume()
      }
      untracked(DD) {
        return this[hD].untracked(DD)
      }
      get isTrackingPaused() {
        return this[hD].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(DD, JD) {}
      getIndex(DD) {
        return DD
      } [tD](DD) {
        return this.$items.get(DD)
      } [eD](DD) {
        this.$items.delete(DD)
      } [yD](DD, JD, FD) {
        let kD = null;
        if (this.$items.forEach(((sD, UD) => {
            DD.has(UD) ? FD(sD) : ((kD ??= []).push(UD), JD(sD, UD))
          })), null !== kD)
          for (let sD = 0; sD < kD.length; sD++) this[eD](kD[sD])
      } [BD]() {
        for (const DD in this.deletedItems) delete this.deletedItems[DD]
      }
      _dropView(DD) {
        mJ(this, DD)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const DD = [];
        return this.forEach(((JD, FD) => {
          DD.push("function" === typeof JD.toJSON ? JD.toJSON() : JD)
        })), DD
      }
      clone(DD) {
        let JD;
        return DD ? JD = Object.assign(new Uk, this) : (JD = new Uk, this.forEach((DD => {
          DD[hD] ? JD.add(DD.clone()) : JD.add(DD)
        }))), JD
      }
    }
    nJ("collection", {
      constructor: Uk
    });
    class xk {
      [hD];
      [dD];
      [rD];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(DD) {
        (this._stream ??= cJ()).maxPerTick = DD
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(DD) {
        (this._stream ??= cJ()).priority = DD
      }
      static[pD] = YF;
      static[zD] = XF;
      static COLLECTION_KIND = vF;
      static[jD](DD, JD, FD) {
        return !FD || "string" === typeof DD[rD] || FD.isVisible((DD[tD](JD) ?? DD.deletedItems[JD])[hD])
      }
      static is(DD) {
        return void 0 !== DD.set
      }
      constructor(DD) {
        Object.defineProperty(this, hD, {
          value: new bF(this),
          enumerable: !1,
          writable: !0
        }), this[rD] = void 0, DD && DD.forEach((DD => this.add(DD)))
      }
      static initializeForDecoder() {
        const DD = Object.create(xk.prototype);
        return DD.$items = new Map, DD.deletedItems = {}, DD.$refId = 0, DD[rD] = void 0, iF(DD), DD
      }
      add(DD) {
        if (this.has(DD)) return !1;
        const JD = this.$refId++,
          FD = this[hD];
        return this.$items.set(JD, DD), FD.isStreamCollection ? void 0 !== FD.root && ZJ(this, FD.root, JD) : FD.change(JD, sD.ADD), void 0 !== DD[hD] && DD[hD].setParent(this, FD.root, JD), JD
      }
      entries() {
        return this.$items.entries()
      }
      delete(DD) {
        const JD = this.$items.entries();
        let FD, kD;
        for (;
          (kD = JD.next()) && !kD.done;)
          if (DD === kD.value[1]) {
            FD = kD.value[0];
            break
          } if (void 0 === FD) return !1;
        const sD = this[hD];
        if (sD.isStreamCollection) {
          const DD = sD.root,
            JD = this.$items.get(FD);
          return void 0 !== DD && VJ(this, DD, this[dD], FD), void 0 !== JD?.[hD] && DD?.remove(JD[hD]), this.deletedItems[FD] = JD, this.$items.delete(FD)
        }
        return this.deletedItems[FD] = sD.delete(FD), this.$items.delete(FD)
      }
      clear() {
        const DD = this[hD];
        DD.discard(), this.$items.clear(), DD.operation(sD.CLEAR)
      } [LD]() {
        const DD = this[hD];
        if (DD.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((DD => DD?.[LD]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, DD.recycle(), this[dD] = void 0
      }
      has(DD) {
        const JD = this.$items.values();
        let FD, kD = !1;
        for (;
          (FD = JD.next()) && !FD.done;)
          if (DD === FD.value) {
            kD = !0;
            break
          } return kD
      }
      forEach(DD) {
        this.$items.forEach(((JD, FD, kD) => DD(JD, FD, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[hD].pause()
      }
      resumeTracking() {
        this[hD].resume()
      }
      untracked(DD) {
        return this[hD].untracked(DD)
      }
      get isTrackingPaused() {
        return this[hD].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(DD, JD) {}
      getIndex(DD) {
        return DD
      } [tD](DD) {
        return this.$items.get(DD)
      } [eD](DD) {
        this.$items.delete(DD)
      } [yD](DD, JD, FD) {
        let kD = null;
        if (this.$items.forEach(((sD, UD) => {
            DD.has(UD) ? FD(sD) : ((kD ??= []).push(UD), JD(sD, UD))
          })), null !== kD)
          for (let sD = 0; sD < kD.length; sD++) this[eD](kD[sD])
      } [BD]() {
        for (const DD in this.deletedItems) delete this.deletedItems[DD]
      }
      _dropView(DD) {
        mJ(this, DD)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const DD = [];
        return this.forEach(((JD, FD) => {
          DD.push("function" === typeof JD.toJSON ? JD.toJSON() : JD)
        })), DD
      }
      clone(DD) {
        let JD;
        return DD ? JD = Object.assign(new xk, this) : (JD = new xk, this.forEach((DD => {
          DD[hD] ? JD.add(DD.clone()) : JD.add(DD)
        }))), JD
      }
    }
    nJ("set", {
      constructor: xk
    });
    class dk {
      [hD];
      [dD];
      [rD];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(DD) {
        (this._stream ??= cJ()).maxPerTick = DD
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(DD) {
        (this._stream ??= cJ()).priority = DD
      }
      static $isStream = !0;
      static[pD] = YF;
      static[zD] = XF;
      static COLLECTION_KIND = lF;
      static[jD](DD, JD, FD) {
        if (!FD) return !0;
        const kD = DD[tD](JD);
        return void 0 !== kD && FD.isVisible(kD[hD])
      }
      static is(DD) {
        return DD && void 0 !== DD.stream
      }
      constructor() {
        Object.defineProperty(this, hD, {
          value: new bF(this),
          enumerable: !1,
          writable: !0
        }), this[rD] = void 0
      }
      static initializeForDecoder() {
        const DD = Object.create(dk.prototype);
        return DD.$items = new Map, DD.$nextPosition = 0, DD._itemIndex = new Map, DD[rD] = void 0, iF(DD), DD
      }
      add(DD) {
        if (this._itemIndex.has(DD)) return -1;
        const JD = this.$nextPosition++;
        this.$items.set(JD, DD), this._itemIndex.set(DD, JD);
        const FD = this[hD].root;
        return void 0 !== DD[hD] && DD[hD].setParent(this, FD, JD), void 0 !== FD && ZJ(this, FD, JD), JD
      }
      remove(DD) {
        const JD = this._itemIndex.get(DD);
        if (void 0 === JD) return !1;
        this._itemIndex.delete(DD), this.$items.delete(JD);
        const FD = this[hD].root;
        return void 0 !== FD && (VJ(this, FD, this[dD], JD), void 0 !== DD[hD] && FD.remove(DD[hD])), !0
      }
      has(DD) {
        return this._itemIndex.has(DD)
      }
      clear() {
        const DD = this[hD].root;
        if (void 0 !== DD) {
          ! function(DD, JD, FD) {
            const kD = DD._stream;
            if (void 0 !== kD) {
              kD.broadcastPending.clear();
              for (const DD of kD.sentBroadcast) kD.broadcastDeletes.add(DD);
              kD.sentBroadcast.clear(), JD.forEachActiveView((DD => {
                kD.pendingByView.get(DD.id)?.clear();
                const JD = kD.sentByView.get(DD.id);
                if (void 0 !== JD && JD.size > 0) {
                  let kD = DD.changes.get(FD);
                  void 0 === kD && (kD = new Map, DD.changes.set(FD, kD));
                  for (const DD of JD) kD.set(DD, sD.DELETE);
                  JD.clear()
                }
              }))
            }
          }(this, DD, this[dD]);
          for (const JD of this.$items.values()) void 0 !== JD[hD] && DD.remove(JD[hD])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(DD) {
        for (const [JD, FD] of this.$items) DD(FD, JD, this)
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
      setIndex(DD, JD) {}
      getIndex(DD) {
        return DD
      } [tD](DD) {
        return this.$items.get(DD)
      } [eD](DD) {
        const JD = this.$items.get(DD);
        void 0 !== JD && (this._itemIndex.delete(JD), this.$items.delete(DD))
      } [yD]() {} [BD]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const DD = [];
        return this.forEach((JD => {
          DD.push("function" === typeof JD?.toJSON ? JD.toJSON() : JD)
        })), DD
      }
      clone(DD) {
        if (DD) {
          return Object.assign(new dk, this)
        }
        const JD = new dk;
        return JD.maxPerTick = this.maxPerTick, this.forEach((DD => {
          JD.add("function" === typeof DD?.clone ? DD.clone() : DD)
        })), JD
      }
      _dropView(DD) {
        mJ(this, DD)
      }
      _unregister() {}
    }
    nJ("stream", {
      constructor: dk
    });
    class uk {
      [nD] = !0;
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
      constructor(DD) {
        this._type = DD
      }
      default (DD) {
        return this._default = DD, this._hasDefault = !0, this
      }
      view(DD) {
        return this._view = DD ?? -1, this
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
        const DD = this._type;
        if (DD && "object" === typeof DD && void 0 !== DD.array) throw new Error(IJ);
        return this._stream = !0, this
      }
      priority(DD) {
        return this._streamPriority = DD, this
      }
      deprecated() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = DD, this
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

    function pk(DD) {
      return null != DD && !0 === DD[nD]
    }

    function zk(DD) {
      return () => new uk(DD)
    }

    function jk(DD) {
      if (pk(DD)) {
        const JD = DD._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof JD?`use the type name instead: t.array("${JD}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return DD
    }

    function tk(DD) {
      return new uk({
        quantized: EJ(DD)
      })
    }
    const ek = Object.freeze({
        string: zk("string"),
        number: zk("number"),
        boolean: zk("boolean"),
        int8: zk("int8"),
        uint8: zk("uint8"),
        int16: zk("int16"),
        uint16: zk("uint16"),
        int32: zk("int32"),
        uint32: zk("uint32"),
        int64: zk("int64"),
        uint64: zk("uint64"),
        float32: zk("float32"),
        float64: zk("float64"),
        bigint64: zk("bigint64"),
        biguint64: zk("biguint64"),
        ref: DD => new uk(DD),
        array: DD => new uk({
          array: jk(DD)
        }),
        map: DD => new uk({
          map: jk(DD)
        }),
        set: DD => new uk({
          set: jk(DD)
        }),
        collection: DD => new uk({
          collection: jk(DD)
        }),
        stream: DD => {
          const JD = new uk({
            stream: jk(DD)
          });
          return JD._stream = !0, JD
        },
        quantized: tk,
        angle: DD => tk({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: DD?.bits ?? 16
        })
      }),
      yk = -1;

    function hk(DD) {
      return RJ.register(DD), DD
    }

    function rk() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yk;
      return function(JD, FD) {
        const kD = OJ.initialize(JD.constructor);
        OJ.setTag(kD, FD, DD)
      }
    }

    function Gk(DD, JD) {
      const FD = OJ.initialize(DD.constructor);
      OJ.setUnreliable(FD, JD)
    }

    function Bk(DD, JD) {
      const FD = OJ.initialize(DD.constructor);
      OJ.setPatchOnly(FD, JD)
    }

    function Lk(DD, JD) {
      const FD = OJ.initialize(DD.constructor);
      OJ.setFullStateOnly(FD, JD)
    }

    function Sk(DD, JD) {
      return function(FD, kD) {
        const sD = FD.constructor;
        if (!DD) throw new Error(`${sD.name}: @type() reference provided for "${kD}" is undefined. Make sure you don't have any circular dependencies.`);
        DD = oJ(DD, `${sD.name}.${kD}`), RJ.register(sD);
        const UD = Object.getPrototypeOf(sD)[Symbol.metadata],
          xD = OJ.initialize(sD);
        let dD = xD[kD];
        if (void 0 !== xD[dD]) {
          if (xD[dD].deprecated) return;
          if (void 0 !== xD[dD].type) {
            const DD = new Error(`@colyseus/schema: Duplicate '${kD}' definition on '${sD.name}'.\nCheck @type() annotation`);
            throw new Error(`${DD.message} ${DD.stack.split("\n")[4].trim()}`)
          }
        } else dD = xD[CD] ?? (UD && UD[CD]) ?? -1, dD++;
        if (JD && JD.manual) OJ.addField(xD, dD, kD, DD, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: JD,
            childType: FD
          } = HJ(DD);
          OJ.addField(xD, dD, kD, DD, nk(kD, dD, FD, JD))
        }
        xD[qD][kD] && Object.defineProperty(FD, kD, xD[qD][kD]), ("string" === typeof DD || YJ(DD)) && (xD[cD] || Object.defineProperty(xD, cD, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), xD[cD][dD] = "string" === typeof DD ? JJ[DD] : aJ(DD.quantized))
      }
    }
    const fk = {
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

    function nk(DD, JD, FD, kD) {
      let UD;
      return UD = kD ? function(DD, JD, FD, kD) {
        const UD = kD.constructor === Fk,
          xD = kD.constructor === sk;
        return function(DD) {
          const kD = this[fD],
            dD = kD[JD];
          if (DD !== dD) {
            if (void 0 !== DD && null !== DD) {
              if (!UD || DD instanceof Fk)
                if (!xD || DD instanceof sk) DD[rD] = FD;
                else {
                  const JD = new sk;
                  if (JD[rD] = FD, DD instanceof Map) DD.forEach(((DD, FD) => JD.set(FD, DD)));
                  else
                    for (const FD in DD) JD.set(FD, DD[FD]);
                  DD = JD
                }
              else {
                const JD = new Fk;
                JD[rD] = FD, JD.push(...DD), DD = JD
              }
              const kD = this[hD],
                pD = this.constructor;
              void 0 !== dD && null !== dD && dD[hD] ? (kD.root?.remove(dD[hD]), pD[uD](kD, JD, sD.DELETE_AND_ADD)) : pD[uD](kD, JD, sD.ADD), DD[hD]?.setParent(this, kD.root, JD)
            } else void 0 !== dD && null !== dD && this[hD].delete(JD);
            kD[JD] = DD
          }
        }
      }(0, JD, FD, kD) : "string" === typeof FD ? function(DD, JD, FD) {
        const kD = fk[FD],
          UD = "string" === FD,
          xD = "boolean" === FD;
        return function(FD) {
          const dD = this[fD],
            pD = dD[JD];
          if (FD !== pD) {
            if (void 0 !== FD && null !== FD) {
              if (!xD && void 0 !== kD && typeof FD !== kD && (!UD || null !== FD)) {
                const JD = FD && FD.constructor ? ` (${FD.constructor.name})` : "";
                throw new WF(`a '${kD}' was expected, but '${JSON.stringify(FD)}'${JD} was provided in ${this.constructor.name}#${DD}`)
              }
              this.constructor[uD](this[hD], JD, sD.ADD)
            } else void 0 !== pD && null !== pD && this[hD].delete(JD);
            dD[JD] = FD
          }
        }
      }(DD, JD, FD) : YJ(FD) ? function(DD, JD, FD) {
        return function(kD) {
          const UD = this[fD],
            xD = UD[JD];
          if (void 0 !== kD && null !== kD) {
            if ("number" !== typeof kD) throw new WF(`a 'number' was expected, but '${JSON.stringify(kD)}' was provided in ${this.constructor.name}#${DD}`);
            if ((kD = NJ(FD, MJ(FD, kD))) === xD) return;
            this.constructor[uD](this[hD], JD, sD.ADD)
          } else {
            if (kD === xD) return;
            void 0 !== xD && null !== xD && this[hD].delete(JD)
          }
          UD[JD] = kD
        }
      }(DD, JD, FD.quantized) : function(DD, JD, FD) {
        return function(kD) {
          const UD = this[fD],
            xD = UD[JD];
          if (kD !== xD) {
            if (void 0 !== kD && null !== kD) {
              AF(kD, FD, this, DD);
              const UD = this[hD],
                dD = this.constructor;
              void 0 !== xD && null !== xD && xD[hD] ? (UD.root?.remove(xD[hD]), dD[uD](UD, JD, sD.DELETE_AND_ADD)) : dD[uD](UD, JD, sD.ADD), kD[hD]?.setParent(this, UD.root, JD)
            } else void 0 !== xD && null !== xD && this[hD].delete(JD);
            UD[JD] = kD
          }
        }
      }(DD, JD, FD), {
        get: function() {
          return this[fD][JD]
        },
        set: UD,
        enumerable: !0,
        configurable: !0
      }
    }

    function qk() {
      let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(JD, FD) {
        const kD = OJ.initialize(JD.constructor);
        OJ.setDeprecated(kD, FD), DD && (kD[qD] ??= {}, kD[qD][FD] = {
          get: function() {
            throw new Error(`${FD} is deprecated.`)
          },
          set: function(DD) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(JD, FD, kD[qD][FD]))
      }
    }
    let Ik = !1;

    function ck(DD, JD, FD) {
      Ik || (Ik = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let kD in JD) Sk(JD[kD], FD)(DD.prototype, kD);
      return DD
    }

    function Ck(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vk;
      if (null == DD || "object" !== typeof DD) throw new Error(`schema(): first argument must be a fields object (got ${typeof DD}).`);
      const kD = {},
        sD = {},
        UD = {},
        xD = {},
        dD = (DD, JD) => {
          if (JD.hasDefault)((DD, JD) => {
            "function" === typeof JD ? xD[DD] = JD : JD && "function" === typeof JD.clone ? xD[DD] = () => JD.clone() : UD[DD] = JD
          })(DD, JD.default);
          else if (!JD.optional) {
            const FD = function(DD) {
              if (DD && "object" === typeof DD) {
                if (void 0 !== DD.array) return () => new Fk;
                if (void 0 !== DD.map) return () => new sk;
                if (void 0 !== DD.set) return () => new xk;
                if (void 0 !== DD.collection) return () => new Uk;
                if (void 0 !== DD.stream) return () => new dk
              } else if ("function" === typeof DD && Vk.is(DD) && (!DD.prototype.initialize || 0 === DD.prototype.initialize.length)) return () => new DD
            }(JD.type);
            FD && (xD[DD] = FD)
          }
        },
        uD = {},
        pD = [],
        zD = [],
        jD = {},
        tD = [],
        eD = [],
        yD = {},
        hD = [];
      for (const fD in DD) {
        const FD = DD[fD],
          UD = `schema(${JD?`'${JD}'`:""}): field '${fD}'`;
        if (pk(FD)) {
          const DD = FD.toDefinition();
          if (DD.noSync) {
            if (void 0 !== DD.view || DD.unreliable || DD.patchOnly || DD.fullStateOnly || DD.stream) throw new Error(`${UD} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            dD(fD, DD);
            continue
          }
          if (DD.patchOnly && DD.fullStateOnly) throw new Error(`${UD} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const JD = oJ(DD.type, UD);
          if ("function" === typeof JD && !Vk.is(JD)) throw new Error(`${UD} is a synced ref to non-Schema class '${JD.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          kD[fD] = JD, void 0 !== DD.view && (uD[fD] = DD.view), DD.unreliable && pD.push(fD), DD.patchOnly && zD.push(fD), DD.deprecated && (jD[fD] = DD.deprecatedThrows), DD.fullStateOnly && tD.push(fD), DD.stream && eD.push(fD), void 0 !== DD.streamPriority && (yD[fD] = DD.streamPriority), DD.optional && hD.push(fD), dD(fD, DD)
        } else {
          if ("function" !== typeof FD) throw new Error(`${UD} must be a t.* builder, Schema subclass, or method (got ${typeof FD}).`);
          Vk.is(FD) ? (kD[fD] = FD, FD.prototype.initialize && 0 !== FD.prototype.initialize.length || (xD[fD] = () => new FD)) : sD[fD] = FD
        }
      }
      const rD = DD => {
          for (const JD in UD) DD[JD] = UD[JD];
          for (const JD in xD) DD[JD] = xD[JD]()
        },
        GD = () => {
          const DD = {};
          return rD(DD), DD
        },
        BD = "function" === typeof sD.initialize,
        LD = sD.initialize ?? FD._initialize,
        SD = class extends FD {
          constructor() {
            for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
            const sD = JD[0];
            void 0 === sD ? (super(), rD(this)) : super(Object.assign(GD(), BD ? (DD => {
              const JD = Object.keys(kD),
                FD = {};
              for (const kD in DD) JD.includes(kD) || (FD[kD] = DD[kD]);
              return FD
            })(sD) : sD)), LD && new.target === SD && LD.apply(this, JD)
          }
        };
      JD && Object.defineProperty(SD, "name", {
        value: JD
      }), OJ.setFields(SD, kD), SD._getDefaultValues = GD, SD._initialize = LD, Object.assign(SD.prototype, sD);
      for (const fD in uD) rk(uD[fD])(SD.prototype, fD);
      for (const fD of pD) Gk(SD.prototype, fD);
      for (const fD of zD) Bk(SD.prototype, fD);
      for (const fD in jD) qk(jD[fD])(SD.prototype, fD);
      if (tD.length > 0 || eD.length > 0) {
        const DD = SD[Symbol.metadata];
        for (const JD of tD) OJ.setFullStateOnly(DD, JD);
        for (const JD of eD) OJ.setStream(DD, JD);
        for (const JD in yD) OJ.setStreamPriority(DD, JD, yD[JD])
      }
      if (hD.length > 0) {
        const DD = SD[Symbol.metadata];
        for (const JD of hD) DD[DD[JD]].optional = !0
      }
      return SD.extend = (DD, JD) => Ck(DD, JD, SD), SD
    }

    function Zk(DD) {
      const JD = DD[hD].root,
        FD = {
          ops: {},
          refs: []
        };
      let kD = JD.changes.next;
      for (; kD;) {
        const DD = kD.changeTree;
        void 0 !== DD ? (FD.refs.push(`refId#${DD.ref[dD]}`), DD.forEach(((DD, JD) => {
          if (DD < 0 || !JD) return;
          const kD = sD[JD];
          FD.ops[kD] || (FD.ops[kD] = 0), FD.ops[kD]++
        })), kD = kD.next) : kD = kD.next
      }
      return FD
    }
    class Vk {
      static[pD] = KF;
      static[zD] = QF;
      [dD];
      [fD];
      static initialize(DD) {
        Object.defineProperty(DD, hD, {
          value: new bF(DD),
          enumerable: !1,
          writable: !0
        }), DD[fD] = []
      }
      static initializeForDecoder() {
        const DD = Object.create(this.prototype);
        return iF(DD), DD[fD] = [], DD
      }
      static reset(DD) {
        const JD = DD?.[hD];
        if (void 0 === JD || "function" !== typeof JD.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== JD.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${DD.constructor.name}) with multiple parents.`);
        DD[LD]()
      } [LD]() {
        const DD = this.constructor[Symbol.metadata],
          JD = DD?.[ZD] ?? [],
          FD = this[fD];
        for (let kD = 0; kD < JD.length; kD++) {
          const DD = FD[JD[kD]];
          DD?.[LD]?.()
        }
        this[hD].recycle(), this[dD] = void 0
      }
      static is(DD) {
        const JD = DD[Symbol.metadata];
        return "object" === typeof JD && null !== JD
      }
      static isSchema(DD) {
        return "function" === typeof DD?.assign
      }
      static[uD](DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sD.ADD;
        DD.change(JD, FD)
      }
      static[jD](DD, JD, FD) {
        const kD = DD.constructor[Symbol.metadata],
          sD = kD[JD]?.tag;
        return void 0 === FD ? void 0 === sD : void 0 === sD || (sD === yk ? FD.isChangeTreeVisible(DD[hD]) : FD.hasTagOnTree(DD[hD], sD))
      }
      constructor(DD) {
        Vk.initialize(this), DD && Vk.assignProps(this, DD)
      }
      assign(DD) {
        return Vk.assignProps(this, DD), this
      }
      static assignProps(DD, JD) {
        const FD = DD.constructor[Symbol.metadata];
        if (FD && void 0 !== FD[CD])
          for (let sD = 0; sD <= FD[CD]; sD++) {
            const kD = FD[sD];
            if (!kD) continue;
            const UD = JD[kD.name];
            void 0 !== UD && (DD[kD.name] = UD)
          }
        const kD = Object.keys(JD);
        for (let sD = 0; sD < kD.length; sD++) {
          const UD = kD[sD];
          FD && void 0 !== FD[UD] || (DD[UD] = JD[UD])
        }
      }
      restore(DD) {
        const JD = this.constructor[Symbol.metadata];
        for (const FD in JD) {
          const kD = JD[FD],
            sD = kD.name,
            UD = kD.type,
            xD = DD[sD];
          if (void 0 !== xD && null !== xD)
            if ("string" === typeof UD) this[sD] = xD;
            else if (Vk.is(UD)) {
            const DD = new UD;
            DD.restore(xD), this[sD] = DD
          } else if ("object" === typeof UD) {
            const DD = Object.keys(UD)[0],
              JD = UD[DD];
            if ("map" === DD) {
              const DD = this[sD];
              for (const FD in xD)
                if (Vk.is(JD)) {
                  const kD = new JD;
                  kD.restore(xD[FD]), DD.set(FD, kD)
                } else DD.set(FD, xD[FD])
            } else if ("array" === DD) {
              const DD = this[sD];
              for (let FD = 0; FD < xD.length; FD++)
                if (Vk.is(JD)) {
                  const kD = new JD;
                  kD.restore(xD[FD]), DD.push(kD)
                } else DD.push(xD[FD])
            }
          }
        }
        return this
      }
      setDirty(DD, JD) {
        const FD = this.constructor[Symbol.metadata];
        this[hD].change(FD[FD[DD]].index, JD)
      }
      pauseTracking() {
        this[hD].pause()
      }
      resumeTracking() {
        this[hD].resume()
      }
      untracked(DD) {
        return this[hD].untracked(DD)
      }
      get isTrackingPaused() {
        return this[hD].paused
      }
      clone() {
        const DD = Object.create(this.constructor.prototype);
        Vk.initialize(DD);
        const JD = this.constructor[Symbol.metadata];
        for (const FD in JD) {
          const kD = JD[FD].name;
          "object" === typeof this[kD] && "function" === typeof this[kD]?.clone ? DD[kD] = this[kD].clone() : DD[kD] = this[kD]
        }
        return DD
      }
      toJSON() {
        const DD = {},
          JD = this.constructor[Symbol.metadata];
        for (const FD in JD) {
          const kD = JD[FD],
            sD = kD.name;
          kD.deprecated || null === this[sD] || "undefined" === typeof this[sD] || (DD[sD] = "function" === typeof this[sD].toJSON ? this[sD].toJSON() : this[sD])
        }
        return DD
      }
      discardAllChanges() {
        this[hD].discardAll()
      } [tD](DD) {
        return this[this.constructor[Symbol.metadata][DD].name]
      } [eD](DD) {
        this[this.constructor[Symbol.metadata][DD].name] = void 0
      }
      static debugRefIds(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kD = arguments.length > 3 ? arguments[3] : void 0,
          sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const UD = JD ? ` - ${JSON.stringify(DD.toJSON())}` : "",
          xD = DD[hD],
          uD = DD[dD],
          pD = kD ? kD.root.refCount[uD] : xD.refCount,
          zD = pD > 1 ? ` [\xd7${pD}]` : "";
        let jD = `${function(DD){return new Array(DD).fill(0).map(((JD,FD)=>FD===DD-1?"\u2514\u2500 ":"   ")).join("")}(FD)}${sD}${DD.constructor.name} (refId: ${uD})${zD}${UD}\n`;
        return xD.forEachChild(((sD, UD) => {
          let xD = UD;
          "number" === typeof UD && DD.$indexes && (xD = DD.$indexes.get(UD) ?? UD);
          const dD = void 0 !== DD.forEach && void 0 !== xD ? `["${xD}"]: ` : "";
          jD += this.debugRefIds(sD.ref, JD, FD + 1, kD, dD)
        })), jD
      }
      static debugRefIdEncodingOrder(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const FD = [],
          kD = DD[hD];
        if ("changes" === JD) {
          let DD = kD.root.changes?.next;
          for (; DD;) DD.changeTree && FD.push(DD.changeTree.ref[dD]), DD = DD.next;
          return FD
        }
        const sD = "allFilteredChanges" === JD,
          UD = new Set,
          xD = DD => {
            UD.has(DD) || (UD.add(DD), DD.isFiltered === sD && FD.push(DD.ref[dD]), DD.forEachChild(((DD, JD) => xD(DD))))
          };
        return xD(kD), FD
      }
      static debugRefIdsFromDecoder(DD) {
        return this.debugRefIds(DD.state, !1, 0, DD)
      }
      static debugChanges(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FD = DD[hD],
          kD = JD ? "allChanges" : "changes";
        let UD = `${DD.constructor.name} (${DD[dD]}) -> .${kD}:\n`;
        return JD ? FD.forEachLive((DD => {
          UD += `- [${DD}]: ADD (${JSON.stringify(FD.getValue(Number(DD),!0))})\n`
        })) : FD.forEach(((DD, JD) => {
          DD < 0 || !JD || (UD += `- [${DD}]: ${sD[JD]} (${JSON.stringify(FD.getValue(Number(DD),!1))})\n`)
        })), UD
      }
    }
    UD(Vk);
    const bk = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Tk {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const DD = {};
        for (const JD in this.changeTrees) DD[JD] = this.changeTrees[JD].refCount;
        return DD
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
      enqueueFilterRefresh(DD) {
        this.types.hasFilters && (DD.flags & ZF || (DD.flags |= ZF, this.pendingFilterRefresh.push(DD)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(DD) {
        this._freeViewIds.push(DD)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(DD) {
        this.activeViews.set(DD.id, new WeakRef(DD))
      }
      unregisterView(DD) {
        this.activeViews.delete(DD.id);
        const JD = DD.id;
        for (const FD of this.streamTrees) FD._dropView(JD)
      }
      forEachActiveView(DD) {
        for (const [JD, FD] of this.activeViews) {
          const kD = FD.deref();
          if (void 0 !== kD) DD(kD);
          else {
            this.activeViews.delete(JD);
            for (const DD of this.streamTrees) DD._dropView(JD)
          }
        }
      }
      registerStream(DD) {
        this.streamTrees.add(DD)
      }
      unregisterStream(DD) {
        this.streamTrees.delete(DD)
      }
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = DD, this.nextUniqueId = JD
      }
      add(DD) {
        const JD = DD.ref;
        void 0 === JD[dD] && (bk.value = this.nextUniqueId++, Object.defineProperty(JD, dD, bk));
        const FD = JD[dD],
          kD = void 0 === this.changeTrees[FD];
        kD && (this.changeTrees[FD] = DD), DD.needsRestage && (DD.needsRestage = !1, DD.forEachLiveWithCtx(DD, FF));
        const sD = kD ? 0 : DD.refCount;
        return DD.refCount = sD + 1, sD > 0 && this.enqueueFilterRefresh(DD), kD
      }
      remove(DD) {
        const JD = DD.refCount - 1;
        if (JD <= 0) {
          if (DD.root = void 0, delete this.changeTrees[DD.ref[dD]], DD.isStreamCollection) {
            const JD = DD.ref;
            JD._unregister?.(), this.unregisterStream(JD)
          }
          this.removeFromQueue(DD), this.removeFromUnreliableQueue(DD), DD.refCount = 0, DD.needsRestage = !0, DD.forEachChild(((JD, FD) => {
            JD.removeParent(DD.ref) && (void 0 === JD.parentRef || JD.refCount > 0 ? this.remove(JD) : this.moveNextToParent(JD))
          }))
        } else DD.refCount = JD, this.enqueueFilterRefresh(DD), this.recursivelyMoveNextToParent(DD);
        return JD
      }
      recursivelyMoveNextToParent(DD) {
        this.moveNextToParent(DD), DD.forEachChild(((DD, JD) => this.recursivelyMoveNextToParent(DD)))
      }
      moveNextToParent(DD) {
        DD.changesNode && this._moveNextToParentInList(this.changes, DD, DD.changesNode, "changesNode"), DD.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, DD, DD.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(DD, JD, FD, kD) {
        const sD = JD.parent;
        if (!sD || !sD[hD]) return;
        const UD = sD[hD][kD];
        UD && UD !== FD && (FD.position > UD.position || (FD.prev ? FD.prev.next = FD.next : DD.next = FD.next, FD.next ? FD.next.prev = FD.prev : DD.tail = FD.prev, FD.prev = DD.tail, FD.next = void 0, DD.tail.next = FD, DD.tail = FD, FD.position = DD.nextPosition++))
      }
      enqueueChangeTree(DD) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.changesNode) || (DD.changesNode = this._appendToList(this.changes, DD))
      }
      enqueueUnreliable(DD) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.unreliableChangesNode) || (DD.unreliableChangesNode = this._appendToList(this.unreliableChanges, DD))
      }
      _appendToList(DD, JD) {
        const FD = this._nodePool;
        let kD;
        return FD.length > 0 ? (kD = FD.pop(), kD.changeTree = JD, kD.next = void 0, kD.prev = void 0) : kD = {
          changeTree: JD,
          next: void 0,
          prev: void 0,
          position: 0
        }, DD.next ? (kD.prev = DD.tail, DD.tail.next = kD, DD.tail = kD) : (DD.nextPosition = 0, DD.next = kD, DD.tail = kD), kD.position = DD.nextPosition++, kD
      }
      releaseNode(DD) {
        DD.changeTree = void 0, DD.prev = void 0, DD.next = void 0, this._nodePool.push(DD)
      }
      removeFromQueue(DD) {
        return this._removeNode(this.changes, DD, DD.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(DD) {
        return this._removeNode(this.unreliableChanges, DD, DD.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(DD, JD, FD, kD) {
        return !(!FD || FD.changeTree !== JD) && (FD.prev ? FD.prev.next = FD.next : DD.next = FD.next, FD.next ? FD.next.prev = FD.prev : DD.tail = FD.prev, JD[kD] = void 0, this.releaseNode(FD), !0)
      }
    }

    function ik(DD, JD) {
      if (-1 === JD || JD >= DD.length) return !1;
      const FD = DD.length - 1;
      for (let kD = JD; kD < FD; kD++) DD[kD] = DD[kD + 1];
      return DD.length = FD, !0
    }

    function mk(DD, JD, FD) {
      const kD = ~FD,
        sD = DD.changeTrees;
      for (const UD in sD) {
        const DD = sD[UD],
          FD = DD.visibleViews;
        void 0 !== FD && JD < FD.length && (FD[JD] &= kD);
        const xD = DD.subscribedViews;
        void 0 !== xD && JD < xD.length && (xD[JD] &= kD);
        const dD = DD.tagViews;
        void 0 !== dD && dD.forEach((DD => {
          JD < DD.length && (DD[JD] &= kD)
        }))
      }
    }
    const Kk = new FinalizationRegistry((DD => {
      let {
        root: JD,
        id: FD,
        slot: kD,
        bit: sD
      } = DD;
      mk(JD, kD, sD), JD.activeViews.delete(FD);
      for (const UD of JD.streamTrees) UD._dropView(FD);
      JD.releaseViewId(FD)
    }));

    function Ek(DD) {
      if (void 0 === DD) return "undefined";
      if (null === DD) return "null";
      const JD = typeof DD;
      return "string" === JD ? JSON.stringify(DD.length > 30 ? `${DD.slice(0,30)}\u2026` : DD) : "object" !== JD && "function" !== JD ? `${JD} ${String(DD)}` : Array.isArray(DD) ? `Array(${DD.length})` : DD.constructor?.name ?? "Object"
    }
    class Yk {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = DD, DD && (this.items = [])
      }
      _bindRoot(DD) {
        void 0 === this._root && (this._root = DD, this.id = DD.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), DD.registerView(this), Kk.register(this, {
          root: DD,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), mk(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Kk.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(DD) {
        const JD = DD.visibleViews,
          FD = this._slot;
        return void 0 !== JD && FD < JD.length && 0 !== (JD[FD] & this._bit)
      }
      markVisible(DD) {
        const JD = this._slot;
        let FD = DD.visibleViews;
        for (void 0 === FD && (FD = DD.visibleViews = []); FD.length <= JD;) FD.push(0);
        FD[JD] |= this._bit
      }
      unmarkVisible(DD) {
        const JD = DD.visibleViews;
        if (void 0 === JD) return;
        const FD = this._slot;
        FD < JD.length && (JD[FD] &= ~this._bit)
      }
      isSubscribed(DD) {
        const JD = DD.subscribedViews,
          FD = this._slot;
        return void 0 !== JD && FD < JD.length && 0 !== (JD[FD] & this._bit)
      }
      _setSubscribed(DD) {
        const JD = this._slot;
        let FD = DD.subscribedViews;
        for (void 0 === FD && (FD = DD.subscribedViews = []); FD.length <= JD;) FD.push(0);
        FD[JD] |= this._bit
      }
      _clearSubscribed(DD) {
        const JD = DD.subscribedViews;
        if (void 0 === JD) return;
        const FD = this._slot;
        FD < JD.length && (JD[FD] &= ~this._bit)
      }
      hasTagOnTree(DD, JD) {
        const FD = DD.tagViews;
        if (void 0 === FD) return !1;
        const kD = this._slot,
          sD = this._bit;
        for (let UD = JD; 0 !== UD; UD &= UD - 1) {
          const DD = FD.get(UD & -UD);
          if (void 0 !== DD && kD < DD.length && 0 !== (DD[kD] & sD)) return !0
        }
        return !1
      }
      addTag(DD, JD) {
        if (JD === yk) return;
        let FD = DD.tagViews;
        void 0 === FD && (FD = DD.tagViews = new Map);
        const kD = this._slot,
          sD = this._bit;
        for (let UD = JD; UD > 0; UD &= UD - 1) {
          const DD = UD & -UD;
          let JD = FD.get(DD);
          for (void 0 === JD && (JD = [], FD.set(DD, JD)); JD.length <= kD;) JD.push(0);
          JD[kD] |= sD
        }
      }
      removeTag(DD, JD) {
        if (JD === yk) return;
        const FD = DD.tagViews;
        if (void 0 === FD) return;
        const kD = this._slot,
          sD = ~this._bit;
        for (let UD = JD; UD > 0; UD &= UD - 1) {
          const DD = FD.get(UD & -UD);
          void 0 !== DD && kD < DD.length && (DD[kD] &= sD)
        }
      }
      removeAllTagsOnTree(DD) {
        const JD = DD.tagViews;
        if (void 0 === JD) return;
        const FD = this._slot,
          kD = ~this._bit;
        JD.forEach((DD => {
          FD < DD.length && (DD[FD] &= kD)
        }))
      }
      add(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yk,
          FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(DD, JD, FD, !1)
      }
      _addImmediate(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yk;
        this._add(DD, JD, !0, !0)
      }
      _add(DD, JD, FD, kD) {
        const UD = DD?.[hD];
        if (!UD) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Ek(DD)}`), !1;
        const xD = UD.parent;
        if (!xD && 0 !== DD[dD]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${UD.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== UD.root && this._bindRoot(UD.root);
        const uD = xD?.[hD];
        if (!kD && uD?.isStreamCollection) return iJ(xD, this.id, UD.parentIndex), !0;
        const pD = DD.constructor[Symbol.metadata],
          zD = this.isVisible(UD);
        if (!this.iterable || !FD || zD && -1 !== this.items.indexOf(DD) || this.items.push(DD), this.markVisible(UD), FD && xD && this.addParentOf(UD, JD), !kD && UD.isStreamCollection) return !0;
        if (JD === yk && UD.isNew) return this._markSubtreeVisible(UD, JD), !1;
        let jD = this.changes.get(DD[dD]);
        void 0 === jD && (jD = new Map, this.changes.set(DD[dD], jD));
        let tD = !1;
        const eD = UD.encDescriptor.tags;
        if (UD.forEachChild(((DD, FD) => {
            const kD = eD[FD];
            if (void 0 !== kD) {
              if (!(kD === yk || JD !== yk && 0 !== (kD & JD))) return
            }
            this.add(DD.ref, JD, !1) && (tD = !0)
          })), JD !== yk) {
          this.addTag(UD, JD);
          const DD = pD?.[bD];
          if (void 0 !== DD)
            for (let FD = JD; FD > 0; FD &= FD - 1) DD[FD & -FD]?.forEach((DD => {
              UD.getChange(DD) !== sD.DELETE && jD.set(DD, sD.ADD)
            }))
        }
        if ((JD === yk || !zD) && (!UD.isNew || tD))
          if (UD.isArray && "string" !== typeof UD.refTarget[rD]) UD.refTarget.items.length > 0 && (jD.set(-1, sD.ADD), tD = !0);
          else {
            const DD = UD.encDescriptor.tags;
            UD.forEachLive((FD => {
              const kD = DD[FD];
              (void 0 === kD || kD === yk || JD !== yk && 0 !== (kD & JD)) && (jD.set(FD, sD.ADD), tD = !0)
            }))
          } return tD
      }
      _markSubtreeVisible(DD, JD) {
        const FD = DD.encDescriptor.tags;
        DD.forEachChild(((DD, kD) => {
          const sD = FD[kD];
          if (void 0 !== sD) {
            if (!(sD === yk || JD !== yk && 0 !== (sD & JD))) return
          }
          DD.isNew ? (this.markVisible(DD), this._markSubtreeVisible(DD, JD)) : this._add(DD.ref, JD, !1, !1)
        }))
      }
      addParentOf(DD, JD) {
        const FD = DD.parent[hD],
          kD = DD.parentIndex;
        this.isVisible(FD) || this.markVisible(FD);
        const UD = FD.parent?.[hD];
        if (UD && this.addParentOf(FD, JD), FD.hasFilteredFields && FD.getChange(kD) !== sD.DELETE) {
          let UD = this.changes.get(FD.ref[dD]);
          void 0 === UD && (UD = new Map, this.changes.set(FD.ref[dD], UD));
          const xD = FD.encDescriptor.tags[kD];
          void 0 !== xD && xD !== yk && 0 !== (xD & JD) && this.addTag(FD, JD), UD.set(FD.isArray ? DD : kD, sD.ADD)
        }
      }
      _touchAncestorsOf(DD) {
        let JD = DD.parent?.[hD];
        if (void 0 === JD) return;
        const FD = [];
        for (; void 0 !== JD;) {
          if (JD.hasFilteredFields) {
            const DD = JD.ref[dD];
            if (this.changes.has(DD)) break;
            FD.push(JD)
          }
          JD = JD.parent?.[hD]
        }
        for (let kD = FD.length - 1; kD >= 0; kD--) this.changes.set(FD[kD].ref[dD], new Map)
      }
      remove(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yk,
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kD = DD?.[hD];
        if (!kD) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Ek(DD)}`), this;
        const UD = kD.parent?.[hD];
        if (UD?.isStreamCollection) return this.unmarkVisible(kD), this.iterable && !FD && ik(this.items, this.items.indexOf(DD)),
          function(DD, JD, FD, kD, UD) {
            const xD = DD._stream;
            if (void 0 === xD) return !1;
            const dD = xD.pendingByView.get(JD);
            if (dD?.has(kD)) return dD.delete(kD), !1;
            const uD = xD.sentByView.get(JD);
            if (uD?.has(kD)) {
              uD.delete(kD);
              let DD = UD.get(FD);
              return void 0 === DD && (DD = new Map, UD.set(FD, DD)), DD.set(kD, sD.DELETE), !0
            }
          }(kD.parent, this.id, kD.parent[dD], kD.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(kD), this;
        if (kD.isStreamCollection) {
          this.unmarkVisible(kD), this.iterable && !FD && ik(this.items, this.items.indexOf(DD));
          const JD = kD.ref,
            UD = JD._stream;
          if (void 0 !== UD) {
            UD.pendingByView.get(this.id)?.clear();
            const DD = UD.sentByView.get(this.id);
            if (void 0 !== DD && DD.size > 0) {
              const FD = JD[dD];
              let kD = this.changes.get(FD);
              void 0 === kD && (kD = new Map, this.changes.set(FD, kD));
              for (const JD of DD) kD.set(JD, sD.DELETE);
              DD.clear()
            }
          }
          return this
        }
        this.unmarkVisible(kD), this.iterable && !FD && ik(this.items, this.items.indexOf(DD));
        const xD = kD.ref,
          uD = xD.constructor[Symbol.metadata],
          pD = xD[dD];
        this._touchAncestorsOf(kD);
        let zD = this.changes.get(pD);
        if (void 0 === zD && (zD = new Map, this.changes.set(pD, zD)), JD === yk) {
          const DD = kD.parent;
          if (DD && !OJ.isValidInstance(DD) && kD.isFiltered) {
            const JD = UD.isArray ? kD : kD.parentIndex,
              FD = DD[dD];
            let xD = this.changes.get(FD);
            void 0 === xD ? (xD = new Map, this.changes.set(FD, xD)) : xD.get(JD) === sD.ADD && this._dropPendingEntries(kD), xD.set(JD, sD.DELETE), this._recursiveDeleteVisibleChangeTree(kD)
          } else uD?.[VD]?.forEach((DD => this._removeViewField(kD, zD, DD)))
        } else {
          const DD = uD?.[bD];
          if (void 0 !== DD)
            for (let FD = JD; FD > 0; FD &= FD - 1) DD[FD & -FD]?.forEach((DD => this._removeViewField(kD, zD, DD)))
        }
        return void 0 === JD ? this.removeAllTagsOnTree(kD) : this.removeTag(kD, JD), this
      }
      has(DD) {
        return this.isVisible(DD[hD])
      }
      hasTag(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yk;
        return this.hasTagOnTree(DD[hD], JD)
      }
      subscribe(DD, JD) {
        const FD = DD?.[hD];
        if (!FD) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Ek(DD)}`), this;
        if (void 0 === this._root && void 0 !== FD.root && this._bindRoot(FD.root), void 0 !== JD)
          if (FD.isStreamCollection) {
            const FD = CJ(DD);
            null === JD ? FD.priorityByView?.delete(this.id) : (FD.priorityByView ??= new Map).set(this.id, JD)
          } else {
            const JD = DD?.constructor?.name ?? "collection",
              kD = FD.parent;
            if (void 0 === kD) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${JD} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const DD = kD?.constructor?.[Symbol.metadata]?.[FD.parentIndex]?.name,
                sD = DD ? `${kD.constructor.name}#${DD}` : JD;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${sD} is a ${JD}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(FD)) return this;
        const kD = void 0 !== FD.parent && !this.isVisible(FD);
        if (kD ? (this.addParentOf(FD, yk), this._add(DD, yk, !1, !1)) : this.markVisible(FD), this._setSubscribed(FD), FD.isStreamCollection) {
          const JD = DD;
          FD.forEachChild(((DD, FD) => {
            iJ(JD, this.id, FD)
          }))
        } else kD || FD.forEachChild((DD => {
          this.markVisible(DD)
        }));
        return this
      }
      unsubscribe(DD) {
        const JD = DD?.[hD];
        if (!JD) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Ek(DD)}`), this;
        if (!this.isSubscribed(JD)) return this;
        this._clearSubscribed(JD);
        const FD = JD.ref[dD];
        if (JD.isStreamCollection) {
          const JD = DD._stream;
          if (void 0 !== JD) {
            JD.pendingByView.get(this.id)?.clear();
            const DD = JD.sentByView.get(this.id);
            if (void 0 !== DD && DD.size > 0) {
              let JD = this.changes.get(FD);
              void 0 === JD && (JD = new Map, this.changes.set(FD, JD));
              for (const FD of DD) JD.set(FD, sD.DELETE);
              DD.clear()
            }
          }
        } else {
          const DD = JD.isArray;
          let kD = this.changes.get(FD);
          JD.forEachChild(((JD, UD) => {
            void 0 === kD && (kD = new Map, this.changes.set(FD, kD)), kD.set(DD ? JD : UD, sD.DELETE), this.unmarkVisible(JD)
          }))
        }
        return this.unmarkVisible(JD), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let DD = 0, JD = this.items.length; DD < JD; DD++) this.remove(this.items[DD], yk, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(DD) {
        let JD = this.isVisible(DD);
        if (!JD && DD.isVisibilitySharedWithParent)
          if (this.isVisible(DD.parent[hD])) this.markVisible(DD), JD = !0;
          else
            for (let FD = DD.extraParents; void 0 !== FD; FD = FD.next) {
              const kD = FD.ref[hD];
              if (kD.isFiltered && this.isVisible(kD)) {
                this.markVisible(DD), JD = !0;
                break
              }
            }
        return JD
      }
      _recursiveDeleteVisibleChangeTree(DD) {
        DD.forEachChild((DD => {
          this.unmarkVisible(DD), this._recursiveDeleteVisibleChangeTree(DD)
        }))
      }
      _dropPendingEntries(DD) {
        this.changes.delete(DD.ref[dD]), DD.forEachChild((DD => this._dropPendingEntries(DD)))
      }
      _removeViewField(DD, JD, FD) {
        const kD = JD.get(FD) === sD.ADD;
        JD.set(FD, sD.DELETE);
        const UD = DD.ref[DD.encDescriptor.names[FD]],
          xD = UD?.[hD];
        xD && (this.unmarkVisible(xD), this._recursiveDeleteVisibleChangeTree(xD), kD && this._dropPendingEntries(xD))
      }
    }

    function Mk(DD) {
      DD.structSwitchEmitted || (DD.shouldEmitSwitch && (DD.buffer[DD.it.offset++] = 255, JJ.number(DD.buffer, DD.ref[dD], DD.it)), DD.structSwitchEmitted = !0)
    }

    function Nk(DD, JD) {
      Hk(DD, JD, sD.ADD)
    }

    function ak(DD, JD) {
      if (JD._fullSyncGen === DD.gen) return;
      JD._fullSyncGen = DD.gen;
      if (!DD.hasView || DD.view.isChangeTreeVisible(JD)) {
        const FD = JD.encDescriptor;
        DD.changeTree = JD, DD.ref = JD.ref, DD.encoder = FD.encoder, DD.filter = FD.filter, DD.metadata = FD.metadata, DD.treeIsFiltered = JD.isFiltered, DD.isSchema = FD.isSchema, DD.filterBitmask = FD.filterBitmask, DD.tags = FD.tags, DD.structSwitchEmitted = !1, DD.shouldEmitSwitch = DD.hasView || DD.it.offset > DD.initialOffset || JD !== DD.rootChangeTree, JD.isArray && JD.collDirty.size > 0 && (JD.flags |= 512), sF(JD, DD, Nk)
      }
      GF(JD, DD, Rk)
    }

    function Rk(DD, JD, FD) {
      ak(DD, JD)
    }

    function Hk(DD, JD, FD) {
      if (JD < 0) {
        if (DD.treeIsFiltered !== DD.emitFiltered) return;
        return Mk(DD), void(DD.buffer[DD.it.offset++] = 255 & Math.abs(JD))
      }
      if ((DD.isSchema ? DD.treeIsFiltered || (JD < 32 ? 0 !== (DD.filterBitmask & 1 << JD) : void 0 !== DD.tags[JD]) : DD.treeIsFiltered) !== DD.emitFiltered) return;
      const kD = DD.isEncodeAll ? sD.ADD : FD;
      void 0 !== kD && (void 0 === DD.filter || DD.filter(DD.ref, JD, DD.view)) && (Mk(DD), DD.encoder(DD.self, DD.buffer, DD.changeTree, JD, kD, DD.it, DD.isEncodeAll, DD.hasView, DD.metadata))
    }

    function gk(DD, JD) {
      const FD = new Uint8Array(DD.length + JD.length);
      return FD.set(DD, 0), FD.set(JD, DD.length), FD
    }
    class vk {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(vk.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(DD, JD) {
        this.context = RJ.cache(DD.constructor), this.root = JD ?? new Tk(this.context), this.setState(DD)
      }
      setState(DD) {
        this.state = DD, this.state[hD].setRoot(this.root)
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
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          JD = arguments.length > 1 ? arguments[1] : void 0,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.offset;
        return this._encodeChannel(DD, JD, FD, kD, !1)
      }
      encodeUnreliable() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          JD = arguments.length > 1 ? arguments[1] : void 0,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.offset;
        return this._encodeChannel(DD, JD, FD, kD, !0)
      }
      _encodeChannel(DD, JD, FD, kD, sD) {
        this.root.pendingFilterRefresh.length > 0 && xF(this.root);
        const UD = void 0 !== JD,
          xD = this.state[hD],
          dD = this._encodeCtx;
        dD.self = this, dD.buffer = FD, dD.it = DD, dD.view = JD, dD.isEncodeAll = !1, dD.hasView = UD, dD.emitFiltered = UD;
        let uD = sD ? this.root.unreliableChanges : this.root.changes;
        for (; uD = uD.next;) {
          const FD = uD.changeTree;
          if (UD && !JD.isChangeTreeVisible(FD)) continue;
          const pD = sD ? FD.unreliableRecorder : FD;
          if (!pD || !pD.has()) continue;
          const zD = FD.encDescriptor;
          dD.changeTree = FD, dD.ref = FD.ref, dD.encoder = zD.encoder, dD.filter = zD.filter, dD.metadata = zD.metadata, dD.treeIsFiltered = FD.isFiltered, dD.isSchema = zD.isSchema, dD.filterBitmask = zD.filterBitmask, dD.tags = zD.tags, dD.structSwitchEmitted = !1, dD.isRootTree = FD === xD, dD.shouldEmitSwitch = UD || DD.offset > kD || !dD.isRootTree, pD.forEachWithCtx(dD, Hk)
        }
        return sD || UD || !this._isStreamBroadcastMode || this._emitStreamBroadcast(FD, DD), DD.offset > FD.byteLength ? (FD = this._resizeBuffer(FD, DD.offset), DD.offset = kD, this._encodeChannel(DD, JD, FD, kD, sD)) : FD.subarray(0, DD.offset)
      }
      encodeFullSync(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DD.offset;
        this.root.pendingFilterRefresh.length > 0 && xF(this.root);
        const UD = void 0 !== kD,
          xD = this.state[hD],
          dD = this._encodeCtx;
        return dD.self = this, dD.buffer = JD, dD.it = DD, dD.view = kD, dD.isEncodeAll = !0, dD.hasView = UD, dD.emitFiltered = FD, dD.gen = ++this._fullSyncGen, dD.initialOffset = sD, dD.rootChangeTree = xD, ak(dD, xD), DD.offset > JD.byteLength ? (JD = this._resizeBuffer(JD, DD.offset), DD.offset = sD, this.encodeFullSync(DD, JD, FD, kD, sD)) : JD.subarray(0, DD.offset)
      }
      _resizeBuffer(DD, JD) {
        const FD = Math.ceil(JD / vk.BUFFER_SIZE) * vk.BUFFER_SIZE,
          kD = new Uint8Array(FD);
        return kD.set(DD), DD === this.sharedBuffer && (this.sharedBuffer = kD), kD
      }
      encodeAll() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(DD, JD, !1)
      }
      encodeAllView(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const sD = FD.offset;
        return kD = this.encodeFullSync(FD, kD, !0, DD, sD), gk(kD.subarray(0, JD), kD.subarray(sD, FD.offset))
      }
      ensureCapacity(DD, JD) {
        if (JD + vk.BUFFER_SIZE <= DD.byteLength) return DD;
        const FD = Math.ceil((JD + vk.BUFFER_SIZE) / vk.BUFFER_SIZE) * vk.BUFFER_SIZE,
          kD = new Uint8Array(FD);
        return kD.set(DD.subarray(0, JD)), DD === this.sharedBuffer && (this.sharedBuffer = kD), kD
      }
      encodeView(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          UD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const xD = FD.offset;
        this._emitStreamPriority(DD);
        for (const uD of DD.changes.keys()) {
          const JD = DD.changes.get(uD),
            UD = this.root.changeTrees[uD];
          if (void 0 === UD) {
            DD.changes.delete(uD);
            continue
          }
          if (0 === JD.size) continue;
          const xD = UD.encDescriptor,
            pD = xD.encoder,
            zD = xD.metadata,
            jD = UD.ref,
            eD = UD.refTarget;
          kD = this.ensureCapacity(kD, FD.offset), kD[FD.offset++] = 255, JJ.number(kD, jD[dD], FD);
          for (const [uD, yD] of JD) {
            let JD;
            if (-1 === uD) {
              const DD = eD.tmpItems,
                JD = eD.deletedIndexes;
              for (let xD = 0; xD < DD.length; xD++) void 0 !== DD[xD] && !0 !== JD[xD] && pD(this, kD, UD, xD, sD.ADD, FD, !1, !0, zD);
              continue
            }
            if ("number" === typeof uD) JD = uD;
            else {
              const FD = uD.indexInParent(jD);
              if (void 0 === FD) continue;
              if (JD = FD, yD === sD.ADD && UD.getChange(JD) === sD.DELETE) {
                DD.changes.delete(uD.ref[dD]);
                continue
              }
            }
            pD(this, kD, UD, JD, void 0 !== eD[tD](JD) && yD || sD.DELETE, FD, !1, !0, zD)
          }
        }
        return DD.changes.clear(), kD = this.encode(FD, DD, kD), UD ? gk(kD.subarray(0, JD), kD.subarray(xD, FD.offset)) : kD.subarray(xD, FD.offset)
      }
      encodeUnreliableView(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const sD = FD.offset;
        return kD = this.encodeUnreliable(FD, DD, kD, sD), gk(kD.subarray(0, JD), kD.subarray(sD, FD.offset))
      }
      _emitStreamBroadcast(DD, JD) {
        const FD = this.root.streamTrees;
        for (const kD of FD) {
          const FD = kD,
            UD = FD[hD],
            xD = FD[dD];
          if (void 0 === xD) continue;
          const uD = FD._stream,
            pD = uD.broadcastDeletes,
            zD = uD.broadcastPending,
            jD = uD.sentBroadcast,
            eD = pD.size > 0,
            yD = zD.size > 0,
            rD = UD.encDescriptor,
            GD = rD.encoder,
            BD = rD.metadata;
          if (eD || yD) {
            if (DD[JD.offset++] = 255, JJ.number(DD, xD, JD), eD) {
              for (const FD of pD) GD(this, DD, UD, FD, sD.DELETE, JD, !1, !1, BD);
              pD.clear()
            }
            const kD = uD.maxPerTick,
              yD = [];
            let rD = 0;
            const LD = [];
            for (const xD of zD) {
              if (rD >= kD) break;
              const dD = FD[tD](xD);
              void 0 !== dD ? (GD(this, DD, UD, xD, sD.ADD, JD, !1, !1, BD), jD.add(xD), yD.push(dD), LD.push(xD), rD++) : LD.push(xD)
            }
            for (const DD of LD) zD.delete(DD);
            for (const FD of yD) {
              const kD = FD[hD];
              if (void 0 === kD) continue;
              const UD = FD[dD];
              if (void 0 === UD) continue;
              DD[JD.offset++] = 255, JJ.number(DD, UD, JD);
              const xD = kD.encDescriptor,
                uD = xD.encoder,
                pD = xD.metadata;
              kD.forEachLive((FD => {
                OJ.hasUnreliableAtIndex(pD, FD) || uD(this, DD, kD, FD, sD.ADD, JD, !1, !1, pD)
              }))
            }
          }
          for (const kD of jD) {
            const sD = FD[tD](kD);
            if (void 0 === sD) continue;
            const UD = sD[hD];
            if (void 0 === UD || !UD.has()) continue;
            const xD = sD[dD];
            if (void 0 === xD) continue;
            DD[JD.offset++] = 255, JJ.number(DD, xD, JD);
            const uD = UD.encDescriptor,
              pD = uD.encoder,
              zD = uD.metadata;
            UD.forEach(((FD, kD) => {
              FD < 0 || OJ.hasUnreliableAtIndex(zD, FD) || pD(this, DD, UD, FD, kD, JD, !1, !1, zD)
            }))
          }
        }
      }
      _emitStreamPriority(DD) {
        const JD = this.root.streamTrees;
        if (0 === JD.size) return;
        const FD = DD.id;
        for (const kD of JD) {
          const JD = kD,
            UD = JD._stream,
            xD = UD.pendingByView.get(FD);
          if (void 0 === xD || 0 === xD.size) continue;
          const uD = UD.priorityByView?.get(FD),
            pD = void 0 !== uD,
            zD = UD.priority,
            jD = UD.maxPerTick,
            eD = [],
            yD = [];
          if (pD || void 0 !== zD) {
            const FD = [],
              kD = [];
            let sD = 0;
            for (const UD of xD) {
              const xD = JD[tD](UD);
              if (void 0 === xD) {
                yD.push(UD);
                continue
              }
              const dD = pD ? uD(xD) : zD(DD, xD);
              if (sD < jD) {
                let DD = sD++;
                for (; DD > 0 && kD[DD - 1] < dD;) kD[DD] = kD[DD - 1], FD[DD] = FD[DD - 1], DD--;
                kD[DD] = dD, FD[DD] = UD
              } else if (dD > kD[jD - 1]) {
                let DD = jD - 1;
                for (; DD > 0 && kD[DD - 1] < dD;) kD[DD] = kD[DD - 1], FD[DD] = FD[DD - 1], DD--;
                kD[DD] = dD, FD[DD] = UD
              }
            }
            for (let DD = 0; DD < sD; DD++) eD.push(FD[DD])
          } else
            for (const DD of xD) {
              if (eD.length >= jD) break;
              eD.push(DD)
            }
          for (const DD of yD) xD.delete(DD);
          const rD = eD.length;
          let GD = UD.sentByView.get(FD);
          void 0 === GD && (GD = new Set, UD.sentByView.set(FD, GD));
          for (let FD = 0; FD < rD; FD++) {
            const kD = eD[FD],
              UD = JD[tD](kD);
            if (void 0 === UD) {
              xD.delete(kD);
              continue
            }
            DD._addImmediate(UD);
            const uD = UD[hD];
            if (void 0 !== uD) {
              const JD = UD[dD];
              let FD = DD.changes.get(JD);
              void 0 === FD && (FD = new Map, DD.changes.set(JD, FD));
              const kD = uD.metadata;
              uD.forEachLive((DD => {
                OJ.hasUnreliableAtIndex(kD, DD) || FD.set(DD, sD.ADD)
              }))
            }
            xD.delete(kD), GD.add(kD)
          }
        }
      }
      discardChanges() {
        const DD = this.root.changes;
        let JD = DD.next;
        const FD = this.root;
        for (; JD;) {
          const DD = JD.next;
          JD.changeTree.endEncode(), FD.releaseNode(JD), JD = DD
        }
        DD.next = void 0, DD.tail = void 0
      }
      discardUnreliableChanges() {
        const DD = this.root.unreliableChanges;
        let JD = DD.next;
        const FD = this.root;
        for (; JD;) {
          const DD = JD.next;
          JD.changeTree.endEncodeUnreliable(), FD.releaseNode(JD), JD = DD
        }
        DD.next = void 0, DD.tail = void 0
      }
      tryEncodeTypeId(DD, JD, FD, kD) {
        const sD = this.context.getTypeId(JD),
          UD = this.context.getTypeId(FD);
        void 0 !== UD ? sD !== UD && (DD[kD.offset++] = 213, JJ.number(DD, UD, kD)) : console.warn(`@colyseus/schema WARNING: Class "${FD.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const DD = this.root;
        if (0 === DD.streamTrees.size) return !1;
        const JD = 0 === DD.activeViews.size;
        for (const FD of DD.streamTrees)
          if (JD ? TJ(FD) : bJ(FD, DD)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Pk extends Error {
      constructor(DD) {
        super(DD), this.name = "DecodingWarning"
      }
    }
    const lk = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Ok {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(DD, JD) {
        let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(DD, JD), void 0 === JD[dD] ? (lk.value = DD, Object.defineProperty(JD, dD, lk)) : JD[dD] !== DD && (JD[dD] = DD), FD && (this.refCount[DD] = (this.refCount[DD] || 0) + 1), this.deletedRefs.has(DD) && this.deletedRefs.delete(DD)
      }
      removeRef(DD) {
        const JD = this.refCount[DD];
        if (void 0 !== JD)
          if (0 !== JD)(this.refCount[DD] = JD - 1) <= 0 && this.deletedRefs.add(DD);
          else try {
            const JD = this.refs.get(DD);
            throw new Pk(`trying to remove refId '${DD}' with 0 refCount (${JD.constructor.name}: ${JSON.stringify(JD)})`)
          } catch (ds) {
            console.warn(ds)
          } else try {
            throw new Pk("trying to remove refId that doesn't exist: " + DD)
          } catch (ds) {
            console.warn(ds)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((DD => {
          if (this.refCount[DD] > 0) return;
          const JD = this.refs.get(DD),
            FD = JD.constructor[Symbol.metadata];
          if (null != FD)
            for (const kD in FD) {
              const DD = JD[FD[kD].name];
              if ("object" === typeof DD && DD) {
                const JD = DD[dD];
                void 0 === JD || this.deletedRefs.has(JD) || this.removeRef(JD)
              }
            } else "function" === typeof JD[rD] && Array.from(JD.values()).forEach((DD => {
              const JD = DD[dD];
              void 0 === JD || this.deletedRefs.has(JD) || this.removeRef(JD)
            }));
          this.refs.delete(DD), delete this.refCount[DD], delete this.callbacks[DD]
        })), this.deletedRefs.clear()
      }
      addCallback(DD, JD, FD) {
        if (void 0 === DD) {
          const DD = "number" === typeof JD ? sD[JD] : JD;
          throw new Error(`Can't addCallback on '${DD}' (refId is undefined)`)
        }
        return this.callbacks[DD] || (this.callbacks[DD] = {}), this.callbacks[DD][JD] || (this.callbacks[DD][JD] = []), this.callbacks[DD][JD].push(FD), () => this.removeCallback(DD, JD, FD)
      }
      removeCallback(DD, JD, FD) {
        const kD = this.callbacks?.[DD]?.[JD]?.indexOf(FD);
        void 0 !== kD && -1 !== kD && ik(this.callbacks[DD][JD], kD)
      }
    }
    class Qk {
      context;
      state;
      root;
      currentRefId = 0;
      lE;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(DD, JD) {
        this.setState(DD), this.context = JD || new RJ(DD.constructor)
      }
      setState(DD) {
        this.state = DD, this.root = new Ok, this.root.addRef(0, DD)
      }
      decode(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const sD = void 0 !== this.lE ? [] : null,
          UD = this.root,
          xD = DD.byteLength;
        let dD = FD.constructor[zD];
        for (this.currentRefId = 0; JD.offset < xD;) {
          if (DD[JD.offset] == kD) {
            JD.offset++, FD[SD]?.();
            const kD = LJ.number(DD, JD),
              sD = UD.refs.get(kD);
            sD ? (FD = sD, dD = FD.constructor[zD], this.currentRefId = kD) : (console.error(`"refId" not found: ${kD}`, {
              previousRef: FD,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(DD, JD, xD));
            continue
          } - 1 !== dD(this, DD, JD, FD, sD) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(DD, JD, xD))
        }
        return FD[SD]?.(), null !== this.resyncVisited && function(DD, JD) {
          DD.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : RF(DD, DD.state, new Set, JD)
        }(this, sD), null !== sD && this.lE?.(sD), UD.garbageCollectDeletedRefs(), sD
      }
      decodeResync(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(DD, JD)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(DD, JD, FD) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const sD = {
          offset: JD.offset
        };
        for (; JD.offset < FD && (DD[JD.offset] !== kD || (sD.offset = JD.offset + 1, !this.root.refs.has(LJ.number(DD, sD))));) JD.offset++
      }
      getInstanceType(DD, JD, FD) {
        let kD;
        if (213 === DD[JD.offset]) {
          JD.offset++;
          const FD = LJ.number(DD, JD);
          kD = this.context.get(FD)
        }
        return kD || FD
      }
      createInstanceOfType(DD) {
        return DD.initializeForDecoder()
      }
      removeChildRefs(DD, JD) {
        const FD = "string" !== typeof DD[rD],
          kD = DD[dD];
        DD.forEach(((UD, xD) => {
          JD?.push({
            ref: DD,
            refId: kD,
            op: sD.DELETE,
            field: xD,
            value: void 0,
            previousValue: UD
          }), FD && this.root.removeRef(UD[dD])
        }))
      }
    }
    const Xk = Ck({
        min: ek.float64(),
        max: ek.float64(),
        bits: ek.uint8(),
        mode: ek.uint8()
      }, "QuantizedDescriptor"),
      wk = Ck({
        name: ek.string(),
        type: ek.string(),
        referencedType: ek.number(),
        childPrimitive: ek.string(),
        quantized: ek.ref(Xk).optional()
      }, "ReflectionField"),
      Wk = Ck({
        id: ek.number(),
        extendsId: ek.number(),
        fields: ek.array(wk)
      }, "ReflectionType"),
      Ak = Ck({
        types: ek.array(Wk),
        rootType: ek.number()
      }, "Reflection");

    function Ds(DD) {
      const JD = DD.root,
        FD = JD.callbacks,
        kD = new WeakMap;
      let UD;

      function xD(DD, FD) {
        let pD = FD.instance?.constructor[Symbol.metadata] || DD,
          zD = FD.instance && "function" === typeof FD.instance.forEach || DD && !Vk.is(DD);
        if (pD && !zD) {
          const DD = function(DD, sD, xD, uD) {
            return uD && void 0 !== FD.instance[sD] && !kD.has(UD) && xD(FD.instance[sD], void 0), JD.addCallback(DD[dD], sD, xD)
          };
          return new Proxy({
            listen: function(JD, sD) {
              let xD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (FD.instance) return DD(FD.instance, JD, sD, xD);
              {
                let dD = () => {};
                return FD.onInstanceAvailable(((FD, uD) => {
                  dD = DD(FD, JD, sD, xD && uD && !kD.has(UD))
                })), () => dD()
              }
            },
            onChange: function(DD) {
              return JD.addCallback(FD.instance[dD], sD.REPLACE, DD)
            },
            bindTo: function(DD, kD) {
              return kD || (kD = Object.keys(pD).map((DD => pD[DD].name))), JD.addCallback(FD.instance[dD], sD.REPLACE, (() => {
                kD.forEach((JD => DD[JD] = FD.instance[JD]))
              }))
            }
          }, {
            get(DD, JD) {
              const kD = pD[pD[JD]];
              if (kD) {
                const DD = FD.instance?.[JD],
                  sD = kD => {
                    const sD = uD(FD.instance).listen(JD, ((DD, JD) => {
                      kD(DD, !1), sD?.()
                    }), !1);
                    void 0 !== DD?.[dD] && kD(DD, !0)
                  };
                return xD(kD.type, {
                  instance: void 0 !== DD?.[dD] && DD,
                  parentInstance: FD.instance,
                  onInstanceAvailable: sD
                })
              }
              return DD[JD]
            },
            has: (DD, JD) => void 0 !== pD[JD],
            set(DD, JD, FD) {
              throw new Error("not allowed")
            },
            deleteProperty(DD, JD) {
              throw new Error("not allowed")
            }
          })
        } {
          const DD = function(DD, FD, xD) {
              return xD && DD.forEach(((DD, JD) => FD(DD, JD))), JD.addCallback(DD[dD], sD.ADD, ((DD, JD) => {
                kD.set(FD, !0), UD = FD, FD(DD, JD), kD.delete(FD), UD = void 0
              }))
            },
            xD = function(DD, FD) {
              return JD.addCallback(DD[dD], sD.DELETE, FD)
            },
            uD = function(DD, FD) {
              return JD.addCallback(DD[dD], sD.REPLACE, FD)
            };
          return new Proxy({
            uZ: function(JD) {
              let sD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (FD.instance) return DD(FD.instance, JD, sD && !kD.has(UD));
              if (FD.onInstanceAvailable) {
                let xD = () => {};
                return FD.onInstanceAvailable(((FD, dD) => {
                  xD = DD(FD, JD, sD && dD && !kD.has(UD))
                })), () => xD()
              }
            },
            YK: function(DD) {
              if (FD.instance) return xD(FD.instance, DD);
              if (FD.onInstanceAvailable) {
                let JD = () => {};
                return FD.onInstanceAvailable((FD => {
                  JD = xD(FD, DD)
                })), () => JD()
              }
            },
            onChange: function(DD) {
              if (FD.instance) return uD(FD.instance, DD);
              if (FD.onInstanceAvailable) {
                let JD = () => {};
                return FD.onInstanceAvailable((FD => {
                  JD = uD(FD, DD)
                })), () => JD()
              }
            }
          }, {
            get(DD, JD) {
              if (!DD[JD]) throw new Error(`Can't access '${JD}' through callback proxy. access the instance directly.`);
              return DD[JD]
            },
            has: (DD, JD) => void 0 !== DD[JD],
            set(DD, JD, FD) {
              throw new Error("not allowed")
            },
            deleteProperty(DD, JD) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function uD(DD) {
        return xD(void 0, {
          instance: DD
        })
      }
      return DD.lE = function(DD) {
        const JD = new Set;
        for (let kD = 0, UD = DD.length; kD < UD; kD++) {
          const UD = DD[kD],
            xD = UD.refId,
            uD = UD.ref,
            pD = FD[xD];
          if (pD) {
            if ((UD.op & sD.DELETE) === sD.DELETE && Vk.isSchema(UD.previousValue)) {
              const DD = FD[UD.previousValue[dD]]?.[sD.DELETE];
              for (let JD = DD?.length - 1; JD >= 0; JD--) DD[JD]()
            }
            if (Vk.isSchema(uD)) {
              if (!JD.has(xD)) {
                const DD = pD?.[sD.REPLACE];
                for (let JD = DD?.length - 1; JD >= 0; JD--) DD[JD]()
              }
              if (pD.hasOwnProperty(UD.field)) {
                const DD = pD[UD.field];
                for (let JD = DD?.length - 1; JD >= 0; JD--) DD[JD](UD.value, UD.previousValue)
              }
            } else {
              if ((UD.op & sD.DELETE) === sD.DELETE) {
                if (void 0 !== UD.previousValue) {
                  const DD = pD[sD.DELETE];
                  for (let JD = DD?.length - 1; JD >= 0; JD--) DD[JD](UD.previousValue, UD.dynamicIndex ?? UD.field)
                }
                if ((UD.op & sD.ADD) === sD.ADD) {
                  const DD = pD[sD.ADD];
                  for (let JD = DD?.length - 1; JD >= 0; JD--) DD[JD](UD.value, UD.dynamicIndex ?? UD.field)
                }
              } else if ((UD.op & sD.ADD) === sD.ADD && UD.previousValue !== UD.value) {
                const DD = pD[sD.ADD];
                for (let JD = DD?.length - 1; JD >= 0; JD--) DD[JD](UD.value, UD.dynamicIndex ?? UD.field)
              }
              if (UD.value !== UD.previousValue && (void 0 !== UD.value || void 0 !== UD.previousValue)) {
                const DD = pD[sD.REPLACE];
                for (let JD = DD?.length - 1; JD >= 0; JD--) DD[JD](UD.value, UD.dynamicIndex ?? UD.field)
              }
            }
            JD.add(xD)
          }
        }
      }, uD
    }

    function Fs(DD, JD) {
      DD.lE = JD
    }
    Ak.encode = function(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const FD = DD.context,
        kD = new Ak,
        sD = new vk(kD),
        UD = FD.schemas.get(DD.state.constructor);
      UD > 0 && (kD.rootType = UD);
      const xD = new Set,
        dD = {},
        uD = DD => {
          if (void 0 === DD.extendsId || xD.has(DD.extendsId)) {
            xD.add(DD.id), kD.types.push(DD);
            const JD = dD[DD.id];
            void 0 !== JD && (delete dD[DD.id], JD.forEach((DD => uD(DD))))
          } else void 0 === dD[DD.extendsId] && (dD[DD.extendsId] = []), dD[DD.extendsId].push(DD)
        };
      FD.schemas.forEach(((DD, JD) => {
        const kD = new Wk;
        kD.id = Number(DD);
        const sD = Object.getPrototypeOf(JD);
        sD !== Vk && (kD.extendsId = FD.schemas.get(sD));
        const UD = JD[Symbol.metadata];
        if (UD !== sD[Symbol.metadata]) {
          const DD = UD[CD] ?? -1;
          for (let JD = 0; JD <= DD; JD++) {
            const DD = UD[JD];
            if (void 0 === DD) continue;
            const sD = DD.name;
            if (!Object.prototype.hasOwnProperty.call(UD, sD)) continue;
            const xD = new wk;
            let dD;
            if (xD.name = sD, "string" === typeof DD.type) dD = DD.type;
            else if (YJ(DD.type)) {
              const JD = DD.type.quantized;
              dD = "quantized";
              const FD = new Xk;
              FD.min = JD.min, FD.max = JD.max, FD.bits = JD.bits, FD.mode = JD.wrap ? 1 : 0, xD.quantized = FD
            } else {
              let JD;
              Vk.is(DD.type) ? (dD = "ref", JD = DD.type) : (dD = Object.keys(DD.type)[0], "string" === typeof DD.type[dD] ? xD.childPrimitive = DD.type[dD] : JD = DD.type[dD]), xD.referencedType = JD ? FD.getTypeId(JD) : -1
            }
            xD.type = dD, kD.fields.push(xD)
          }
        }
        uD(kD)
      }));
      for (const pD in dD) dD[pD].forEach((DD => kD.types.push(DD)));
      return sD.encodeAll(JD).slice(0, JD.offset)
    }, Ak.decode = function(DD, JD) {
      const FD = new Ak;
      new Qk(FD).decode(DD, JD);
      const kD = new RJ;
      FD.types.forEach((DD => {
        const JD = kD.get(DD.extendsId) ?? Vk,
          FD = class extends JD {};
        RJ.register(FD), kD.add(FD, DD.id)
      }), {});
      FD.types.forEach((DD => {
        const JD = kD.get(DD.id),
          sD = OJ.initialize(JD),
          UD = [];
        let xD = DD;
        do {
          UD.push(xD), xD = FD.types.find((DD => DD.id === xD.extendsId))
        } while (xD);
        let dD = 0;
        UD.reverse().forEach((DD => {
          ((DD, JD, FD) => {
            JD.fields.forEach(((JD, sD) => {
              const UD = FD + sD;
              if (void 0 !== JD.quantized) {
                const FD = JD.quantized;
                OJ.addField(DD, UD, JD.name, {
                  quantized: EJ({
                    min: FD.min,
                    max: FD.max,
                    bits: FD.bits,
                    mode: 1 === FD.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== JD.referencedType) {
                const FD = JD.type,
                  sD = kD.get(JD.referencedType) ?? JD.childPrimitive;
                "ref" === FD ? OJ.addField(DD, UD, JD.name, sD) : OJ.addField(DD, UD, JD.name, {
                  [FD]: sD
                })
              } else OJ.addField(DD, UD, JD.name, JD.type)
            }))
          })(sD, DD, dD), dD += DD.fields.length
        }))
      }));
      const sD = new(kD.get(FD.rootType || 0));
      return new Qk(sD, kD)
    }, Ak.makeEncodable = function(DD) {
      const JD = DD[Symbol.metadata];
      if (!JD) return DD;
      const FD = JD[CD];
      if (void 0 === FD) return DD;
      for (let kD = 0; kD <= FD; kD++) {
        const FD = JD[kD];
        FD && OJ.defineField(DD, JD, kD, FD.name, FD.type)
      }
      return Object.prototype.hasOwnProperty.call(DD, ID) && delete DD[ID], DD
    };
    class ks {
      Lj;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(DD) {
        this.Lj = DD, this.Lj.lE = this.lE.bind(this)
      }
      get callbacks() {
        return this.Lj.root.callbacks
      }
      get state() {
        return this.Lj.state
      }
      addCallback(DD, JD, FD) {
        return this.Lj.root.addCallback(DD, JD, FD)
      }
      addCallbackOrWaitCollectionAvailable(DD, JD, FD, kD) {
        let UD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          xD = () => {};
        const uD = () => xD(),
          pD = DD[JD];
        if (pD && void 0 !== pD[dD]) return UD = UD && !1 === this.isTriggering, FD === sD.ADD && UD && pD.forEach(((DD, JD) => {
          kD(DD, JD)
        })), this.addCallback(pD[dD], FD, kD);
        {
          let sD;
          return sD = this.addCallback(DD[dD], JD, ((DD, JD) => {
            null !== DD && void 0 !== DD && (sD(), xD = this.addCallback(DD[dD], FD, kD))
          })), xD = sD, uD
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(DD, JD, FD) {
        let kD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        kD = kD && !1 === this.isTriggering;
        const sD = DD[JD];
        return kD && null !== sD && void 0 !== sD && FD(sD, void 0), this.addCallback(DD[dD], JD, FD)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const DD = arguments.length <= 0 ? void 0 : arguments[0],
            JD = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(DD[dD], sD.REPLACE, JD)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sD.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sD.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      uZ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sD.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sD.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      YK() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sD.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sD.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(DD, JD, FD) {
        let kD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const UD = DD.constructor[Symbol.metadata];
        FD || (FD = Object.keys(UD).filter((DD => !isNaN(Number(DD)))).map((DD => UD[DD].name)));
        const xD = () => {
          for (const kD of FD) {
            const FD = DD[kD];
            void 0 !== FD && (JD[kD] = FD)
          }
        };
        return kD && xD(), this.addCallback(DD[dD], sD.REPLACE, xD)
      }
      lE(DD) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let JD = 0, FD = DD.length; JD < FD; JD++) {
          const FD = DD[JD],
            kD = FD.refId,
            UD = FD.ref,
            xD = this.callbacks[kD];
          if (xD) {
            if ((FD.op & sD.DELETE) === sD.DELETE && Vk.isSchema(FD.previousValue)) {
              const DD = FD.previousValue[dD],
                JD = this.callbacks[DD]?.[sD.DELETE];
              if (JD)
                for (let FD = JD.length - 1; FD >= 0; FD--) try {
                  JD[FD]()
                } catch (ds) {
                  console.error(ds)
                }
            }
            if (Vk.isSchema(UD)) {
              if (!this.uniqueRefIds.has(kD)) {
                const DD = xD[sD.REPLACE];
                if (DD)
                  for (let JD = DD.length - 1; JD >= 0; JD--) try {
                    DD[JD]()
                  } catch (ds) {
                    console.error(ds)
                  }
              }
              const DD = xD[FD.field];
              if (DD)
                for (let JD = DD.length - 1; JD >= 0; JD--) try {
                  DD[JD](FD.value, FD.previousValue)
                } catch (ds) {
                  console.error(ds)
                }
            } else {
              const DD = FD.dynamicIndex ?? FD.field;
              if ((FD.op & sD.DELETE) === sD.DELETE) {
                if (void 0 !== FD.previousValue) {
                  const JD = xD[sD.DELETE];
                  if (JD)
                    for (let kD = JD.length - 1; kD >= 0; kD--) try {
                      JD[kD](FD.previousValue, DD)
                    } catch (ds) {
                      console.error(ds)
                    }
                }
                if ((FD.op & sD.ADD) === sD.ADD) {
                  const JD = xD[sD.ADD];
                  if (JD)
                    for (let kD = JD.length - 1; kD >= 0; kD--) try {
                      JD[kD](FD.value, DD)
                    } catch (ds) {
                      console.error(ds)
                    }
                }
              } else if ((FD.op & sD.ADD) === sD.ADD && FD.previousValue !== FD.value) {
                const JD = xD[sD.ADD];
                if (JD)
                  for (let kD = JD.length - 1; kD >= 0; kD--) try {
                    JD[kD](FD.value, DD)
                  } catch (ds) {
                    console.error(ds)
                  }
              }
              if (FD.value !== FD.previousValue) {
                const JD = xD[sD.REPLACE];
                if (JD)
                  for (let kD = JD.length - 1; kD >= 0; kD--) try {
                    JD[kD](DD, FD.value)
                  } catch (ds) {
                    console.error(ds)
                  }
              }
            }
            this.uniqueRefIds.add(kD)
          }
        }
        this.isTriggering = !1
      }
    }
    const ss = {
      get(DD) {
        if (DD instanceof Qk) return new ks(DD);
        if ("Lj" in DD.YG) return new ks(DD.YG.Lj);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(DD) {
        if (DD instanceof Qk) return Ds(DD);
        if ("Lj" in DD.YG) return Ds(DD.YG.Lj);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (DD, JD) => Fs(DD, JD)
    };
    class Us {
      _free = [];
      _factory;
      _maxSize;
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = DD, this._maxSize = JD.maxSize ?? 1 / 0;
        const FD = JD.preallocate ?? 0;
        for (let kD = 0; kD < FD; kD++) this._free.push(DD())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(DD) {
        Vk.reset(DD), this._free.length < this._maxSize && this._free.push(DD)
      }
      get size() {
        return this._free.length
      }
    }

    function xs(DD) {
      return new Us((() => new DD), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    nJ("map", {
      constructor: sk
    }), nJ("array", {
      constructor: Fk
    }), nJ("set", {
      constructor: xk
    }), nJ("collection", {
      constructor: Uk
    })
  },
  12493: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      __addDisposableResource: () => YD,
      __assign: () => UD,
      __asyncDelegator: () => cD,
      __asyncGenerator: () => ID,
      __asyncValues: () => CD,
      __await: () => qD,
      __awaiter: () => yD,
      __classPrivateFieldGet: () => mD,
      __classPrivateFieldIn: () => ED,
      __classPrivateFieldSet: () => KD,
      __createBinding: () => rD,
      __decorate: () => dD,
      __disposeResources: () => ND,
      __esDecorate: () => pD,
      __exportStar: () => GD,
      __extends: () => sD,
      __generator: () => hD,
      __importDefault: () => iD,
      __importStar: () => TD,
      __makeTemplateObject: () => ZD,
      __metadata: () => eD,
      __param: () => uD,
      __propKey: () => jD,
      __read: () => LD,
      __rest: () => xD,
      __rewriteRelativeImportExtension: () => aD,
      __runInitializers: () => zD,
      __setFunctionName: () => tD,
      __spread: () => SD,
      __spreadArray: () => nD,
      __spreadArrays: () => fD,
      __values: () => BD,
      default: () => RD
    });
    var kD = function(DD, JD) {
      return kD = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(DD, JD) {
        DD.__proto__ = JD
      } || function(DD, JD) {
        for (var FD in JD) Object.prototype.hasOwnProperty.call(JD, FD) && (DD[FD] = JD[FD])
      }, kD(DD, JD)
    };

    function sD(DD, JD) {
      if ("function" !== typeof JD && null !== JD) throw new TypeError("Class extends value " + String(JD) + " is not a constructor or null");

      function FD() {
        this.constructor = DD
      }
      kD(DD, JD), DD.prototype = null === JD ? Object.create(JD) : (FD.prototype = JD.prototype, new FD)
    }
    var UD = function() {
      return UD = Object.assign || function(DD) {
        for (var JD, FD = 1, kD = arguments.length; FD < kD; FD++)
          for (var sD in JD = arguments[FD]) Object.prototype.hasOwnProperty.call(JD, sD) && (DD[sD] = JD[sD]);
        return DD
      }, UD.apply(this, arguments)
    };

    function xD(DD, JD) {
      var FD = {};
      for (var kD in DD) Object.prototype.hasOwnProperty.call(DD, kD) && JD.indexOf(kD) < 0 && (FD[kD] = DD[kD]);
      if (null != DD && "function" === typeof Object.getOwnPropertySymbols) {
        var sD = 0;
        for (kD = Object.getOwnPropertySymbols(DD); sD < kD.length; sD++) JD.indexOf(kD[sD]) < 0 && Object.prototype.propertyIsEnumerable.call(DD, kD[sD]) && (FD[kD[sD]] = DD[kD[sD]])
      }
      return FD
    }

    function dD(DD, JD, FD, kD) {
      var sD, UD = arguments.length,
        xD = UD < 3 ? JD : null === kD ? kD = Object.getOwnPropertyDescriptor(JD, FD) : kD;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) xD = Reflect.decorate(DD, JD, FD, kD);
      else
        for (var dD = DD.length - 1; dD >= 0; dD--)(sD = DD[dD]) && (xD = (UD < 3 ? sD(xD) : UD > 3 ? sD(JD, FD, xD) : sD(JD, FD)) || xD);
      return UD > 3 && xD && Object.defineProperty(JD, FD, xD), xD
    }

    function uD(DD, JD) {
      return function(FD, kD) {
        JD(FD, kD, DD)
      }
    }

    function pD(DD, JD, FD, kD, sD, UD) {
      function xD(DD) {
        if (void 0 !== DD && "function" !== typeof DD) throw new TypeError("Function expected");
        return DD
      }
      for (var dD, uD = kD.kind, pD = "getter" === uD ? "get" : "setter" === uD ? "set" : "value", zD = !JD && DD ? kD.static ? DD : DD.prototype : null, jD = JD || (zD ? Object.getOwnPropertyDescriptor(zD, kD.name) : {}), tD = !1, eD = FD.length - 1; eD >= 0; eD--) {
        var yD = {};
        for (var hD in kD) yD[hD] = "access" === hD ? {} : kD[hD];
        for (var hD in kD.access) yD.access[hD] = kD.access[hD];
        yD.addInitializer = function(DD) {
          if (tD) throw new TypeError("Cannot add initializers after decoration has completed");
          UD.push(xD(DD || null))
        };
        var rD = (0, FD[eD])("accessor" === uD ? {
          get: jD.get,
          set: jD.set
        } : jD[pD], yD);
        if ("accessor" === uD) {
          if (void 0 === rD) continue;
          if (null === rD || "object" !== typeof rD) throw new TypeError("Object expected");
          (dD = xD(rD.get)) && (jD.get = dD), (dD = xD(rD.set)) && (jD.set = dD), (dD = xD(rD.init)) && sD.unshift(dD)
        } else(dD = xD(rD)) && ("field" === uD ? sD.unshift(dD) : jD[pD] = dD)
      }
      zD && Object.defineProperty(zD, kD.name, jD), tD = !0
    }

    function zD(DD, JD, FD) {
      for (var kD = arguments.length > 2, sD = 0; sD < JD.length; sD++) FD = kD ? JD[sD].call(DD, FD) : JD[sD].call(DD);
      return kD ? FD : void 0
    }

    function jD(DD) {
      return "symbol" === typeof DD ? DD : "".concat(DD)
    }

    function tD(DD, JD, FD) {
      return "symbol" === typeof JD && (JD = JD.description ? "[".concat(JD.description, "]") : ""), Object.defineProperty(DD, "name", {
        configurable: !0,
        value: FD ? "".concat(FD, " ", JD) : JD
      })
    }

    function eD(DD, JD) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(DD, JD)
    }

    function yD(DD, JD, FD, kD) {
      return new(FD || (FD = Promise))((function(sD, UD) {
        function xD(DD) {
          try {
            uD(kD.next(DD))
          } catch (JD) {
            UD(JD)
          }
        }

        function dD(DD) {
          try {
            uD(kD.throw(DD))
          } catch (JD) {
            UD(JD)
          }
        }

        function uD(DD) {
          var JD;
          DD.done ? sD(DD.value) : (JD = DD.value, JD instanceof FD ? JD : new FD((function(DD) {
            DD(JD)
          }))).then(xD, dD)
        }
        uD((kD = kD.apply(DD, JD || [])).next())
      }))
    }

    function hD(DD, JD) {
      var FD, kD, sD, UD = {
          label: 0,
          sent: function() {
            if (1 & sD[0]) throw sD[1];
            return sD[1]
          },
          trys: [],
          ops: []
        },
        xD = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return xD.next = dD(0), xD.throw = dD(1), xD.return = dD(2), "function" === typeof Symbol && (xD[Symbol.iterator] = function() {
        return this
      }), xD;

      function dD(dD) {
        return function(uD) {
          return function(dD) {
            if (FD) throw new TypeError("Generator is already executing.");
            for (; xD && (xD = 0, dD[0] && (UD = 0)), UD;) try {
              if (FD = 1, kD && (sD = 2 & dD[0] ? kD.return : dD[0] ? kD.throw || ((sD = kD.return) && sD.call(kD), 0) : kD.next) && !(sD = sD.call(kD, dD[1])).done) return sD;
              switch (kD = 0, sD && (dD = [2 & dD[0], sD.value]), dD[0]) {
                case 0:
                case 1:
                  sD = dD;
                  break;
                case 4:
                  return UD.label++, {
                    value: dD[1],
                    done: !1
                  };
                case 5:
                  UD.label++, kD = dD[1], dD = [0];
                  continue;
                case 7:
                  dD = UD.ops.pop(), UD.trys.pop();
                  continue;
                default:
                  if (!(sD = (sD = UD.trys).length > 0 && sD[sD.length - 1]) && (6 === dD[0] || 2 === dD[0])) {
                    UD = 0;
                    continue
                  }
                  if (3 === dD[0] && (!sD || dD[1] > sD[0] && dD[1] < sD[3])) {
                    UD.label = dD[1];
                    break
                  }
                  if (6 === dD[0] && UD.label < sD[1]) {
                    UD.label = sD[1], sD = dD;
                    break
                  }
                  if (sD && UD.label < sD[2]) {
                    UD.label = sD[2], UD.ops.push(dD);
                    break
                  }
                  sD[2] && UD.ops.pop(), UD.trys.pop();
                  continue
              }
              dD = JD.call(DD, UD)
            } catch (uD) {
              dD = [6, uD], kD = 0
            } finally {
              FD = sD = 0
            }
            if (5 & dD[0]) throw dD[1];
            return {
              value: dD[0] ? dD[1] : void 0,
              done: !0
            }
          }([dD, uD])
        }
      }
    }
    var rD = Object.create ? function(DD, JD, FD, kD) {
      void 0 === kD && (kD = FD);
      var sD = Object.getOwnPropertyDescriptor(JD, FD);
      sD && !("get" in sD ? !JD.__esModule : sD.writable || sD.configurable) || (sD = {
        enumerable: !0,
        get: function() {
          return JD[FD]
        }
      }), Object.defineProperty(DD, kD, sD)
    } : function(DD, JD, FD, kD) {
      void 0 === kD && (kD = FD), DD[kD] = JD[FD]
    };

    function GD(DD, JD) {
      for (var FD in DD) "default" === FD || Object.prototype.hasOwnProperty.call(JD, FD) || rD(JD, DD, FD)
    }

    function BD(DD) {
      var JD = "function" === typeof Symbol && Symbol.iterator,
        FD = JD && DD[JD],
        kD = 0;
      if (FD) return FD.call(DD);
      if (DD && "number" === typeof DD.length) return {
        next: function() {
          return DD && kD >= DD.length && (DD = void 0), {
            value: DD && DD[kD++],
            done: !DD
          }
        }
      };
      throw new TypeError(JD ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function LD(DD, JD) {
      var FD = "function" === typeof Symbol && DD[Symbol.iterator];
      if (!FD) return DD;
      var kD, sD, UD = FD.call(DD),
        xD = [];
      try {
        for (;
          (void 0 === JD || JD-- > 0) && !(kD = UD.next()).done;) xD.push(kD.value)
      } catch (dD) {
        sD = {
          error: dD
        }
      } finally {
        try {
          kD && !kD.done && (FD = UD.return) && FD.call(UD)
        } finally {
          if (sD) throw sD.error
        }
      }
      return xD
    }

    function SD() {
      for (var DD = [], JD = 0; JD < arguments.length; JD++) DD = DD.concat(LD(arguments[JD]));
      return DD
    }

    function fD() {
      for (var DD = 0, JD = 0, FD = arguments.length; JD < FD; JD++) DD += arguments[JD].length;
      var kD = Array(DD),
        sD = 0;
      for (JD = 0; JD < FD; JD++)
        for (var UD = arguments[JD], xD = 0, dD = UD.length; xD < dD; xD++, sD++) kD[sD] = UD[xD];
      return kD
    }

    function nD(DD, JD, FD) {
      if (FD || 2 === arguments.length)
        for (var kD, sD = 0, UD = JD.length; sD < UD; sD++) !kD && sD in JD || (kD || (kD = Array.prototype.slice.call(JD, 0, sD)), kD[sD] = JD[sD]);
      return DD.concat(kD || Array.prototype.slice.call(JD))
    }

    function qD(DD) {
      return this instanceof qD ? (this.v = DD, this) : new qD(DD)
    }

    function ID(DD, JD, FD) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var kD, sD = FD.apply(DD, JD || []),
        UD = [];
      return kD = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), xD("next"), xD("throw"), xD("return", (function(DD) {
        return function(JD) {
          return Promise.resolve(JD).then(DD, pD)
        }
      })), kD[Symbol.asyncIterator] = function() {
        return this
      }, kD;

      function xD(DD, JD) {
        sD[DD] && (kD[DD] = function(JD) {
          return new Promise((function(FD, kD) {
            UD.push([DD, JD, FD, kD]) > 1 || dD(DD, JD)
          }))
        }, JD && (kD[DD] = JD(kD[DD])))
      }

      function dD(DD, JD) {
        try {
          (FD = sD[DD](JD)).value instanceof qD ? Promise.resolve(FD.value.v).then(uD, pD) : zD(UD[0][2], FD)
        } catch (kD) {
          zD(UD[0][3], kD)
        }
        var FD
      }

      function uD(DD) {
        dD("next", DD)
      }

      function pD(DD) {
        dD("throw", DD)
      }

      function zD(DD, JD) {
        DD(JD), UD.shift(), UD.length && dD(UD[0][0], UD[0][1])
      }
    }

    function cD(DD) {
      var JD, FD;
      return JD = {}, kD("next"), kD("throw", (function(DD) {
        throw DD
      })), kD("return"), JD[Symbol.iterator] = function() {
        return this
      }, JD;

      function kD(kD, sD) {
        JD[kD] = DD[kD] ? function(JD) {
          return (FD = !FD) ? {
            value: qD(DD[kD](JD)),
            done: !1
          } : sD ? sD(JD) : JD
        } : sD
      }
    }

    function CD(DD) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var JD, FD = DD[Symbol.asyncIterator];
      return FD ? FD.call(DD) : (DD = BD(DD), JD = {}, kD("next"), kD("throw"), kD("return"), JD[Symbol.asyncIterator] = function() {
        return this
      }, JD);

      function kD(FD) {
        JD[FD] = DD[FD] && function(JD) {
          return new Promise((function(kD, sD) {
            (function(DD, JD, FD, kD) {
              Promise.resolve(kD).then((function(JD) {
                DD({
                  value: JD,
                  done: FD
                })
              }), JD)
            })(kD, sD, (JD = DD[FD](JD)).done, JD.value)
          }))
        }
      }
    }

    function ZD(DD, JD) {
      return Object.defineProperty ? Object.defineProperty(DD, "raw", {
        value: JD
      }) : DD.raw = JD, DD
    }
    var VD = Object.create ? function(DD, JD) {
        Object.defineProperty(DD, "default", {
          enumerable: !0,
          value: JD
        })
      } : function(DD, JD) {
        DD.default = JD
      },
      bD = function(DD) {
        return bD = Object.getOwnPropertyNames || function(DD) {
          var JD = [];
          for (var FD in DD) Object.prototype.hasOwnProperty.call(DD, FD) && (JD[JD.length] = FD);
          return JD
        }, bD(DD)
      };

    function TD(DD) {
      if (DD && DD.__esModule) return DD;
      var JD = {};
      if (null != DD)
        for (var FD = bD(DD), kD = 0; kD < FD.length; kD++) "default" !== FD[kD] && rD(JD, DD, FD[kD]);
      return VD(JD, DD), JD
    }

    function iD(DD) {
      return DD && DD.__esModule ? DD : {
        default: DD
      }
    }

    function mD(DD, JD, FD, kD) {
      if ("a" === FD && !kD) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof JD ? DD !== JD || !kD : !JD.has(DD)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === FD ? kD : "a" === FD ? kD.call(DD) : kD ? kD.value : JD.get(DD)
    }

    function KD(DD, JD, FD, kD, sD) {
      if ("m" === kD) throw new TypeError("Private method is not writable");
      if ("a" === kD && !sD) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof JD ? DD !== JD || !sD : !JD.has(DD)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === kD ? sD.call(DD, FD) : sD ? sD.value = FD : JD.set(DD, FD), FD
    }

    function ED(DD, JD) {
      if (null === JD || "object" !== typeof JD && "function" !== typeof JD) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof DD ? JD === DD : DD.has(JD)
    }

    function YD(DD, JD, FD) {
      if (null !== JD && void 0 !== JD) {
        if ("object" !== typeof JD && "function" !== typeof JD) throw new TypeError("Object expected.");
        var kD, sD;
        if (FD) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          kD = JD[Symbol.asyncDispose]
        }
        if (void 0 === kD) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          kD = JD[Symbol.dispose], FD && (sD = kD)
        }
        if ("function" !== typeof kD) throw new TypeError("Object not disposable.");
        sD && (kD = function() {
          try {
            sD.call(this)
          } catch (DD) {
            return Promise.reject(DD)
          }
        }), DD.stack.push({
          value: JD,
          dispose: kD,
          async: FD
        })
      } else FD && DD.stack.push({
        async: !0
      });
      return JD
    }
    var MD = "function" === typeof SuppressedError ? SuppressedError : function(DD, JD, FD) {
      var kD = new Error(FD);
      return kD.name = "SuppressedError", kD.error = DD, kD.suppressed = JD, kD
    };

    function ND(DD) {
      function JD(JD) {
        DD.error = DD.hasError ? new MD(JD, DD.error, "An error was suppressed during disposal.") : JD, DD.hasError = !0
      }
      var FD, kD = 0;
      return function sD() {
        for (; FD = DD.stack.pop();) try {
          if (!FD.async && 1 === kD) return kD = 0, DD.stack.push(FD), Promise.resolve().then(sD);
          if (FD.dispose) {
            var UD = FD.dispose.call(FD.value);
            if (FD.async) return kD |= 2, Promise.resolve(UD).then(sD, (function(DD) {
              return JD(DD), sD()
            }))
          } else kD |= 1
        } catch (xD) {
          JD(xD)
        }
        if (1 === kD) return DD.hasError ? Promise.reject(DD.error) : Promise.resolve();
        if (DD.hasError) throw DD.error
      }()
    }

    function aD(DD, JD) {
      return "string" === typeof DD && /^\.\.?\//.test(DD) ? DD.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(DD, FD, kD, sD, UD) {
        return FD ? JD ? ".jsx" : ".js" : !kD || sD && UD ? kD + sD + "." + UD.toLowerCase() + "js" : DD
      })) : DD
    }
    const RD = {
      __extends: sD,
      __assign: UD,
      __rest: xD,
      __decorate: dD,
      __param: uD,
      __esDecorate: pD,
      __runInitializers: zD,
      __propKey: jD,
      __setFunctionName: tD,
      __metadata: eD,
      __awaiter: yD,
      __generator: hD,
      __createBinding: rD,
      __exportStar: GD,
      __values: BD,
      __read: LD,
      __spread: SD,
      __spreadArrays: fD,
      __spreadArray: nD,
      __await: qD,
      __asyncGenerator: ID,
      __asyncDelegator: cD,
      __asyncValues: CD,
      __makeTemplateObject: ZD,
      __importStar: TD,
      __importDefault: iD,
      __classPrivateFieldGet: mD,
      __classPrivateFieldSet: KD,
      __classPrivateFieldIn: ED,
      __addDisposableResource: YD,
      __disposeResources: ND,
      __rewriteRelativeImportExtension: aD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);