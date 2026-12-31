import Foundation
import XCTest
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif
@testable import Inkset

final class InksetTests: XCTestCase {
    private var assetNames: Set<String> {
        Set(InksetIconName.allCases.flatMap { name in
            [InksetIcon(name), InksetIcon(name, size: 16)]
        }.map(\.assetName) + [InksetIcon.bookmark(saved: true).assetName])
    }

    func testIdentifiersAndVariants() {
        let all = InksetIconName.allCases
        XCTAssertEqual(Set(all.map { InksetIcon($0).assetName }).count, all.count)
        XCTAssertEqual(InksetIcon(.home).assetName, "inkset-home")
        XCTAssertEqual(InksetIcon(.keyboard, size: 16).assetName, "inkset-keyboard-compact")
        XCTAssertEqual(InksetIcon(.keyboard, size: 17).assetName, "inkset-keyboard")
        XCTAssertEqual(InksetIcon(.play, size: 12).assetName, "inkset-play")
        XCTAssertEqual(InksetIcon.bookmark(saved: true, size: 16).assetName, "inkset-bookmark-saved")
        XCTAssertEqual(InksetIcon.bookmark(saved: false), InksetIcon(.bookmark))
    }
}

#if os(Linux)
extension InksetTests {
    func testSourceAssetsMatchThePublicAPI() throws {
        let base = try XCTUnwrap(Bundle.module.resourceURL).appendingPathComponent("Inkset.xcassets")
        let files = try FileManager.default.contentsOfDirectory(atPath: base.path)
        let folders = Set(files.filter { $0.hasSuffix(".imageset") })
        let names = assetNames
        XCTAssertEqual(Set(names.map { $0 + ".imageset" }), folders)
        for asset in names {
            let folder = base.appendingPathComponent(asset + ".imageset")
            let file = folder.appendingPathComponent(String(asset.dropFirst("inkset-".count)) + ".svg")
            let svg = try String(contentsOf: file, encoding: .utf8)
            XCTAssertTrue(svg.contains("viewBox=\"0 0 24 24\""), asset)
        }
    }
}
#elseif canImport(UIKit) || canImport(AppKit)
extension InksetTests {
    @MainActor
    func testCompiledTemplates() async throws {
        let bundle = Bundle.module
        guard bundle.url(forResource: "Assets", withExtension: "car") != nil else {
            throw XCTSkip("Run with Xcode to compile the asset catalogue.")
        }
        for asset in assetNames {
            #if canImport(UIKit)
            let image = try XCTUnwrap(UIImage(named: asset, in: bundle, compatibleWith: nil), asset)
            XCTAssertEqual(image.renderingMode, .alwaysTemplate, asset)
            #else
            let image = try XCTUnwrap(bundle.image(forResource: NSImage.Name(asset)), asset)
            XCTAssertTrue(image.isTemplate, asset)
            #endif
            XCTAssertGreaterThan(image.size.width, 0, asset)
            XCTAssertEqual(image.size.width, image.size.height, asset)
        }
    }
}
#endif
