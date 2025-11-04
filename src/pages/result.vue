<template>
  <div class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
    <div class="sm:mx-auto sm:w-full sm:max-w-4xl">
      <div class="text-center">
        <h1 class="text-3xl font-extrabold text-gray-900">问卷诊断结果</h1>
        <p class="mt-2 text-sm text-gray-600">您的问卷「{{ questionnaire.title }}」分析已完成</p>
      </div>

      <div class="mt-8 bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
        <div class=" flex flex-row items-center flex-1 justify-between">
          <!-- 诊断概览 -->
          <div class="mb-8">
            <h2 class="text-xl font-semibold text-gray-800 mb-4">诊断概览</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a-card>
                <div class="text-center">
                  <div class="text-3xl font-bold text-red-500">{{ criticalIssues.length }}</div>
                  <div class="text-gray-600 mt-1">严重问题</div>
                </div>
              </a-card>
              <a-card>
                <div class="text-center">
                  <div class="text-3xl font-bold text-yellow-500">{{ mediumIssues.length }}</div>
                  <div class="text-gray-600 mt-1">中等问题</div>
                </div>
              </a-card>
              <a-card>
                <div class="text-center">
                  <div class="text-3xl font-bold text-green-500">{{ suggestions.length }}</div>
                  <div class="text-gray-600 mt-1">改进建议</div>
                </div>
              </a-card>
            </div>
          </div>

          <!-- 评分雷达图 -->
          <div class="">
            <div class="bg-gray-50 rounded-lg flex justify-center">
              <!-- 简化的雷达图占位符 -->
              <a-card>
                <div class="text-center">
                  <div class="text-5xl font-bold text-blue-600">{{ questionnaire.analysis.score }}</div>
                  <div class="text-gray-600 mt-2">综合得分</div>
                </div>
              </a-card>
            </div>
          </div>
        </div>

        <!-- 详细问题列表 -->
        <div class="mb-8" v-if="criticalIssues.length > 0 || mediumIssues.length > 0">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">发现的问题</h2>
          <a-collapse v-model:activeKey="activeKeys" ghost>
            <a-collapse-panel key="1" :header="'严重问题 ' + criticalIssues.length + '项'" v-if="criticalIssues.length > 0">
              <a-list :data-source="criticalIssues" size="small">
                <template #renderItem="{ item }">
                  <a-list-item>
                    <div class="flex items-start">
                      <a-tag color="red" class="mr-2 mt-1">严重</a-tag>
                      <div>
                        <div class="font-medium">{{ item.title }}</div>
                        <div class="text-gray-600 text-sm mt-1">{{ item.description }}</div>
                        <div class="text-blue-600 text-sm mt-1">建议: {{ item.suggestion }}</div>
                      </div>
                    </div>
                  </a-list-item>
                </template>
              </a-list>
            </a-collapse-panel>

            <a-collapse-panel key="2" :header="'中等问题 ' + mediumIssues.length + '项'" v-if="mediumIssues.length > 0">
              <a-list :data-source="mediumIssues" size="small">
                <template #renderItem="{ item }">
                  <a-list-item>
                    <div class="flex items-start">
                      <a-tag color="orange" class="mr-2 mt-1">中等</a-tag>
                      <div>
                        <div class="font-medium">{{ item.title }}</div>
                        <div class="text-gray-600 text-sm mt-1">{{ item.description }}</div>
                        <div class="text-blue-600 text-sm mt-1">建议: {{ item.suggestion }}</div>
                      </div>
                    </div>
                  </a-list-item>
                </template>
              </a-list>
            </a-collapse-panel>
          </a-collapse>
        </div>

        <!-- 优化建议 -->
        <div class="mb-8">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">优化建议</h2>
          <a-list :data-source="suggestions" size="small">
            <template #renderItem="{ item }">
              <a-list-item>
                <div class="flex items-start">
                  <a-tag color="green" class="mr-2 mt-1">建议</a-tag>
                  <div>
                    <div class="font-medium">{{ item.theme }}</div>
                    <div class="text-gray-600 text-sm mt-1">{{ item.description }}</div>
                  </div>
                </div>
              </a-list-item>
            </template>
          </a-list>
        </div>

        <!--得分理由-->
        <div class="mb-8">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">得分理由</h2>
          <div class="bg-gray-50 rounded-lg p-4">
            <div class="text-gray-600">{{ questionnaire.analysis.score_reason }}</div>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="flex justify-center space-x-4">
          <a-button @click="goBack">重新诊断</a-button>
          <a-button type="primary" @click="exportReport">导出报告</a-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { message } from 'ant-design-vue';
import { getQuestionnaire } from '@/api/common.api';
import { questionnaireDto } from '@/dto/common.dto';

const route = useRoute();
const router = useRouter();
const activeKeys = ref(['1', '2']);


const id = route.params.id.toString() || "";

const questionnaire = ref<questionnaireDto>({
  id: "",
  title: "",
  content: "",
  type: "",
  analysis: {
    issues: [],
    optimizations: [],
    score: 0,
    score_reason: ""
  }
});



// 严重问题数据
const criticalIssues = computed(() =>
  questionnaire.value.analysis.issues.filter(it => it.severity === "严重")
);

// 中等问题数据
const mediumIssues = computed(() =>
  questionnaire.value.analysis.issues.filter(it => it.severity === "中等")
);

// 优化建议数据
const suggestions = computed(() =>
  questionnaire.value.analysis.optimizations
);

// 返回上一页
const goBack = () => {
  router.push({
    path: '/'
  });
};

// 导出报告
const exportReport = () => {
  message.success('报告已导出');
  // 实际项目中这里会实现导出功能
};

onMounted(async () => {
  console.log(id);
  // 调用API
  const res = await getQuestionnaire(id);
  questionnaire.value = res;
});
</script>

<style lang="scss" scoped>
// 可以添加自定义样式</style>
