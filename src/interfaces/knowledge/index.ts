import axios from "axios";
import type { KnowledgeBaseDto } from "../../components/home/Knowledge";

const knowledgeServiceInstance = axios.create({
    baseURL: 'http://localhost:3002/',
    timeout: 3000
});

knowledgeServiceInstance.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// 知识库相关接口
/**
 * 创建知识库
 * @param knowledgeBaseDto 知识库信息
 * @returns 新创建的知识库
 */
export async function createKnowledgeBase(knowledgeBaseDto: KnowledgeBaseDto) {
    return await knowledgeServiceInstance.post('/knowledge/create', knowledgeBaseDto);
}

/**
 * 获取当前用户的知识库列表
 * @returns 知识库列表
 */
export async function getKnowledgeBaseList() {
    return await knowledgeServiceInstance.get('/knowledge/list');
}

/**
 * 获取知识库详情
 * @param id 知识库ID
 * @returns 知识库详情
 */
export async function getKnowledgeBaseDetail(id: number) {
    return await knowledgeServiceInstance.get(`/knowledge/${id}`);
}

/**
 * 删除知识库（逻辑删除）
 * @param id 知识库ID
 * @returns 删除结果
 */
export async function deleteKnowledgeBase(id: number) {
    return await knowledgeServiceInstance.delete(`/knowledge/${id}`);
}