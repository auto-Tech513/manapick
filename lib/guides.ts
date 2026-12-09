import excelDataGuide from "@/content/guides/excel-data";
import englishGuide from "@/content/guides/english";
import videoEditingGuide from "@/content/guides/video-editing";
import generativeAiGuide from "@/content/guides/generative-ai";
import webMarketingGuide from "@/content/guides/web-marketing";
import officeSkillsGuide from "@/content/guides/office-skills";
import pythonGuide from "@/content/guides/python";
import certificationGuide from "@/content/guides/certification";
import bookkeepingGuide from "@/content/guides/bookkeeping";
import boki3PlanGuide from "@/content/guides/boki3-plan";
import moneyBasicsGuide from "@/content/guides/money-basics";
import takkenGuide from "@/content/guides/takken";
import fp3Guide from "@/content/guides/fp3";
import sharoshiGuide from "@/content/guides/sharoshi";
import gyoseishoshiGuide from "@/content/guides/gyoseishoshi";
import kikenbutsuOtsu4Guide from "@/content/guides/kikenbutsu-otsu4";
import toeicGuide from "@/content/guides/toeic";
import gitGithubGuide from "@/content/guides/git-github";
import claudeGuide from "@/content/guides/claude";
import tourokuHanbaishaGuide from "@/content/guides/touroku-hanbaisha";
import itPassportGuide from "@/content/guides/it-passport";
import feGuide from "@/content/guides/fe";
import copilotGuide from "@/content/guides/copilot";
import genaiPassportGuide from "@/content/guides/genai-passport";
import mosGuide from "@/content/guides/mos";
import takkenPlanGuide from "@/content/guides/takken-plan";
import kaigoFukushishiGuide from "@/content/guides/kaigo-fukushishi";
import sqlGuide from "@/content/guides/sql";
import powerBiGuide from "@/content/guides/power-bi";
import nisaGuide from "@/content/guides/nisa";
import seoGuide from "@/content/guides/seo";
import davinciResolveGuide from "@/content/guides/davinci-resolve";
import geminiGuide from "@/content/guides/gemini";
import premiereProGuide from "@/content/guides/premiere-pro";
import statisticsGuide from "@/content/guides/statistics";
import eikaiwaGuide from "@/content/guides/eikaiwa";
import kakeiGuide from "@/content/guides/kakei";
import instagramGuide from "@/content/guides/instagram";
import excelBasicsGuide from "@/content/guides/excel-basics";
import boki2Guide from "@/content/guides/boki2";
import idecoGuide from "@/content/guides/ideco";
import gKenteiGuide from "@/content/guides/g-kentei";
import chatgptGuide from "@/content/guides/chatgpt";
import capcutGuide from "@/content/guides/capcut";
import reskillingGuide from "@/content/guides/reskilling";
import manabinaoshiGuide from "@/content/guides/manabinaoshi";
import javascriptGuide from "@/content/guides/javascript";
import hoikushiGuide from "@/content/guides/hoikushi";
import pronunciationGuide from "@/content/guides/pronunciation";
import furusatoGuide from "@/content/guides/furusato";
import ga4Guide from "@/content/guides/ga4";
import powerpointGuide from "@/content/guides/powerpoint";
import sgGuide from "@/content/guides/sg";
import awsCloudPractitionerGuide from "@/content/guides/aws-cloud-practitioner";
import denkikoujishi2shuGuide from "@/content/guides/denkikoujishi-2shu";
import googleSheetsGuide from "@/content/guides/google-sheets";
import hangulKenteiGuide from "@/content/guides/hangul-kentei";
import denken3Guide from "@/content/guides/denken3";
import bizHoumuGuide from "@/content/guides/biz-houmu";
import kankenGuide from "@/content/guides/kanken";
import shindanshiGuide from "@/content/guides/shindanshi";
import mansionKanrishiGuide from "@/content/guides/mansion-kanrishi";
import kanriGyomuShuninGuide from "@/content/guides/kanri-gyomu-shunin";
import kanriEiyoshiGuide from "@/content/guides/kanri-eiyoshi";
import chintaiFudosanGuide from "@/content/guides/chintai-fudosan";
import shihoshoshiGuide from "@/content/guides/shihoshoshi";
import eiseiKanrishaGuide from "@/content/guides/eisei-kanrisha";
import afterEffectsGuide from "@/content/guides/after-effects";
import midjourneyGuide from "@/content/guides/midjourney";
import mappyPhotoGuide from "@/content/guides/mappy-photo";
import mikimikiWebSchoolGuide from "@/content/guides/mikimiki-web-school";
import kinocodeGuide from "@/content/guides/kinocode";
import pivotGuide from "@/content/guides/pivot";
import aiDeSaboroGuide from "@/content/guides/ai-de-saboro";
import sapuGuide from "@/content/guides/sapu";
import dougaHenshuGuide from "@/content/guides/douga-henshu-no-nakanohito";
import youthfulGuide from "@/content/guides/youthful";
import hayatasuGuide from "@/content/guides/hayatasu";
import sakuradaGuide from "@/content/guides/sakurada";
import boiler2Guide from "@/content/guides/boiler-2";
import sunoGuide from "@/content/guides/suno";
import wordGuide from "@/content/guides/word";
import codexGuide from "@/content/guides/codex";
import { videos, type Video } from "@/lib/manapick";

export type Guide = {
  slug: string;
  genre: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  intro: string;
  learnPoints?: readonly string[];
  audience?: string;
  conclusionBullets: readonly {
    label: string;
    text: string;
  }[];
  conclusionClosing: string;
  reasonTitle?: string;
  reasonParagraphs: readonly string[];
  steps: readonly {
    title: string;
    videos: readonly {
      title?: string;
      ytid?: string;
      why: string;
    }[];
  }[];
  stumbleTable?: readonly {
    stumble: string;
    cause: string;
    solution: string;
  }[];
  studyPlans?: readonly {
    label: string;
    pace: string;
    plan: string;
  }[];
  stumblingBlocks: readonly {
    label: string;
    text: string;
  }[];
  faq: readonly {
    question: string;
    answer: string;
  }[];
  relatedLinks: readonly {
    label: string;
    href: string;
  }[];
};
export type GuideStep = Guide["steps"][number];
export type GuideStepVideo = GuideStep["videos"][number];

export const guides: readonly Guide[] = [
  takkenGuide,
  fp3Guide,
  sharoshiGuide,
  gyoseishoshiGuide,
  kikenbutsuOtsu4Guide,
  claudeGuide,
  generativeAiGuide,
  pythonGuide,
  gitGithubGuide,
  videoEditingGuide,
  englishGuide,
  toeicGuide,
  excelDataGuide,
  webMarketingGuide,
  officeSkillsGuide,
  certificationGuide,
  bookkeepingGuide,
  boki3PlanGuide,
  moneyBasicsGuide,
  tourokuHanbaishaGuide,
  itPassportGuide,
  feGuide,
  copilotGuide,
  genaiPassportGuide,
  mosGuide,
  takkenPlanGuide,
  kaigoFukushishiGuide,
  sqlGuide,
  powerBiGuide,
  nisaGuide,
  seoGuide,
  davinciResolveGuide,
  geminiGuide,
  premiereProGuide,
  statisticsGuide,
  eikaiwaGuide,
  kakeiGuide,
  instagramGuide,
  excelBasicsGuide,
  boki2Guide,
  idecoGuide,
  gKenteiGuide,
  chatgptGuide,
  capcutGuide,
  reskillingGuide,
  manabinaoshiGuide,
  javascriptGuide,
  hoikushiGuide,
  pronunciationGuide,
  furusatoGuide,
  ga4Guide,
  powerpointGuide,
  sgGuide,
  awsCloudPractitionerGuide,
  denkikoujishi2shuGuide,
  googleSheetsGuide,
  hangulKenteiGuide,
  denken3Guide,
  bizHoumuGuide,
  kankenGuide,
  shindanshiGuide,
  mansionKanrishiGuide,
  kanriGyomuShuninGuide,
  kanriEiyoshiGuide,
  chintaiFudosanGuide,
  shihoshoshiGuide,
  eiseiKanrishaGuide,
  afterEffectsGuide,
  midjourneyGuide,
  boiler2Guide,
  mappyPhotoGuide,
  mikimikiWebSchoolGuide,
  kinocodeGuide,
  pivotGuide,
  aiDeSaboroGuide,
  sapuGuide,
  dougaHenshuGuide,
  youthfulGuide,
  hayatasuGuide,
  sakuradaGuide,
  sunoGuide,
  wordGuide,
  codexGuide
];

export function guidePath(slug: string) {
  return "/guide/" + slug + "/";
}

export function findGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug) ?? null;
}

export function findGuideVideo(item: GuideStepVideo): Video {
  if (item.ytid) {
    const videoById = videos.find((candidate) => candidate.ytid === item.ytid);
    if (!videoById) {
      throw new Error("Guide video ytid not found in videos.json: " + item.ytid);
    }
    return videoById;
  }

  const video = videos.find((candidate) => candidate.title === item.title);
  if (!video) {
    throw new Error("Guide video title not found in videos.json: " + item.title);
  }
  return video;
}

export function guideStepVideos(step: GuideStep) {
  return step.videos.map((item) => ({
    video: findGuideVideo(item),
    why: item.why
  }));
}
