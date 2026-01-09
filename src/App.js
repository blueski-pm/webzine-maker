import React, { useState, useEffect, useRef } from 'react';
import { Camera, Trash2, Plus, Eye, Edit3, Save, Layout, Columns, Square, CheckSquare, Image as ImageIcon, Lightbulb, MessageSquare, Download, Upload, RefreshCw, Heading, MinusCircle } from 'lucide-react';

// --- CSS Styles ---
const customStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Poppins:wght@300;400;600;700&display=swap');

    .webzine-preview-body {
        font-family: 'Noto Sans KR', sans-serif;
        background-color: #1f1f1f;
        padding: 40px 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 40px;
        min-height: 100vh;
    }

    .page {
        width: 800px;
        height: 1132px; /* A4 Ratio */
        background-color: white;
        box-shadow: 0 10px 40px rgba(0,0,0,0.5);
        position: relative;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
    }

    :root {
        --brand-dark: #1e3a8a;
        --brand-main: #2563eb;
        --brand-accent: #bfdbfe;
        --text-dark: #1e293b;
        --text-gray: #64748b;
    }

    /* Print Specific Styles (PDF 저장 최적화) */
    @media print {
        @page {
            margin: 0;
            size: A4 portrait;
        }
        
        body {
            background-color: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }

        .webzine-preview-body {
            background-color: white !important;
            padding: 0 !important;
            margin: 0 !important;
            display: block !important;
            gap: 0 !important;
        }

        .page {
            width: 210mm !important;
            height: 297mm !important;
            box-shadow: none !important;
            margin: 0 !important;
            page-break-after: always;
            break-after: page;
            border: none !important;
        }

        .no-print {
            display: none !important;
        }
    }

    /* Cover Styles */
    .cover-header {
        padding: 40px 50px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid rgba(30, 58, 138, 0.1);
        background-color: rgba(255, 255, 255, 0.85);
        backdrop-filter: blur(5px);
        z-index: 10;
    }

    .vol-badge {
        font-family: 'Poppins', sans-serif;
        font-weight: 700;
        background: var(--brand-dark);
        color: white;
        padding: 5px 15px;
        border-radius: 20px;
        font-size: 14px;
        letter-spacing: 1px;
    }

    .cover-main {
        flex: 1;
        padding: 50px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        background-size: cover !important;
        background-position: center !important;
        position: relative;
    }

    .cover-main::before {
        content: '';
        position: absolute;
        top: 30px; left: 30px; right: 30px; bottom: 30px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        z-index: 0;
        pointer-events: none;
    }

    .main-content-wrapper {
        position: relative;
        z-index: 1;
        background-color: rgba(255, 255, 255, 0.85);
        padding: 40px;
        border-radius: 4px;
        backdrop-filter: blur(10px);
        box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    }

    .main-title {
        font-family: 'Noto Sans KR', sans-serif;
        font-size: 64px;
        font-weight: 900;
        color: var(--brand-dark);
        line-height: 1;
        margin-bottom: 20px;
        letter-spacing: -2px;
        text-shadow: 2px 2px 0px rgba(255,255,255,0.5);
    }

    .main-subtitle {
        font-size: 24px;
        color: var(--brand-main);
        font-weight: 600;
        margin-bottom: 50px;
        font-family: 'Playfair Display', serif;
        font-style: italic;
    }

    .topic-list {
        border-left: 6px solid var(--brand-main);
        padding-left: 30px;
    }

    .topic-item { margin-bottom: 20px; }
    .topic-num { color: var(--brand-main); font-weight: 700; font-family: 'Poppins', sans-serif; font-size: 18px; margin-right: 10px; }
    .topic-text { font-size: 18px; font-weight: 700; color: var(--text-dark); line-height: 1.4; }

    .cover-footer {
        background-color: var(--brand-dark);
        color: white;
        padding: 20px 50px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-family: 'Poppins', sans-serif;
        font-size: 14px;
        z-index: 10;
    }

    /* Content Page Styles */
    .content-header {
        padding: 30px 50px;
        background-color: #f8fafc;
        border-bottom: 1px solid #e2e8f0;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .content-body { padding: 50px; flex: 1; display: flex; flex-direction: column; }

    .gradient-title-bar {
        background: linear-gradient(to right, var(--brand-dark), var(--brand-main));
        color: white;
        padding: 15px 25px;
        border-radius: 12px;
        font-size: 22px;
        font-weight: 800;
        display: flex;
        align-items: center;
        margin-bottom: 30px;
        box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
    }

    /* 2단 레이아웃 */
    .article-layout {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 40px;
        margin-bottom: 40px;
    }
    
    /* 1단 레이아웃 */
    .article-layout-single {
        display: block;
        margin-bottom: 40px;
    }

    .article-text {
        font-size: 15px;
        line-height: 1.8;
        color: #334155;
        text-align: justify;
        white-space: pre-line; 
    }

    .drop-cap {
        float: left;
        font-family: 'Playfair Display', serif;
        font-size: 48px;
        line-height: 1;
        font-weight: 900;
        color: var(--brand-main);
        margin-right: 10px;
        margin-top: -5px;
    }

    .highlight-box {
        background-color: #eff6ff;
        border-radius: 12px;
        padding: 25px;
        margin-top: 20px;
        margin-bottom: 20px;
    }

    .quote-box {
        margin-top: 20px;
        padding: 20px;
        border-left: 4px solid #cbd5e1;
        background-color: #f8fafc;
        font-size: 15px;
        color: #475569;
        font-style: italic;
    }

    .img-placeholder {
        width: 100%;
        height: 200px;
        background-color: #e2e8f0;
        border-radius: 8px;
        overflow: hidden;
        margin-bottom: 20px;
    }
    .img-placeholder img { width: 100%; height: 100%; object-fit: cover; }
`;

// --- Initial Data ---
const initialCoverData = {
    vol: "VOL. 01",
    logoText: "WEBZINE LOGO",
    headerTag: "Monthly Insight Report",
    title: "병원경영\n인문경영\n통찰연구",
    subtitle: "Management & Humanities Insight",
    bgImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop",
    topics: [
        "디지털 헬스케어와 인문학적 가치",
        "환자 경험(PX) 디자인 혁신 사례",
        "2026년 병원 경영 트렌드 전망"
    ],
    footerLeft: "January 2026",
    footerRight: "wsolution.kr"
};

const initialPagesData = [
    {
        id: 1,
        layout: 'two-column', // 'two-column' or 'one-column'
        // --- 표시 옵션 (Toggle States) ---
        showSectionTitle: true, // 섹션 타이틀바 표시 여부
        showImage: true,
        showInsights: true,
        showQuote: true,
        // -----------------------------
        breadcrumbs: "Home > Insight > Feature Story",
        issueDate: "2026. 01. Issue",
        category: "SPECIAL REPORT",
        mainTitle: "데이터로 보는\n병원 경영의 미래",
        author: "By 김영배 소장",
        readTime: "5 min read",
        sectionTitle: "1월 핵심 성과 및 분석",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        col1Text: "지난 1월, 우리 병원은 전례 없는 성과를 기록했습니다. 특히 디지털 전환(DX) 프로젝트가 본격화되면서 환자 대기 시간이 획기적으로 단축되었습니다.\n\n데이터 분석 결과, 모바일 예약 시스템의 도입이 신규 환자 유입에 긍정적인 영향을 미친 것으로 나타났습니다.",
        col2Text: "또한, 내부 직원 만족도 조사에서도 긍정적인 지표가 확인되었습니다. 업무 자동화로 인한 단순 반복 업무 감소가 직무 몰입도를 높이는 데 기여했습니다.",
        insightTitle: "Key Insight",
        insights: [
            "모바일 유입: 전월 대비 15% 증가",
            "대기 시간: 평균 20분 → 12분 단축",
            "직원 만족도: 4.2점 (5점 만점)"
        ],
        quote: "기술은 사람을 향할 때 가장 큰 가치를 발휘합니다."
    }
];

// --- Sub Components ---

const EditMode = ({ cover, pages, handleCoverChange, handleTopicChange, handleAddTopic, handleRemoveTopic, handlePageChange, togglePageOption, handleInsightChange, addNewPage, removePage, fileInputRef, handleExport, handleImportClick, handleImportFile, handleReset, setMode }) => {
    return (
        <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen font-sans">
            <style>{customStyles}</style>
            
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 sticky top-0 bg-white p-4 shadow-md z-50 rounded-lg gap-4">
                <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <Layout className="text-blue-600" /> 웹진 에디터
                </h1>
                
                <div className="flex gap-2">
                    {/* 데이터 관리 버튼 그룹 */}
                    <div className="flex bg-gray-100 rounded-lg p-1 mr-2">
                        <button onClick={handleExport} className="flex items-center gap-1 px-3 py-2 hover:bg-white rounded text-gray-600 hover:text-blue-600 transition text-sm font-bold" title="파일로 저장 (백업)">
                            <Download size={16} /> 저장
                        </button>
                        <button onClick={handleImportClick} className="flex items-center gap-1 px-3 py-2 hover:bg-white rounded text-gray-600 hover:text-green-600 transition text-sm font-bold" title="파일 불러오기">
                            <Upload size={16} /> 불러오기
                        </button>
                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleImportFile} 
                            accept=".json" 
                            style={{ display: 'none' }} 
                        />
                        <button onClick={handleReset} className="flex items-center gap-1 px-3 py-2 hover:bg-white rounded text-gray-600 hover:text-red-600 transition text-sm font-bold" title="초기화">
                            <RefreshCw size={16} /> 초기화
                        </button>
                    </div>

                    <button 
                        onClick={() => setMode('preview')}
                        className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-bold"
                    >
                        <Eye size={20} /> 미리보기
                    </button>
                </div>
            </div>

            <div className="space-y-8">
                {/* 1. Cover Editor */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h2 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">1. 표지 (Cover) 설정</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Vol 표기</label>
                            <input type="text" name="vol" value={cover.vol} onChange={handleCoverChange} className="w-full p-2 border rounded" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">로고 텍스트</label>
                            <input type="text" name="logoText" value={cover.logoText} onChange={handleCoverChange} className="w-full p-2 border rounded" />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">배경 이미지 URL (Unsplash 등)</label>
                            <input type="text" name="bgImage" value={cover.bgImage} onChange={handleCoverChange} className="w-full p-2 border rounded" />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">메인 타이틀</label>
                            <textarea name="title" value={cover.title} onChange={handleCoverChange} className="w-full p-2 border rounded h-24" />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">서브 타이틀</label>
                            <input type="text" name="subtitle" value={cover.subtitle} onChange={handleCoverChange} className="w-full p-2 border rounded" />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">이달의 주요 토픽</label>
                            {cover.topics.map((topic, idx) => (
                                <div key={idx} className="flex gap-2 mb-2">
                                    <input
                                        type="text"
                                        value={topic}
                                        onChange={(e) => handleTopicChange(idx, e.target.value)}
                                        className="w-full p-2 border rounded"
                                        placeholder={`토픽 ${idx+1}`}
                                    />
                                    <button onClick={() => handleRemoveTopic(idx)} className="text-red-500 p-2 hover:bg-red-50 rounded" title="토픽 삭제">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}
                            <button onClick={handleAddTopic} className="text-blue-600 text-sm font-bold flex items-center gap-1 mt-2 hover:text-blue-800 transition">
                                <Plus size={16} /> 토픽 추가하기
                            </button>
                        </div>
                        
                        {/* 하단 정보 수정 필드 추가 */}
                        <div className="col-span-2 mt-2 pt-4 border-t border-gray-100">
                            <h3 className="text-sm font-bold text-gray-700 mb-2">하단 정보 (Footer)</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-medium text-gray-600 mb-1">발행 월 (Footer Left)</label>
                                    <input type="text" name="footerLeft" value={cover.footerLeft} onChange={handleCoverChange} className="w-full p-2 border rounded" />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-600 mb-1">웹사이트 (Footer Right)</label>
                                    <input type="text" name="footerRight" value={cover.footerRight} onChange={handleCoverChange} className="w-full p-2 border rounded" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Pages Editor */}
                {pages.map((page, index) => (
                    <div key={page.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative">
                        <div className="flex justify-between items-center mb-4 border-b pb-2">
                            <h2 className="text-xl font-bold text-blue-900 flex items-center gap-2">
                                2-{index+1}. 내지 설정 
                                <span className={`text-xs px-2 py-1 rounded text-white ${page.layout === 'one-column' ? 'bg-green-600' : 'bg-indigo-600'}`}>
                                    {page.layout === 'one-column' ? '1단 레이아웃' : '2단 레이아웃'}
                                </span>
                            </h2>
                            <button onClick={() => removePage(page.id)} className="text-red-500 hover:text-red-700 p-2">
                                <Trash2 size={20} />
                            </button>
                        </div>

                        {/* Display Options Toggles */}
                        <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <label className="block text-sm font-bold text-gray-700 mb-3">표시 옵션 (Display Options)</label>
                            <div className="flex flex-wrap gap-4">
                                <button 
                                    onClick={() => togglePageOption(page.id, 'showSectionTitle')}
                                    className={`flex items-center gap-2 px-3 py-2 rounded text-sm font-medium transition ${page.showSectionTitle ? 'bg-indigo-100 text-indigo-700 border border-indigo-300' : 'bg-white text-gray-500 border border-gray-300'}`}
                                >
                                    {page.showSectionTitle ? <CheckSquare size={16}/> : <Square size={16}/>}
                                    <Heading size={16}/> 섹션 타이틀 표시
                                </button>
                                <button 
                                    onClick={() => togglePageOption(page.id, 'showImage')}
                                    className={`flex items-center gap-2 px-3 py-2 rounded text-sm font-medium transition ${page.showImage ? 'bg-blue-100 text-blue-700 border border-blue-300' : 'bg-white text-gray-500 border border-gray-300'}`}
                                >
                                    {page.showImage ? <CheckSquare size={16}/> : <Square size={16}/>}
                                    <ImageIcon size={16}/> 이미지 표시
                                </button>
                                <button 
                                    onClick={() => togglePageOption(page.id, 'showInsights')}
                                    className={`flex items-center gap-2 px-3 py-2 rounded text-sm font-medium transition ${page.showInsights ? 'bg-yellow-100 text-yellow-700 border border-yellow-300' : 'bg-white text-gray-500 border border-gray-300'}`}
                                >
                                    {page.showInsights ? <CheckSquare size={16}/> : <Square size={16}/>}
                                    <Lightbulb size={16}/> Key Insight 표시
                                </button>
                                <button 
                                    onClick={() => togglePageOption(page.id, 'showQuote')}
                                    className={`flex items-center gap-2 px-3 py-2 rounded text-sm font-medium transition ${page.showQuote ? 'bg-green-100 text-green-700 border border-green-300' : 'bg-white text-gray-500 border border-gray-300'}`}
                                >
                                    {page.showQuote ? <CheckSquare size={16}/> : <Square size={16}/>}
                                    <MessageSquare size={16}/> 인용구 표시
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* 상단 헤더 정보 에디터 */}
                            <div className="col-span-2">
                                <label className="block text-sm font-bold text-gray-700 mb-2 bg-gray-100 p-2 rounded">상단 헤더 정보</label>
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Breadcrumbs (경로)</label>
                                        <input type="text" value={page.breadcrumbs} onChange={(e) => handlePageChange(page.id, 'breadcrumbs', e.target.value)} className="w-full p-2 border rounded" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">발행 호수 (Issue Date)</label>
                                        <input type="text" value={page.issueDate} onChange={(e) => handlePageChange(page.id, 'issueDate', e.target.value)} className="w-full p-2 border rounded" />
                                    </div>
                                </div>
                            </div>

                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">기사 메인 타이틀</label>
                                <textarea 
                                    value={page.mainTitle} 
                                    onChange={(e) => handlePageChange(page.id, 'mainTitle', e.target.value)} 
                                    className="w-full p-2 border rounded h-16" 
                                />
                            </div>
                            
                            {/* 섹션 타이틀 (옵션) */}
                            {page.showSectionTitle && (
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">섹션 타이틀 (블루바)</label>
                                    <input type="text" value={page.sectionTitle} onChange={(e) => handlePageChange(page.id, 'sectionTitle', e.target.value)} className="w-full p-2 border rounded" />
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">작성자 / 소요시간</label>
                                <div className="flex gap-2">
                                    <input type="text" value={page.author} onChange={(e) => handlePageChange(page.id, 'author', e.target.value)} className="w-1/2 p-2 border rounded" placeholder="작성자" />
                                    <input type="text" value={page.readTime} onChange={(e) => handlePageChange(page.id, 'readTime', e.target.value)} className="w-1/2 p-2 border rounded" placeholder="읽는 시간" />
                                </div>
                            </div>
                            
                            {/* 이미지 URL 필드 */}
                            {page.showImage && (
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">본문 이미지 URL</label>
                                    <input type="text" value={page.image} onChange={(e) => handlePageChange(page.id, 'image', e.target.value)} className="w-full p-2 border rounded" />
                                </div>
                            )}
                            
                            {/* 레이아웃에 따른 에디터 UI 분기 */}
                            {page.layout === 'two-column' ? (
                                <>
                                    <div className="col-span-2 md:col-span-1">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">왼쪽 컬럼 내용 (Dropcap 적용)</label>
                                        <textarea value={page.col1Text} onChange={(e) => handlePageChange(page.id, 'col1Text', e.target.value)} className="w-full p-2 border rounded h-40" />
                                    </div>
                                    <div className="col-span-2 md:col-span-1">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">오른쪽 컬럼 내용</label>
                                        <textarea value={page.col2Text} onChange={(e) => handlePageChange(page.id, 'col2Text', e.target.value)} className="w-full p-2 border rounded h-40" />
                                    </div>
                                </>
                            ) : (
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">본문 전체 내용 (1단)</label>
                                    <textarea value={page.col1Text} onChange={(e) => handlePageChange(page.id, 'col1Text', e.target.value)} className="w-full p-2 border rounded h-56" />
                                </div>
                            )}

                            {page.showInsights && (
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Key Insight (3개 포인트)</label>
                                    {page.insights.map((insight, idx) => (
                                        <input 
                                            key={idx} 
                                            type="text" 
                                            value={insight} 
                                            onChange={(e) => handleInsightChange(page.id, idx, e.target.value)} 
                                            className="w-full p-2 border rounded mb-2"
                                        />
                                    ))}
                                </div>
                            )}
                            {page.showQuote && (
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">하단 인용구 (Quote)</label>
                                    <input type="text" value={page.quote} onChange={(e) => handlePageChange(page.id, 'quote', e.target.value)} className="w-full p-2 border rounded" />
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {/* 페이지 추가 버튼 영역 */}
                <div className="flex gap-4">
                    <button 
                        onClick={() => addNewPage('two-column')}
                        className="flex-1 py-4 bg-white border-2 border-dashed border-indigo-300 rounded-xl text-indigo-600 hover:bg-indigo-50 hover:border-indigo-500 transition flex justify-center items-center gap-2 font-bold"
                    >
                        <Columns size={24} /> 2단 페이지 추가 (기본)
                    </button>
                    <button 
                        onClick={() => addNewPage('one-column')}
                        className="flex-1 py-4 bg-white border-2 border-dashed border-green-300 rounded-xl text-green-600 hover:bg-green-50 hover:border-green-500 transition flex justify-center items-center gap-2 font-bold"
                    >
                        <Square size={24} /> 1단 페이지 추가 (텍스트 위주)
                    </button>
                </div>
            </div>
        </div>
    );
};

const PreviewMode = ({ cover, pages, setMode }) => {
    return (
        <div>
            <style>{customStyles}</style>
            <div className="fixed top-5 right-5 z-50 flex gap-2 no-print">
                <button 
                    onClick={() => setMode('edit')}
                    className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition font-bold flex items-center gap-2 shadow-lg"
                >
                    <Edit3 size={18} /> 편집하기
                </button>
                <button 
                    onClick={() => window.print()}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-bold flex items-center gap-2 shadow-lg"
                >
                    <Camera size={18} /> PDF 저장/인쇄
                </button>
            </div>

            <div className="webzine-preview-body">
                {/* Page 1: Cover */}
                <div className="page">
                    <header className="cover-header">
                        <div className="vol-badge">{cover.vol}</div>
                        <div className="font-black text-xl text-blue-900 tracking-tighter">{cover.logoText}</div>
                    </header>

                    <main 
                        className="cover-main" 
                        style={{
                            background: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.1), rgba(0,0,0,0.4)), url('${cover.bgImage}')`
                        }}
                    >
                        <div className="main-content-wrapper">
                            <p className="text-blue-600 font-bold tracking-widest uppercase mb-4 text-sm">{cover.headerTag}</p>
                            <h1 className="main-title whitespace-pre-line">
                                {cover.title.split('\n').map((line, i) => (
                                    <span key={i}>{line}<br/></span>
                                ))}
                            </h1>
                            <p className="main-subtitle">{cover.subtitle}</p>

                            <div style={{height: '30px'}}></div>

                            <div className="topic-list">
                                {cover.topics.map((topic, idx) => (
                                    <div className="topic-item" key={idx}>
                                        <span className="topic-num">{String(idx + 1).padStart(2, '0')}</span>
                                        <span className="topic-text">{topic}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </main>

                    <footer className="cover-footer">
                        <div>{cover.footerLeft}</div>
                        <div>{cover.footerRight}</div>
                    </footer>
                </div>

                {/* Page 2+: Content Pages */}
                {pages.map((page, index) => (
                    <div className="page" key={page.id}>
                        <header className="content-header">
                            <div className="breadcrumbs">{page.breadcrumbs}</div>
                            <div className="text-slate-400 text-sm">{page.issueDate}</div>
                        </header>

                        <div className="content-body">
                            <div className="mb-8">
                                <span className="text-blue-600 font-bold text-sm mb-2 block">{page.category}</span>
                                <h2 className="text-4xl font-black text-slate-800 mb-4 leading-snug whitespace-pre-line">
                                    {page.mainTitle}
                                </h2>
                                <div className="flex items-center gap-3 text-sm text-slate-500 border-b border-slate-200 pb-6">
                                    <span className="font-bold text-slate-700">{page.author}</span>
                                    <span>|</span>
                                    <span>{page.readTime}</span>
                                </div>
                            </div>

                            {page.showSectionTitle && (
                                <div className="gradient-title-bar">
                                    <i className="fa-solid fa-chart-line mr-3 text-blue-200"></i>
                                    {page.sectionTitle}
                                </div>
                            )}

                            {/* 레이아웃 분기 처리 */}
                            {page.layout === 'two-column' ? (
                                /* 2단 레이아웃 */
                                <div className="article-layout">
                                    <div>
                                        {/* 이미지 표시 여부 */}
                                        {page.showImage && (
                                            <div className="img-placeholder">
                                                <img src={page.image} alt="Content Visual" />
                                            </div>
                                        )}
                                        <p className="article-text">
                                            <span className="drop-cap">{page.col1Text.charAt(0)}</span>
                                            {page.col1Text.slice(1)}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="article-text mb-6">
                                            {page.col2Text}
                                        </p>

                                        {/* 인사이트 표시 여부 */}
                                        {page.showInsights && (
                                            <div className="highlight-box">
                                                <div className="highlight-title">
                                                    <i className="fa-solid fa-lightbulb text-yellow-500"></i>
                                                    {page.insightTitle}
                                                </div>
                                                <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
                                                    {page.insights.map((insight, i) => (
                                                        <li key={i} dangerouslySetInnerHTML={{ __html: insight.replace(/:/g, ': <strong>').replace(/$/g, '</strong>') }}></li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {/* 인용구 표시 여부 */}
                                        {page.showQuote && (
                                            <div className="quote-box">
                                                "{page.quote}"
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                /* 1단 레이아웃 */
                                <div className="article-layout-single">
                                    {page.showImage && (
                                        <div className="img-placeholder" style={{height: '350px'}}>
                                            <img src={page.image} alt="Content Visual" />
                                        </div>
                                    )}
                                    
                                    <p className="article-text mb-8">
                                        <span className="drop-cap">{page.col1Text.charAt(0)}</span>
                                        {page.col1Text.slice(1)}
                                    </p>

                                    {/* 인사이트와 인용구가 둘 다 있으면 2열 그리드, 아니면 단일 컬럼 */}
                                    {(page.showInsights || page.showQuote) && (
                                        <div className={`gap-8 ${page.showInsights && page.showQuote ? 'grid grid-cols-2' : 'block'}`}>
                                            
                                            {page.showInsights && (
                                                <div className="highlight-box mt-0">
                                                    <div className="highlight-title">
                                                        <i className="fa-solid fa-lightbulb text-yellow-500"></i>
                                                        {page.insightTitle}
                                                    </div>
                                                    <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
                                                        {page.insights.map((insight, i) => (
                                                            <li key={i} dangerouslySetInnerHTML={{ __html: insight.replace(/:/g, ': <strong>').replace(/$/g, '</strong>') }}></li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {page.showQuote && (
                                                <div className="flex items-center">
                                                    <div className="quote-box w-full mt-0">
                                                        "{page.quote}"
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* 하단 페이지 정보 (공통) */}
                            <div className="mt-auto border-t border-slate-200 pt-6 flex justify-between items-center">
                                <span className="text-blue-600 font-bold text-sm flex items-center gap-2">
                                    WEBZINE MONTHLY <i className="fa-solid fa-arrow-right"></i>
                                </span>
                                <div className="text-slate-400 text-sm">
                                    {index + 2} / {pages.length + 1}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const App = () => {
    const [mode, setMode] = useState('edit'); // 'edit' or 'preview'
    const [cover, setCover] = useState(initialCoverData);
    const [pages, setPages] = useState(initialPagesData);
    const fileInputRef = useRef(null);

    // --- Local Storage Effect ---
    useEffect(() => {
        const savedData = localStorage.getItem('webzine_data_v1');
        if (savedData) {
            try {
                const { cover: savedCover, pages: savedPages } = JSON.parse(savedData);
                setCover(savedCover);
                setPages(savedPages);
            } catch (e) {
                console.error("Failed to load saved data", e);
            }
        }
    }, []);

    useEffect(() => {
        const dataToSave = JSON.stringify({ cover, pages });
        localStorage.setItem('webzine_data_v1', dataToSave);
    }, [cover, pages]);

    // --- Handlers ---
    const handleCoverChange = (e) => {
        const { name, value } = e.target;
        setCover(prev => ({ ...prev, [name]: value }));
    };

    const handleTopicChange = (index, value) => {
        const newTopics = [...cover.topics];
        newTopics[index] = value;
        setCover(prev => ({ ...prev, topics: newTopics }));
    };

    // 토픽 추가 핸들러
    const handleAddTopic = () => {
        setCover(prev => ({ ...prev, topics: [...prev.topics, ""] }));
    };

    // 토픽 삭제 핸들러
    const handleRemoveTopic = (index) => {
        setCover(prev => ({
            ...prev,
            topics: prev.topics.filter((_, i) => i !== index)
        }));
    };

    const handlePageChange = (id, field, value) => {
        setPages(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));
    };

    const togglePageOption = (id, field) => {
        setPages(prev => prev.map(p => p.id === id ? { ...p, [field]: !p[field] } : p));
    };

    const handleInsightChange = (pageId, index, value) => {
        setPages(prev => prev.map(p => {
            if (p.id === pageId) {
                const newInsights = [...p.insights];
                newInsights[index] = value;
                return { ...p, insights: newInsights };
            }
            return p;
        }));
    };

    const addNewPage = (layoutType) => {
        const newPage = {
            ...initialPagesData[0], 
            id: Date.now(),
            layout: layoutType, 
            showImage: layoutType === 'two-column', 
            showInsights: true,
            showQuote: true,
            showSectionTitle: true,
            mainTitle: layoutType === 'one-column' ? "새로운 1단 기사" : "새로운 2단 기사",
            sectionTitle: "새로운 섹션",
            col1Text: "여기에 본문 내용을 입력하세요.",
            col2Text: "여기에 본문 내용을 입력하세요.", 
            breadcrumbs: "Home > Insight > New Article",
            issueDate: "2026. 01. Issue"
        };
        setPages([...pages, newPage]);
    };

    const removePage = (id) => {
        if (pages.length > 0) {
             setPages(pages.filter(p => p.id !== id));
        }
    };

    // --- Data Management Handlers ---
    const handleReset = () => {
        if (window.confirm("모든 데이터를 초기화하시겠습니까? 저장되지 않은 내용은 사라집니다.")) {
            setCover(initialCoverData);
            setPages(initialPagesData);
            localStorage.removeItem('webzine_data_v1');
        }
    };

    const handleExport = () => {
        const dataStr = JSON.stringify({ cover, pages }, null, 2);
        const blob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `webzine_backup_${new Date().toISOString().slice(0,10)}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleImportClick = () => {
        fileInputRef.current.click();
    };

    const handleImportFile = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const { cover: loadedCover, pages: loadedPages } = JSON.parse(event.target.result);
                if (loadedCover && loadedPages) {
                    setCover(loadedCover);
                    setPages(loadedPages);
                    alert("데이터를 성공적으로 불러왔습니다.");
                } else {
                    alert("올바르지 않은 파일 형식입니다.");
                }
            } catch (err) {
                alert("파일을 읽는 중 오류가 발생했습니다.");
            }
        };
        reader.readAsText(file);
        e.target.value = null; // Reset input
    };

    return mode === 'edit' ? (
        <EditMode 
            cover={cover} 
            pages={pages} 
            handleCoverChange={handleCoverChange} 
            handleTopicChange={handleTopicChange}
            handleAddTopic={handleAddTopic}
            handleRemoveTopic={handleRemoveTopic}
            handlePageChange={handlePageChange} 
            togglePageOption={togglePageOption}
            handleInsightChange={handleInsightChange}
            addNewPage={addNewPage}
            removePage={removePage}
            fileInputRef={fileInputRef}
            handleExport={handleExport}
            handleImportClick={handleImportClick}
            handleImportFile={handleImportFile}
            handleReset={handleReset}
            setMode={setMode}
        />
    ) : (
        <PreviewMode 
            cover={cover} 
            pages={pages} 
            setMode={setMode} 
        />
    );
};

export default App;