export const id = 119;
export const ids = [119, 120];
export const modules = {
  7463: (YY, QY, bY) => {
    bY.d(QY, {
      $: () => VY,
      $b: () => cY,
      B: () => BY,
      Cb: () => MY,
      D: () => lY,
      Eb: () => IY,
      H: () => vY,
      Hb: () => WY,
      Ib: () => UY,
      J: () => LY,
      Jb: () => tY,
      Kb: () => KY,
      Lb: () => eY,
      N: () => YQ,
      Nb: () => dY,
      O: () => fY,
      Ob: () => wY,
      S: () => CY,
      Sb: () => EY,
      Ub: () => aY,
      V: () => ZY,
      Vb: () => NY,
      Wb: () => sY,
      Y: () => pY,
      _b: () => nY,
      ab: () => mY,
      ac: () => hY,
      c: () => GY,
      cb: () => yY,
      d: () => DY,
      dc: () => TY,
      f: () => JY,
      fb: () => xY,
      fc: () => HY,
      gc: () => kY,
      i: () => AY,
      j: () => SY,
      jb: () => FY,
      m: () => oY,
      nb: () => gY,
      pb: () => iY,
      q: () => jY,
      r: () => RY,
      rb: () => uY,
      s: () => rY,
      ub: () => zY,
      w: () => PY,
      x: () => qY,
      yb: () => OY,
      zb: () => XY
    });
    const lY = 32,
      HY = 33.333333333333336,
      vY = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31
      },
      qY = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      BY = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      VY = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      yY = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      pY = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      ZY = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      fY = 14,
      CY = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13
      },
      oY = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      FY = 8,
      xY = 1,
      KY = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      eY = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      DY = 6,
      GY = 1,
      AY = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      LY = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      mY = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      PY = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      rY = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      jY = 4,
      cY = 4,
      hY = 65535,
      wY = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      dY = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      gY = 88,
      zY = 0,
      iY = 24,
      uY = 48,
      OY = 80,
      WY = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      tY = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      EY = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      UY = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      NY = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      IY = 65535,
      sY = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      nY = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      MY = 2,
      aY = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      XY = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      TY = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      RY = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      SY = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      JY = 8,
      kY = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      YQ = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7455: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => zY,
      Ab: () => bQ,
      Bc: () => lY.rb,
      Be: () => WY,
      Cd: () => lY.$b,
      D: () => xQ,
      Dd: () => lY.ac,
      E: () => JY,
      Eb: () => HQ,
      Ec: () => lY.ub,
      F: () => lY.j,
      Fe: () => DQ,
      Gd: () => lY.fc,
      Ge: () => oY,
      H: () => yY,
      Hb: () => lY.S,
      Ic: () => lY.yb,
      Id: () => vY,
      Jd: () => KY,
      K: () => lY.m,
      Kc: () => lY.Eb,
      Lb: () => fQ,
      Ld: () => pQ,
      M: () => YQ,
      N: () => lY.q,
      Oc: () => KQ,
      P: () => RY,
      Pb: () => lY.$,
      Pd: () => UY,
      Q: () => lY.w,
      Qc: () => CQ,
      Qd: () => IY,
      R: () => lY.x,
      Sb: () => HY.e,
      Sc: () => qQ,
      Sd: () => EY,
      T: () => lY.B,
      Uc: () => lY.Hb,
      Ud: () => MY,
      V: () => ZY,
      Vb: () => rY,
      W: () => DY,
      Wb: () => tY,
      Wc: () => lY.Ib,
      X: () => lY.D,
      Zc: () => lY.Jb,
      _: () => lY.H,
      _b: () => dY,
      _c: () => kY,
      ac: () => hY,
      ae: () => sY,
      b: () => lQ,
      bb: () => NY,
      bd: () => lY.Nb,
      ce: () => XY,
      dc: () => lY.ab,
      ec: () => gY,
      ed: () => lY.Ob,
      ee: () => aY,
      f: () => xY,
      fb: () => BQ,
      fc: () => LY,
      hd: () => lY.Sb,
      i: () => FY,
      ic: () => VQ,
      id: () => lY.Vb,
      ie: () => yQ,
      jb: () => pY,
      jc: () => GY,
      je: () => eQ,
      k: () => ZQ,
      lb: () => lY.J,
      mc: () => oQ,
      md: () => lY.Wb,
      me: () => AY,
      n: () => jY,
      nb: () => nY,
      nc: () => HY.l,
      ne: () => TY,
      p: () => PY,
      pe: () => OY,
      qb: () => QQ,
      qc: () => eY,
      qd: () => lY._b,
      s: () => lY.f,
      sc: () => vQ,
      se: () => uY,
      ub: () => SY,
      ud: () => fY,
      ue: () => iY,
      v: () => FQ,
      vc: () => lY.nb,
      xb: () => lY.O,
      xc: () => lY.pb,
      xe: () => VY,
      y: () => wY,
      yd: () => cY,
      z: () => qY
    });
    var lY = bY(7463),
      HY = bY(4127);
    const vY = Math.round(1e3 / lY.fc),
      qY = 4,
      BY = 2;

    function VY() {
      return crypto.getRandomValues(new Uint32Array(BY))
    }
    const yY = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      pY = 16,
      ZY = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      fY = 3,
      CY = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function oY(YY) {
      return (YY.nametagsHidden ? mY.NametagsHidden : 0) | (YY.crouchToggle ? mY.CrouchToggle : 0) | (YY.bhopDisabled ? mY.BhopDisabled : 0) | (YY.disableBobbing ? mY.DisableBobbing : 0) | (null !== YY.ezTowering ? mY.EzTowering : 0) | ("jump" === YY.ezTowering ? mY.EzTowerJump : 0) | (YY.ezBridging ? mY.EzBridging : 0) | (YY.showChunkBorders ? mY.ShowChunkBorders : 0) | (YY.touchWalk ? mY.TouchWalk : 0) | (YY.edgeGuard ? mY.EdgeGuard : 0) | (YY.plainOthers ? mY.PlainOthers : 0)
    }
    const FY = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      xY = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      KY = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      eY = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      DY = 5,
      GY = 4294967295;

    function AY(YY) {
      const QY = {
        off: 0,
        lit: CY.CellLight,
        all: CY.CellLight | CY.CellLightUnlit
      } [YY.cellLight];
      return (YY.showFog ? CY.ShowFog : 0) | (YY.lighting ? CY.Lighting : 0) | (YY.chunkFade ? CY.ChunkFade : 0) | QY
    }
    const LY = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      mY = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        PlainOthers: 2048,
        All: 4095
      },
      PY = {
        Release: 1,
        KeepTouches: 2
      },
      rY = {
        Point: 1,
        Stamped: 2
      },
      jY = {
        Add: 1,
        Clear: 2
      },
      cY = 1,
      hY = 8,
      wY = 16777215,
      dY = 4,
      gY = {
        Resume: 1
      },
      zY = {
        Held: 1
      };

    function iY(YY, QY) {
      return (YY | QY << 8) >>> 0
    }

    function uY(YY) {
      return 255 & YY
    }

    function OY(YY) {
      return YY >>> 8
    }

    function WY(YY) {
      return YY + 3 & -4
    }
    const tY = 16777216,
      EY = 20;
    const UY = 8,
      NY = 8,
      IY = 16777216,
      sY = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      nY = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      MY = 16,
      aY = {
        Lost: 0,
        Gone: 1
      },
      XY = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function TY(YY) {
      return YY === XY.WorldgenSeed || YY === XY.Generate
    }
    const RY = 4,
      SY = 99,
      JY = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      kY = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      YQ = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      QQ = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      bQ = 12,
      lQ = 16,
      HQ = 4,
      vQ = 12,
      qQ = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      BQ = 4,
      VQ = 8,
      yQ = 8,
      pQ = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      ZQ = {
        Crit: 1,
        HitSelf: 2
      },
      fQ = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      CQ = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      oQ = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      FQ = 12,
      xQ = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      KQ = 67108864;

    function eQ(YY) {
      for (const [QY, bY] of Object.entries(lY.j))
        if (bY === YY) return QY;
      return `Unknown${YY}`
    }

    function DQ(YY) {
      return {
        status: YY[lY.H.Status],
        lastError: YY[lY.H.LastError],
        lastErrorDetail: YY[lY.H.LastErrorDetail],
        errorCount: YY[lY.H.ErrorCount],
        frameIndex: YY[lY.H.FrameIndex],
        tickIndex: YY[lY.H.TickIndex],
        renderPending: YY[lY.H.RenderPending],
        firstView: YY[lY.H.FirstView],
        chunksCancelled: YY[lY.H.ChunksCancelled]
      }
    }
  },
  7450: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      f: () => vY,
      i: () => HY
    });
    var lY = bY(7455);

    function HY(YY) {
      return "none" !== YY
    }

    function vY(YY, QY) {
      if (!YY) return "none";
      switch (QY) {
        case lY.T.Drawn:
          return "drawn";
        case lY.T.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function qY(YY) {
      return "drawn" === YY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);